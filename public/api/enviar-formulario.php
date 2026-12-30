<?php
/**
 * Onda Energía · Endpoint de envío de los formularios emergentes (Hostinger, PHP 8.1+).
 *
 * Adaptado del endpoint de emaxconsulting.es. Recibe el POST de src/scripts/logica/comun/envio.js
 * (multipart/form-data) y lo envía por correo con Resend (API HTTPS) o SMTP, con la factura adjunta.
 *
 * - Campos admitidos: lista blanca en campos-formularios.json.
 * - Configuración (credenciales, destinatarios, orígenes, límites): un solo archivo FUERA de
 *   public_html, dirname(__DIR__, 2) . '/onda-forms-config.php'. Ver config/onda-forms-config.example.php.
 *
 * Responde siempre JSON, sin detalles internos: 200 {"ok":true} · 400 tipo · 403 origen · 405 · 413 ·
 * 422 validacion (+ campos) · 429 limite · 502 envio · 503 configuracion.
 */
declare(strict_types=1);

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const MAX_ARCHIVO_MB_POR_DEFECTO = 10;

function responder(int $codigo, array $cuerpo): never {
  http_response_code($codigo);
  header('Content-Type: application/json; charset=utf-8');
  echo json_encode($cuerpo, JSON_UNESCAPED_UNICODE);
  exit;
}

function fallo(int $codigo, string $error, array $extra = []): never {
  responder($codigo, ['ok' => false, 'error' => $error] + $extra);
}

function exito(): never {
  responder(200, ['ok' => true]);
}

// =============================================================================
// 1. MÉTODO Y TAMAÑO
// =============================================================================
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  header('Allow: POST');
  fallo(405, 'metodo_no_permitido');
}

// =============================================================================
// 2. CONFIGURACIÓN EXTERNA Y LISTA DE CAMPOS
// =============================================================================
/** Extrae la dirección de "Nombre <correo@dominio>" o de "correo@dominio". */
function parse_direccion(string $valor): ?string {
  if (preg_match('/<([^<>\s]+)>\s*$/', $valor, $m)) $valor = $m[1];
  $valor = trim($valor);
  return filter_var($valor, FILTER_VALIDATE_EMAIL) ? $valor : null;
}

function cargar_configuracion(): ?array {
  $ruta = dirname(__DIR__, 2) . '/onda-forms-config.php';
  if (!is_file($ruta)) return null;
  $config = (static function (string $archivo) { return require $archivo; })($ruta);
  if (!is_array($config)) return null;

  $texto = static fn($v): bool => is_string($v) && trim($v) !== '' && !str_contains($v, 'CAMBIAR');

  $transport = $config['transport'] ?? null;
  if (!in_array($transport, ['resend', 'smtp'], true)) return null;
  if (!$texto($config['from'] ?? null) || parse_direccion($config['from']) === null) return null;
  if ($transport === 'resend' && !$texto($config['resend_api_key'] ?? null)) return null;
  if ($transport === 'smtp') {
    foreach (['smtp_host', 'smtp_user', 'smtp_pass'] as $k) {
      if (!$texto($config[$k] ?? null)) return null;
    }
    if ((int) ($config['smtp_port'] ?? 0) <= 0) return null;
  }

  $origenes = $config['allowed_origins'] ?? null;
  if (!is_array($origenes) || $origenes === []) return null;

  $routing = $config['routing'] ?? null;
  if (!is_array($routing) || $routing === []) return null;
  foreach ($routing as $entrada) {
    if (!is_array($entrada) || empty($entrada['to']) || !is_array($entrada['to'])) return null;
    foreach (array_merge($entrada['to'], $entrada['cc'] ?? []) as $dir) {
      if (!is_string($dir) || !filter_var($dir, FILTER_VALIDATE_EMAIL)) return null;
    }
  }

  $limite = $config['rate_limit'] ?? null;
  if (!is_array($limite) || (int) ($limite['max'] ?? 0) <= 0 || (int) ($limite['window'] ?? 0) <= 0) return null;

  if (!$texto($config['storage_dir'] ?? null)) return null;
  if (!$texto($config['ip_salt'] ?? null)) return null;

  $mb = (int) ($config['max_file_mb'] ?? MAX_ARCHIVO_MB_POR_DEFECTO);
  $config['max_file_mb'] = $mb > 0 ? $mb : MAX_ARCHIVO_MB_POR_DEFECTO;

  return $config;
}

$config = cargar_configuracion();
$campos = json_decode((string) @file_get_contents(__DIR__ . '/campos-formularios.json'), true);
if ($config === null || !is_array($campos) || !isset($campos['tipos'], $campos['formatos'])) {
  error_log('Onda Energía formularios: falta onda-forms-config.php, un dato obligatorio o campos-formularios.json');
  fallo(503, 'configuracion');
}

// Tope del cuerpo: los archivos de un formulario más un margen para los campos de texto.
$maxArchivoBytes = $config['max_file_mb'] * 1024 * 1024;
$longitud = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($longitud > 2 * $maxArchivoBytes + 256 * 1024) {
  fallo(413, 'payload_demasiado_grande');
}
// Si el cuerpo supera post_max_size, PHP deja $_POST y $_FILES vacíos.
if ($longitud > 0 && $_POST === [] && $_FILES === []) {
  fallo(413, 'payload_demasiado_grande');
}

// =============================================================================
// 3. ORIGEN (Origin o, si falta, host del Referer)
// =============================================================================
function origen_de_la_peticion(): ?string {
  $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
  if (is_string($origin) && $origin !== '' && $origin !== 'null') {
    return rtrim(strtolower($origin), '/');
  }
  $referer = $_SERVER['HTTP_REFERER'] ?? '';
  if (is_string($referer) && $referer !== '') {
    $p = parse_url($referer);
    if (is_array($p) && isset($p['scheme'], $p['host'])) {
      return strtolower($p['scheme'] . '://' . $p['host'] . (isset($p['port']) ? ':' . $p['port'] : ''));
    }
  }
  return null;
}

$origenPeticion = origen_de_la_peticion();
$permitidos = array_map(static fn($o) => rtrim(strtolower((string) $o), '/'), $config['allowed_origins']);
if ($origenPeticion === null || !in_array($origenPeticion, $permitidos, true)) {
  fallo(403, 'origen');
}

// =============================================================================
// 4. TIPO DE FORMULARIO
// =============================================================================
$tipo = $_POST['tipo'] ?? null;
if (!is_string($tipo) || !isset($campos['tipos'][$tipo]) || !isset($config['routing'][$tipo])) {
  fallo(400, 'tipo');
}
$esquema = $campos['tipos'][$tipo];
$ruta = $config['routing'][$tipo];


// =============================================================================
// 5. LÍMITE DE ENVÍOS POR IP (archivo por sha256(ip + sal); nunca la IP en claro)
// =============================================================================
function limite_excedido(array $config): bool {
  $dir = rtrim((string) $config['storage_dir'], '/\\');
  if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
    error_log('Onda Energía formularios: no se puede crear storage_dir');
    fallo(503, 'configuracion');
  }
  if (!is_writable($dir)) {
    error_log('Onda Energía formularios: storage_dir no es escribible');
    fallo(503, 'configuracion');
  }

  $ventana = (int) $config['rate_limit']['window'];
  $maximo = (int) $config['rate_limit']['max'];
  $ahora = time();

  foreach (glob($dir . '/rl_*.json') ?: [] as $archivo) {
    $mtime = @filemtime($archivo);
    if ($mtime !== false && $mtime < $ahora - $ventana) @unlink($archivo);
  }

  $ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
  $archivo = $dir . '/rl_' . hash('sha256', $ip . (string) $config['ip_salt']) . '.json';

  $f = @fopen($archivo, 'c+');
  if ($f === false) {
    error_log('Onda Energía formularios: no se puede abrir el archivo de límite');
    fallo(503, 'configuracion');
  }
  flock($f, LOCK_EX);
  $contenido = stream_get_contents($f);
  $marcas = json_decode($contenido !== false && $contenido !== '' ? $contenido : '[]', true);
  $marcas = is_array($marcas) ? array_values(array_filter($marcas, static fn($t) => is_int($t) && $t > $ahora - $ventana)) : [];

  $excedido = count($marcas) >= $maximo;
  if (!$excedido) $marcas[] = $ahora;

  ftruncate($f, 0);
  rewind($f);
  fwrite($f, json_encode($marcas));
  fflush($f);
  flock($f, LOCK_UN);
  fclose($f);
  return $excedido;
}

// =============================================================================
// 6. ANTI-SPAM: honeypot "web" y trampa de tiempo "te"
//    "te" lo añade envio.js (ms desde que se abrió el formulario).
//    Si salta, se responde como un éxito sin enviar nada (el bot no aprende nada).
// =============================================================================
function es_bot(): bool {
  $web = $_POST['web'] ?? '';
  if (!is_string($web) || trim($web) !== '') return true;
  $te = $_POST['te'] ?? '';
  return !is_string($te) || !ctype_digit($te) || (int) $te < 3000;
}

if (es_bot()) {
  limite_excedido($config);
  exito();
}

// =============================================================================
// 7. VALIDACIÓN Y SANEADO (solo campos de la lista blanca)
// =============================================================================
function limpiar_valor(mixed $valor, int $max, bool $multilinea): string {
  if (!is_string($valor)) return '';
  $texto = str_replace("\r\n", "\n", $valor);
  if (!$multilinea) $texto = str_replace(["\r", "\n", "\t"], ' ', $texto);
  $texto = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $texto) ?? '';
  return mb_substr(trim($texto), 0, $max, 'UTF-8');
}

$permitidosCampos = $esquema['campos'] + ($campos['comunes'] ?? []);
$limpios = [];
foreach ($permitidosCampos as $clave => [$etiqueta, $max]) {
  if (!array_key_exists($clave, $_POST)) continue;
  $valor = limpiar_valor($_POST[$clave], (int) $max, in_array($clave, ['mensaje', 'respuestas'], true));
  if ($valor !== '') $limpios[$clave] = $valor;
}

$invalidos = [];
foreach ($esquema['obligatorios'] as $clave) {
  if (!isset($limpios[$clave])) $invalidos[] = $clave;
}
// Hace falta al menos una forma de responder.
if (!isset($limpios['email']) && !isset($limpios['telefono'])) $invalidos[] = 'email';
if (isset($limpios['email']) && !filter_var($limpios['email'], FILTER_VALIDATE_EMAIL)) $invalidos[] = 'email';
if (isset($limpios['telefono']) && (
  !preg_match('/^[0-9+()\s.\-]+$/', $limpios['telefono']) || strlen(preg_replace('/\D/', '', $limpios['telefono']) ?? '') < 6
)) {
  $invalidos[] = 'telefono';
}
if (isset($limpios['pagina']) && !preg_match('#^/[A-Za-z0-9/_\-.%]*$#', $limpios['pagina'])) {
  unset($limpios['pagina']);
}

// =============================================================================
// 8. ARCHIVOS: extensión y tipo real (finfo) de la lista cerrada, tamaño máximo
// =============================================================================
function nombre_seguro(string $nombre): string {
  $nombre = basename(str_replace('\\', '/', $nombre));
  $nombre = preg_replace('/[^\p{L}\p{N}._ -]/u', '_', $nombre) ?? 'archivo';
  return mb_substr(trim($nombre), -120, null, 'UTF-8') ?: 'archivo';
}

$adjuntos = [];
$erroresArchivo = [];
$finfo = class_exists('finfo') ? new finfo(FILEINFO_MIME_TYPE) : null;
foreach ($esquema['archivos'] as $clave => $definicion) {
  $archivo = $_FILES[$clave] ?? null;
  $vacio = !is_array($archivo) || ($archivo['error'] ?? UPLOAD_ERR_NO_FILE) === UPLOAD_ERR_NO_FILE;
  if ($vacio) {
    if (!empty($definicion['obligatorio'])) $invalidos[] = $clave;
    continue;
  }
  if (is_array($archivo['name'])) {
    $erroresArchivo[] = $clave;
    continue;
  }
  $error = (int) $archivo['error'];
  if ($error === UPLOAD_ERR_INI_SIZE || $error === UPLOAD_ERR_FORM_SIZE || (int) $archivo['size'] > $maxArchivoBytes) {
    fallo(413, 'payload_demasiado_grande');
  }
  if ($error !== UPLOAD_ERR_OK || !is_uploaded_file((string) $archivo['tmp_name']) || $finfo === null) {
    $erroresArchivo[] = $clave;
    continue;
  }
  $nombre = nombre_seguro((string) $archivo['name']);
  $extension = strtolower(pathinfo($nombre, PATHINFO_EXTENSION));
  $mime = (string) $finfo->file((string) $archivo['tmp_name']);
  $valido = false;
  foreach ($definicion['tipos'] as $formato) {
    $f = $campos['formatos'][$formato] ?? null;
    if ($f && in_array($extension, $f['extensiones'], true) && in_array($mime, $f['mime'], true)) {
      $valido = true;
      break;
    }
  }
  if (!$valido) {
    $erroresArchivo[] = $clave;
    continue;
  }
  $adjuntos[] = [
    'campo' => $clave,
    'etiqueta' => (string) $definicion['etiqueta'],
    'nombre' => $nombre,
    'mime' => $mime,
    'contenido' => (string) file_get_contents((string) $archivo['tmp_name']),
  ];
}

if ($invalidos !== [] || $erroresArchivo !== []) {
  fallo(422, $erroresArchivo !== [] && $invalidos === [] ? 'archivo' : 'validacion', [
    'campos' => array_values(array_unique(array_merge($invalidos, $erroresArchivo))),
  ]);
}

// =============================================================================
// 9. LÍMITE DE ENVÍOS POR IP (solo cuentan los envíos que llegan hasta aquí)
// =============================================================================
if (limite_excedido($config)) {
  fallo(429, 'limite');
}

// =============================================================================
// 10. CORREO
// =============================================================================
$destinatarios = array_values(array_unique($ruta['to']));
$copia = array_values(array_diff(array_unique($ruta['cc'] ?? []), $destinatarios));
$replyTo = $limpios['email'] ?? null;
/** Relleno hasta el ancho contando caracteres, no bytes (etiquetas con tildes). */
function etiqueta(string $texto, int $ancho = 30): string {
  return $texto . str_repeat(' ', max(0, $ancho - mb_strlen($texto, 'UTF-8')));
}

$prefijo = limpiar_valor($ruta['prefijo'] ?? '[Web Onda]', 80, false);

$asunto = trim($prefijo . ' ' . ($limpios['nombre'] ?? '')
  . (isset($limpios['nombre'], $limpios['telefono']) ? ' · ' : '') . ($limpios['telefono'] ?? ''));
if (isset($limpios['tema'])) $asunto .= ' · ' . $limpios['tema'];
$asunto = mb_substr($asunto, 0, 200, 'UTF-8');

$lineas = [
  'ONDA ENERGÍA · FORMULARIO WEB',
  str_repeat('=', 46),
  '',
  etiqueta('Formulario') . ': ' . $esquema['nombre'] . ' (' . $tipo . ')',
  etiqueta('Fecha y hora (UTC)') . ': ' . gmdate('Y-m-d H:i:s') . ' UTC',
  '',
];
foreach ($permitidosCampos as $clave => [$etiqueta, $max]) {
  if (!isset($limpios[$clave])) continue;
  if ($clave === 'consentimiento') {
    $lineas[] = etiqueta($etiqueta) . ': aceptado en el formulario';
  } elseif (in_array($clave, ['mensaje', 'respuestas'], true)) {
    $lineas[] = $etiqueta . ':';
    $lineas[] = $limpios[$clave];
  } else {
    $lineas[] = etiqueta($etiqueta) . ': ' . $limpios[$clave];
  }
}
foreach ($adjuntos as $adjunto) {
  $lineas[] = etiqueta($adjunto['etiqueta']) . ': adjunto (' . $adjunto['nombre'] . ')';
}
$lineas[] = '';
$lineas[] = '--';
$lineas[] = 'Onda Energía · formulario web';
$cuerpo = preg_replace('/\r\n|\r|\n/', "\r\n", implode("\n", $lineas)) ?? '';

// ---- Transporte 1: Resend (API HTTPS) ---------------------------------------
function enviar_por_resend(array $config, array $para, array $cc, ?string $replyTo, string $asunto, string $cuerpo, array $adjuntos): bool {
  $carga = [
    'from' => $config['from'],
    'to' => $para,
    'subject' => $asunto,
    'text' => $cuerpo,
  ];
  if ($cc !== []) $carga['cc'] = $cc;
  if ($replyTo !== null) $carga['reply_to'] = $replyTo;
  if ($adjuntos !== []) {
    $carga['attachments'] = array_map(static fn(array $a) => [
      'filename' => $a['nombre'],
      'content' => base64_encode($a['contenido']),
    ], $adjuntos);
  }

  $ch = curl_init('https://api.resend.com/emails');
  if ($ch === false) {
    error_log('Onda Energía Resend: curl no disponible');
    return false;
  }
  curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => [
      'Authorization: Bearer ' . $config['resend_api_key'],
      'Content-Type: application/json',
    ],
    CURLOPT_POSTFIELDS => json_encode($carga, JSON_UNESCAPED_UNICODE),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 20,
    CURLOPT_CONNECTTIMEOUT => 10,
  ]);
  $respuesta = curl_exec($ch);
  $codigo = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
  $errorCurl = curl_error($ch);
  curl_close($ch);

  if ($respuesta === false) {
    error_log('Onda Energía Resend: error de red (' . $errorCurl . ')');
    return false;
  }
  $json = json_decode((string) $respuesta, true);
  if ($codigo >= 200 && $codigo < 300 && is_array($json) && !empty($json['id'])) {
    return true;
  }
  // Solo el código HTTP y el mensaje de Resend: nunca datos del formulario.
  $mensaje = is_array($json) ? (string) ($json['message'] ?? $json['name'] ?? '') : '';
  error_log('Onda Energía Resend: HTTP ' . $codigo . ' ' . mb_substr($mensaje, 0, 300, 'UTF-8'));
  return false;
}

// ---- Transporte 2: SMTP -----------------------------------------------------
function smtp_leer($socket): string {
  $respuesta = '';
  while ($linea = fgets($socket, 515)) {
    $respuesta .= $linea;
    if (isset($linea[3]) && $linea[3] === ' ') break;
  }
  return $respuesta;
}

function smtp_comando($socket, string $cmd, array $codigosEsperados = [250]): bool {
  fwrite($socket, $cmd . "\r\n");
  $resp = smtp_leer($socket);
  return in_array((int) substr($resp, 0, 3), $codigosEsperados, true);
}

function encabezado_utf8(string $texto): string {
  return '=?UTF-8?B?' . base64_encode($texto) . '?=';
}

function enviar_por_smtp(array $config, array $para, array $cc, ?string $replyTo, string $asunto, string $cuerpo, array $adjuntos): bool {
  $host = (string) $config['smtp_host'];
  $port = (int) $config['smtp_port'];
  $user = (string) $config['smtp_user'];
  $pass = (string) $config['smtp_pass'];
  $desde = (string) $config['from'];
  $desdeDireccion = parse_direccion($desde) ?? $user;

  $remoto = ($port === 465 ? 'ssl://' : '') . $host . ':' . $port;
  $errno = 0;
  $errstr = '';
  $socket = @stream_socket_client($remoto, $errno, $errstr, 10, STREAM_CLIENT_CONNECT);
  if (!$socket) {
    error_log("Onda Energía SMTP: error de conexión ($errno)");
    return false;
  }
  stream_set_timeout($socket, 20);

  $cerrar = static function () use ($socket): bool {
    fclose($socket);
    return false;
  };

  if ((int) substr(smtp_leer($socket), 0, 3) !== 220) return $cerrar();
  $dominioLocal = (string) (parse_url('https://' . substr($desdeDireccion, (int) strrpos($desdeDireccion, '@') + 1), PHP_URL_HOST) ?: 'localhost');
  if (!smtp_comando($socket, "EHLO $dominioLocal")) return $cerrar();

  if ($port === 587) {
    if (!smtp_comando($socket, 'STARTTLS', [220])) return $cerrar();
    if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) return $cerrar();
    if (!smtp_comando($socket, "EHLO $dominioLocal")) return $cerrar();
  }

  if (!smtp_comando($socket, 'AUTH LOGIN', [334])) return $cerrar();
  if (!smtp_comando($socket, base64_encode($user), [334])) return $cerrar();
  if (!smtp_comando($socket, base64_encode($pass), [235])) {
    error_log('Onda Energía SMTP: fallo de autenticación');
    return $cerrar();
  }

  if (!smtp_comando($socket, "MAIL FROM:<$user>")) return $cerrar();
  foreach (array_unique(array_merge($para, $cc)) as $destino) {
    if (!smtp_comando($socket, "RCPT TO:<$destino>", [250, 251])) return $cerrar();
  }
  if (!smtp_comando($socket, 'DATA', [354])) return $cerrar();

  $cabeceras = [
    'Date: ' . date('r'),
    'From: ' . $desde,
    'To: ' . implode(', ', $para),
  ];
  if ($cc !== []) $cabeceras[] = 'Cc: ' . implode(', ', $cc);
  if ($replyTo !== null) $cabeceras[] = 'Reply-To: ' . $replyTo;
  $cabeceras[] = 'Subject: ' . encabezado_utf8($asunto);
  $cabeceras[] = 'MIME-Version: 1.0';

  $texto = quoted_printable_encode($cuerpo);
  if ($adjuntos === []) {
    $cabeceras[] = 'Content-Type: text/plain; charset=UTF-8';
    $cabeceras[] = 'Content-Transfer-Encoding: quoted-printable';
    $mensaje = $texto;
  } else {
    $frontera = 'onda-' . bin2hex(random_bytes(12));
    $cabeceras[] = 'Content-Type: multipart/mixed; boundary="' . $frontera . '"';
    $partes = [
      "--$frontera\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n$texto",
    ];
    foreach ($adjuntos as $a) {
      $nombre = encabezado_utf8($a['nombre']);
      $partes[] = "--$frontera\r\nContent-Type: {$a['mime']}; name=\"$nombre\"\r\n"
        . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"$nombre\"\r\n\r\n"
        . rtrim(chunk_split(base64_encode($a['contenido']), 76, "\r\n"));
    }
    $mensaje = implode("\r\n", $partes) . "\r\n--$frontera--";
  }
  // Ninguna línea empieza por "." sin escapar (fin de DATA).
  $mensaje = preg_replace('/^\./m', '..', $mensaje) ?? $mensaje;

  if (!smtp_comando($socket, implode("\r\n", $cabeceras) . "\r\n\r\n" . $mensaje . "\r\n.")) return $cerrar();

  smtp_comando($socket, 'QUIT', [221, 250]);
  fclose($socket);
  return true;
}

// ---- Elección del transporte (sin respaldo: si falla, el envío falló) --------
$enviado = match ($config['transport']) {
  'resend' => enviar_por_resend($config, $destinatarios, $copia, $replyTo, $asunto, $cuerpo, $adjuntos),
  'smtp' => enviar_por_smtp($config, $destinatarios, $copia, $replyTo, $asunto, $cuerpo, $adjuntos),
};

if (!$enviado) {
  fallo(502, 'envio');
}
exito();
