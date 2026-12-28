# Auditoría y progreso del cierre oficial — 27/12/2026

Autorización expresa del usuario tras probar el laboratorio: publicar todas las entregas aprobadas pendientes. Se comprobaron los descriptores y manifiestos de la cronología, sin fusionar develop ni transferir pruebas experimentales.

## Promoción selectiva

- Base oficial `e22c4a8b11cadc4dbdbd6fb64be57d093c89d7e3`; origen laboratorio `21e4d812801ceaf72d470d0e8f76b2f4a14c540d`; transferencia `5198ecf70c0d4cb726487e78ab13ed2c2a938d7d`.
- Dos lotes de máximo cinco IDs: lote 1 (5 estudios, 23 WebP y alta de Enseñanza; 31 archivos) candidato `7f15db4258baf764e45dbcef750d4449074b8621`; lote 2 (1 estudio nuevo, 8 WebP, 3 textos y reemplazo de estudio histórico; 48 archivos) candidato `903a89c91afa1fe9e4efe3573df42a7fba339212`. Segundo candidato descendiente directo del primero; ambos reconstruidos y probados individualmente. Avance fast-forward único de main al segundo candidato, con SHA de base verificado; 2 commits, un despliegue. El workflow de validación quedó exclusivamente en rama temporal `infra/publicacion-selectiva-20261227-01`.
- Primera [validación 52205714056](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52205714056): primer lote verificó sellos, check, tests y build, pero control de limpieza rechazó los WebP temporales generados por el optimizador. No publicó ni alteró main. Corrección `94aa7f48b1bb669f6bbf756cdeef7aabbb7f4b04` (solo eliminar derivados no rastreados con PNG fuente existente tras validar que los archivos rastreados no cambiaron).
- [Validación final 52205898306](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52205898306) exitosa. Se cotejaron diffs de los dos candidatos por separado (avance de un commit cada uno, sin divergencia), alcance exacto y sellos íntegros. Lote 1: 26 pruebas de scripts + 5 Vitest. Lote 2: 27 pruebas de scripts + 5 Vitest. Ambos check 0 errores / 0 advertencias Svelte, build y optimización correctos.
- Confirmación main `903a89c91afa1fe9e4efe3573df42a7fba339212`. Lectura directa de los seis descriptores, seis manifiestos, dieciocho Markdown activos y 31 WebP: todos coinciden por blob con develop. Los 31 WebP (25 RVE, 6 banners) habían sido previamente cotejados con los sellos aprobados y los bytes de transferencia, sin reconversión.
- [Despliegue 52206092457](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52206092457) completado: build y deploy success, checkout oficial `903a89c91afa1fe9e4efe3573df42a7fba339212`, laboratorio `21e4d812801ceaf72d470d0e8f76b2f4a14c540d`; oficial 27+5 pruebas, laboratorio 32+5, ambos Svelte sin errores ni advertencias.
- Exclusiones: RVE 01 descartado de Nacimiento de Jesús en Belén, conservando numeración 02, 03, 04; versiones experimentales de Tempestad calmada, borradores, endemoniado de Capernaum no integrado, archivos de producción y desarrollo no autorizados. No se incorporan investigaciones internas ni workflows temporales. Se preservan los textos y divisiones ajenos.
- Reemplazo Juan: se retiraron los 26 archivos históricos aún existentes en main de Marcos 1:1–8 (16 textos/estado, 5 PNG de banner/miniaturas, 5 RVE activos; RVE 01 antiguo ya ausente), sus tarjetas y entradas históricas. Se conservaron los límites y demás episodios. Las divisiones de Mateo 3, Marcos 1 y Lucas 3 apuntan al mismo estudio sinóptico; se trasladaron únicamente las correcciones asociadas del optimizador y la prueba editorial de regresión.
- Observaciones: npm ci mantiene 2 vulnerabilidades de dependencias preexistentes en main (1 baja y 1 crítica); develop reporta 0. No se alteraron dependencias, pendiente auditoría específica; avisos de chunks grandes y deprecaciones de Node no bloqueantes. No se verificó manualmente la interfaz oficial desde el dispositivo del usuario.

## Evidencia por estudio

### 1. anuncio-angel-jose

- Lote 1; descriptor `c80a07445b23036bcfa3ffd393c5d6531b6d633a` y manifiesto `c23028a97d056e7a16b76f6226d15ecb987a97cd` coincidentes con develop. Los tres originales de texto tienen blob idéntico a develop; Textos ya oficiales conservados.
- Visuales aprobados; SHA-256 recalculados en candidato y comparación de blobs final en main (todos coincidentes):
  - `banner.webp` · 171198 bytes · `64ccf4fbbdd7513cadac81202a0e9b1552146f7d91870dba215001d9f788a2fe`
  - `rve-01.webp` · 581278 bytes · `d4c3af424213a017470260d6bda59016e7f854e4a7f394c28817d7fdc8d1fba6`
  - `rve-02.webp` · 559794 bytes · `64cf7198e8b3d7e39d0cbc5d2b0dbc3481bed05fc175c1afb9b7df6afe9e3009`
  - `rve-03.webp` · 588316 bytes · `fa98c3f1fb7bd051d68baaecbb21924e64fef8af21b2998e9638379a7523cb5a`


### 2. nacimiento-jesus-belen

- Lote 1; descriptor `c6c0f5ce32b1aec9cd409baa51e4bff7b723b9bd` y manifiesto `eda1581042acc70d79bbcbf7b4419068f625be2f` coincidentes con develop. Los tres originales de texto tienen blob idéntico a develop; Textos ya oficiales conservados.
- Visuales aprobados; SHA-256 recalculados en candidato y comparación de blobs final en main (todos coincidentes):
  - `banner.webp` · 368286 bytes · `5513fa89939e0fa9a0935eeb513d37fdc70150e90a12f2d46d5b861259f6a786`
  - `rve-02.webp` · 905042 bytes · `027142eb686ce86187886ec935d7217c5caa93797f5136924882bce1fcb9e900`
  - `rve-03.webp` · 683936 bytes · `1221130147690a1b606488214499433a1ca8f28e02f64c5a4a804dc1d5175dd4`
  - `rve-04.webp` · 592598 bytes · `e1d176957a0ded76c27002d494cec3451e57145d58c3db11e604cfc0ffd49d01`


### 3. matanza-inocentes-belen

- Lote 1; descriptor `4214f9d626cb582789a0f70e8f8cf9f64d1b354b` y manifiesto `9f5fc32cac3fc24e930efaae6b178a8fdba64cd2` coincidentes con develop. Los tres originales de texto tienen blob idéntico a develop; Enseñanza es alta nueva de rol anteriormente ausente.
- Visuales aprobados; SHA-256 recalculados en candidato y comparación de blobs final en main (todos coincidentes):
  - `banner.webp` · 497160 bytes · `2c33b1477f251d2551459837dd5446aae63543b28470230b2a50b168c7347041`
  - `rve-01.webp` · 743452 bytes · `cf90640135bb9b8e4a2b215652cf7804b36a01a0a270d7ea58bc8f136a742852`
  - `rve-02.webp` · 767020 bytes · `b41d75b6e63d7b1d4d03cfc1405c764499a06207dbe0b64ee57097ad5e3622ae`
  - `rve-03.webp` · 705432 bytes · `ab4be60d76249d97080452477c71e522a810cfb5908d2c93d7c09a182c85ff5a`
- Sellos de textos nuevos:
  - `ensenanza.md`: `b50da8f9d0324663e30cff01e82960602a0d9877f25045021faa918103086e7e`


### 4. regreso-egipto-nazaret

- Lote 1; descriptor `b238d5752d93d38f38a69539abe83215325568d0` y manifiesto `d9ddac1377805cfb6655e06598643f77213c3dff` coincidentes con develop. Los tres originales de texto tienen blob idéntico a develop; Textos ya oficiales conservados.
- Visuales aprobados; SHA-256 recalculados en candidato y comparación de blobs final en main (todos coincidentes):
  - `rve-01.webp` · 641034 bytes · `71ef95da3dee481fd292031bfb822baee580604f801e897db43b78f98d9b9f8d`
  - `rve-02.webp` · 657736 bytes · `c2e3a62b5716717b675bd1bb22ffc01cd77c1640febd57d9a9c71277f5249202`
  - `rve-03.webp` · 542692 bytes · `e4e7ae65497d7dea2f2f30a8c76440a7bfcb98ce0108171eded7d260f6c1fd97`
  - `banner.webp` · 573208 bytes · `51db39a63a0076a27d5601b4e7372dbe394901c0c92dbfa8742d2076f15cd8bb`


### 5. ninez-templo-vida-oculta-nazaret

- Lote 1; descriptor `9fa39a06e00bd7668d485b850c66063160433efb` y manifiesto `f0653159530749e45f7988e8c7e7aa2b1ffc09c7` coincidentes con develop. Los tres originales de texto tienen blob idéntico a develop; Textos ya oficiales conservados.
- Visuales aprobados; SHA-256 recalculados en candidato y comparación de blobs final en main (todos coincidentes):
  - `rve-01.webp` · 813994 bytes · `a8101f53f47bc3f8f4767f38c43be659c4a9eb834248cac9f5a682cc40106529`
  - `rve-02.webp` · 519540 bytes · `06af43db64b7720dd917e172744d7ae183f6e9cf9de3df9f33585ad0cff940b7`
  - `rve-03.webp` · 557430 bytes · `f964db91d37047b9923b07e80a979dec3afd1f5b596479757d856109ccadec51`
  - `rve-04.webp` · 568638 bytes · `4f986bd67c35548260c1c65de3c12b62ebd44939c5afe1bd8aa258b5cda6f0cf`
  - `rve-05.webp` · 721238 bytes · `94ff92254398321a1d92581cc2173b8b96c41917640d7f3598f9b5a5d274fb10`
  - `rve-06.webp` · 583670 bytes · `c702552279519ea70b9abf08769ebe77780f4d1d14a0ca7e2af18fae3c7b048d`
  - `banner.webp` · 401696 bytes · `8b92c5d60da94ce19ace455bc5773440e6eef62e5d7bcf250f0bc321f1327253`


### 6. predicacion-juan-bautista

- Lote 2; descriptor `0df5d677ecc4ea5d154bd8c2789fa51baafddbb7` y manifiesto `2a97851ee1b375c479fd745d307722d4f5440e66` coincidentes con develop. Los tres originales de texto tienen blob idéntico a develop; Los tres roles son altas nuevas; no hay devocional independiente.
- Visuales aprobados; SHA-256 recalculados en candidato y comparación de blobs final en main (todos coincidentes):
  - `banner.webp` · 479930 bytes · `e6f4a1cb571ead847e288d6773e3761eddd943cb2e9b4d80fc47f87ebba281b7`
  - `rve-01.webp` · 667058 bytes · `23646d842ff8a582073a448d9ace335fd2a96126235ee1a7eaae2570c2293bb0`
  - `rve-02.webp` · 743510 bytes · `9d90df1b7a0ad107a291c2e2d99d5c62b09a7df0495227515af12103efeebc3c`
  - `rve-03.webp` · 679654 bytes · `d4d9f502e1bddca9fcf0efd0d57bb8b1d60c1a200b914d66056a2d393fceb336`
  - `rve-04.webp` · 751398 bytes · `9871c499861d543b449eca62d3a25ecc73e87c85c9f628e31f580da5090fb2bc`
  - `rve-05.webp` · 913760 bytes · `aac860b6d43800dbc3a83a929dacf5b84f7a1b443a30a7cfa80409f1ffb429df`
  - `rve-06.webp` · 795442 bytes · `1fcf6606dc0b5007210c10555fe9ffa136900b864223c018ce62f1d25aa8a9ba`
  - `rve-07.webp` · 752924 bytes · `d14372039c0bf3b9e9197ccc14fb7b81a201d3b30a5d606aa1baab46795ad8de`
- Sellos de textos nuevos:
  - `contexto.md`: `ea5dd54e663d7d97428cb34ac02efe2492e4b0dd15d4e576e5cfa35622723860`
  - `exegesis.md`: `d87820b243a8ad86b9ab73b4a88b9ebb610c2cb77fc2e411b12e60b1646c6cd5`
  - `ensenanza.md`: `f66cf7c33062f9640c2ea1c49407e141c38cbc3961a018e89df082a397661f7b`


**Sitio oficial:** https://javier-efrain.github.io/biblia-visual-interactiva/
