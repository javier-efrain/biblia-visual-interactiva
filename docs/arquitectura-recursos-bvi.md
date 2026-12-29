# BVI — Contrato de bloques narrativos y recursos visuales (v1)

## Objetivo
Reutilizar **un único lector**, **un componente de tarjetas** y **una estructura de datos**. No crear un visor, una miniatura ni un banner nuevos para cada relato. Primero extender componentes existentes.

## Componentes y fuentes actuales
- Lector: `src/routes/+page.svelte` (RV1909 local y traducciones API.Bible).
- Divisiones editoriales por capítulo: `src/lib/data/divisiones/marcos-1.json`, `marcos-2.json`, etc.
- Recursos de Estudio: `src/lib/data/recursos/marcos-2.json`.
- Recursos de Devocional: `src/lib/data/recursos/devocionales-marcos-2.json`.
- Tarjetas reutilizables: `src/lib/components/biblia/RecursosBloque.svelte`.
- Banners y títulos: `src/lib/components/biblia/BannerNarrativo.svelte` (componente único en ambos lectores).
- Registro central: `src/lib/data/biblia/registro-capitulos.ts` (resuelve libro y capítulo, sin condiciones por relato en el lector).

## Reglas de modos
| Modo | Inicio del bloque | Mitad aproximada | Final |
| --- | --- | --- | --- |
| Estudio | Contexto opcional | Carrusel de Exégesis y/o uno o más RVE, opcional | Enseñanza opcional |
| Devocional | Ninguno | Ninguno | Devocional opcional |
| Lectura | Ninguno | Ninguno | Ninguno |

Los banners/subtítulos y el texto bíblico se mantienen en los tres modos.

## Contrato visual (móvil primero)
- Banner: horizontal, compacto: mínimo CSS 28 px (25 px móvil), imagen 38 px; altura flexible según título. CSS sin imagen por defecto; banner ilustrado compacto pendiente de prueba visual.
- Contexto / Enseñanza / Devocional: tarjeta horizontal, imagen **1:1** a la izquierda, lado **82 px** (72 px en pantallas <=360 px). No se exige imagen: el componente dibuja un marcador visual genérico.
- Exégesis / RVE: miniatura cuadrada 1:1 en carrusel, **140 px** (124 px en pantallas <=360 px), imagen completa, degradado negro inferior y título blanco superpuesto.
- Las imágenes definitivas se generan para su proporción de destino: cuadradas 1024×1024, o resoluciones equivalentes. `object-fit: cover`; mantener sujetos y texto lejos de bordes. Evitar texto incrustado en la imagen: el título es HTML accesible.
- El componente permite el campo opcional `image` (ruta de imagen publicada); no requiere una imagen para funcionar.
- Los tamaños se ajustan mediante variables CSS `--cuadrado` y `--miniatura`, no con cambios dispersos.

## Contrato de datos
Una división tiene `id`, `startVerse`, `endVerse`, `title`.
Un bloque de Estudio usa `divisionId`, `afterVerse`, `contexto[]`, `central[]`, `ensenanza[]`.
Un bloque de Devocional usa `divisionId`, `devocional[]`.
Cada tarjeta tiene `id`, `title`, `type` y opcionalmente `image`. Los tipos admitidos son `contexto`, `exegesis`, `rve`, `ensenanza`, `devocional`.
Arrays ausentes o vacíos no deben mostrar tarjetas. `afterVerse` se calcula por defecto como floor((startVerse + endVerse)/2), ajustable a una pausa natural. Exégesis y RVE comparten carrusel.
Los recursos pertenecen al relato, **no a una traducción específica**.

## Prueba de escalabilidad: Marcos 1\n- Marcos 1 tiene nueve divisiones narrativas (versículos 1–45).\n- Los JSON de Estudio y Devocional están vacíos deliberadamente: **no inventar tarjetas ni estudios**.\n- El banner de Marcos 1 usa CSS en ausencia de ilustración; no reutilizar la imagen de Marcos 2 para otro capítulo.\n- Para un nuevo capítulo, agregar `divisiones/<libro>-<capítulo>.json` con `book`, `chapter`, `sections` y opcional `bannerImage`. El registro lo descubre automáticamente mediante `import.meta.glob`. Los JSON de recursos son opcionales; no modificar los bucles de versículos ni el registro.\n- La carga ahora es descubrimiento automático en compilación (Vite `import.meta.glob`), no una petición de archivos en tiempo de ejecución. Nuevos JSON se incorporan al próximo despliegue.\n\n## Regla de implementación
1. Agregar divisiones en JSON; opcionalmente recursos y devocionales en JSON con el mismo `book` y `chapter`. No registrar manualmente.
2. Reutilizar `RecursosBloque.svelte` para cualquier tarjeta, sin duplicar su HTML/CSS.
3. Para contenido abierto de recursos, diseñar **un único visor reutilizable** cuando se defina el formato definitivo; por ahora `details` es solo una demostración.
4. Probar modos Estudio, Devocional, Lectura y traducciones local/API en celular.
5. Verificar GitHub Actions antes de publicar selectivamente en `main`. Nunca fusionar develop completo.

## Pendientes
- El registro acepta cualquier libro con ID canónico API.Bible. La referencia de lectura `{book, chapter}` es independiente de la traducción y se conserva al alternar RV1909/API.Bible (si el destino incluye ese pasaje). Verificar visualmente con distintas versiones y capítulos; la conservación de posición exacta del versículo todavía no está implementada.
- Definir contenido real y visor de recursos.
- Revisar accesibilidad, imágenes definitivas y contraste en tema oscuro.
- Sustituir datos demostrativos de Marcos 2 por contenido editorial validado.

## Navegación entre traducciones
- `referencia` en `src/routes/+page.svelte` conserva el identificador canónico de libro y capítulo.
- RV1909 usa índices 1–66; API.Bible usa identificadores como `MRK`. La tabla completa de correspondencias está en `registro-capitulos.ts`.
- Cambiar traducción busca el mismo libro y capítulo en el destino. Solo recurre al primer capítulo disponible cuando la traducción no ofrece el solicitado.
- Cambiar libro o capítulo actualiza la referencia compartida. El número de versículo y la posición de desplazamiento aún no se sincronizan.
- Verificar los tres modos, Marcos 1 y 2, RV1909 → NBLA/LBLA/NTV → RV1909, y el cambio manual de capítulos.

## Bloques editoriales introductorios (prototipo genérico, 29/12/2026)

Una introducción de etapa, discurso o unidad narrativa es un recurso editorial independiente; no crea un capítulo o versículo 0 ni una división con límites falsos. Se renderiza **inmediatamente antes del versículo real indicado**, incluso sin divisiones existentes en ese capítulo, en ambos lectores (local y API con versículos estructurados).

- Fuente: `src/lib/data/introducciones/*.json`, descubierta automáticamente por `registro-introducciones.ts`.
- Contrato: `id` estable único, `title`, `referencia` (texto del alcance general), `estado` (`aprobado` o `demostracion`), `anclas` y uno o más grupos de recursos. Cada ancla contiene `book` (ID canónico), `chapter` y `beforeVerse` (enteros positivos), y `orden` opcional (entero no negativo). El mismo documento puede tener anclas en cualquier libro/capítulo; varias introducciones pueden coincidir y se ordenan por `orden` y luego por ID.
- Las tarjetas usan el mismo contrato que `EstudioCompartido`: `contexto[]`, `central[]` (exégesis y RVE), `ensenanza[]`, `devocional[]`, `bannerImage` y `bannerConTitulo` opcionales. Los grupos ausentes se omiten. Se reutilizan `BannerNarrativo` y `RecursosBloque`, incluidos los visores.
- Estudio: se muestran contexto, carrusel central y enseñanza antes del versículo. Devocional: únicamente devocional si existe; Lectura: no se muestran introducciones. No se altera el comportamiento de los banners narrativos existentes.
- Las demostraciones solo se muestran en /pruebas. El piloto comparte la misma fuente en Mateo 5:1 y Lucas 6:20; sus breves textos son de prueba, no aprobados. Reutiliza el RVE existente de la introducción de Mateo solo para comprobar el visor.
- Para una introducción real, conservar textos aprobados en `contenido-editorial`, con manifiesto `formato23.json` y SHA-256 conforme al flujo editorial. Las tarjetas del descriptor referencian los IDs de los manifiestos; los índices se regeneran mediante `npm run editorial:generar`. Los recursos visuales usan las rutas y estándares de WebP habituales. Nunca añadir divisiones artificiales. En esta primera versión, se registra el descriptor introductorio de forma independiente; las solicitudes automatizadas de estudios narrativos no se modifican ni crean estos registros.
- Para añadir otra unidad, crear solamente un JSON con su contenido y anclas, sin modificar Svelte o el registro de capítulos. Para aprobar una introducción, sustituir la demostración por el descriptor y los recursos editoriales aprobados y retirar el piloto. Publicación oficial mediante candidato selectivo y autorización expresa.
- Las anclas se muestran cuando el versículo existe en la traducción activa. No se inventa ni reasigna un versículo ausente. Una traducción cuyo contenido API no exponga versículos estructurados conserva su modo de lectura de respaldo sin bloques.
- Las pruebas cubren anclas compartidas, los 66 identificadores canónicos, anclas simultáneas y orden, modos, visibilidad en laboratorio, ausencia de mutación del registro narrativo y rechazo de posiciones inválidas.

## Extensión: aperturas, subunidades y cierres editoriales (29/12/2026)

El mismo registro ahora acepta anclas con exactamente uno de `beforeVerse` (apertura) o `afterVerse` (cierre). Los cierres aparecen después del versículo indicado y de los recursos narrativos finales asociados; funcionan también en el último versículo del capítulo, sin inventar versículos ni alterar las divisiones. Se pueden compartir entre libros y ordenar por `orden` en cada lado de un versículo. No hay condiciones por relato.

- `soloBanner: true`: cabecera independiente sin tarjetas (CSS o imagen con `bannerImage` y `bannerConTitulo`); se visualiza en Estudio y Devocional, no en Lectura. Para acompañarla con contexto, exégesis/RVE, enseñanza o devocional, retirar `soloBanner` y declarar los grupos aprobados. Se mantiene la visibilidad según el modo.
- Los tres banners aprobados de 2172 × 724 se instalaron como WebP 95, conservando los blobs y los SHA-256 de la transferencia. Apertura antes de Mt 5:1 y Lc 6:20; bienaventuranzas antes de Mt 5:3 y Lc 6:20, tras la apertura; cierre después de Mt 7:29 y Lc 6:49. En Lucas, el orden explícito 0/10 evita invertir las cabeceras. Las referencias impresas incluyen pasajes paralelos, sin afirmar identidad histórica de los discursos.
- Los tres documentos tienen estado `demostracion` hasta aprobar el piloto completo. Las bienaventuranzas constituyen por ahora una cabecera editorial de prueba, no un estudio ni una división narrativa nueva; al integrar el estudio definitivo, retirar su cabecera demo previa para evitar duplicados. Los recursos de apertura siguen siendo demostrativos.
- Los nombres `rve-01.webp` y `rve-02.webp` del cargador son alias exclusivamente de transferencia. En el lector los tres archivos son banners; no se agregan al carrusel RVE. Lote: `sermon-del-monte-3-banners-20261229`, commit de transferencia `f44b4b1b079c9d0f8bf3272d15da885156f33df5`.
