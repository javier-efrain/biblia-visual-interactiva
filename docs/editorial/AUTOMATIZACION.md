# Integración automatizada — piloto evangelios
Preparar cuatro Markdown aprobados en contenido-editorial/compartidos/ID y PNG en static/images/estudios/ID (banner, contexto, exegesis, ensenanza, devocional, rve-01...).
Paquete JSON: {"id":"ejemplo","title":"Título","aprobado":true,"titulos":{"contexto":"...","exegesis":"...","ensenanza":"...","devocional":"..."},"pasajes":[{"book":"MRK","chapter":4,"startVerse":1,"endVerse":9}],"rve":[{"title":"...","description":"...","reference":"..."}]}
Ejecutar npm run estudio:integrar -- paquete.json para simular; agregar --aplicar para generar descriptor, divisiones, sellos e índices. No sobrescribe estudios aprobados ni divisiones incompatibles. Ejecutar optimización, check, test y build antes de publicar. La aprobación debe ser real; el campo aprobado no reemplaza revisión humana. Piloto limitado a los cuatro evangelios. No automatiza todavía carga de imágenes ni promoción entre ramas.

## Transferencia de PNG de ChatGPT a GitHub — validación 2026-12-01

Prueba realizada mediante ChatGPT Work: PNG original «Barca pesquera bajo rayos dorados.png», guardado como `docs/pruebas-transferencia/barca-pesquera-bajo-rayos-dorados.png` exclusivamente en la rama `infra/produccion-bvi`, commit `f8c8cc8205c564df96fa8986f888918662945e2f`. El usuario aportó verificación de 3.103.361 bytes y SHA-256 `f2255ad9c07a2ec627ff2e8b515d2b19c3c091765223addc5fb38b7f8c42622b` iguales en origen y copia recuperada. El commit y la ruta fueron comprobados mediante el conector GitHub; el conector no entregó los bytes completos para repetir aquí el SHA-256 independientemente.

### Procedimiento reutilizable

1. Producir y aprobar visualmente todos los recursos conforme al manual visual 3.0. Conservar cada PNG original sin recomprimir.
2. En ChatGPT Work, transferir los archivos originales a `static/images/estudios/<id-estudio>/` **en rama de trabajo**, renombrados `banner.png`, `contexto.png`, `exegesis.png`, `ensenanza.png`, `devocional.png`, `rve-01.png` ... `rve-NN.png`. No modificar `main` ni `develop` sin autorización. Una prueba aislada debe ir en `docs/pruebas-transferencia/` para evitar publicación accidental.
3. Verificar por cada archivo nombre, ruta, tamaño exacto, SHA-256 original y SHA-256 descargado de GitHub; registrar resultados. No declarar «verificado» solo porque existe el archivo o coincide el SHA Git blob (no equivale a SHA-256).
4. Cotejar número y orden de RVE y todas las miniaturas con el manifiesto del estudio; detectar archivos faltantes y nombres duplicados. Un fallo bloquea integración.
5. Ejecutar `npm run estudio:integrar -- paquete.json` en simulación; si aprueba, `npm run estudio:integrar -- paquete.json --aplicar`. Generar WebP, correr `npm run check`, `npm test`, `npm run build`; revisar el laboratorio antes de publicar.
6. Solicitar autorización expresa para publicar; promoción selectiva entre ramas, sin pruebas ni recursos experimentales visibles en la versión oficial.

### Alcance validado y pendiente

- **Confirmado:** transferencia íntegra de un PNG real de 3,1 MB desde ChatGPT Work a una rama GitHub, con SHA-256 y tamaño iguales según informe verificado del ensayo; presencia del commit constatada.
- **Por probar:** envío de 9+ PNG originales en una sola operación, nombres estándar y detección de errores, vinculación al motor de integración y ejecución automatizada de CI/despliegue.
- La transferencia no constituye por sí misma aprobación editorial/visual ni autorización de publicación.
