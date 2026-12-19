# Estudio 06 — Lucas 1:57–66: Nacimiento y circuncisión de Juan el Bautista

- ID: `nacimiento-circuncision-juan-bautista`; BVI editorial 3.0 / visual 3.0 / técnico 2.3. Rama develop.
- Recepción de carpeta definitiva de Drive el 19/12/2026 (hora Argentina), modalidad exclusivamente textual. Sin paralelo narrativo directo.
- Investigación independiente v1.1 archivada fuera de las tarjetas. Originales: exportación nativa text/markdown, byte por byte. Drive intacto.
- Contexto y exégesis: cuatro bloques navegables cada uno; enseñanza continua con seis apartados, incluido Devocional interno. Sin devocional independiente ni relleno.
- División 57–66, carrusel central tras v. 61 y banner CSS sin imágenes.

## Originales y procedencia
Carpeta [fuente de Drive](https://drive.google.com/drive/folders/1bOGcR2iEF7xW3szl2mUNMV9zSCpbdju4).

| Archivo | Documento fuente | Bytes | SHA-256 |
|---|---|---:|---|
| `contexto.md` | [Drive](https://docs.google.com/document/d/1ohpP4oTQ-Qf26KwcBXREC9zcZ23Ye-wXqvAqPVKFoAY) | 4208 | `20806cdefea55e0589b4686502893650eac93962c333e8e1f332e78e1916ece0` |
| `exegesis.md` | [Drive](https://docs.google.com/document/d/1Otq07E3AcpEPiOS4zNRLHJuScCM-M7SlHViPRAzCCb4) | 7251 | `1d39e495aa8e8dd175372b3d38e271f9b18d9cc289efc82d6de0d29ab61ff8d9` |
| `ensenanza.md` | [Drive](https://docs.google.com/document/d/1gGmJ2uFrdYw9mJvfPzGcr0vGpGsLQXCQwRIRNui7YQU) | 6191 | `ad66ad775c8e9803a7832325f21d37c76ab2737f2cba0305e778dee168a615d3` |
| `INVESTIGACION.md` | [Drive](https://docs.google.com/document/d/14atdDIIbLyhAjlNalarOYTzVrsRyCT5srg31onKE600) | 9251 | `42e0a64d9dfeb3ba3704d2e4339e28745b453796083d49351b280eb1e544ce0f` |

Revisiones recuperadas:
- contexto.md: `AIABs58sJYoX4IwMinb4Ffco_F0ZULzgFR2-wWb4I6D5mm0khMkNnLWEYWdyXRattTxrgXDni1pQYPCrs2bWDBqzV47reC1WOK36ZGwRYQ4` (02_contexto_nacimiento_circuncision_juan_bautista_lucas_1_57_66.md)
- exegesis.md: `AIABs5_izAUsv2Jkz-rB_s-lgHqwlnn3ksUc2FcJWvMM9V21YIWF5uLRDRds1owPsPeWT11eqH1-_r2T2OmoqRKB4yeu-0qrqppymG-Y2so` (03_exegesis_nacimiento_circuncision_juan_bautista_lucas_1_57_66.md)
- ensenanza.md: `AIABs5-FyTicgz3vYrjoASDa64zD3AzS3J4ALcpieBnroqlVgHoXxwgWV8PUpl4pw2uf6bLc_T0_Y4UH7GN-p0QXphCZnFGzP4q1lzfYeOQ` (04_ensenanza_nacimiento_circuncision_juan_bautista_lucas_1_57_66.md)
- INVESTIGACION.md: `AIABs5_GsPCSf36nfDDAzf7N-QDM9uwFGImPEhQ6Bq10xk-ibgp77M3VvLUSU3UfQZEEdnivWgRlQmUF9Pc74-IhRTHtmNy_dEhQ0l-gDrY` (01_investigacion_profunda_independiente_nacimiento_circuncision_juan_bautista_lucas_1_57_66_v1.1.md)

## Evidencia de integración y despliegue
- Solicitud `nacimiento-circuncision-juan-bautista-20261219`, commit `f5ecb0978d978dcf8ed772090841ee9c78fd10b9`; recuperada y cotejada exactamente con el paquete.
- Recepción [50489181765](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/50489181765) exitosa; artefacto `17310237640`, vigente al promover, digest registrado `sha256:2b6bec588de9a82156baacf49f0b8e5d29f720af004d16cbf4820e9eb0568b53` (no recalculado del ZIP).
- Promoción [50489289253](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/50489289253) exitosa, commit integrado `75f436e0220d0259318900257835888c4d969b97`; diff selectivo de 7 archivos; 0 errores y 0 advertencias Svelte, 22 pruebas Node y 4 Vitest aprobadas en recepción y promoción, compilaciones exitosas.
- Tres originales recuperados desde commit integrado y cotejados exactamente con exportación de Drive. Manifiesto con los tres hashes correctos; división anterior conservada. Descriptor sin imágenes, RVE ni devocional independiente.
- Render local con el formato vigente: cuatro apartados de contexto y exégesis; enseñanza continua. Dos frases «Para recordar» aparecen como párrafo normal porque Google Docs no las marca en negrita; las otras dos, como recuadro. El primer bloque de contexto conserva la nota interna «Insumo previo» del original; el renderizador actual aún no la oculta. No se alteró Markdown ni infraestructura para corregir estas cuestiones de presentación.
- Despliegue [50489361517](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/50489361517) exitoso: build y deploy concluidos; índices ya sincronizados. Laboratorio sin vulnerabilidades npm detectadas; advertencias de deprecación de Node/Actions preexistentes. Main mantuvo `afcfaf167db51edd524cc8e9e1d56602cf32617a`: el npm ci oficial informó dos vulnerabilidades (una baja y una crítica) conocidas; no se modificaron dependencias. 
- Comprobación real en navegador: Lucas 1:57–66 visible, tres tarjetas presentes y apertura correcta; navegación de Exégesis hasta bloque 4 y seis apartados de Enseñanza verificados. Se confirmó la nota interna en Contexto y la diferencia de estilo de «Para recordar» sin pérdida textual.
- Pendiente validación visual del usuario (especialmente móvil), planificación RVE y eventual autorización expresa de publicación oficial. No se han generado imágenes ni RVE.

## Publicación oficial conjunta autorizada — 19/12/2026
- El usuario autorizó en una sola solicitud publicar los estudios 04, 06 y 07 que quedaban del lote cronológico en laboratorio. Publicación selectiva mediante candidatos sucesivos reconstruidos sobre main vigente, sin force ni fusión de develop; se conservó Mateo 1:1–17 y estudios anteriores.
- Candidatos oficiales exitosos: [50505326901](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/50505326901), commit `5b5868294f8ef7b736552b16ce84bcbf4eb2b24e`. Check Svelte: 0 errores y advertencias; 21 pruebas Node y 4 Vitest aprobadas por candidato; builds exitosos. 
- Alta exclusivamente textual. Tres originales, manifiesto y descriptor idénticos a develop. Apertura de Contexto, Exégesis y Enseñanza verificada en oficial. Conserva los metadatos internos «Estudio en cronología BVI» e «Insumo previo» en Contexto y «Pasaje base» en Enseñanza; quedan para futura limpieza aprobada, no constituyen pérdida de contenido.
- Main final `806a605b17136bdf79382a7a8a86f27cd8d51f07`; [despliegue final 50505570377](https://github.com/javier-efrain/biblia-visual-interactiva/actions/runs/50505570377): build oficial y laboratorio, y deploy exitosos. Diff total de 21 archivos restringido a los 3 estudios, 4 imágenes y 2 índices compartidos; división de Lucas 1 idéntica a laboratorio (6 secciones sin solapamientos). No se cambió Drive. Las 2 vulnerabilidades npm preexistentes en oficial (1 baja, 1 crítica) no se corrigieron en esta entrega editorial. Verificación del usuario en Android pendiente.
