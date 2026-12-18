# Juan 1:1–18 — Prólogo teológico: El Verbo hecho carne

- ID: `prologo-teologico-juan`. Esquema 2.3, editorial y visual 3.0.
- Alcance textual aprobado: Contexto, Exégesis y Enseñanza; investigación separada. Texto oficial en main `a786817af2142f41415edca56b9faed3545e7aa6`.
- Entrega visual parcial: RVE 02–04 aprobados; RVE 01 pospuesto como recurso reutilizable; RVE 05 descartado. Banner CSS compacto y miniaturas textuales existentes sin imagen nueva. No devocional.
- Lote `juan1`, rama de transferencia `infra/produccion-bvi`. ZIP WebP 95; PNG maestros conservados por el usuario en el historial de producción.
- SHA-256 recalculado de los tres blobs de transferencia y coincidente con el manifiesto y los archivos entregados. Blobs Git idénticos en destino.

| Rol | Bytes | SHA-256 |
|---|---:|---|
| rve-02 | 514758 | `82e1aa1d351b1691ad73ea65d8271de6e46ffca29a1008a98109a1d84a3b378c` |
| rve-03 | 550336 | `af898b6905810271823898e35ceabd226ab69e62ffae43e7e124b23fc16de73a` |
| rve-04 | 619520 | `ae75341ebc1632c23db35fcde1a6e8631373a0a5e7cb0904159ee14d969dfb90` |

- Solicitud: `docs/produccion/solicitudes/prologo-teologico-juan-rve-20261217.json`.
- Recepción [50193813187](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/50193813187): éxito, 21 pruebas, 0 errores y advertencias Svelte; artefacto candidato-bvi 17180607564, digest registrado `sha256:04467d52d580bac091c674a199ab4120e7cfc0b438caf761d15f1fc017f9e9be` (no recalculado).
- Promoción [50193980838](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/50193980838): éxito; commit `e90c151295ead3016632de93a9475b975c3982fd`. Diff exactamente descriptor y tres imágenes nuevas. Los blobs de originales, investigación y formato23.json no cambiaron. 21 pruebas y build correctos.
- Despliegue [50194083907](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/50194083907): éxito. Prueba directa del laboratorio: Juan capítulo 1, cuatro tarjetas centrales tras versículo 9, los tres RVE abren y muestran su imagen completa.
- El usuario confirmó la revisión móvil y autorizó expresamente publicar esta entrega visual (17/12/2026, Argentina). 

## Publicación oficial de los tres RVE — 17/12/2026

- Candidato oficial [50201253325](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/50201253325): éxito. Base `a786817af2142f41415edca56b9faed3545e7aa6` intacta; 20 pruebas (16 Node y 4 Vitest), 0 errores ni advertencias Svelte, build exitoso.
- Commit oficial `0c500ffcde45a4e27ae833b1542456c28b55479d`. Promoción fast-forward sin force, exactamente cuatro archivos (descriptor y tres WebP). Descriptor y blobs visuales idénticos al laboratorio; los cinco archivos originales/editoriales, incluidos investigación y manifiesto, tienen los mismos blobs que en la base.
- Sellos originales del manifiesto: contexto `ae6c9448cdd02b79376078af7bcb5ed9d285c748924ee53f9a517b2f2129948e`, exégesis `c41b566bf013e9458e0b777980b0c947d52a269b9f0e112717b79a0d2a158c87`, enseñanza `1e9f9425d2817c8b202c86c1d0385273427a26a8f4999a71c794382b1c6c460c`. Los sellos visuales corresponden a la tabla anterior y fueron verificados por el candidato oficial.
- [Despliegue oficial 50201430459](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/50201430459): éxito. Prueba en la [BVI oficial](https://javier-efrain.github.io/biblia-visual-interactiva/), Juan 1:1–18: Contexto, Exégesis y Enseñanza abren; los tres RVE abren y cargan imágenes de 1024×1536. Sin otros estudios ni cambios experimentales publicados.
- Estado: entrega aprobada y publicada; banner CSS y miniaturas textuales conservados. RVE 01 diferido, RVE 05 descartado.
