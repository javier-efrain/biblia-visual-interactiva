<script lang="ts">
  import { resolve } from '$app/paths';
  import TextoEditorial from '../lib/components/biblia/TextoEditorial.svelte';
  import originales from '../lib/data/editorial-generado/originales.json';
  const introducciones: Record<string, string> = {
  "MAT": "# Introducción al Evangelio de Mateo — Biblia Visual Interactiva (BVI)\n\n## 1. Panorama y propósito del libro\n\nEl Evangelio según san Mateo abre el Nuevo Testamento y cumple el papel de gran bisagra entre las Escrituras hebreas y el anuncio de Jesucristo. La tradición eclesiástica antigua vinculó este Evangelio con Mateo (también llamado Leví), recaudador de impuestos y uno de los doce discípulos llamados por Jesús, mientras que la investigación bíblica moderna suele señalar que el texto actual recibió su forma definitiva en una comunidad cristiana de habla griega con fuerte raíz judía —frecuentemente ubicada en Siria, como Antioquía— en las décadas posteriores a la destrucción del templo de Jerusalén en el año 70 d. C.\n\nSu propósito central es mostrar con claridad que Jesús de Nazaret es el Mesías prometido, el heredero legítimo de la casa de David y quien lleva a plenitud la historia y las promesas de Israel. Lejos de presentar a Jesús como una ruptura caprichosa con el pasado bíblico, Mateo insiste en que en su persona, sus palabras y su entrega culmina el plan de Dios, abriendo al mismo tiempo el mensaje del Reino hacia todas las naciones.\n\n## 2. Contexto histórico, político y cultural\n\nEl relato se sitúa en el siglo I, en un mundo marcado por la presencia imperial de Roma y por una vida religiosa y social profundamente articulada en torno a la Ley de Moisés, las sinagogas y el templo de Jerusalén. En Judea y Galilea convivían distintos grupos y sensibilidades —fariseos, saduceos, escribas, herodianos, sacerdotes y movimientos populares—, unidos en muchos casos por el anhelo de liberación y justicia, pero divididos sobre cómo vivir la fidelidad a Dios bajo dominación extranjera.\n\nHacia el último tercio del siglo I, el panorama había cambiado de manera dramática: la caída de Jerusalén y la destrucción del templo en el año 70 d. C. sacudieron los cimientos de la vida judía y obligaron a las comunidades creyentes a redefinir su identidad, su relación con la sinagoga y su forma de permanecer fieles sin el altar ni el sistema sacrificial. Mateo responde a ese clima ofreciendo una comunidad sólida, ordenada y consciente de su vocación: un grupo de discípulos que aprende a vivir la justicia del Reino en medio de tensiones internas, falsos maestros y oposición exterior.\n\n## 3. Arquitectura narrativa y rasgos literarios\n\nMateo es uno de los Evangelios más cuidadosamente estructurados. Tras una apertura genealógica y de infancia que ancla el origen de Jesús en Abraham, David y el cumplimiento profético (capítulos 1–2) y el inicio de su preparación y llamado (capítulos 3–4), el cuerpo central combina cinco grandes bloques narrativos con cinco grandes colecciones de discursos de Jesús:\n\n- El Sermón del Monte (capítulos 5–7)\n\n- El discurso misionero (capítulo 10)\n\n- Las parábolas del Reino (capítulo 13)\n\n- El discurso sobre la vida comunitaria y el perdón (capítulo 18)\n\n- El discurso escatológico sobre el fin de los tiempos y la vigilancia (capítulos 24–25)\n\nCada bloque discursivo suele cerrarse con una fórmula similar que marca el avance hacia la siguiente etapa narrativa, antes de desembocar en el relato de la pasión, muerte y resurrección (capítulos 26–28).\n\nEntre sus rasgos literarios más notables destaca el uso reiterado de las llamadas «fórmulas de cumplimiento» («para que se cumpliera lo dicho por el profeta...»), con las que el autor señala cómo episodios de la vida de Jesús resuenan con textos del Antiguo Testamento. También sobresale su gusto por las agrupaciones temáticas —como conjuntos de milagros, bienaventuranzas o «ayes»— y un cierre enfático que proyecta a los discípulos hacia el mundo entero con la promesa de la presencia constante de Jesús.\n\n## 4. Retrato de Jesús y temas clave\n\nEn Mateo, Jesús es presentado ante todo como el Mesías hijo de David, el nuevo y mayor Moisés que enseña con autoridad soberana sobre la Ley, y Emmanuel («Dios con nosotros»), un rasgo que abre el Evangelio en 1:23 y reaparece en su promesa final en 28:20 («yo estoy con ustedes todos los días, hasta el fin del mundo»). Su autoridad no se impone como la de los gobernantes de las naciones, sino que se ejerce con compasión, claridad moral y entrega sacrificial.\n\nEntre los temas clave que atraviesan el libro destacan:\n\n- El Reino de los cielos: Una expresión característica de Mateo (que evita por reverencia nombrar directamente a Dios) para describir el reinado activo de Dios que irrumpe en Jesús, transforma el corazón y aguarda su consumación plena.\n\n- La verdadera justicia: No una apariencia externa ni un cumplimiento legalista vacío, sino una rectitud interior, misericordiosa y coherente que supera la de escribas y fariseos.\n\n- Discipulado y comunidad: Qué significa seguir a Jesús en lo cotidiano —perdonar, amar incluso a los enemigos, velar, administrar los dones recibidos y construir una comunidad reconciliada— y cuál es el horizonte misionero de hacer discípulos a todas las naciones.\n\n## 5. Puente hacia la lectura del Evangelio\n\nAl leer Mateo, conviene prestar atención a cómo cada relato o enseñanza dialoga con la historia previa de Israel y con la vida práctica de la comunidad. Su estilo es didáctico, claro y arquitectónico: muchas veces ordena los materiales por afinidad temática más que por un simple registro cronológico de calendario, por lo que leerlo con calma ayuda a notar las conexiones internas entre sus escenas y sus discursos.\n\nEn relación con los demás Evangelios, Mateo comparte gran parte del material narrativo con Marcos y Lucas —razón por la cual se los llama sinópticos—, pero lo organiza y matiza desde su propia perspectiva teológica. Leerlo sin forzar que todos los Evangelios digan lo mismo ni digan las cosas en el mismo orden permite escuchar con nitidez la voz propia de Mateo y valorar cómo cada testigo ilumina distintos ángulos de la vida y la obra de Jesús.",
  "MRK": "# Introducción al Evangelio de Marcos — Biblia Visual Interactiva (BVI)\n\n## 1. Panorama y propósito del libro\n\nEl Evangelio según san Marcos es el más breve y directo de los cuatro Evangelios canónicos, y en la investigación bíblica moderna suele considerarse el primero en redactarse —sirviendo como fuente narrativa y estructural principal para Mateo y Lucas—. La tradición antigua vinculó este texto con Juan Marcos, colaborador cercano de Pedro y Pablo (mencionado en Hechos y en cartas del Nuevo Testamento), recogiendo la predicación apostólica de Pedro; la crítica contemporánea suele situar su redacción final hacia el final de la guerra judeo-romana o poco después (alrededor de los años 65–75 d. C.), para una comunidad cristiana marcada por la persecución, la inseguridad y el peso del sufrimiento.\n\nSu propósito central es proclamar de inmediato quién es Jesús —el Mesías y el Hijo de Dios— y revelar cómo se cumple esa identidad no mediante triunfos políticos ni demostraciones espectaculares, sino por el camino desconcertante del servicio, el rechazo y la cruz. Para una comunidad expuesta a la presión y al martirio, Marcos muestra que seguir a Jesús implica caminar detrás de un Mesías sufriente que abre paso a la vida nueva desde el mismo corazón de la crisis.\n\n## 2. Contexto histórico, político y cultural\n\nEl relato se despliega en el siglo I bajo el dominio imperial de Roma, en un escenario donde la autoridad política y militar romana se entrelazaba con las estructuras religiosas de Judea y Galilea. En el mundo grecorromano y judío de la época, el poder se medía por la fuerza, el prestigio, el control territorial y las alianzas de influencia; frente a ese modelo, los grupos judíos esperaban de distintas maneras una intervención divina que restaurara a Israel y pusiera fin a la opresión extranjera.\n\nSi el Evangelio se escribió en un contexto de persecución o inestabilidad —ya sea en Roma tras las tensiones de mediados de siglo o en comunidades afectadas por el conflicto judeo-romano—, el tono de urgencia y prueba cobra especial relieve. Los creyentes enfrentaban el miedo a ser denunciados, la desorientación ante la tardanza o la forma inesperada de la liberación divina, y el riesgo de retroceder cuando el seguimiento se volvía costoso. Marcos ofrece un relato sobrio, tenso y realista que no edulcora el conflicto, pero afirma con firmeza la soberanía de Jesús sobre las fuerzas hostiles y sobre la muerte.\n\n## 3. Arquitectura narrativa y rasgos literarios\n\nMarcos avanza con un ritmo ágil, casi cinematográfico, enlazando escenas breves y contundentes. Tras un breve prólogo que introduce la voz profética, el bautismo y la prueba en el desierto (1:1–13), la primera gran mitad se concentra en Galilea y las regiones vecinas (1:14–8:26): Jesús enseña con autoridad, sana, expulsa espíritus inmundos y multiplica panes, mientras crece tanto la admiración de las multitudes como la hostilidad de los líderes religiosos y la incomprensión gradual de los discípulos.\n\nEl capítulo 8 marca el gran punto de inflexión del libro: la confesión de Pedro en Cesarea de Filipo (8:27–30) abre paso a los tres anuncios de la pasión (8:31; 9:31; 10:32–34) y a un tramo de camino y formación donde Jesús redefine el discipulado en términos de abajamiento y entrega (8:27–10:52). Desde el capítulo 11 en adelante, la acción se concentra en Jerusalén y en la semana decisiva de la pasión, muerte y resurrección (11:1–16:8, con las conclusiones adicionales conocidas en la tradición manuscrita).\n\nEntre sus rasgos literarios más característicos destacan:\n\n- Un ritmo dinámico y directo: El uso frecuente de transiciones rápidas y de expresiones como «en seguida» o «al instante» (euthýs), que imprimen urgencia al avance del relato.\n\n- Relatos encajados («sándwich»): La inserción de una escena dentro de otra (por ejemplo, la higuera estéril en torno a la purificación del templo, o Jairo y la mujer con flujo de sangre) para que ambos episodios se interpreten mutuamente.\n\n- El llamado «secreto mesiánico»: Jesús suele pedir silencio tras sanaciones o expulsiones de demonios y solo revela abiertamente el alcance de su mesianismo en el horizonte de la cruz, evitando que se lo confunda con un rey militar o taumaturgo de moda.\n\n## 4. Retrato de Jesús y temas clave\n\nEn Marcos, Jesús aparece como un actor en movimiento constante, de autoridad inmediata sobre la enfermedad, las tormentas y los poderes espirituales adversos, pero al mismo tiempo profundamente humano: se conmueve, se indigna, siente cansancio, busca lugares apartados para orar y enfrenta la angustia en Getsemaní. Su título más alto —«Hijo de Dios»— resuena en el inicio (1:1, 11), es reconocido por fuerzas espirituales antes que por sus seguidores y encuentra su confirmación paradójica ante la cruz cuando un centurión romano declara: «Verdaderamente este hombre era Hijo de Dios» (15:39).\n\nEntre los temas clave que recorren el Evangelio sobresalen:\n\n- La cruz como clave del mesianismo: La identidad real de Jesús no se comprende plenamente hasta ver cómo entrega su vida en rescate por muchos (10:45).\n\n- La ceguera y la lentitud de los discípulos: A diferencia de otros relatos donde los discípulos aparecen más listos o firmes, Marcos muestra con franqueza su incomprensión, temor y fragilidad, haciendo del seguimiento un proceso de aprendizaje costoso más que un mérito propio.\n\n- Fe, seguimiento y discipulado: Seguir a Jesús significa negarse a uno mismo, tomar la cruz y servir a los demás, confiando en la palabra y el poder de Dios aun cuando el camino parezca cuesta arriba.\n\n## 5. Puente hacia la lectura del Evangelio\n\nLeer Marcos pide acompañar su movimiento rápido y fijarse en las tensiones que deja abiertas: quién entiende realmente quién es Jesús, qué pasa cuando las expectativas humanas chocan con su camino de entrega y cómo reaccionan quienes lo rodean. Su brevedad no significa superficialidad, sino condensación dramática: cada escena suele concentrar un gesto o una palabra decisiva.\n\nAl compararlo con Mateo y Lucas, conviene recordar que Marcos ofrece el esquema narrativo más escueto y crudo de los sinópticos, sin genealogías ni relatos de infancia, y con una tensión muy marcada entre la autoridad poderosa de Jesús y el escándalo de la cruz. Leerlo con atención permite percibir el pulso inicial del anuncio evangélico y su llamado a una fidelidad lúcida en medio de la prueba.",
  "LUK": "# Introducción al Evangelio de Lucas — Biblia Visual Interactiva (BVI)\n\n## 1. Panorama y propósito del libro\n\nEl Evangelio según san Lucas es el más extenso de los cuatro Evangelios canónicos y forma el primer tomo de una obra narrativa en dos partes junto con el libro de los Hechos de los Apóstoles. La tradición antigua identificó al autor con Lucas, médico y compañero de viaje de Pablo (mencionado en cartas paulinas como Colosenses y Filemón), mientras que la investigación bíblica moderna suele situar su composición final en las últimas décadas del siglo I (en torno a los años 80–90 d. C.), para una comunidad cristiana en el mundo grecorromano —con fuerte presencia o horizonte gentil— que necesitaba certeza histórica, solidez en la fe y una comprensión amplia de cómo el anuncio de Jesús alcanzaba a personas de distintos orígenes y condiciones.\n\nSu propósito central —explicitado en el prólogo de 1:1–4— es ofrecer a Teófilo y a sus lectores un relato ordenado y fidedigno de los acontecimientos cumplidos entre los creyentes, para que reconozcan con firmeza la verdad de lo que han recibido. Lucas presenta a Jesús como el Salvador enviado por Dios para toda la humanidad, cuya vida y obra se despliegan dentro de la historia real, cumplen las promesas de Israel y abren el camino de la salvación hasta los confines de la tierra.\n\n## 2. Contexto histórico, político y cultural\n\nEl relato se desarrolla en el siglo I dentro del entramado del Imperio romano, en diálogo constante entre las tradiciones y expectativas del judaísmo y el mundo cultural, social y político grecorromano. Lucas ancla la historia de Jesús en coordenadas políticas y cronológicas concretas —como el reinado de Herodes el Grande, el censo bajo Quirino, el gobierno de Tiberio y Poncio Pilato, o las figuras de Juan el Bautista y los sumos sacerdotes Anás y Caifás— para mostrar que el evangelio no ocurre en un mito intemporal, sino en el escenario real de la historia humana.\n\nEn ese mundo convivían profundas brechas sociales y culturales: diferencias de estatus, riqueza, género, origen étnico y cercanía o distancia respecto de la observancia religiosa judía y del templo de Jerusalén. Para comunidades que vivían en ciudades mediterráneas o en entornos mixtos marcados por el prestigio social romano y las tensiones religiosas de la época, Lucas ofrece una mirada que cuestiona las jerarquías de orgullo y exclusión, mostrando cómo la gracia de Dios alcanza precisamente a quienes suelen quedar al margen.\n\n## 3. Arquitectura narrativa y rasgos literarios\n\nLucas organiza su Evangelio como un viaje teológico y geográfico con un rumbo claro. Tras un prólogo literario formal y los relatos de infancia y preparación —que entrelazan los anuncios y nacimientos de Juan el Bautista y Jesús, la genealogía que llega hasta Adán y la prueba en el desierto (1:1–4:13)—, el ministerio de Jesús comienza en Galilea (4:14–9:50), donde proclama el año favorable del Señor, enseña, sana, libera y reúne discípulos.\n\nA partir de 9:51 se abre el gran tramo central del Evangelio —el extenso viaje hacia Jerusalén (9:51–19:27)—, articulado en torno a la subida decisiva de Jesús hacia la ciudad donde debe cumplirse su destino, combinando enseñanzas sobre el seguimiento, parábolas memorables y encuentros transformadores. Finalmente, el relato entra en Jerusalén y culmina con los acontecimientos de la pasión, la muerte, la resurrección y las apariciones del Resucitado (19:28–24:53), que dejan el escenario preparado para la expansión del mensaje en Hechos.\n\nEntre sus rasgos literarios más distintivos sobresalen:\n\n- Un estilo literario cultivado y narrativo: Lucas emplea un griego cuidado y flexible, capaz de alternar la prosa histórica con ecos del estilo bíblico griego (la Septuaginta), cánticos y escenas de gran carga dramática.\n\n- Relatos y parábolas propios: Es el Evangelio que conserva episodios y parábolas exclusivas de enorme resonancia —como el buen samaritano, el hijo pródigo o el padre misericordioso, Zaqueo o los discípulos en el camino de Emaús— y destaca una presencia notable de mujeres en la narración.\n\n- Simetrías y contrastes: Lucas suele contraponer figuras o actitudes (como el fariseo y el publicano, o el rico y Lázaro) y traza paralelismos cuidadosos entre Juan y Jesús, o entre la primera parte del relato y la segunda.\n\n## 4. Retrato de Jesús y temas clave\n\nEn Lucas, Jesús es retratado como un Salvador compasivo y cercano, lleno del Espíritu, que viene a buscar y salvar lo que se había perdido (19:10), a anunciar buenas noticias a los pobres, libertad a los cautivos y vista a los ciegos (4:18). Su oración constante en los momentos clave, su ternura hacia los enfermos, los pecadores, los marginados y las mujeres, y su actitud de perdón incluso en la cruz dibujan un rostro profundamente humano y a la vez regio y profético.\n\nEntre los temas clave que atraviesan el libro destacan:\n\n- La salvación universal y la compasión hacia los marginados: El alcance del evangelio no se encierra en fronteras estrechas; alcanza a los pobres, los excluidos, los recaudadores de impuestos, los samaritanos y los gentiles.\n\n- El Espíritu Santo y la oración: El Espíritu impulsa, guía y acompaña a Jesús desde su concepción y bautismo hasta el inicio de su misión, en un marco de constante diálogo con el Padre en la oración.\n\n- Dinero, desprendimiento y hospitalidad: Lucas presta especial atención al uso de los bienes materiales, el peligro de la codicia, el compartir a la mesa y la verdadera riqueza ante Dios, junto con un tono constante de gozo, alabanza y paz.\n\n## 5. Puente hacia la lectura del Evangelio\n\nAl leer Lucas, conviene seguir el hilo del camino: observar cómo cada escena acerca a Jesús a personas concretas y cómo todo el relato avanza con determinación hacia Jerusalén, el lugar de la entrega y del cumplimiento. También ayuda prestar atención a las conversaciones alrededor de la mesa, las parábolas y los momentos de oración, donde Lucas suele concentrar el corazón de su enseñanza.\n\nFrente a Mateo y Marcos, Lucas comparte el esquema sinóptico general pero aporta una amplitud histórica y literaria propia, con una sensibilidad muy marcada hacia la misericordia, el perdón y la apertura a todos los pueblos. Leerlo sin forzar que repita exactamente el mismo enfoque que los otros Evangelios permite apreciar su tono sereno y abarcador y ver cómo su relato enlaza la historia de Jesús con la vida de la Iglesia.",
  "JHN": "# Introducción al Evangelio de Juan — Biblia Visual Interactiva (BVI)\n\n## 1. Panorama y propósito del libro\n\nEl Evangelio según san Juan ocupa un lugar singular dentro de los cuatro Evangelios canónicos: ofrece una mirada teológica y narrativa profunda, contemplativa y simbólica sobre Jesús, distinta del esquema sinóptico de Mateo, Marcos y Lucas. La tradición antigua vinculó este Evangelio con Juan, hijo de Zebedeo y uno de los discípulos más cercanos a Jesús, mientras que la investigación bíblica moderna suele hablar de una «tradición joánica» o de un discípulo testigo/redactor que dio forma final al texto hacia el final del siglo I (en torno a los años 90–100 d. C.), probablemente en un entorno urbano del Asia Menor (como Éfeso), para comunidades cristianas que atravesaban tensiones internas, debates sobre la identidad de Jesús y conflictos o separaciones respecto de las sinagogas locales.\n\nSu propósito central queda formulado de manera explícita en 20:30–31: que los lectores crean que Jesús es el Mesías, el Hijo de Dios, y que al creer tengan vida en su nombre. Más que limitarse a contar hechos del pasado como una crónica externa, Juan busca conducir al lector a un encuentro personal y decisivo con Jesús como la Palabra eterna hecha carne, fuente de luz y vida eterna.\n\n## 2. Contexto histórico, político y cultural\n\nEl relato se sitúa en el siglo I, en un mundo atravesado por el poder imperial romano, la diversidad cultural del Mediterráneo y las tensiones religiosas dentro del judaísmo posterior a la destrucción del templo de Jerusalén en el año 70 d. C. A diferencia de los sinópticos —donde gran parte del ministerio público transcurre en Galilea y el viaje a Jerusalén ocurre hacia el final—, Juan mueve con frecuencia el foco entre Galilea, Judea, Samaria y Jerusalén, articulando el relato en torno a las grandes fiestas judías (Pascua, Tabernáculos y Dedicación).\n\nEn el trasfondo comunitario del Evangelio se perciben discusiones intensas sobre qué significa ser pueblo de Dios, cuál es el lugar de las Escrituras, del templo y de las fiestas judías frente a la persona de Jesús, y cómo sostener la fe cuando surgen posturas divididas sobre quién es Él. En ese escenario, Juan presenta a Jesús como quien asume y lleva a plenitud el sentido profundo de las instituciones y símbolos de Israel, al tiempo que llama a una decisión clara de fe en medio de la oposición y la incomprensión.\n\n## 3. Arquitectura narrativa y rasgos literarios\n\nEl Evangelio de Juan tiene una arquitectura muy reconocible y cuidada. Comienza con un prólogo solemne y poético (1:1–18) que presenta al Lógos («la Palabra» o «el Verbo») preexistente junto a Dios, creador, luz verdadera y encarnado en Jesús. A continuación, la primera gran mitad (capítulos 1–12), a menudo llamada «el libro de los signos», entrelaza siete señales o prodigios emblemáticos de Jesús (desde el agua convertida en vino en Caná hasta la resurrección de Lázaro) con extensos discursos y diálogos explicativos sobre su identidad y su obra.\n\nLa segunda gran mitad (capítulos 13–21), frecuentemente denominada «el libro de la hora» o de la glorificación, concentra la mirada en la última noche con los discípulos —incluyendo el lavatorio de los pies y los largos discursos de despedida y oración de los capítulos 13–17—, seguida por la pasión, muerte, resurrección y apariciones de Jesús (capítulos 18–20, con el capítulo 21 como epílogo que incluye la pesca milagrosa y la restauración de Pedro).\n\nEntre sus rasgos literarios más característicos destacan:\n\n- Lenguaje simbólico y doble sentido: Términos cotidianos como luz, tinieblas, agua, pan, vida, verdad o nacer de nuevo / nacer de lo alto funcionan en dos niveles: uno material o inmediato que los interlocutores suelen malinterpretar, y otro espiritual y profundo que Jesús revela.\n\n- Diálogos e incomprensión progresiva: En lugar de centrarse en parábolas breves como los sinópticos, Juan desarrolla extensas conversaciones (con Nicodemo, la mujer samaritana, las autoridades religiosas o los discípulos) donde una pregunta o malentendido abre paso a una enseñanza mayor.\n\n- Las expresiones «Yo soy»: Jesús utiliza frases solemnes con «Yo soy» (egṓ eimí), tanto en afirmaciones absolutas que resuenan con la revelación divina del Antiguo Testamento como en metáforas clave (el pan de vida, la luz del mundo, la puerta, el buen pastor, la resurrección y la vida, el camino, la verdad y la vida, la vid verdadera).\n\n## 4. Retrato de Jesús y temas clave\n\nEn Juan, Jesús es retratado desde el primer versículo con una altísima densidad teológica: es el Verbo eterno que estaba con Dios y era Dios, el enviado del Padre que hace visible al Dios invisible y cuya «hora» de entrega en la cruz es, paradójicamente, su glorificación y revelación suprema. A la vez, es un Jesús cercano y concreto que se cansa junto a un pozo, llora ante la tumba de un amigo, lava los pies de los suyos y cuida de su madre al pie de la cruz.\n\nEntre los temas clave que recorren el libro destacan:\n\n- La vida eterna y la fe: La vida plena no se reduce a una promesa lejana después de la muerte; comienza ya al conocer y creer en el Padre y en Jesucristo a quien Él envió, expresada en una confianza viva y perseverante.\n\n- Luz frente a tinieblas y el juicio de la respuesta: La venida de Jesús introduce una claridad decisiva en el mundo; la reacción de acogida o rechazo ante su palabra y sus obras define la postura de cada persona frente a la luz.\n\n- Amor, permanencia y unidad: En la segunda mitad del libro cobra especial fuerza el mandamiento de amarse unos a otros como Jesús ha amado, la permanencia en su amor y en su palabra, el don del Espíritu (el Defensor o Paráclito) y la comunión de los creyentes.\n\n## 5. Puente hacia la lectura del Evangelio\n\nLeer Juan pide detenerse sin apuro: muchas escenas parecen sencillas en la superficie, pero cada palabra, gesto o contraste suele cargar un sentido más hondo que se va desplegando a lo largo del libro. Conviene observar cómo cada milagro o signo apunta más allá del prodigio mismo hacia quién es Jesús y qué vida ofrece.\n\nFrente a los Evangelios sinópticos, Juan no busca repetir el mismo itinerario ni el mismo estilo discursivo, sino ofrecer una lectura contemplativa y penetrante centrada en la identidad divina de Jesús, en su relación con el Padre y en el llamado a creer y permanecer en Él. Leerlo respetando su voz propia permite entrar en el corazón teológico del cuarto Evangelio sin forzar comparaciones mecánicas."
};
  let laboratorioAbierto = $state(false);
  const esLaboratorio = resolve('/').includes('/pruebas');
  import { onMount } from 'svelte';
  import { obtenerCapituloBVI, idCanonico, numeroCanonico } from '../lib/data/biblia/registro-capitulos';
  import BannerNarrativo from '../lib/components/biblia/BannerNarrativo.svelte';
  import RecursosBloque from '../lib/components/biblia/RecursosBloque.svelte';
  import BloqueIntroductorio from '../lib/components/biblia/BloqueIntroductorio.svelte';
  import { obtenerIntroduccionesAntesDe, obtenerCierresDespuesDe } from '../lib/data/biblia/registro-introducciones';

  type Versiculo = { verse: number; text: string };
  type Libro = { name: string; chapters: Record<string, Versiculo[]> };

  const libros = [{"id":1,"name":"Génesis"},{"id":2,"name":"Éxodo"},{"id":3,"name":"Levítico"},{"id":4,"name":"Números"},{"id":5,"name":"Deuteronomio"},{"id":6,"name":"Josué"},{"id":7,"name":"Jueces"},{"id":8,"name":"Rut"},{"id":9,"name":"1 Samuel"},{"id":10,"name":"2 Samuel"},{"id":11,"name":"1 Reyes"},{"id":12,"name":"2 Reyes"},{"id":13,"name":"1 Crónicas"},{"id":14,"name":"2 Crónicas"},{"id":15,"name":"Esdras"},{"id":16,"name":"Nehemías"},{"id":17,"name":"Ester"},{"id":18,"name":"Job"},{"id":19,"name":"Salmos"},{"id":20,"name":"Proverbios"},{"id":21,"name":"Eclesiastés"},{"id":22,"name":"Cantares"},{"id":23,"name":"Isaías"},{"id":24,"name":"Jeremías"},{"id":25,"name":"Lamentaciones"},{"id":26,"name":"Ezequiel"},{"id":27,"name":"Daniel"},{"id":28,"name":"Oseas"},{"id":29,"name":"Joel"},{"id":30,"name":"Amós"},{"id":31,"name":"Abdías"},{"id":32,"name":"Jonás"},{"id":33,"name":"Miqueas"},{"id":34,"name":"Nahúm"},{"id":35,"name":"Habacuc"},{"id":36,"name":"Sofonías"},{"id":37,"name":"Hageo"},{"id":38,"name":"Zacarías"},{"id":39,"name":"Malaquías"},{"id":40,"name":"Mateo"},{"id":41,"name":"Marcos"},{"id":42,"name":"Lucas"},{"id":43,"name":"Juan"},{"id":44,"name":"Hechos"},{"id":45,"name":"Romanos"},{"id":46,"name":"1 Corintios"},{"id":47,"name":"2 Corintios"},{"id":48,"name":"Gálatas"},{"id":49,"name":"Efesios"},{"id":50,"name":"Filipenses"},{"id":51,"name":"Colosenses"},{"id":52,"name":"1 Tesalonicenses"},{"id":53,"name":"2 Tesalonicenses"},{"id":54,"name":"1 Timoteo"},{"id":55,"name":"2 Timoteo"},{"id":56,"name":"Tito"},{"id":57,"name":"Filemón"},{"id":58,"name":"Hebreos"},{"id":59,"name":"Santiago"},{"id":60,"name":"1 Pedro"},{"id":61,"name":"2 Pedro"},{"id":62,"name":"1 Juan"},{"id":63,"name":"2 Juan"},{"id":64,"name":"3 Juan"},{"id":65,"name":"Judas"},{"id":66,"name":"Apocalipsis"}];

  type VersionApi = { id: string; name: string; abbreviation?: string };
  type LibroApi = { id: string; name: string };
  type CapituloApi = { id: string; number: string };
  const apiKey = 'Uou_17CaU7dE4j_hYXI0I';
  const apiUrl = 'https://rest.api.bible/v1';
  type Seccion = 'Inicio' | 'Biblia' | 'Catálogo' | 'Explorar';
  let seccion = $state<Seccion>('Biblia');
  let tamanoLetra = $state(19);
  let modoNoche = $state(false);
  let modoLectura = $state<'Lectura' | 'Estudio' | 'Devocional'>('Estudio');
  let temaLectura = $state('Clásico');
  let estiloDivisiones = $state<'Editorial' | 'Minimalista' | 'Banner CSS' | 'Banner imagen'>('Banner imagen');
  let version = $state('local');
  let versiones = $state<VersionApi[]>([]);
  let librosApi = $state<LibroApi[]>([]);
  let capitulosApi = $state<CapituloApi[]>([]);
  let libroApiId = $state('');
  let capituloApiId = $state('');
  let contenidoApi = $state('');
  let avisoVersiones = $state('');
  let libroId = $state(43);
  // Referencia única, independiente de la traducción elegida.
  let referencia = $state({ book: 'JHN', chapter: 1 });
  const recursosIntroducciones: Record<string, import('../lib/data/biblia/registro-capitulos').TarjetaRecurso[]> = {"MAT":[{"id":"mat-intro-rve-01","title":"Jesús, el Mesías prometido","type":"rve","image":"/biblia-visual-interactiva/imagenes/introducciones/mateo/rve-01.webp","visual":{"src":"/biblia-visual-interactiva/imagenes/introducciones/mateo/rve-01.webp","alt":"Jesús, el Mesías prometido","reference":"Introducción al Evangelio de Mateo"}},{"id":"mat-intro-rve-02","title":"El mundo en tiempos de Jesús","type":"rve","image":"/biblia-visual-interactiva/imagenes/introducciones/mateo/rve-02.webp","visual":{"src":"/biblia-visual-interactiva/imagenes/introducciones/mateo/rve-02.webp","alt":"El mundo en tiempos de Jesús","reference":"Introducción al Evangelio de Mateo"}},{"id":"mat-intro-rve-03","title":"La arquitectura del Evangelio","type":"rve","image":"/biblia-visual-interactiva/imagenes/introducciones/mateo/rve-03.webp","visual":{"src":"/biblia-visual-interactiva/imagenes/introducciones/mateo/rve-03.webp","alt":"La arquitectura del Evangelio","reference":"Introducción al Evangelio de Mateo"}},{"id":"mat-intro-rve-04","title":"¿Quién es Jesús según Mateo?","type":"rve","image":"/biblia-visual-interactiva/imagenes/introducciones/mateo/rve-04.webp","visual":{"src":"/biblia-visual-interactiva/imagenes/introducciones/mateo/rve-04.webp","alt":"¿Quién es Jesús según Mateo?","reference":"Introducción al Evangelio de Mateo"}},{"id":"mat-intro-rve-05","title":"El Reino y la vida del discípulo","type":"rve","image":"/biblia-visual-interactiva/imagenes/introducciones/mateo/rve-05.webp","visual":{"src":"/biblia-visual-interactiva/imagenes/introducciones/mateo/rve-05.webp","alt":"El Reino y la vida del discípulo","reference":"Introducción al Evangelio de Mateo"}}]};
  let introduccion = $derived(esLaboratorio ? introducciones[referencia.book] : undefined);
  let libro = $state<Libro | null>(null);
  let capitulo = $state(1);
  let error = $state('');
  let cargando = $state(true);

  let totalCapitulos = $derived(libro ? Object.keys(libro.chapters).length : 0);
  let versiculos = $derived(libro?.chapters[String(capitulo)] ?? []);
  let numeroCapituloApi = $derived(Number(capitulosApi.find((item) => item.id === capituloApiId)?.number ?? 0));
  let capituloBVI = $derived(obtenerCapituloBVI(referencia.book, referencia.chapter));
  let divisionesActuales = $derived(capituloBVI?.sections ?? []);
  let bloquesEstudio = $derived(capituloBVI?.blocks ?? []);
  let bloquesDevocional = $derived(capituloBVI?.devotionals ?? []);
  let versiculosApi = $state<Versiculo[]>([]);

  function extraerVersiculosHtml(html: string): Versiculo[] {
    const documento = new DOMParser().parseFromString(html, 'text/html');
    const resultado: Versiculo[] = [];
    let actual: Versiculo | null = null;
    const recorrido = documento.createTreeWalker(documento.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (recorrido.nextNode()) {
      const nodo = recorrido.currentNode;
      if (nodo.nodeType === Node.ELEMENT_NODE) {
        const elemento = nodo as Element;
        if (elemento.classList.contains('v') && elemento.hasAttribute('data-number')) {
          const numero = Number(elemento.getAttribute('data-number'));
          if (numero > 0 && numero <= 176) {
            actual = { verse: numero, text: '' };
            resultado.push(actual);
          }
        }
      } else if (actual && nodo.parentElement && !nodo.parentElement.closest('.v, .c, .s, .r, .f, .x')) {
        actual.text += (nodo.textContent ?? '') + ' ';
      }
    }
    return resultado.filter((v) => v.text.trim()).map((v) => ({ ...v, text: v.text.replace(/\s+/g, ' ').trim() }));
  }

  let solicitudActual = 0;

  async function cargarLibro(id: number, capituloDeseado = 1) {
    const solicitud = ++solicitudActual;
    cargando = true;
    error = '';
    try {
      const archivo = String(id).padStart(2, '0');
      const respuesta = await fetch(`${resolve('/')}bibles/rv1909/${archivo}.json`);
      if (!respuesta.ok) throw new Error(`No se pudo cargar el libro (HTTP ${respuesta.status})`);
      const datos: Libro = await respuesta.json();
      if (!datos.chapters?.['1']) throw new Error('El archivo no contiene capítulos válidos');
      if (solicitud !== solicitudActual) return;
      libro = datos;
      capitulo = capituloDeseado === 0 && esLaboratorio && introducciones[idCanonico(id)] ? 0 : datos.chapters[String(capituloDeseado)] ? capituloDeseado : 1;
      libroId = id;
      referencia = { book: idCanonico(id), chapter: capitulo };
    } catch (e) {
      if (solicitud !== solicitudActual) return;
      error = e instanceof Error ? e.message : String(e);
    } finally {
      if (solicitud === solicitudActual) cargando = false;
    }
  }

  async function pedirApi<T>(ruta: string): Promise<T> {
    const respuesta = await fetch(apiUrl + ruta, { headers: { 'api-key': apiKey } });
    if (!respuesta.ok) throw new Error('API.Bible respondió HTTP ' + respuesta.status);
    const json = await respuesta.json();
    return json.data as T;
  }

  async function cargarVersiones() {
    try {
      const disponibles = await pedirApi<VersionApi[]>('/bibles?language=spa');
      const permitidas = new Set(['LBLA', 'NBLA', 'NTV']);
      versiones = disponibles.filter((item) => permitidas.has(item.abbreviation?.toUpperCase() ?? ''));
      if (!versiones.length) avisoVersiones = 'Tu cuenta no tiene traducciones en español disponibles.';
    } catch (e) {
      avisoVersiones = 'No se pudieron consultar otras versiones: ' + String(e);
    }
  }

  let solicitudApi = 0;
  async function elegirVersion(id: string) {
    const destino = { ...referencia };
    version = id;
    if (id === 'local') {
      ++solicitudApi;
      error = '';
      cargando = false;
      await cargarLibro(numeroCanonico(destino.book) || 1, destino.chapter);
      return;
    }
    const solicitud = ++solicitudApi;
    cargando = true;
    error = '';
    contenidoApi = '';
    versiculosApi = [];
    try {
      const datos = await pedirApi<LibroApi[]>('/bibles/' + encodeURIComponent(id) + '/books');
      if (solicitud !== solicitudApi) return;
      const idsCanonicos = new Set(Array.from({ length: 66 }, (_, i) => idCanonico(i + 1)));
      librosApi = datos.filter((item) => idsCanonicos.has(item.id));
      if (!librosApi.length) throw new Error('Esta versión no tiene libros disponibles');
      const libroDestino = librosApi.find((item) => item.id === destino.book) ?? librosApi[0];
      await elegirLibroApi(libroDestino.id, solicitud, destino.chapter);
    } catch (e) {
      if (solicitud === solicitudApi) error = String(e);
    } finally {
      if (solicitud === solicitudApi) cargando = false;
    }
  }

  async function elegirLibroApi(id: string, solicitud = ++solicitudApi, capituloDeseado = 1) {
    if (solicitud === solicitudApi) { cargando = true; error = ''; }
    try {
      const datos = await pedirApi<CapituloApi[]>('/bibles/' + encodeURIComponent(version) + '/books/' + encodeURIComponent(id) + '/chapters');
      if (solicitud !== solicitudApi) return;
      libroApiId = id;
      capitulosApi = datos.filter((item) => /^\d+$/.test(item.number));
      if (!capitulosApi.length) throw new Error('No hay capítulos disponibles');
      const capituloDestino = capitulosApi.find((item) => Number(item.number) === capituloDeseado) ?? capitulosApi[0];
      await elegirCapituloApi(capituloDeseado === 0 && esLaboratorio && introducciones[id] ? '__intro__' : capituloDestino.id, solicitud);
    } catch (e) {
      if (solicitud === solicitudApi) error = String(e);
    } finally {
      if (solicitud === solicitudApi) cargando = false;
    }
  }

  async function elegirCapituloApi(id: string, solicitud = ++solicitudApi) {
    if (solicitud === solicitudApi) { cargando = true; error = ''; }
    try {
      if (id === '__intro__' && esLaboratorio && introducciones[libroApiId]) {
        capituloApiId = id;
        referencia = { book: libroApiId, chapter: 0 };
        versiculosApi = []; contenidoApi = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const datos = await pedirApi<{ content: string }>('/bibles/' + encodeURIComponent(version) + '/chapters/' + encodeURIComponent(id) + '?content-type=html&include-notes=false&include-titles=false');
      if (solicitud !== solicitudApi) return;
      const versiculos = extraerVersiculosHtml(datos.content);
      capituloApiId = id;
      referencia = { book: libroApiId, chapter: Number(capitulosApi.find((item) => item.id === id)?.number ?? 1) };
      versiculosApi = versiculos;
      contenidoApi = versiculos.length ? '' : new DOMParser().parseFromString(datos.content, 'text/html').body.textContent ?? '';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      if (solicitud === solicitudApi) error = String(e);
    } finally {
      if (solicitud === solicitudApi) cargando = false;
    }
  }

  onMount(() => { void cargarLibro(43); void cargarVersiones(); });

  function cambiarCapitulo(nuevo: number) {
    if (nuevo < (introduccion ? 0 : 1) || nuevo > totalCapitulos) return;
    capitulo = nuevo;
    referencia = { book: idCanonico(libroId), chapter: nuevo };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<svelte:head>
  <title>BVI | Lector bíblico</title>
  <meta name="description" content="Leé la Biblia Reina-Valera 1909 en Biblia Visual Interactiva." />
</svelte:head>

<div class:oscuro={modoNoche} class="app">
  <header class="encabezado">
    <div class="header-interior">
      <button class="marca" onclick={() => seccion = 'Biblia'} aria-label="Ir al lector bíblico">
        <span class="simbolo">✦</span><strong>BVI</strong><span class="nombre">Biblia Visual Interactiva</span>
      </button>
      <nav class="menu" aria-label="Navegación principal">
        {#each ['Inicio', 'Biblia', 'Catálogo', 'Explorar'] as opcion}
          <button class:activo={seccion === opcion} onclick={() => seccion = opcion as Seccion}>{opcion}</button>
        {/each}
      </nav>
      <details class="perfil">
        <summary aria-label="Abrir perfil y preferencias" title="Perfil y preferencias">
          <span aria-hidden="true">◉</span><span>Perfil</span>
        </summary>
        <div class="panel-perfil">
          <p class="panel-titulo">Mi espacio BVI</p>
          <p class="panel-ayuda">Preferencias de lectura</p>
          <div class="opcion-perfil">
            <span>Tamaño del texto</span>
            <div class="controles-perfil">
              <button onclick={() => tamanoLetra = Math.max(15, tamanoLetra - 1)} disabled={tamanoLetra === 15} aria-label="Reducir letra">A−</button>
              <span>{tamanoLetra}px</span>
              <button onclick={() => tamanoLetra = Math.min(26, tamanoLetra + 1)} disabled={tamanoLetra === 26} aria-label="Aumentar letra">A+</button>
            </div>
          </div>
          <div class="opcion-perfil">
            <span>Modo nocturno</span>
            <button class="alternar-perfil" onclick={() => modoNoche = !modoNoche}>{modoNoche ? 'Activado' : 'Desactivado'}</button>
          </div>
          <label class="opcion-perfil">
            <span>Modo de lectura</span>
            <select bind:value={modoLectura} aria-label="Modo de lectura">
              <option value="Lectura">Lectura</option>
              <option value="Estudio">Estudio</option>
              <option value="Devocional">Devocional</option>
            </select>
          </label>
          <p class="panel-nota">El modo Estudio es el predeterminado. Los recursos propios de cada modo se desarrollarán próximamente.</p>
          <label class="opcion-perfil">
            <span>Estilo de divisiones</span>
            <select bind:value={estiloDivisiones} aria-label="Estilo de divisiones">
              <option value="Editorial">Editorial</option>
              <option value="Minimalista">Minimalista</option>
              <option value="Banner CSS">Banner CSS</option>
              <option value="Banner imagen">Banner con imagen</option>
            </select>
          </label>
          <label class="opcion-perfil">
            <span>Temas</span>
            <select bind:value={temaLectura} aria-label="Tema de lectura">
              <option value="Clásico">Clásico</option>
            </select>
          </label>
          <p class="panel-nota">Más fuentes y estilos visuales estarán disponibles próximamente.</p>
          <p class="panel-nota">Por ahora no necesitás crear una cuenta.</p>
        </div>
      </details>
    </div>
  </header>

  <main class="contenedor">
    {#if esLaboratorio}
    <div class="acceso-editorial"><button type="button" onclick={() => laboratorioAbierto = !laboratorioAbierto} aria-expanded={laboratorioAbierto}>{laboratorioAbierto ? "Cerrar laboratorio editorial" : "Abrir laboratorio editorial"}</button></div>
    {#if laboratorioAbierto}
      <section class="demo-editorial"><h2>Laboratorio editorial BVI</h2><p>Demostración independiente. No es un estudio aprobado.</p><TextoEditorial markdown={originales.demo.markdown}/></section>
    {/if}
    {/if}
    {#if seccion !== 'Biblia'}
      <section class="proximamente">
        <p class="seccion">BIBLIA VISUAL INTERACTIVA</p>
        <h1>{seccion}</h1>
        <p>Estamos preparando esta sección. Mientras tanto, podés leer la Biblia completa en el lector.</p>
        <button class="volver" onclick={() => seccion = 'Biblia'}>Abrir la Biblia →</button>
      </section>
    {:else}
      <div class="lectura-encabezado">
        <span>LECTOR BÍBLICO</span>
        <span class="modo-actual">{modoLectura}</span>
      </div>
    <section class="lector" aria-label="Lector de la Biblia">
      <div class="versiones">
        <label for="version-biblia">Traducción</label>
        <select id="version-biblia" value={version} onchange={(evento) => void elegirVersion(evento.currentTarget.value)}>
          <option value="local">Reina-Valera 1909 · Local</option>
          {#each versiones as opcion (opcion.id)}
            <option value={opcion.id}>{opcion.name} ({opcion.abbreviation ?? 'API'})</option>
          {/each}
        </select>
        {#if avisoVersiones}<p class="aviso">{avisoVersiones}</p>{/if}
      </div>
      {#if cargando}
        <p class="estado" role="status">Cargando libro…</p>
      {:else if error}
        <p class="estado error" role="alert">No pudimos cargar la Biblia: {error}</p>
      {:else if version !== 'local'}
        <div class="barra barra-api">
          <label class="selector"><span>Libro</span>
            <select value={libroApiId} onchange={(evento) => void elegirLibroApi(evento.currentTarget.value)}>
              {#each librosApi as opcion (opcion.id)}<option value={opcion.id}>{opcion.name}</option>{/each}
            </select>
          </label>
          <label class="selector"><span>Capítulo</span>
            <select value={capituloApiId} onchange={(evento) => void elegirCapituloApi(evento.currentTarget.value)}>
              {#if introduccion}<option value="__intro__">Introducción</option>{/if}
              {#each capitulosApi as opcion (opcion.id)}<option value={opcion.id}>{opcion.number}</option>{/each}
            </select>
          </label>
        </div>
        <article class="texto" style:--tamano-letra={`${tamanoLetra}px`}>
          {#if referencia.chapter === 0 && introduccion}
            <TextoEditorial markdown={introduccion}/>
            <RecursosBloque tarjetas={recursosIntroducciones[referencia.book] ?? []} posicion="centro" />
          {:else}
          <h2 class="titulo-lectura">{librosApi.find((item) => item.id === libroApiId)?.name ?? 'Biblia'} {numeroCapituloApi}</h2>
          {#if versiculosApi.length}
            {#each versiculosApi as versiculo (versiculo.verse)}
              {#each obtenerIntroduccionesAntesDe(referencia.book, referencia.chapter, versiculo.verse, esLaboratorio, modoLectura) as bloque (bloque.id)}
                <BloqueIntroductorio {bloque} modo={modoLectura} estilo={estiloDivisiones} libro={referencia.book} capitulo={referencia.chapter} />
              {/each}
              {#each divisionesActuales.filter((division) => division.startVerse === versiculo.verse) as division (division.id)}
                <BannerNarrativo division={division} estilo={estiloDivisiones} libro={version === 'local' ? (libro?.name ?? '') : (librosApi.find(item => item.id === libroApiId)?.name ?? 'Biblia')} capitulo={version === 'local' ? capitulo : numeroCapituloApi} imagen={division.bannerImage ?? capituloBVI?.bannerImage} />
              {/each}
              {#each divisionesActuales.filter((division) => division.startVerse === versiculo.verse) as division (division.id)}
                {#if modoLectura === 'Estudio'}<RecursosBloque posicion="inicio" tarjetas={bloquesEstudio.find((bloque) => bloque.divisionId === division.id)?.contexto ?? []} />{/if}
              {/each}
              <p class="versiculo"><sup>{versiculo.verse}</sup>{versiculo.text}</p>
              {#each bloquesEstudio.filter((bloque) => divisionesActuales.some((division) => division.id === bloque.divisionId) && bloque.afterVerse === versiculo.verse) as bloque (bloque.divisionId)}
                {#if modoLectura === 'Estudio'}<RecursosBloque posicion="centro" tarjetas={bloque.central} />{/if}
              {/each}
              {#each divisionesActuales.filter((division) => division.endVerse === versiculo.verse) as division (division.id)}
                {#if modoLectura === 'Estudio'}<RecursosBloque posicion="final" tarjetas={bloquesEstudio.find((bloque) => bloque.divisionId === division.id)?.ensenanza ?? []} />{:else if modoLectura === 'Devocional'}<RecursosBloque posicion="final" tarjetas={bloquesDevocional.find((bloque) => bloque.divisionId === division.id)?.devocional ?? []} />{/if}
              {/each}
              {#each obtenerCierresDespuesDe(referencia.book, referencia.chapter, versiculo.verse, esLaboratorio, modoLectura) as bloque (bloque.id)}
                <BloqueIntroductorio {bloque} modo={modoLectura} estilo={estiloDivisiones} libro={referencia.book} capitulo={referencia.chapter} />
              {/each}
            {/each}
          {:else}
            <div class="contenido-api">{contenidoApi}</div>
          {/if}
          {/if}
        </article>
        <nav class="navegacion" aria-label="Navegación entre capítulos">
          <button onclick={() => { const i = capitulosApi.findIndex((c) => c.id === capituloApiId); if (i > 0) void elegirCapituloApi(capitulosApi[i - 1].id); else if (i === 0 && introduccion) void elegirCapituloApi('__intro__'); }} disabled={referencia.chapter === 0 || (numeroCapituloApi <= 1 && !introduccion)}>← Anterior</button>
          <span>{referencia.chapter === 0 ? 'Introducción' : `${numeroCapituloApi} de ${capitulosApi.length}`}</span>
          <button onclick={() => { const i = capitulosApi.findIndex((c) => c.id === capituloApiId); if (i < capitulosApi.length - 1) void elegirCapituloApi(capitulosApi[i + 1].id); }} disabled={numeroCapituloApi >= capitulosApi.length}>Siguiente →</button>
        </nav>
      {:else if libro}
        <div class="barra">
          <label class="selector selector-libro">
            <span>Libro</span>
            <select value={libroId} onchange={(evento) => void cargarLibro(Number(evento.currentTarget.value))} aria-label="Seleccionar libro de la Biblia">
              {#each libros as opcion}
                <option value={opcion.id}>{opcion.name}</option>
              {/each}
            </select>
          </label>
          <label class="selector">
            <span>Capítulo</span>
            <select
              value={capitulo}
              onchange={(evento) => cambiarCapitulo(Number(evento.currentTarget.value))}
              aria-label="Seleccionar capítulo"
            >
              {#if introduccion}<option value={0}>Introducción</option>{/if}
              {#each Array.from({ length: totalCapitulos }, (_, i) => i + 1) as numero}
                <option value={numero}>{numero}</option>
              {/each}
            </select>
          </label>
        </div>

        <article class="texto" style:--tamano-letra={`${tamanoLetra}px`}>
          {#if capitulo === 0 && introduccion}
            <TextoEditorial markdown={introduccion}/>
            <RecursosBloque tarjetas={recursosIntroducciones[referencia.book] ?? []} posicion="centro" />
          {:else}
          <h2 class="titulo-lectura">{libro.name} {capitulo}</h2>
          {#each versiculos as versiculo (versiculo.verse)}
            {#each obtenerIntroduccionesAntesDe(referencia.book, referencia.chapter, versiculo.verse, esLaboratorio, modoLectura) as bloque (bloque.id)}
              <BloqueIntroductorio {bloque} modo={modoLectura} estilo={estiloDivisiones} libro={referencia.book} capitulo={referencia.chapter} />
            {/each}
            {#each divisionesActuales.filter((division) => division.startVerse === versiculo.verse) as division (division.id)}
              <BannerNarrativo division={division} estilo={estiloDivisiones} libro={version === 'local' ? (libro?.name ?? '') : (librosApi.find(item => item.id === libroApiId)?.name ?? 'Biblia')} capitulo={version === 'local' ? capitulo : numeroCapituloApi} imagen={division.bannerImage ?? capituloBVI?.bannerImage} />
            {/each}
            {#each divisionesActuales.filter((division) => division.startVerse === versiculo.verse) as division (division.id)}
              {#if modoLectura === 'Estudio'}<RecursosBloque posicion="inicio" tarjetas={bloquesEstudio.find((bloque) => bloque.divisionId === division.id)?.contexto ?? []} />{/if}
            {/each}
            <p class="versiculo"><sup>{versiculo.verse}</sup>{versiculo.text}</p>
            {#each bloquesEstudio.filter((bloque) => divisionesActuales.some((division) => division.id === bloque.divisionId) && bloque.afterVerse === versiculo.verse) as bloque (bloque.divisionId)}
              {#if modoLectura === 'Estudio'}<RecursosBloque posicion="centro" tarjetas={bloque.central} />{/if}
            {/each}
            {#each divisionesActuales.filter((division) => division.endVerse === versiculo.verse) as division (division.id)}
              {#if modoLectura === 'Estudio'}<RecursosBloque posicion="final" tarjetas={bloquesEstudio.find((bloque) => bloque.divisionId === division.id)?.ensenanza ?? []} />{:else if modoLectura === 'Devocional'}<RecursosBloque posicion="final" tarjetas={bloquesDevocional.find((bloque) => bloque.divisionId === division.id)?.devocional ?? []} />{/if}
            {/each}
            {#each obtenerCierresDespuesDe(referencia.book, referencia.chapter, versiculo.verse, esLaboratorio, modoLectura) as bloque (bloque.id)}
              <BloqueIntroductorio {bloque} modo={modoLectura} estilo={estiloDivisiones} libro={referencia.book} capitulo={referencia.chapter} />
            {/each}
          {/each}
          {/if}
        </article>

        <nav class="navegacion" aria-label="Navegación entre capítulos">
          <button onclick={() => cambiarCapitulo(capitulo - 1)} disabled={capitulo === (introduccion ? 0 : 1)}>← Anterior</button>
          <span>{capitulo === 0 ? 'Introducción' : `${capitulo} de ${totalCapitulos}`}</span>
          <button onclick={() => cambiarCapitulo(capitulo + 1)} disabled={capitulo === totalCapitulos}>Siguiente →</button>
        </nav>
      {/if}
    </section>
    {/if}
    <footer>Biblioteca BVI · Lectura y recursos para profundizar en la Palabra</footer>
  </main>
</div>

<style>
  .acceso-editorial { margin: 12px 0; } .acceso-editorial button { padding: 9px 14px; border: 1px solid #568e7d; border-radius: 8px; background: transparent; color: inherit; cursor: pointer; } .demo-editorial { max-width: 680px; margin: 12px auto; padding: 18px; border: 1px solid #568e7d; border-radius: 12px; }

  :global(body) { background: #f5f7f3; color: #253a36; }
  .app { min-height: 100vh; background: #f5f7f3; transition: background .2s; }
  .header-interior { max-width: 1150px; margin: auto; width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
  .perfil { position: relative; flex-shrink: 0; }
  .perfil summary { display: flex; align-items: center; gap: 8px; cursor: pointer; border-radius: 999px; background: #e7f1eb; color: #24695b; padding: 10px 15px; font-size: 13px; font-weight: 700; list-style: none; }
  .perfil summary::-webkit-details-marker { display: none; }
  .perfil summary:focus-visible { outline: 2px solid #397b70; outline-offset: 3px; }
  .panel-perfil { position: absolute; top: calc(100% + 14px); right: 0; width: min(330px, calc(100vw - 24px)); z-index: 20; background: white; border: 1px solid #dfe9e1; border-radius: 15px; box-shadow: 0 18px 45px #1c38252b; padding: 22px; color: #253a36; }
  .panel-titulo { font-size: 17px; font-weight: 800; margin: 0 0 4px; }
  .panel-ayuda, .panel-nota { color: #71827a; font-size: 12px; margin: 0 0 16px; }
  .panel-nota { margin: 15px 0 0; }
  .opcion-perfil { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 12px 0; border-top: 1px solid #edf1ed; font-size: 13px; }
  .controles-perfil { display: flex; align-items: center; gap: 7px; }
  .controles-perfil button, .alternar-perfil { padding: 7px 9px; background: #e7f1eb; color: #24695b; }



  .lectura-encabezado { display: flex; justify-content: space-between; align-items: center; margin: 0 0 12px; font-size: 11px; font-weight: 800; letter-spacing: 1.5px; color: #478376; }
  .modo-actual { letter-spacing: 0; background: #e4efe7; padding: 6px 11px; border-radius: 20px; }
  .titulo-lectura { font-size: 26px; margin: 0 0 24px; color: #397b70; }
  .oscuro .titulo-lectura { color: #8ac5ad; }

  .opcion-perfil select { max-width: 165px; min-width: 110px; padding: 7px; font-size: 12px; }
  .menu { display: flex; align-items: center; gap: 5px; }
  .menu button { background: transparent; color: #667a71; padding: 12px 15px; border-radius: 9px; font-size: 14px; }
  .menu button:hover { background: #f0f5f1; }
  .menu button.activo { background: #e6f1eb; color: #24695b; }





  .proximamente { background: white; border: 1px solid #e4eae5; border-radius: 18px; padding: 60px 40px; text-align: center; }
  .proximamente p:not(.seccion) { color: #708278; line-height: 1.7; }
  .volver { margin-top: 16px; }
  .oscuro { background: #16211f; }
  .oscuro .contenedor { color: #e5eae5; }
  .oscuro .lector, .oscuro .proximamente { background: #22312d; border-color: #3a4a44; }
  .oscuro .versiculo, .oscuro .contenido-api { color: #e4e8e2; }
  .oscuro .navegacion, .oscuro .selector { color: #b0c0b5; }
  .oscuro .barra, .oscuro .versiones, .oscuro .navegacion { border-color: #3a4a44; }

  .encabezado { position: sticky; top: 0; z-index: 10; padding: 12px 24px; background: #fff; border-bottom: 1px solid #e4eae5; }
  .marca { display: flex; align-items: center; gap: 9px; font-size: 23px; font-weight: 800; letter-spacing: -.5px; border: 0; background: transparent; color: #253a36; padding: 0; cursor: pointer; white-space: nowrap; }
  .simbolo { color: #397b70; }
  .nombre { font-size: 13px; font-weight: 500; color: #71827a; letter-spacing: 0; padding-left: 8px; border-left: 1px solid #d8e2dc; }

  .contenedor { max-width: 850px; margin: 0 auto; padding: 26px 24px 32px; }

  .seccion { font-size: 11px; font-weight: 800; letter-spacing: 2px; color: #478376; }
  h1 { font-size: clamp(28px, 5vw, 42px); letter-spacing: -1.5px; margin: 12px 0; }

  .lector { background: #fff; border: 1px solid #e3eae4; border-radius: 18px; box-shadow: 0 14px 45px #253a3610; overflow: hidden; }
  .versiones { padding: 12px 28px; border-bottom: 1px solid #edf1ed; display: flex; flex-direction: column; gap: 8px; }
  .versiones label { color: #478376; font-size: 12px; font-weight: 800; }
  .versiones select { width: 100%; max-width: 450px; }
  .aviso { color: #986f32; font-size: 12px; margin: 0; }
  .barra-api { justify-content: flex-start !important; }
  .contenido-api { white-space: pre-wrap; font: var(--tamano-letra, 19px)/1.85 Georgia, 'Times New Roman', serif; }
  .barra { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding: 15px 28px; border-bottom: 1px solid #edf1ed; }

  h2 { margin: 0; font-size: 29px; letter-spacing: -.7px; }
  .selector { display: flex; align-items: center; gap: 10px; color: #64786e; font-size: 13px; }
  .selector-libro select { max-width: 180px; width: 100%; }
  select { min-width: 76px; border: 1px solid #cbdcd2; background: #f8faf8; border-radius: 9px; padding: 10px; color: #253a36; font: inherit; }
  .texto { padding: 24px 40px 42px; }

  .versiculo { font-family: Georgia, 'Times New Roman', serif; font-size: var(--tamano-letra, 19px); line-height: 1.85; margin: 0 0 15px; color: #2e3834; }
  sup { font-family: Arial, sans-serif; color: #478376; font-size: 11px; font-weight: 700; margin-right: 9px; vertical-align: super; }
  .navegacion { display: flex; align-items: center; justify-content: space-between; gap: 10px; border-top: 1px solid #edf1ed; padding: 22px 36px; color: #75847e; font-size: 13px; }
  button { background: #397b70; color: white; border: 0; border-radius: 9px; padding: 12px 18px; cursor: pointer; font-weight: 700; }
  button:hover:not(:disabled) { background: #2b645a; }
  button:disabled { background: #e7ede9; color: #9baaa1; cursor: not-allowed; }
  .estado { padding: 60px 30px; text-align: center; }
  .error { color: #a43737; }
  footer { text-align: center; padding: 28px 0; color: #9aa9a0; font-size: 12px; }
  @media (max-width: 600px) {
    .nombre { display: none; }
    .contenedor { padding: 16px 12px 20px; }

    .barra { padding: 12px 16px; }
    .versiones { padding: 12px 16px; }
    .selector-libro { flex: 1; width: auto; justify-content: space-between; }
    .texto { padding: 20px 22px 30px; }
    .versiculo { line-height: 1.75; }
    .header-interior { flex-wrap: wrap; justify-content: center; gap: 8px; }
    .encabezado { padding: 9px 12px; }
    .menu { order: 3; width: 100%; justify-content: space-between; }
    .perfil { margin-left: auto; }
    .menu button { padding: 11px 8px; font-size: 12px; min-height: 42px; flex: 1; }
    .menu { gap: 2px; }
    .perfil summary { min-height: 42px; padding: 9px 12px; }
    .marca { font-size: 21px; }

    .selector { flex-wrap: wrap; }
    .barra-api .selector { width: 100%; justify-content: space-between; }
    .barra-api select { max-width: 65%; }
    .selector-libro select { max-width: 75%; }
    .versiones select { max-width: 100%; }

    .navegacion { gap: 6px; }
    .navegacion button { min-height: 44px; }
    .contenido-api { overflow-wrap: anywhere; }

    .proximamente { padding: 42px 22px; }
    .navegacion { padding: 18px; }
    button { padding: 11px 12px; }
  }
</style>