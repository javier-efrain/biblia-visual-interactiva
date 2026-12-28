# Visita de los magos de Oriente

- Estudio en cronología BVI: 16. ID estable: `visita-magos-oriente`. Editorial/visual 3.0, esquema 2.3. Rama develop.
- Pasajes declarados: MAT 2:1–12.
- Entrega definitiva desde [Drive](https://drive.google.com/drive/folders/1LQUXdQjsyEfscr9YxrXBbzjGzb1MIIsR), recepción 22/12/2026. Alta exclusivamente textual: contexto, exegesis; sin secciones ausentes ni RVE de relleno. Sin banner o miniaturas nuevas. Originales preservados mediante exportación nativa text/markdown. Investigación independiente en Drive vacía (exportación nativa y lectura confirmadas); no se crea archivo de relleno.
- Navegación de los bloques de Contexto y Exégesis confirmada en revisión estática.

## Procedencia y sellos

| Rol | Original Drive | Revisión | Bytes | SHA-256 | Estado |
|---|---|---:|---:|---|---|
| INVESTIGACION | [01_investigacion_profunda_independiente_visita_magos_oriente_mateo_2_1_12_v1.1.md](https://docs.google.com/document/d/19K-3xmW7H_6LPmNWiwetUUpThvMwidcOQm-je0pS84k/edit) | 1 | 0 | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` | vacío en Drive; no archivado |
| contexto | [02_contexto_visita_magos_oriente_mateo_2_1_12.md](https://docs.google.com/document/d/1n_idVr8dzwyAMK3OZLDCDlgy4iznaKhgWGYH9WxQies/edit) | 25 | 3947 | `1c463b3aef6bd4ab3cd2ce7bd5de7e32186af1691b91980ba506e8aebd2f3a5f` | Archivado íntegro |
| exegesis | [03_exegesis_visita_magos_oriente_mateo_2_1_12.md](https://docs.google.com/document/d/1CTI6oVIdIgjRVgza3sK59P6lR09P4UrkAIcFSVwGBl8/edit) | 1 | 7296 | `5ca78035c87323f0314706ea196f3a5e636d2245da0f8f6771e49ad01458f814` | Archivado íntegro |

## Evidencia de integración

- Lote `estudios-16-a-22-textos-20261222`: solicitud `44b28c5acec5a7b2ca39c9b9c945f8802077c3ba`; [BVI lotes seguros 51052220407](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51052220407); candidato promocionado a develop `97bc7f137bac27f80e3d6f6b8c2a42c22984708a` (5 estudios, 13 textos, sin nuevos visuales). Logs verifican check 0 errores/advertencias, 30 pruebas editoriales y 4 Vitest aprobadas, npm 0 vulnerabilidades y build exitoso.
- Readback directo de los originales y descriptor: cada Markdown coincide exactamente con la exportación aprovada; sellos y revisiones cotejados. Despliegue inicial [51052381043](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51052381043); compilación correcta, publicación solicitada. El ajuste de presentación y archivo de investigaciones se agrupan en un commit posterior con nuevo despliegue y prueba de regresión.
- Pendiente revisión funcional del usuario en laboratorio y autorización explícita de publicación oficial. main no modificado.

## Entrega visual incremental — 26/12/2026

- Recursos aprobados: cuatro RVE y banner panorámico 2172 × 724 (3:1), título integrado y `bannerConTitulo:true`, imagen de ancho completo. No se agregan miniaturas ni textos. PNG maestros conservados; WebP calidad 95.
- Transferencia `magos-oriente`, commit `573d135537d370a9e12a39f21e0cd49aaf57cec1`; manifiesto y blobs cotejados con el ZIP local aprobado.
- Lote `visita-magos-oriente-visual-20261226`, solicitud `551b57e6844393313a947255661ddcef0aaeed38`, [integración 51975038829](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51975038829), candidato promovido a develop `11ba14dd836ccd822f3c38e49b7254ec1e316a4f`. Diff limitado al descriptor y cinco imágenes; blobs recuperados coinciden con los de transferencia, sellos originales de contexto y exégesis intactos.
- [Despliegue 51975150649](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51975150649): build y deploy exitosos. En laboratorio: Svelte 0 errores/0 advertencias; 31 pruebas Node + 5 Vitest, ninguna fallida; npm 0 vulnerabilidades. Vite informa chunks >500 kB y Actions reporta deprecaciones de dependencias/acciones; no impiden compilación. `main` no modificado.

| Rol | Bytes | SHA-256 | Estado |
|---|---:|---|---|
| rve-01 | 759874 | `e4ea431ee372fa28bf83fd8c302ac895353e50b5494576b526d5c7338879fcd7` | Integrado y verificado |
| rve-02 | 545282 | `203e410ddd94b6f230a349978b44c759af2c9d99d83c97888679ac505061b8bb` | Integrado y verificado |
| rve-03 | 500260 | `dde62484833e49fb316a804b0d8debca328f0243173f9be022681470d5d842fe` | Integrado y verificado |
| rve-04 | 564606 | `305620c0f99f0d2eae51e7e949a35a18e19bdb3b9f5eab92ac2686e24e032a60` | Integrado y verificado |
| banner | 516952 | `d42cbf958cb4d95d2bf0d13728cd2763220dd0da3414760bd7c132a65ab342a8` | Integrado y verificado |

- Observación editorial: el RVE 04 muestra un pesebre en la síntesis inferior, aunque Mateo 2:11 describe una casa; se conserva la versión aprobada por el usuario. La comprobación de legibilidad y comportamiento desde el dispositivo del usuario queda pendiente.
- Siguiente paso: revisión funcional en `/pruebas` (banner sin título HTML duplicado, cuatro RVE y visu­alización móvil). Publicación oficial solo con autorización explícita.

## Alta de Enseñanza — 27/12/2026

- Entrega corregida y autorizada por Javier: [04_ensenanza_visita_magos_oriente_mateo_2_1_12](https://docs.google.com/document/d/1U1biVJWWYzCDO0soViYcKmSIz_5fWvjuINOuYHzEr-Q), revisión Docs `AIABs59D6IM0rEke_FUnV26xyzRM9RD5i4n7og5gNeXqmBRGnS7eQPqgw6EljLyA6YcWBhlwIJqwwXOcA1Gk7g`, exportación nativa Markdown, 2974 bytes, SHA-256 `20b87de93bd14c7537ecd5a441b895607b2a6de78b2e04805591d0912495cb8e`. El contenido anterior de la tentación de Jesús no fue integrado. Original completo sin reescrituras, incluye el devocional interno como parte de Enseñanza, sin tarjeta devocional separada.
- Alta de una sola sección nueva sobre descriptor existente `visita-magos-oriente`, Mateo 2:1–12. Título «Enseñanza»; navegación desactivada conforme al patrón de Enseñanza ya validado. Se conservan Contexto, Exégesis, cuatro RVE, banner, divisiones, sellos y todos los demás estudios. Candidato de laboratorio sujeto a verificación automatizada; publicación oficial no autorizada todavía.
