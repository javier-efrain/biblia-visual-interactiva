# Manual técnico BVI — esquema 2.3

Estándar editorial y visual 3.0 independiente del esquema técnico. SvelteKit, TypeScript, CSS, GitHub Pages. main oficial, develop laboratorio /pruebas.

## Integración
Inspeccionar ejemplos vigentes antes de modificar. Originales en contenido-editorial; formato23.json con identificadores únicos, archivo, estado, SHA-256, navegación y tablas. Generar índices con npm run editorial:generar. Estudios compartidos en src/lib/data/estudios-compartidos y divisiones por capítulo; enlazar todos los paralelos. Verificar que tarjetas referencien editorialId o mecanismo existente. Conservar introducción, fuentes y citas multilínea. No alterar originales para corregir presentación.

## Imágenes
Crear carpeta bajo static/images/estudios/<id>, verificar nombres y blobs de PNG. Para estudios nuevos, convertir todos los recursos a WebP 95 antes de transferir; conservar PNG maestros. El optimizador mantiene compatibilidad con estudios anteriores. Comprobar rutas en ambos base paths y no afirmar integridad binaria sin leer archivos.

## Validación y publicación
npm ci; npm run editorial:generar; npm run check; npm test; npm run build. Revisar logs y resultados reales. Comparar archivos de main y develop directamente cuando el historial diverja; preservar cambios oficiales. Preparar candidato sobre main con cambios selectivos, excluir demostraciones y pruebas visibles, comprobar índices y CI antes de promover. No force push. Workflow deploy.yml construye ambas ramas y publica laboratorio bajo /pruebas. Confirmar despliegue y prueba de accesos. Registrar commit, ejecución, pendientes y autorización. Si no hay acceso a logs, pedir enlace de ejecución y no certificar éxito.

## Producción automatizada (1/12/2026)
Consultar PAQUETE-PRODUCCION.md y PROMOCION-SEGURA.md. Preparar PNG maestros y Markdown sellados con npm run estudio:preparar -- metadatos.json originales/ salida-nueva/. Revisar WebP derivados, transferir ZIP mediante https://javier-efrain.github.io/bvi-produccion/ a infra/produccion-bvi y verificar tamaño y SHA-256. Recuperar lote y manifiesto en checkout aislado; npm run estudio:recibir -- paquete.json simula, --aplicar integra. Crear candidato desde SHA exacto del destino, verificar diff con scripts/verificar-promocion.mjs, regenerar índices y ejecutar check/test/build. No fusionar rama experimental. Si cambia destino, reconstruir. Autorización explícita para main. La transferencia conserva paso manual; primera publicación real pendiente. No certificar despliegue sin evidencia.
