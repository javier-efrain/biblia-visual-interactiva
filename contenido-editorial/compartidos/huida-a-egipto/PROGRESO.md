# Huida de José, María y Jesús a Egipto

- Estudio en cronología BVI: 17. ID estable: `huida-a-egipto`. Editorial/visual 3.0, esquema 2.3. Rama develop.
- Pasajes declarados: MAT 2:13–15.
- Entrega definitiva desde [Drive](https://drive.google.com/drive/folders/1MURfiPkfBqTGm2Zry9TdgJGLSm0p6UXu), recepción 22/12/2026. Alta exclusivamente textual: contexto, exegesis, ensenanza; sin secciones ausentes ni RVE de relleno. Sin banner o miniaturas nuevas. Originales preservados mediante exportación nativa text/markdown. Investigación independiente exportada y archivada en `INVESTIGACION.md`, fuera del manifiesto visible.
- Se normaliza únicamente la presentación de encabezados H3/H2 exportados y se comprueba la navegación 4/3 bloques; sin alterar los Markdown ni sus sellos.

## Procedencia y sellos

| Rol | Original Drive | Revisión | Bytes | SHA-256 | Estado |
|---|---|---:|---:|---|---|
| INVESTIGACION | [01_investigacion_profunda_independiente_huida_a_egipto_mateo_2_13_15_v1.1.md](https://docs.google.com/document/d/1PksNXaY7qVviEx9bgnXV3lwv6Wr4vBqIN5rBo42BCw8/edit) | 59 | 8402 | `9adac21922de045d71a49b4fd8ec5deabe239ed96081fb4e714c59eb6ac1f720` | Archivado íntegro |
| contexto | [02_contexto_huida_a_egipto_mateo_2_13_15.md](https://docs.google.com/document/d/1IFVIoCxqCAienvNBD36pyDMAEyski9M30TG1R9d5ZQU/edit) | 30 | 5185 | `dd769805ebe167733647153377b2ca29d2393c0c6c173fb95670e86aa7baa54c` | Archivado íntegro |
| exegesis | [03_exegesis_huida_a_egipto_mateo_2_13_15.md](https://docs.google.com/document/d/1-lEH7lIvMAEcIJdlsVYDh3frq2WgbEJFXhvLf0dS4QA/edit) | 48 | 7449 | `990fe8159bd68ce005ebf4d433808ce42b7f4647d1819aefe22f546077d89700` | Archivado íntegro |
| ensenanza | [04_ensenanza_huida_a_egipto_mateo_2_13_15.md](https://docs.google.com/document/d/1STMe6HBfIPEGicguZHBcVoJTRWOhQ4WKWlG6ik5imYQ/edit) | 26 | 5809 | `e9fb472e8be9498c2690cb6deec0721a080c21082b3bf29b1847440d0c641abe` | Archivado íntegro |

## Evidencia de integración

- Lote `estudios-16-a-22-textos-20261222`: solicitud `44b28c5acec5a7b2ca39c9b9c945f8802077c3ba`; [BVI lotes seguros 51052220407](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51052220407); candidato promocionado a develop `97bc7f137bac27f80e3d6f6b8c2a42c22984708a` (5 estudios, 13 textos, sin nuevos visuales). Logs verifican check 0 errores/advertencias, 30 pruebas editoriales y 4 Vitest aprobadas, npm 0 vulnerabilidades y build exitoso.
- Readback directo de los originales y descriptor: cada Markdown coincide exactamente con la exportación aprovada; sellos y revisiones cotejados. Despliegue inicial [51052381043](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51052381043); compilación correcta, publicación solicitada. El ajuste de presentación y archivo de investigaciones se agrupan en un commit posterior con nuevo despliegue y prueba de regresión.
- Pendiente revisión funcional del usuario en laboratorio y autorización explícita de publicación oficial. main no modificado.

## Entrega visual incremental — 26/12/2026

- Aprobados: RVE 01 La huida a Egipto; RVE 02 ¿Por qué Egipto era un refugio?; RVE 03 De Egipto llamé a mi Hijo; banner panorámico 2172 × 724 (3:1), título incorporado, opción `bannerConTitulo:true`. No se incorporan miniaturas ni roles de texto adicionales. Los RVE conservan 1536 × 1024; WebP calidad 95.
- Nuevo procedimiento de archivo: [producción visual en Drive](https://drive.google.com/drive/folders/1kfZy7r6b1L5_Mdcqwr857EAf-urRnhPq), [Manual de archivo visual BVI 1.0](https://docs.google.com/document/d/1lWKHHtbEIwr0uuqU83cqM20jzL6H6sD-/edit), [manifiesto de integridad WebP 95](https://drive.google.com/file/d/1fm3zr5pxjZPKx221JZ2-43XhSlAOEeKp/view). Expedientes de investigación, planificación, prompts exactos, PNG originales verificados por SHA-256 en Drive y sellos de derivados. ZIP plano: `huida-a-egipto-rve-banner-webp95.zip`, 2 376 161 bytes, SHA-256 `cfd0e0548b79bb2c89d31ab32e04e96763f7234ba74f018e0c5d58ed1131bdff`.
- Transferencia `huida-egipto`, commit `67f8688691620db394f6481fba913a8322d10b63`; manifiesto en `infra/produccion-bvi`; bytes y SHA-256 coincidentes con los WebP locales, blobs remotos cotejados con Git SHA de esos mismos archivos.
- Lote `huida-a-egipto-visual-20261226`, solicitud `4dae3ded19e5dea8bf5e44e609cc5b506a6b85d1`; [integración 51990742501](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51990742501), candidato promovido a develop `1df48e3bfefef82d2398e74a6b1b211481ce700d`. Diff exacto: descriptor del estudio y cuatro nuevos WebP; blobs de destino coincidentes con la transferencia. Contexto, exégesis, enseñanza y formato23.json preservados, blobs antes/después idénticos; no se modificó la investigación independiente. Banner declarado con título incorporado.
- [Despliegue 51990846325](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51990846325): build y deploy exitosos; Pages reportó éxito para `1df48e3bfefef82d2398e74a6b1b211481ce700d` y logs de empaquetado muestran los cuatro archivos bajo `/pruebas/images/estudios/huida-a-egipto/`. En laboratorio: Svelte 0 errores/0 advertencias, npm 0 vulnerabilidades, 31 pruebas Node y 5 Vitest aprobadas, 0 fallos. Vite informa chunks >500 kB; Actions/dependencias informan deprecaciones no bloqueantes. `main` permanece en `bbf0e8ed21ef4a2d0f566fe140ee904f7e2e3af2`.

| Rol | Bytes | SHA-256 | Archivo de conservación | Estado |
|---|---:|---|---|---|
| rve-01 | 698206 | `4c96df541d24b247a0df773f16e3456ad027f516a514e8b26c8b2d58406e73c3` | [Expediente y PNG maestro](https://drive.google.com/drive/folders/1SLSVHVAp4W7-8aNm911FsqGh5m2Evt53) | Integrado y verificado |
| rve-02 | 666404 | `f87961ab83796a3c979f27932cc2ba74e5709773b2b822e681706288ca408195` | [Expediente y PNG maestro](https://drive.google.com/drive/folders/1aqeGV4gIQBG1rdEJJVecjnzyrSA-nrI9) | Integrado y verificado |
| rve-03 | 561952 | `ca775c75d3ac5ab2eeea240cd4a8884ddaf800a71827e971c386eed503e7f60d` | [Expediente y PNG maestro](https://drive.google.com/drive/folders/1Tfh64EyrT8j-WZoGmt-7bMkj_NhCZnnF) | Integrado y verificado |
| banner | 448450 | `22e2586668de0f1d255ba519a71a33d31b038c7970f485ed093cb49f3d8b89cd` | [Expediente y PNG maestro](https://drive.google.com/drive/folders/1HRMEYNfoDD1uxALZzXLeaA-KjdK4rih-) | Integrado y verificado |

- Pendiente comprobación funcional de usuario en laboratorio (legibilidad móvil, apertura de RVE, banner a ancho completo sin título HTML duplicado). No se ha autorizado publicación oficial; se prevé un lote conjunto de los estudios 16 y 17 tras confirmación funcional y autorización expresa.
