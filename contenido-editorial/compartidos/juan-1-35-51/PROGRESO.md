# PROGRESO — Los primeros discípulos de Jesús

- ID estable: `juan-1-35-51`; Juan 1:35–51; cronología BVI 14–15, etapa 2C.
- Fecha de recepción: 29/12/2026. Entrega editorial externa definitiva: https://drive.google.com/drive/folders/1EPvw7g_FITm5x14sQhwt6jJTUjwXCm71
- Alcance: reemplazo integral textual solicitado por el usuario; tres roles activos y una investigación separada. El devocional está contenido en Enseñanza. No se fusiona el estudio con los relatos sinópticos.
- Duplicados Drive: cotejo exacto de párrafos y texto de dos exégesis; conservada la copia con formato más completo (10I9Wm3FdpnyGMy4qQlBJrRSWgUkHzLe3jVCsVbf_dg4), movida la copia redundante (1r1O9FhK6VhhJFBkMXWv9mu1aR5sMNo1HYq5qRrlTvoA) a la carpeta borrar. Los dos documentos de base mateana no son duplicados y se conservan en Drive sin integrar en esta entrega.
- Base develop: `08fe68ea2313c815a17d9d242474130bb3237023`. Permanece recuperable la versión anterior por historial Git. Reemplazo íntegro en candidato aislado porque el actualizador textual parcial no elimina roles ni RVE.
- Visuales: se retiran del conjunto activo cuatro RVE anteriores, banner y miniaturas anteriores; nuevo lote visual pendiente de planificación, aprobación y transferencia. No hay recursos visuales nuevos simulados.
- Se preserva división JHN 1:35–51 y rutas; sin cambios en main.

## Orígenes y sellos SHA-256 (Markdown exportado íntegro)

| Archivo | Documento Drive | SHA-256 |
|---|---|---|
| contexto.md | https://docs.google.com/document/d/14C7Myw-O-_4a-W_uFXA3nNafMKGdeUZekHo9DMI8ysE/edit?usp=drivesdk | `95caa79e64b23c9c153a354444436ea7bf07ba86a84ba3775de92ce46d7488d2` |
| exegesis.md | https://docs.google.com/document/d/10I9Wm3FdpnyGMy4qQlBJrRSWgUkHzLe3jVCsVbf_dg4/edit?usp=drivesdk | `9ff38c58f5f680eac334728e28e37b696d0f36b5847d188026c8a0a0dae70dd9` |
| ensenanza.md | https://docs.google.com/document/d/1te3ihIKbdnuBYAwtAMuQ_9TvBtXokwF8U4gqkaQ0te4/edit?usp=drivesdk | `a4b02d63940180b563324bfa119c570e74e6713ccf5b4f85e861edeb2d6c130b` |
| INVESTIGACION.md | https://docs.google.com/document/d/1By-Bn8mJuFzT-mUn7yXjzTLykFsgK_Za4KSi5xbqiJ0/edit?usp=drivesdk | `153b99b85fb38b94a14c6b2e6a1fce338b85ae6aa60ceae5d10195823a3c3897` |

## Validación previa

Regeneración íntegra de índices mediante `scripts/editorial.mjs` con los 31 manifiestos recuperados y archivos cotejados por Git blob SHA. El índice de originales históricos y las divisiones permanecen idénticos; revisión generada contiene exactamente tres roles de Juan 1:35–51. Cuatro apartados válidos en Contexto y cuatro en Exégesis, Enseñanza continua. CI del candidato, promoción y despliegue confirmados; pendiente únicamente revisión funcional por el usuario. Publicación oficial no autorizada.

## Integración y despliegue comprobados — 29/12/2026

- PR #17: https://github.com/javier-efrain/biblia-visual-interactiva/pull/17
- Candidato: `d6175336cae3f727fe83a3ad89560830bedbbc22`; ejecución [52505157143](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52505157143) exitosa: check (0 errores y 0 advertencias Svelte), test y build.
- Promovido de forma selectiva a develop en `dc178939d5f9d2b89279cbca90d5d3ba4388f017`; [despliegue 52505345639](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52505345639) completado con build y deploy exitosos.
- Lectura posterior de los tres originales, investigación, manifiesto, descriptor e índice generado: coincidencia exacta. Directorio visual anterior ausente de develop; versión previa recuperable en `08fe68ea2313c815a17d9d242474130bb3237023`.
- Main comprobado sin cambios: `903a89c91afa1fe9e4efe3573df42a7fba339212`.
- Siguiente: usuario revisa el estudio en laboratorio; planificación y aprobación individual de RVE nuevos y banner. No publicar el reemplazo en main sin autorización explícita.

## Integración visual y despliegue comprobados — 29/12/2026

- Lote aprobado: `primeros-discipulos-de-jesus`; carga `7d63a7e68c51b40a8379a179716a56a3f2df16e6`. 6 RVE y banner opción C (2172 × 724; 3:1), título y referencia incrustados, `bannerConTitulo:true`. Sin miniaturas editoriales nuevas.
- Solicitud de lote `8f0f0a36c4533fb9768288e2671e478a19fd1473`, [ejecución 52521606980](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52521606980) exitosa. Promoción selectiva develop: `8ea1aac2dc6c2b4cb9bcb116bb3827b4785557a3`. Diff: descriptor y siete WebP; originales, investigación y manifiesto idénticos. 0 errores y 0 advertencias Svelte, 33 pruebas Node y 6 Vitest aprobadas, build correcto. Avisos de tamaño de chunk de Vite y deprecaciones de herramientas, no errores.
- [Despliegue 52521749763](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52521749763): build y deploy completados. Main sin cambios: `903a89c91afa1fe9e4efe3573df42a7fba339212`. Pendiente revisión funcional del usuario; no se autoriza main todavía.
- PNG maestros respaldados y cotejados en https://drive.google.com/drive/folders/1b_Ie8rKvzCvuV7NhZZxpGcX6uKf8kfel ; investigaciones individuales en https://drive.google.com/drive/folders/1r79TKQiDaQqhBHGXKBTz8mShjG0LXTgc . Sin generar duplicados. Sellos WebP 95 cotejados con manifiesto de transferencia y blobs publicados en develop:

| Rol | Bytes | SHA-256 |
|---|---:|---|
| rve-01 | 564396 | `71270db281b97b2a64ef23fe707c3fc0eca044e8b84b7b0b9385626fdeabe434` |
| rve-02 | 726616 | `4669b6fefac9b625d7eb306cbd8fda3e03f860d09a90e88f3558d898e22ff8e9` |
| rve-03 | 582982 | `3e3f233de370e99cb8237941344795dda29212859918cdf1c3ab430e7cffc516` |
| rve-04 | 695258 | `1a48962086d165d14faff9710020a3f83a54a70668b7f2cc9ba349f36de70d4d` |
| rve-05 | 815906 | `af4f234da3958979b3a73bab9e59c0306cb4883559d74e27da774bfa507e5584` |
| rve-06 | 568696 | `b47903c119c5fa7766b5e16cf94ca4b9497046d4f95963b4ce06696b79ca4ddf` |
| banner | 551242 | `7cbd2d5761586ca0e2cfef608ec3528179e79251c8a683b41d62b835300dda8b` |
