# Paquete de producción BVI — versión 1

El paquete JSON contiene versionPaquete: 1, id, lote (identificador de recepción del cargador), aprobado: true, title, titulos, pasajes, rve, imagenes (role, bytes, sha256) y textos (role, markdown, sha256). Los sellos deben proceder de los archivos aprobados, no de una aprobación inferida. El receptor coteja el lote WebP con el manifiesto remoto y el paquete, verifica webpinfo y los Markdown declarados. No sobrescribe destinos existentes. Ejecutar `npm run estudio:recibir -- paquete.json` para simulación o añadir `--aplicar` para integrar en un checkout aislado. No publica ni modifica ramas por sí mismo. La aprobación editorial y la autorización de publicación son independientes. El piloto conserva los PNG maestros fuera del paquete de distribución. La conversión previa y la promoción aislada se probaron; primera publicación real pendiente.

## Preparación previa

`npm run estudio:preparar -- metadatos.json originales/ salida-nueva/` requiere Node, cwebp, webpinfo y zip. Los metadatos incluyen los sellos SHA-256 aprobados en `originales` (role, sha256) y `textos` (role, sha256). La carpeta original contiene PNG y Markdown con nombres canónicos. Produce imágenes WebP 95, `imagenes.zip` para el cargador y `paquete.json` para el receptor. No altera originales. Ejecutar en un entorno con acceso real a los archivos; no presupone acceso desde ChatGPT. No publica. La aprobación visual de los derivados y la promoción siguen siendo explícitas.


## Publicación oficial modular

La autorización debe señalar el estudio y lo que se publica. La aprobación de los originales y el despliegue previo en laboratorio no habilitan por sí solos una publicación oficial ni entregas futuras. Nunca fusionar `develop` completo ni transferir estudios ajenos.

1. **Texto:** preparar un paquete `soloTexto: true` con las secciones aprobadas, no vacías, sin duplicados; los títulos deben corresponder a los roles presentes. Usar `imagenes: []` y `rve: []`, sin lote ni ZIP. No exigir un devocional ni crear texto, miniaturas o RVE de relleno.
2. **Visual posterior:** preparar un paquete independiente `soloVisual: true`, sin `textos`, para un estudio ya publicado. Recuperar únicamente el lote sellado. Incorporar banner, miniaturas para tarjetas existentes y/o RVE autorizados. El diff de contenido contiene solo el descriptor del estudio y los nuevos WebP; no edita Markdown, manifiestos editoriales, índices ni divisiones.
3. **Candidato:** partir del SHA vigente de `main` en un checkout limpio y usar `node scripts/preparar-publicacion.mjs /ruta/paquete.json BASE_SHA`. El comando integra el paquete sin publicar, valida huellas y rechaza archivos fuera de alcance. Para visual o integral, el lote exacto se puede colocar como archivos no rastreados antes del comando; retirarlo antes de confirmar. Se admiten también los paquetes integrales históricos.
4. **Validación:** revisar el diff, ejecutar `npm run check`, `npm test` y `npm run build`. Si se usa el disparador de `develop`, añadir una solicitud nueva en `docs/produccion/publicaciones/` con `id`, `destino: "main"`, `aprobado: true` y, cuando el nombre difiera del ID, `solicitud` para el paquete en `docs/produccion/solicitudes/`. El workflow crea una rama candidata, nunca escribe en `main`.
5. **Despliegue:** con autorización explícita, si `main` no avanzó, aplicar solo el candidato revisado sin forzar. Si avanzó, reconstruir sobre la base nueva. Confirmar GitHub Pages y abrir cada sección en la URL oficial, sin `/pruebas`. Registrar commit, ejecución y SHA-256 de los originales.
