# PROGRESO — Juan 1:19–28 · Etapa 2A · estudio 06

Fecha: 28/12/2026. Estado: integración y despliegue de laboratorio completados; pendiente de revisión funcional por el usuario. Publicación en main no autorizada.

- Carpeta fuente aprobada: https://drive.google.com/drive/folders/1sElhHBCWPBVBz-mxmKJBgB0gbospZeoO. Alta textual en lote seguida de entrega visual, sin exigir miniaturas de texto o devocional no suministrado. ID: interrogatorio-juan-bautista. Título de descriptor: Interrogatorio de Juan en Betania. Banner aprobado con texto integrado: Interrogatorio a Juan el Bautista / Juan 1:19–28, bannerConTitulo:true. División: versículos 19–28, afterVerse:23; divisiones previas conservadas.
- Transferencia: a4a94d9d34ac96c2ce2d240753806b0cb09f6743 (infra/produccion-bvi). ZIP 4.077.902 bytes, SHA-256 c2175cae63d034949a8141db5cf9cfd7479589f29666c6da230b18161a420fed. Manifiesto y seis blobs cotejados contra ZIP e integridad aprobada de Library; blobs integrados idénticos.
- Solicitud: fd4f92fafe6d2d0577ce90c62c42d67cff560688, docs/produccion/lotes/interrogatorio-juan-bautista-texto-visuales-20261228.json.
- Lote seguro [52320076743](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52320076743), job 161812276012: éxito; candidato/promoción 0c84e50f3a144b81e992db214d01c2f36a60c8e4. Diff de integración: 13 archivos esperados (3 originales, manifiesto, descriptor, división, índice y 6 imágenes).
- Exportaciones nativas Markdown exactas; readback de los tres textos idéntico a la entrada y sellos del manifiesto coincidentes.

| Rol | Revisión Drive | SHA-256 |
|---|---|---|
| contexto | 34 | 1eec85cdc12b8072b07bd71469031033e7a8c04128da174c8a1f64e7230aaa31 |
| exegesis | 40 | 2a6ecaf059dc2d138bc90fc28095a0b6161bd72f8aa1d6fb620760b382d55759 |
| ensenanza | 12 | 0e368438aec322ece604d1b494cf72345725e3d821085f9cc662045f5f1f9966 |

| Rol | Bytes | SHA-256 |
|---|---:|---|
| banner | 500228 | 2a411ea6a04ff4f6ddf57ef36b4102a29877f7c6bf917eb31745a0ad6d54222c |
| rve-01 | 713736 | 4db5dfe3e21b69200cfd637ec0169011c8eb705ec6a3fdde1eedbf18c5d5cd01 |
| rve-02 | 741668 | 1b64b4bdc216eb232f9b73c60042379685e818b46b1f2b88c4cff0241fc379e0 |
| rve-03 | 683588 | 03e84e15ad5f0c5afdfc7136ae718caad7db86329582e5db27206b8c825bf824 |
| rve-04 | 666354 | 6e5d0309817b7caaafcf423754cc770c3179653da1155bced8cd4617dc32ed64 |
| rve-05 | 771718 | 770e81c1caa570f6a98ab61436051ad66931053b145edbe35c57607f946631bb |

- Lote y compilación laboratorio: 32 pruebas Node y 5 Vitest aprobadas, 0 errores y 0 advertencias Svelte, 0 vulnerabilidades npm en develop, build correcto. Advertencias no bloqueantes de tamaño de chunks y obsolescencia de acciones/Node; en el build de main se notificaron dos vulnerabilidades npm (una baja y una crítica), ajenas al cambio; no se modificó main ni su infraestructura.
- Despliegue [52320266114](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/52320266114), jobs build 161812959850 y deploy 161813821309: ambos success; índices ya sincronizados. SHA desplegado develop 0c84e50f3a144b81e992db214d01c2f36a60c8e4; main permaneció 903a89c91afa1fe9e4efe3573df42a7fba339212. Laboratorio: https://javier-efrain.github.io/biblia-visual-interactiva/pruebas/.
- La revisión móvil/navegación en el sitio por el usuario sigue pendiente. No promover a main hasta autorización explícita.
