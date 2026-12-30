<?php
/**
 * Onda Energía · Configuración del endpoint de formularios (ejemplo, SIN secretos).
 *
 * Cómo usarlo en Hostinger:
 *   1. Copia este archivo como  onda-forms-config.php  FUERA de public_html. El endpoint
 *      (public_html/api/enviar-formulario.php) lo busca dos niveles por encima de api/:
 *      /home/usuario/domains/TU-DOMINIO/onda-forms-config.php
 *   2. Rellena los valores. Este archivo NUNCA se sube al repositorio con datos reales.
 *   3. Permisos: 600 (solo el propietario lo lee).
 *
 * Si el archivo no existe o falta un dato obligatorio, el endpoint responde 503 y no envía nada.
 * Los valores con CAMBIAR cuentan como vacíos.
 */
return [
    // Transporte: 'resend' (API HTTPS, recomendado) o 'smtp'. Si falla, el envío falla.
    'transport' => 'resend',

    // Resend: clave de API (empieza por "re_"). Obligatoria si transport = 'resend'.
    'resend_api_key' => 're_CAMBIAR_POR_LA_CLAVE_REAL',

    // Remitente. Su dominio tiene que estar verificado en Resend (SPF y DKIM).
    'from' => 'Onda Energía Web <noreply@CAMBIAR>',

    // SMTP (solo si transport = 'smtp'). Puerto 465 (SSL) o 587 (STARTTLS).
    'smtp_host' => 'smtp.hostinger.com',
    'smtp_port' => 465,
    'smtp_user' => 'noreply@CAMBIAR',
    'smtp_pass' => 'CAMBIAR_POR_LA_CONTRASENA',

    // Orígenes desde los que se aceptan envíos (esquema + host, sin barra final). Para
    // probar en local con WAMP, añade p. ej. 'http://localhost'.
    'allowed_origins' => [
        'https://CAMBIAR',
        'https://www.CAMBIAR',
    ],

    // Destinatarios por formulario (claves de public/api/campos-formularios.json). SOLO se aceptan los tipos
    // que aparecen aquí: quitar uno desactiva ese formulario en el servidor.
    //   to / cc  : direcciones
    //   prefijo  : (opcional) texto al principio del asunto
    'routing' => [
        'factura' => ['to' => ['CAMBIAR'], 'prefijo' => '[Onda · Factura]'],
        'tejado' => ['to' => ['CAMBIAR'], 'prefijo' => '[Onda · Tejado]'],
        'caes' => ['to' => ['CAMBIAR'], 'prefijo' => '[Onda · CAEs]'],
        'colaborar' => ['to' => ['CAMBIAR'], 'prefijo' => '[Onda · Colaborador]'],
    ],

    // Tamaño máximo de cada archivo adjunto (factura), en MB.
    // Debe caber en upload_max_filesize y post_max_size de PHP en el hosting.
    'max_file_mb' => 10,

    // Límite de envíos por IP: 'max' envíos cada 'window' segundos. Al superarlo, 429.
    'rate_limit' => [
        'max' => 5,
        'window' => 600,
    ],

    // Carpeta para el límite (un archivo por hash de IP, nunca la IP en claro). FUERA de
    // public_html y escribible por PHP (700). Si no existe, el endpoint intenta crearla.
    'storage_dir' => __DIR__ . '/onda-forms-storage',

    // Sal para el hash de la IP: cadena larga y aleatoria (p. ej. `openssl rand -hex 32`).
    'ip_salt' => 'CAMBIAR_POR_UNA_CADENA_ALEATORIA_LARGA',
];
