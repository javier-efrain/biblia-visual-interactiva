# Publicación oficial conjunta de visuales — estudios 12, 13–15, 16 y 17

Fecha: 26/12/2026 (Argentina). Autorización explícita de Javier para los cuatro estudios de la Etapa 1; textos publicados previamente.

## Resultado
- Oficial `main`: e22c4a8b11cadc4dbdbd6fb64be57d093c89d7e3. Base previa: `bbf0e8ed21ef4a2d0f566fe140ee904f7e2e3af2`. Avances sin force ni merge de develop.
- [Lote seguro aislado 51992796541](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51992796541), candidato `455d0fabb5b722a04e51c204e2928e6582b004db`: 4 descriptores, 13 RVE, 4 banners y 4 archivos de infraestructura de título incrustado. 11 originales, 4 manifiestos textuales, revisiones y divisiones intactos.
- [Primer despliegue 51993022447](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51993022447) falló en el optimizador histórico de WebP, que exigía miniaturas de todos los roles. Se promovió exclusivamente el optimizador modular ya validado en develop (blob `f0534006d845f746f3282f1eb8638ae7c613b0c8`), sin reconvertir los WebP aprobados.
- [Validación de corrección 51993228452](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51993228452) exitosa: los 17 WebP coincidieron antes y después de optimizar (34 comprobaciones SHA-256 correctas). Pruebas y compilación satisfactorias.
- [Despliegue definitivo 51993351053](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/51993351053): build y deploy exitosos. Oficial: 26 pruebas Node + 5 Vitest, Svelte 0 errores y 0 advertencias. Laboratorio: 31 Node + 5 Vitest, Svelte 0/0. Sin cambios experimentales, sin cambios de dependencias.
- Verificación funcional en [la web oficial](https://javier-efrain.github.io/biblia-visual-interactiva/): Lucas 2 (pastores y presentación, seis botones RVE); Mateo 2 (magos y huida, siete botones RVE); cuatro banners cargados 2172 × 724, sin título HTML duplicado al seleccionar Perfil > Estilo de divisiones > Banner con imagen. Un visor por estudio abierto y carga de imagen comprobada. Se conserva el estilo Editorial predeterminado en main.
- Advertencias heredadas: npm reporta en main 2 vulnerabilidades, una baja y una crítica, idénticas al despliegue anterior 51059563488; package.json y package-lock.json intactos. Pendiente auditoría y actualización independiente. Vite advierte por chunks grandes y Actions por deprecaciones, no bloqueantes. Laboratorio: npm 0 vulnerabilidades.
- Se registra el lote en esta carpeta de producción, ignorada por el disparador de Pages para no provocar un despliegue adicional por documentación.

## Sellos verificados
### anuncio-angeles-pastores

| Archivo | Bytes | SHA-256 |
|---|---:|---|
| banner.webp | 365632 | `a070d766add77a6763ac7c3c2f7551346990a78f16b4058f5fe9e197e485f207` |
| rve-01.webp | 622068 | `39ea3579124aa2f00a2185969d1a18bbdb5e201256d3eeb2ac322664c7660ade` |
| rve-02.webp | 607088 | `e8673cc4ec9dae81663eb9c0cd53a3950e0122c2e651585526000a88cf433e4e` |
| rve-03.webp | 533402 | `e3551489d19472a65bcc25fb8acded9de9d27f293d500c06d2e32b44646f2d22` |
| rve-04.webp | 608568 | `a61850b6521a7454d22765ec5e3844fb416a5c167803123e3134ff2fce0bc99c` |

### circuncision-presentacion-simeon-ana

| Archivo | Bytes | SHA-256 |
|---|---:|---|
| banner.webp | 408018 | `0fae5e09c52868f90fc6564d778e2e5d25e264f2dc4a0e0abe58a6dfe724ac12` |
| rve-01.webp | 583132 | `f2b32b1fcc49e32b5cc3c82fb006e02430dc23f979820b49675b94c204d20bd5` |
| rve-03.webp | 517938 | `39cd1c14b25c5f74e2a064437755970d52c6d334de09f30b019813dc64a75955` |

### visita-magos-oriente

| Archivo | Bytes | SHA-256 |
|---|---:|---|
| rve-01.webp | 759874 | `e4ea431ee372fa28bf83fd8c302ac895353e50b5494576b526d5c7338879fcd7` |
| rve-02.webp | 545282 | `203e410ddd94b6f230a349978b44c759af2c9d99d83c97888679ac505061b8bb` |
| rve-03.webp | 500260 | `dde62484833e49fb316a804b0d8debca328f0243173f9be022681470d5d842fe` |
| rve-04.webp | 564606 | `305620c0f99f0d2eae51e7e949a35a18e19bdb3b9f5eab92ac2686e24e032a60` |
| banner.webp | 516952 | `d42cbf958cb4d95d2bf0d13728cd2763220dd0da3414760bd7c132a65ab342a8` |

### huida-a-egipto

| Archivo | Bytes | SHA-256 |
|---|---:|---|
| rve-01.webp | 698206 | `4c96df541d24b247a0df773f16e3456ad027f516a514e8b26c8b2d58406e73c3` |
| rve-02.webp | 666404 | `f87961ab83796a3c979f27932cc2ba74e5709773b2b822e681706288ca408195` |
| rve-03.webp | 561952 | `ca775c75d3ac5ab2eeea240cd4a8884ddaf800a71827e971c386eed503e7f60d` |
| banner.webp | 448450 | `22e2586668de0f1d255ba519a71a33d31b038c7970f485ed093cb49f3d8b89cd` |
