# Niñez en el templo y vida oculta en Nazaret

- Estudio en cronología BVI: 20–22. ID estable: `ninez-templo-vida-oculta-nazaret`. Editorial/visual 3.0, esquema 2.3. Rama develop.
- Pasajes declarados: LUK 2:40–52.
- Entrega definitiva desde [Drive](https://drive.google.com/drive/folders/10AmrCGzRLB-Mvs-UPnEdPXDxrGbLlnlS), recepción 22/12/2026. Alta exclusivamente textual: contexto, exegesis, ensenanza; sin secciones ausentes ni RVE de relleno. Sin banner o miniaturas nuevas. Originales preservados mediante exportación nativa text/markdown. Investigación independiente exportada y archivada en `INVESTIGACION.md`, fuera del manifiesto visible.
- Navegación de los bloques de Contexto y Exégesis confirmada en revisión estática.

## Procedencia y sellos

| Rol | Original Drive | Revisión | Bytes | SHA-256 | Estado |
|---|---|---:|---:|---|---|
| INVESTIGACION | [01_investigacion_profunda_independiente_ninez_templo_vida_oculta_nazaret_lucas_2_40_52_v1.1.md](https://docs.google.com/document/d/1Pf_xQso4bfsqQtZZcJMXigUKOMxm7R51o3Nfb0M-Ljo/edit) | 62 | 9961 | `4b9de0800f7bf821a10dbd5763fba00b02c9ae8e52496c88f2b6846d6bb1cd14` | Archivado íntegro |
| contexto | [02_contexto_ninez_templo_vida_oculta_nazaret_lucas_2_40_52.md](https://docs.google.com/document/d/1TBjlVBOqMqz-tyGNe_KfgG4s5cUSYS2n-saIC6hdarI/edit) | 30 | 4643 | `9714533f5883ba01d0c6fe3dc0cbabec2d1eac37024bde77a6d887a54bd57758` | Archivado íntegro |
| exegesis | [03_exegesis_ninez_templo_vida_oculta_nazaret_lucas_2_40_52.md](https://docs.google.com/document/d/1_G9C9sawCnhnEsBBn7msMS3Sy7YGJTHm7rwEOf0wa0g/edit) | 27 | 5934 | `a5de45caf4999aa20d4d5ad2045e8991decae5d7ec3cebb641e63fae78ecd564` | Archivado íntegro |
| ensenanza | [04_ensenanza_ninez_templo_vida_oculta_nazaret_lucas_2_40_52.md](https://docs.google.com/document/d/11Tlg92L2cnVFOKZjm36T8EbqKFYnGNDyyJ0e37FMz7g/edit) | 28 | 6672 | `79c275e97f31336510620e1ecb15bf8d58c2f620a624b134d352a922b5876660` | Archivado íntegro |

## Evidencia de integración

- Lote `estudios-16-a-22-textos-20261222`: solicitud `44b28c5acec5a7b2ca39c9b9c945f8802077c3ba`; [BVI lotes seguros 51052220407](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51052220407); candidato promocionado a develop `97bc7f137bac27f80e3d6f6b8c2a42c22984708a` (5 estudios, 13 textos, sin nuevos visuales). Logs verifican check 0 errores/advertencias, 30 pruebas editoriales y 4 Vitest aprobadas, npm 0 vulnerabilidades y build exitoso.
- Readback directo de los originales y descriptor: cada Markdown coincide exactamente con la exportación aprovada; sellos y revisiones cotejados. Despliegue inicial [51052381043](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51052381043); compilación correcta, publicación solicitada. El ajuste de presentación y archivo de investigaciones se agrupan en un commit posterior con nuevo despliegue y prueba de regresión.
- Pendiente revisión funcional del usuario en laboratorio y autorización explícita de publicación oficial. main no modificado.

## Integración visual — 27/12/2026

- Modalidad `soloVisual:true`; 6 RVE y banner con título incrustado (2172 × 724, 3:1). WebP 95, originales PNG conservados y aprobados; [producción visual en Drive](https://drive.google.com/drive/folders/1OfjSqrS8y5XlHi_lqoWOzxGo_w5yaYPT). RVE 05: versión A. El paquete ZIP de siete imágenes fue aprobado por el usuario.
- Lote `ninez-templo`, commit de carga `d2ab75ef6b97c98ea99c7c04b3cc60ad267390fd`. Se descargaron los siete blobs de la carga y se recalcularon los SHA-256; coincidencia 7/7 con ZIP autorizado. Se comprobó que los siete blobs finales de develop son idénticos byte a byte.
- Solicitud `ninez-templo-vida-oculta-nazaret-visual-20261227` (commit `0d505ebd347715b6de2d31294ad21619d700cfcd`), [recepción 52150795281](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52150795281), artefacto `17992211863` con digest registrado `sha256:ed733178af77f32fa4fc03f753fd869783207985a8a64b66b7a89f3cc33c46a6` (coincidente con logs, no recalculado independientemente sobre el ZIP del artefacto).
- Promoción `3731041f4ff8b92ed2f4c484e2cde18a476ebec5`, [ejecución 52150950551](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52150950551). Commit de integración `5c4d7d9ea0379a4f2f880c2e55febe4c25a3beec`: exclusivamente descriptor y siete WebP. Originales editoriales, manifiesto, divisiones e índices intactos. Exégesis y RVE en carrusel luego de Lucas 2:46; no se agregan miniaturas ni devocional. Banner con título integrado: `bannerConTitulo:true`.
- Check de Svelte: 0 errores, 0 advertencias; 31 pruebas editoriales y 5 Vitest exitosas; build correcto y npm 0 vulnerabilidades en develop. El build de la rama main mostró 2 vulnerabilidades (1 baja y 1 crítica) preexistentes respecto del cambio visual; se registra para revisión independiente. Advertencias no bloqueantes de tamaño de chunk y deprecaciones de Actions/Node.
- [Despliegue 52151029886](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52151029886) completado correctamente (build y deploy); GitHub Pages reportó éxito para el commit integrado. Prueba funcional en móvil y apertura de recursos por el usuario aún pendientes. No se publicó este estudio visual a main.

| Rol | Bytes | SHA-256 comprobado |
|---|---:|---|
| rve-01 | 813994 | `a8101f53f47bc3f8f4767f38c43be659c4a9eb834248cac9f5a682cc40106529` |
| rve-02 | 519540 | `06af43db64b7720dd917e172744d7ae183f6e9cf9de3df9f33585ad0cff940b7` |
| rve-03 | 557430 | `f964db91d37047b9923b07e80a979dec3afd1f5b596479757d856109ccadec51` |
| rve-04 | 568638 | `4f986bd67c35548260c1c65de3c12b62ebd44939c5afe1bd8aa258b5cda6f0cf` |
| rve-05 | 721238 | `94ff92254398321a1d92581cc2173b8b96c41917640d7f3598f9b5a5d274fb10` |
| rve-06 | 583670 | `c702552279519ea70b9abf08769ebe77780f4d1d14a0ca7e2af18fae3c7b048d` |
| banner | 401696 | `8b92c5d60da94ce19ace455bc5773440e6eef62e5d7bcf250f0bc321f1327253` |

Siguiente paso: revisión funcional del laboratorio por el usuario y, únicamente tras autorización expresa, promoción selectiva a la versión oficial.
