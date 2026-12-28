# Revisión de las traducciones (catalán y gallego)

Las traducciones al catalán y al gallego de la web son **borradores** que debe revisar un hablante nativo de cada idioma.

## Cómo revisar

1. Abre `revision.csv` con Excel o LibreOffice (separador «;», codificación UTF-8).
   Hay una fila por cada texto distinto de la web:
   - `es`: texto original;
   - `ca` y `gl`: traducciones;
   - `usos`: en cuántos sitios aparece;
   - `claves`: dónde aparece (página o componente).
2. Corrige **solo** las columnas `ca` y `gl`. No cambies `id`, `es` ni `claves`.
3. Mantén exactamente igual:
   - las etiquetas HTML, como `<strong>…</strong>`, `<br>` o `<span style="…">…</span>` (puedes moverlas dentro de la frase, pero no cambiarlas);
   - los marcadores `{{…}}` y `{nombre}`;
   - las cifras, precios, unidades y marcas (Onda, Zona Onda, WhatsApp, CAEs, PPA).
4. El diseño tiene un ancho fijo: procura que los botones y menús no queden mucho más largos que en español.
5. Guarda el archivo como CSV y pásalo al equipo técnico. Ellos ejecutan `npm run i18n:importar`, que aplica cada
   corrección en todos los sitios donde aparece el texto y comprueba que no se ha roto nada.

## Decisiones que conviene confirmar

| Tema | Catalán | Gallego |
| --- | --- | --- |
| «suministro» | subministrament | subministración (alternativa: fornecemento) |
| «financiación» | finançament | financiamento (la RAG también admite financiación) |
| «cookies» | galetes (término normativo del TERMCAT) | cookies |
| «tejado» / «cubierta» | teulada / coberta (alternativa: terrat) | tellado / cuberta |
| «ola» (del mar) | onada (se pierde el juego con «Onda») | onda (mantiene el juego) |
| Periodos horarios | punta, pla i vall | punta, chan e val |
| «papeleo» | paperassa | papelame / os papeis / trámites (unificar) |
| «español» (idioma) | castellà | castelán |
| «Galicia» | Galícia | Galicia |
| Iniciales de los meses en el gráfico de gas | G (gener)… | X (xaneiro, xuño, xullo)… |
| Ejemplo de email del formulario | tu@email.com | nome@email.com |

## Revisión de contenido (no solo de idioma)

- Una página cita la **Ley de Propiedad Horizontal (art. 17)**. En Cataluña la propiedad horizontal la regula el
  **Codi civil de Catalunya**, así que la versión en catalán podría necesitar otra referencia legal.
- Las páginas legales muestran de momento «Texto legal en revisión». Cuando estén los textos definitivos, tendrá que
  revisarlos también el departamento legal en cada idioma.
