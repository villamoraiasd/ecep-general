/* Material de estudio organizado según el temario ECEP 2026 — Educación Básica Generalista */
window.ECEP = { preguntas: [] };
ECEP.dominios = {
  L: { nombre: 'Lenguaje y Comunicación', corto: 'Lenguaje' },
  M: { nombre: 'Matemática', corto: 'Matemática' },
  H: { nombre: 'Historia, Geografía y Cs. Sociales', corto: 'Historia' },
  C: { nombre: 'Ciencias Naturales', corto: 'Ciencias' }
};
ECEP.temas = [
/* ======================= LENGUAJE ======================= */
{ id: 'L1', d: 'L', tipo: 'conocimiento', titulo: 'Textos literarios narrativos',
  temario: '1.1 Características estructurales y finalidad de textos narrativos (novela, cuento, mito, leyenda, fábula, relato de aventuras, cuentos folclóricos y de autor, historietas).',
  html: `
<p>Un texto <b>literario</b> crea un <b>mundo ficticio</b> con intención estética: no busca informar sobre la realidad, sino que construye personajes, hechos y espacios imaginarios. Lo que lo hace literario no es que tenga diálogos o un nombre inventado, sino que <b>crea un mundo</b> a partir de la ficción.</p>
<h2>Géneros narrativos del primer ciclo</h2>
<table><tr><th>Tipo</th><th>Rasgos que lo distinguen</th><th>Finalidad</th></tr>
<tr><td><b>Cuento</b></td><td>Narración breve, pocos personajes, una acción principal. <i>Folclórico</i>: anónimo y de tradición oral, con fórmulas ("Había una vez…"). <i>De autor</i>: tiene autor conocido.</td><td>Entretener y emocionar</td></tr>
<tr><td><b>Novela</b></td><td>Narración extensa, varios personajes, acciones secundarias, capítulos.</td><td>Entretener y hacer reflexionar</td></tr>
<tr><td><b>Fábula</b></td><td>Breve, protagonizada por <b>animales personificados</b>, termina con una <b>moraleja</b> explícita.</td><td><b>Didáctica</b>: enseñar una lección moral</td></tr>
<tr><td><b>Mito</b></td><td>Relato de tradición oral protagonizado por <b>dioses o seres sobrenaturales</b>, ocurre en un tiempo remoto (antes del orden actual).</td><td><b>Explicar el origen</b> del mundo, de fenómenos naturales o de costumbres</td></tr>
<tr><td><b>Leyenda</b></td><td>Relato tradicional que mezcla hechos reales y fantásticos; ocurre en un <b>lugar reconocible</b> y en tiempo histórico (ej.: La Pincoya, El Caleuche, La Añañuca).</td><td>Explicar hechos de un lugar, transmitir valores y tradiciones de un pueblo</td></tr>
<tr><td><b>Relato de aventuras</b></td><td>Viajes, peligros, misterios; protagonista que supera pruebas.</td><td>Entretener, generar suspenso</td></tr>
<tr><td><b>Historieta (cómic)</b></td><td>Narración en viñetas que combina imagen y texto: globos (diálogo, pensamiento, grito), cartuchos del narrador, onomatopeyas, líneas cinéticas.</td><td>Entretener</td></tr></table>
<h2>Estructura narrativa</h2>
<ul><li><b>Inicio</b> (situación inicial): presenta personajes, tiempo y lugar.</li>
<li><b>Desarrollo</b>: aparece el <b>conflicto</b> o problema y las acciones para resolverlo; llega al clímax.</li>
<li><b>Desenlace</b>: se resuelve el conflicto (situación final).</li></ul>
<div class="box key"><b>Mito vs. leyenda</b>El mito explica el <b>origen</b> (del Sol y la Luna, del mar, de la humanidad) con dioses como protagonistas. La leyenda parte de un hecho o lugar concreto y le agrega elementos fantásticos. Ejemplo de mito: el texto de Oreste Plath donde el Poderoso transforma a su hijo y su madre en el Sol y la Luna.</div>
<div class="box trap"><b>Trampa típica</b>"¿Cuál tiene propósito didáctico?" → la <b>fábula</b> (moraleja). No la leyenda ni la adivinanza.</div>` },

{ id: 'L2', d: 'L', tipo: 'conocimiento', titulo: 'Narrador, personajes, tiempo y espacio',
  temario: '1.1 Elementos de la estructura narrativa: narrador (por grado de conocimiento y de participación), personajes, tiempo y espacio.',
  html: `
<h2>El narrador</h2>
<p>Es la voz ficticia que cuenta la historia (no es el autor). Se clasifica de dos formas:</p>
<h3>Según su participación en la historia</h3>
<ul><li><b>Protagonista</b>: cuenta su propia historia en <b>1ª persona</b> ("Yo llegué tarde…").</li>
<li><b>Testigo</b>: personaje secundario que cuenta lo que vio, en 1ª persona, pero la historia es de otro ("Vi cómo Juan…").</li>
<li><b>Externo / no participante</b>: no es personaje; narra en <b>3ª persona</b>.</li></ul>
<h3>Según su grado de conocimiento</h3>
<ul><li><b>Omnisciente</b>: lo sabe todo, incluso pensamientos y sentimientos de todos los personajes, pasado y futuro.</li>
<li><b>Equisciente</b> (de conocimiento relativo): sabe lo mismo que un personaje; solo conoce el interior de uno.</li>
<li><b>Objetivo</b> (deficiente / cámara): solo relata lo que se ve y se oye, sin entrar en pensamientos.</li></ul>
<h2>Personajes</h2>
<ul><li><b>Principal o protagonista</b>: en torno a él gira la acción. <b>Antagonista</b>: se opone al protagonista.</li>
<li><b>Secundarios</b>: ayudan o acompañan. <b>Incidentales</b>: aparecen una vez.</li>
<li><b>Caracterización</b>: física (cómo es por fuera) y psicológica (cómo piensa, siente, actúa). Puede ser <b>directa</b> (el narrador la dice) o <b>indirecta</b> (se infiere de acciones y diálogos).</li>
<li>Planos (no cambian) y redondos/dinámicos (evolucionan).</li></ul>
<h2>Tiempo y espacio</h2>
<ul><li><b>Tiempo</b>: época en que ocurre (histórico) y duración de los hechos. Orden: lineal, retrospección (<i>flashback</i>), anticipación.</li>
<li><b>Espacio</b>: físico (lugar), psicológico (atmósfera emocional) y social (ambiente, grupo).</li></ul>
<div class="box tip"><b>Para el aula</b>Organizadores gráficos (mapa del cuento, línea de tiempo de los hechos, "tarjeta del personaje") ayudan a 1º–4º básico a identificar estos elementos. Las preguntas "¿cómo era?", "¿por qué crees que actuó así?" trabajan la caracterización indirecta.</div>` },

{ id: 'L3', d: 'L', tipo: 'conocimiento', titulo: 'Textos no literarios',
  temario: '1.1 Distinguir textos no literarios (expositivos, explicativos, argumentativos, publicitarios, dialógicos) por estructura, propósito y adecuación.',
  html: `
<p>Los textos no literarios se refieren a la <b>realidad</b> y tienen un propósito práctico. Para identificarlos, pregúntate: <b>¿para qué fue escrito?</b></p>
<table><tr><th>Tipo</th><th>Propósito</th><th>Estructura y marcas</th><th>Ejemplos</th></tr>
<tr><td><b>Expositivo / informativo</b></td><td>Informar, dar a conocer un tema o hecho</td><td>Introducción–desarrollo–conclusión; lenguaje objetivo, 3ª persona, definiciones, datos</td><td>Artículo informativo, noticia, enciclopedia, biografía</td></tr>
<tr><td><b>Explicativo</b></td><td>Hacer comprender <b>cómo o por qué</b> ocurre algo</td><td>Pregunta-problema → explicación → conclusión; conectores causales</td><td>"¿Por qué llueve?", textos escolares de ciencias</td></tr>
<tr><td><b>Argumentativo</b></td><td><b>Convencer</b> de una opinión</td><td>Tesis (postura) + argumentos + conclusión</td><td>Carta al director, columna de opinión, afiche de campaña</td></tr>
<tr><td><b>Publicitario</b></td><td><b>Llamar la atención</b> e inducir a una acción (comprar, participar)</td><td>Eslogan, imagen, logo, mensaje breve, recursos persuasivos</td><td>Aviso, afiche publicitario, comercial</td></tr>
<tr><td><b>Instructivo</b></td><td>Indicar <b>cómo hacer</b> algo</td><td>Materiales + pasos numerados; verbos en imperativo o infinitivo</td><td>Receta, instrucciones de un juego</td></tr>
<tr><td><b>Dialógico</b></td><td>Intercambiar información entre interlocutores</td><td>Turnos de habla, preguntas y respuestas</td><td>Entrevista, conversación</td></tr></table>
<div class="box key"><b>La noticia</b>Responde: qué, quién, cuándo, dónde, cómo y por qué. Estructura de <b>pirámide invertida</b>: lo más importante al inicio (titular, bajada, lead/primer párrafo, cuerpo).</div>
<div class="box trap"><b>Trampas</b><br>• Una entrevista que cuenta un proyecto tiene propósito <b>informar</b>, aunque incluya opiniones del entrevistado.<br>• "Llamar la atención de los receptores y convencerlos de realizar una acción" = <b>publicitario</b> (si es convencer de una idea u opinión = argumentativo).</div>` },

{ id: 'L4', d: 'L', tipo: 'didactica', titulo: 'Comprensión lectora: estrategias y niveles',
  temario: '1.2 Estrategias para los momentos de la lectura (antes, durante, después) y niveles de comprensión (literal, inferencial y crítico).',
  html: `
<h2>Momentos de la lectura</h2>
<table><tr><th>Momento</th><th>Objetivo</th><th>Estrategias típicas</th></tr>
<tr><td><b>Antes</b></td><td>Activar conocimientos previos, establecer el propósito, motivar</td><td>Predecir a partir del título e imágenes, conversar sobre el tema, preguntar "¿para qué vamos a leer?", explorar el formato</td></tr>
<tr><td><b>Durante</b></td><td>Monitorear la comprensión</td><td>Verificar o corregir predicciones, hacer preguntas, releer, subrayar, visualizar, inferir significado de palabras por contexto, hacer pausas para resumir</td></tr>
<tr><td><b>Después</b></td><td>Consolidar, integrar y valorar</td><td>Resumir, recontar, organizadores gráficos, responder preguntas, opinar y fundamentar, relacionar con la propia experiencia</td></tr></table>
<h2>Niveles de comprensión</h2>
<ul><li><b>Literal</b>: información <b>explícita</b>, está escrita en el texto. "¿Qué hizo…?", "¿Dónde vivía…?", "¿Qué ordenó el Poderoso?".</li>
<li><b>Inferencial</b>: información <b>implícita</b>; hay que deducirla relacionando datos del texto con conocimientos previos. "¿Por qué crees que…?", "¿Qué explica el mito?", "¿Qué significa la palabra… en el texto?".</li>
<li><b>Crítico (valorativo)</b>: opinar, evaluar, juzgar el texto o la conducta de los personajes, fundamentando. "¿Estás de acuerdo con…?", "¿Qué habrías hecho tú?".</li></ul>
<h2>Metacognición</h2>
<p>Es pensar sobre el propio proceso de comprensión: darse cuenta de qué no se entendió y qué estrategia usar. Preguntas metacognitivas: <b>"¿Cómo pueden descubrir el significado de las palabras que no conocen?"</b>, "¿Qué hiciste cuando no entendiste esa parte?", "¿Qué te ayudó a comprender?".</p>
<div class="box trap"><b>Trampa</b>"¿Cuál es la idea principal?" o "¿De qué trata?" son preguntas de <b>comprensión</b>, no metacognitivas. Lo metacognitivo pregunta por el <b>cómo</b> se comprende.</div>
<div class="box tip"><b>Lectura en primer ciclo</b>Lectura compartida (el docente modela), lectura guiada, lectura independiente, lectura en voz alta para fluidez (precisión, velocidad, prosodia). El Plan Nacional: lectura diaria y biblioteca de aula.</div>` },

{ id: 'L5', d: 'L', tipo: 'didactica', titulo: 'Gramática, vocabulario y conciencia semántica',
  temario: '1.2 Estrategias para la gramática (morfosintaxis) y para la conciencia semántica y vocabulario (raíces, sufijos, prefijos, inferencias por contexto).',
  html: `
<h2>Gramática en contexto</h2>
<p>El currículum chileno tiene <b>enfoque comunicativo</b>: la gramática se enseña <b>al servicio de la comprensión y la producción</b>, a partir de textos reales y situaciones de escritura, no con listas de reglas aisladas. Una buena actividad: revisar el propio texto para usar correctamente concordancia, pronombres o conectores.</p>
<h2>Clases de palabras (primer ciclo)</h2>
<ul><li><b>Sustantivo</b>: nombra (común/propio, individual/colectivo). <b>Adjetivo</b>: califica o determina al sustantivo. <b>Artículo</b>: el, la, un, una…</li>
<li><b>Verbo</b>: acción, estado; tiempos presente, pasado y futuro. <b>Adverbio</b>: modifica al verbo (tiempo, lugar, modo, cantidad).</li>
<li><b>Pronombre</b>: reemplaza al sustantivo (personales: yo, tú, él…) → evita repeticiones.</li>
<li><b>Concordancia</b> de género y número entre sustantivo, artículo y adjetivo; entre sujeto y verbo.</li></ul>
<h2>Funciones y conectores</h2>
<ul><li>Una frase como "A comienzos de los años ochenta" indica tiempo → función <b>adverbial</b> (complemento circunstancial).</li>
<li>Conectores: <b>adición</b> (y, además, también), <b>contraste</b> (pero, sin embargo, aunque), <b>causa</b> (porque, ya que, pues), <b>consecuencia</b> (por eso, por lo tanto, así que, <b>es así como</b>), <b>orden/tiempo</b> (primero, luego, finalmente), <b>condición</b> (si, siempre que).</li></ul>
<h2>Vocabulario y conciencia semántica</h2>
<ul><li><b>Raíz o lexema</b>: parte que lleva el significado (<i>flor</i>-ero). <b>Prefijo</b>: antes de la raíz (<i>des</i>-hacer, <i>re</i>-leer, <i>in</i>-feliz, <i>sub</i>-marino). <b>Sufijo</b>: después (pan-<i>adero</i>, cas-<i>ita</i>, <i>-ción</i>, <i>-oso</i>).</li>
<li><b>Familias de palabras</b>: comparten la raíz (mar, marino, marinero, marítimo).</li>
<li><b>Inferir por contexto</b>: usar claves del texto (definición, ejemplo, sinónimo, contraste) para deducir el significado.</li>
<li>Sinónimos, antónimos, campos semánticos (palabras de un mismo tema), palabras polisémicas.</li></ul>
<div class="box tip"><b>Actividades bien evaluadas</b>Muros de palabras, árbol de familias de palabras, "detectives de palabras" (inferir por contexto y verificar en diccionario), juegos de formar palabras con prefijos/sufijos, usar las palabras nuevas en oraciones propias.</div>` },

{ id: 'L6', d: 'L', tipo: 'didactica', titulo: 'Escritura: el proceso de escribir',
  temario: '1.2 Actividades para las fases de la escritura: planificación, textualización (escritura), revisión y edición.',
  html: `
<h2>Escritura como proceso</h2>
<table><tr><th>Fase</th><th>Qué se hace</th><th>Preguntas o recursos</th></tr>
<tr><td><b>Planificación</b></td><td>Definir <b>propósito, destinatario</b> (situación comunicativa), tipo de texto y generar/organizar ideas</td><td><b>"¿Para quién escribiremos?"</b>, "¿Para qué?", lluvia de ideas, organizador gráfico, esquema</td></tr>
<tr><td><b>Escritura / textualización</b></td><td>Redactar el borrador siguiendo el plan</td><td>Uso de conectores, párrafos, vocabulario</td></tr>
<tr><td><b>Revisión</b></td><td>Leer y mejorar: coherencia, cohesión, adecuación, ortografía</td><td>Pauta de revisión, revisión entre pares, lectura en voz alta</td></tr>
<tr><td><b>Edición</b></td><td>Versión final y publicación</td><td>Pasar en limpio, diagramar, ilustrar, compartir con el destinatario real</td></tr></table>
<div class="box key"><b>Adecuación</b>Es ajustar el texto a la <b>situación comunicativa</b>: propósito, destinatario, registro (formal/informal). Por eso, para <b>comenzar</b> a planificar con foco en adecuación, la mejor pregunta es "¿Para quiénes escribiremos nuestro cuento?".</div>
<h2>Propiedades del texto</h2>
<ul><li><b>Coherencia</b>: las ideas tienen sentido y se relacionan con el tema.</li>
<li><b>Cohesión</b>: las ideas están bien conectadas (conectores, pronombres, sinónimos para no repetir).</li>
<li><b>Adecuación</b>: ajuste al destinatario y propósito.</li></ul>
<h2>Escritura inicial</h2>
<p>En 1º básico se trabaja escritura emergente (dibujo, garabateo, escritura inventada), escritura compartida (el docente escribe lo que dicta el curso), escritura guiada e independiente. Caligrafía y ortografía al servicio de que otros puedan leer el texto.</p>
<div class="box trap"><b>Trampa</b>"¿De qué tratará nuestro cuento?" es una pregunta de planificación, pero sobre el <b>contenido</b>, no sobre la <b>adecuación</b>.</div>` },

{ id: 'L7', d: 'L', tipo: 'didactica', titulo: 'Comunicación oral',
  temario: '1.2 Estrategias para la comunicación oral: conversaciones, fórmulas de cortesía, narración, recitación y expresión.',
  html: `
<p>El eje de <b>Comunicación oral</b> de 1º a 4º básico busca que los estudiantes comprendan textos orales, participen en conversaciones y se expresen con claridad.</p>
<h2>Componentes</h2>
<ul><li><b>Comprensión oral</b>: escuchar cuentos, noticias, explicaciones; seguir instrucciones; formular preguntas.</li>
<li><b>Interacción</b>: conversar respetando turnos, escuchar al otro, mantener el tema, usar <b>fórmulas de cortesía</b> (por favor, gracias, permiso, saludar).</li>
<li><b>Expresión</b>: narrar experiencias, exponer sobre un tema, recitar poemas, dramatizar; pronunciación, volumen, entonación, lenguaje no verbal.</li></ul>
<h2>Actividades típicas</h2>
<ul><li>Narrar a partir de una imagen: preguntas que generen <b>estructura narrativa</b> ("¿Qué está pasando?", "¿Qué pasó antes?", "¿Cómo terminará?").</li>
<li>Disertaciones breves sobre temas de interés; recitación de poemas y rimas; juegos de rol; conversaciones grupales sobre lecturas.</li>
<li>Considerar el <b>contexto de los estudiantes</b>: partir de sus experiencias (anécdotas de vacaciones, su barrio, su familia).</li></ul>
<h2>Evaluación de lo oral</h2>
<p>La pauta debe evaluar <b>exactamente lo que dice el objetivo</b>. Si el OA es "expresarse de manera <b>coherente y articulada</b> sobre temas de su interés", los criterios pertinentes son: "se centra en su tema sin desvíos" y "expone el tema de manera ordenada". Criterios como vocabulario, material de apoyo, volumen o contacto visual evalúan otras cosas.</p>
<div class="box tip"><b>Clave</b>En las preguntas de evaluación, busca la alternativa cuyos criterios sean el "espejo" del objetivo.</div>` },

{ id: 'L8', d: 'L', tipo: 'didactica', titulo: 'Conciencia fonológica y lectoescritura inicial',
  temario: '1.2 Conciencia silábica y fonémica: reconocimiento de fonemas y sílabas iniciales y finales, segmentación, síntesis y manipulación de fonemas.',
  html: `
<p>La <b>conciencia fonológica</b> es la capacidad de reconocer y manipular los sonidos del lenguaje oral. Es el mejor predictor del aprendizaje de la lectura y es <b>oral</b>: no requiere saber letras.</p>
<h2>Niveles (de más fácil a más difícil)</h2>
<ol><li><b>Conciencia léxica</b>: identificar palabras en una oración.</li>
<li><b>Rima</b>: reconocer palabras que terminan igual.</li>
<li><b>Conciencia silábica</b>: segmentar en sílabas (pa-to-ta), identificar sílaba inicial/final, contar sílabas con palmas.</li>
<li><b>Conciencia fonémica</b>: identificar fonemas (sonidos) iniciales y finales, segmentar en fonemas (/s/ /o/ /l/), <b>síntesis</b> (unir /m/ /a/ /r/ → mar), <b>manipular</b> (cambiar /p/ por /m/ en "pala" → mala; quitar un fonema).</li></ol>
<h2>Actividades según habilidad</h2>
<table><tr><th>Habilidad</th><th>Actividad</th></tr>
<tr><td>Sílaba inicial</td><td>"¿Qué palabras empiezan como <b>ma</b>-riposa?"; bingo de sílabas</td></tr>
<tr><td>Segmentación silábica</td><td>Aplaudir o saltar por cada sílaba</td></tr>
<tr><td>Fonema inicial</td><td>"Veo, veo algo que empieza con /s/"</td></tr>
<tr><td>Segmentación fonémica</td><td>Poner una ficha por cada sonido (cajas de Elkonin)</td></tr>
<tr><td>Síntesis fonémica</td><td>"Robot que habla separado": /s/ /a/ /l/ → ¿qué palabra es?</td></tr>
<tr><td>Manipulación</td><td>"Si a <i>gato</i> le cambio /g/ por /p/, ¿qué palabra queda?"</td></tr></table>
<h2>Métodos de lectoescritura</h2>
<ul><li><b>Sintéticos</b> (de la parte al todo): alfabético, fonético, silábico.</li>
<li><b>Analíticos/globales</b> (del todo a la parte): palabra generadora, oración.</li>
<li><b>Equilibrado/mixto</b>: combina decodificación con comprensión y textos significativos (es el enfoque de las Bases Curriculares).</li></ul>
<div class="box trap"><b>Trampa</b>Una actividad con letras escritas trabaja <b>conciencia fonológica</b> solo si el foco está en los <b>sonidos</b>. Copiar letras es grafomotricidad, no conciencia fonológica.</div>` },

{ id: 'L9', d: 'L', tipo: 'didactica', titulo: 'Planificar, evaluar y retroalimentar en Lenguaje',
  temario: '1.2 Coherencia de planificaciones con OA y enfoque comunicativo; instrumentos de evaluación; indicadores; retroalimentación formativa.',
  html: `
<h2>Enfoque comunicativo</h2>
<p>Lenguaje en las Bases Curriculares tiene <b>enfoque comunicativo</b>: se aprende a leer, escribir y hablar <b>usando el lenguaje en situaciones reales</b>, con propósitos y destinatarios. Una planificación es coherente si la actividad (1) trabaja la habilidad del OA, (2) en el nivel correspondiente, (3) con textos y situaciones auténticas.</p>
<h2>Indicadores de evaluación</h2>
<p>Un <b>indicador</b> describe una conducta observable que evidencia el logro del OA. Debe usar el mismo verbo/habilidad del objetivo. Si el OA es "identificar información literal e inferencial", un indicador sería "responden preguntas que requieren inferir causas de las acciones de los personajes".</p>
<h2>Instrumentos</h2>
<ul><li><b>Lista de cotejo</b>: presencia/ausencia (sí/no) de conductas.</li>
<li><b>Escala de apreciación</b>: grado de logro (siempre, a veces, nunca).</li>
<li><b>Rúbrica</b>: criterios con descriptores por nivel de desempeño; ideal para escritura y exposición oral.</li>
<li><b>Registro anecdótico, portafolio, pruebas escritas</b>.</li></ul>
<h2>Retroalimentación formativa</h2>
<p>Una buena retroalimentación (Decreto 67 y enfoque de evaluación para el aprendizaje):</p>
<ul><li>Reconoce lo logrado de forma <b>específica</b>.</li>
<li>Identifica <b>qué falta o qué error hay</b> y por qué.</li>
<li>Entrega una <b>orientación o pregunta</b> que permita al estudiante corregir por sí mismo (no le da la respuesta).</li>
<li>Es oportuna y se centra en la tarea, no en la persona.</li></ul>
<div class="box trap"><b>Trampa</b>"¡Muy bien!", "Debes esforzarte más" o poner solo la nota <b>no</b> son retroalimentación formativa.</div>` },

/* ======================= MATEMÁTICA ======================= */
{ id: 'M1', d: 'M', tipo: 'conocimiento', titulo: 'Operaciones y sus propiedades',
  temario: '2.1 Operaciones combinadas; propiedades de la adición y la multiplicación aplicadas a igualdades.',
  html: `
<h2>Orden de las operaciones</h2>
<ol><li>Paréntesis (de adentro hacia afuera).</li><li>Potencias.</li><li>Multiplicaciones y divisiones, de izquierda a derecha.</li><li>Adiciones y sustracciones, de izquierda a derecha.</li></ol>
<p>Ejemplo: 20 − 4 · 3 + 6 : 2 = 20 − 12 + 3 = <b>11</b>.</p>
<h2>Propiedades</h2>
<table><tr><th>Propiedad</th><th>Adición</th><th>Multiplicación</th></tr>
<tr><td><b>Conmutativa</b> (el orden no altera)</td><td>a + b = b + a</td><td>48 · 52 = 52 · 48</td></tr>
<tr><td><b>Asociativa</b> (agrupar de distinto modo)</td><td>(a + b) + c = a + (b + c)</td><td>(16 · 15) · 12 = 16 · (15 · 12)</td></tr>
<tr><td><b>Elemento neutro</b></td><td>a + 0 = a</td><td>a · 1 = a</td></tr>
<tr><td><b>Distributiva</b> (multiplicación sobre adición)</td><td colspan="2">7 · 263 = 7 · 200 + 7 · 60 + 7 · 3</td></tr></table>
<p>Además: a · 0 = 0 (elemento absorbente). La sustracción y la división <b>no</b> son conmutativas ni asociativas.</p>
<h2>Igualdad y estrategias de cálculo</h2>
<ul><li>El signo = indica <b>equivalencia</b> ("vale lo mismo que"), no "da como resultado". Error común: en 8 + 4 = ☐ + 5 poner 12.</li>
<li>Cálculo mental: descomponer (36 + 27 = 30 + 20 + 6 + 7), completar decenas, dobles y mitades, compensar (49 + 25 = 50 + 24).</li>
<li>Relación inversa: la sustracción deshace la adición; la división deshace la multiplicación (familias de operaciones).</li></ul>
<div class="box trap"><b>Trampa</b>"Calcular 16 · 15 y luego multiplicar por 12" es <b>asociativa</b>. "Descomponer 263 y multiplicar cada parte" es <b>distributiva</b>. "48·52 = 52·48" es <b>conmutativa</b>.</div>` },

{ id: 'M2', d: 'M', tipo: 'conocimiento', titulo: 'Fracciones y números decimales',
  temario: '2.1 Problemas con fracciones: igual valor (equivalentes), comparación, simplificación, amplificación y orden.',
  html: `
<h2>Significados de la fracción</h2>
<ul><li><b>Parte-todo</b>: 3/4 de una pizza (el todo dividido en partes <b>iguales</b>).</li>
<li><b>Medida</b>: un punto en la recta numérica.</li><li><b>Cociente</b>: 3/4 = 3 : 4. <b>Razón</b> y <b>operador</b> (3/4 de 20 = 15).</li></ul>
<h2>Equivalencia, amplificación y simplificación</h2>
<ul><li><b>Amplificar</b>: multiplicar numerador y denominador por el mismo número: 2/3 = 8/12.</li>
<li><b>Simplificar</b>: dividir ambos por un divisor común: 18/24 = 3/4 (dividido por 6). <b>Irreducible</b> cuando ya no se puede.</li>
<li>Son de <b>igual valor</b> si representan la misma cantidad: 1/2 = 2/4 = 3/6.</li></ul>
<h2>Comparar y ordenar</h2>
<ul><li>Igual denominador: mayor el de mayor numerador (5/8 &gt; 3/8).</li>
<li>Igual numerador: mayor el de <b>menor denominador</b> (1/3 &gt; 1/5, porque las partes son más grandes).</li>
<li>Distintos: llevar a común denominador o productos cruzados (2/3 vs 3/5 → 10/15 vs 9/15).</li>
<li>Comparar con referentes: 1/2 o 1 (3/7 &lt; 1/2 &lt; 4/7).</li></ul>
<h2>Decimales</h2>
<p>0,1 = 1/10 (décimo); 0,01 = 1/100 (centésimo). Entre dos decimales siempre hay infinitos: entre 0,2 y 0,3 están 0,21; 0,25; 0,29… Representación útil: cuadrado dividido en 10 columnas (décimos) y en 100 cuadritos (centésimos).</p>
<div class="box trap"><b>Errores típicos de estudiantes</b>• "1/5 es mayor que 1/3 porque 5 &gt; 3".<br>• "0,25 &gt; 0,3 porque 25 &gt; 3".<br>• "No hay números entre 0,2 y 0,3".<br>• Sumar numeradores y denominadores: 1/2 + 1/3 = 2/5.</div>` },

{ id: 'M3', d: 'M', tipo: 'conocimiento', titulo: 'Patrones, ecuaciones y representaciones',
  temario: '2.1 Distintas representaciones (gráficos, tablas, expresiones algebraicas) para resolver ecuaciones e inecuaciones.',
  html: `
<h2>Patrones</h2>
<ul><li><b>Patrón repetitivo</b>: un núcleo que se repite (rojo, azul, azul, rojo, azul, azul…).</li>
<li><b>Patrón numérico creciente/decreciente</b>: 5, 9, 13, 17 (+4). En la tabla del 100, una <b>columna</b> avanza de 10 en 10 (6, 16, 26…) y una <b>fila</b> de 1 en 1.</li>
<li>Se describen con palabras, tablas, gráficos o una regla.</li></ul>
<h2>Ecuaciones e inecuaciones</h2>
<ul><li><b>Ecuación</b>: igualdad con un valor desconocido: x + 15 = 42 → x = 27. Se resuelve con operaciones inversas o modelo de <b>balanza</b> (lo que haga en un lado, lo hago en el otro).</li>
<li><b>Inecuación</b>: desigualdad: x + 5 &lt; 12 → x &lt; 7 (varias soluciones).</li>
<li><b>Traducir</b> enunciados: "el triple de x es igual al doble del otro número, y ambos suman 40" → otro número = 40 − x → <b>3x = 2(40 − x)</b>.</li></ul>
<h2>Representaciones</h2>
<ul><li>Tabla de valores ↔ gráfico ↔ regla verbal ↔ expresión (por cada caja hay 6 lápices: lápices = 6 · cajas).</li>
<li>Expresiones: "el doble de n" = 2n; "n aumentado en 5" = n + 5; "la mitad de n" = n/2; "el sucesor de n" = n + 1.</li></ul>
<div class="box tip"><b>En el aula</b>Primero con material concreto (balanza, cubos), luego dibujos y finalmente símbolos (modelo <b>COPISI</b>: Concreto–Pictórico–Simbólico).</div>` },

{ id: 'M4', d: 'M', tipo: 'conocimiento', titulo: 'Datos y probabilidades',
  temario: '2.1 Problemas con experimentos aleatorios lúdicos y cotidianos y nociones básicas de probabilidades.',
  html: `
<h2>Experimentos aleatorios</h2>
<ul><li><b>Aleatorio</b>: no se puede predecir el resultado (lanzar un dado, sacar una bolita). <b>Determinístico</b>: siempre se sabe (soltar una piedra cae).</li>
<li><b>Espacio muestral</b>: todos los resultados posibles. Dado: {1,2,3,4,5,6}. Moneda: {cara, sello}. Dos monedas: {CC, CS, SC, SS}.</li>
<li>Sucesos: <b>seguro</b> (siempre ocurre), <b>posible</b>, <b>imposible</b> (nunca); más o menos probable.</li></ul>
<h2>Probabilidad clásica (regla de Laplace)</h2>
<p>P = casos favorables / casos posibles (si todos son igualmente probables). Bolsa con 3 rojas y 5 azules: P(roja) = 3/8. Dado, número par: 3/6 = 1/2.</p>
<p>La <b>frecuencia relativa</b> de un experimento repetido muchas veces se acerca a la probabilidad teórica.</p>
<h2>Gráficos y tablas</h2>
<ul><li><b>Tabla de conteo</b> (marcas de 5 en 5) y <b>tabla de frecuencias</b>.</li>
<li><b>Pictograma</b>: con íconos; ¡atención a la <b>escala</b> (cada ícono puede valer 2, 5, 10)!</li>
<li><b>Gráfico de barras simples</b>: eje con categorías y eje con frecuencias.</li>
<li><b>Diagrama de puntos</b>: un punto por dato. "Al menos 29" incluye 29 y valores mayores.</li></ul>
<div class="box trap"><b>Trampas</b>• "Al menos" = mayor o igual; "a lo más" = menor o igual.<br>• Creer que si salió 5 veces cara, ahora "le toca" sello (la moneda no tiene memoria).<br>• Leer mal la escala del pictograma.</div>` },

{ id: 'M5', d: 'M', tipo: 'conocimiento', titulo: 'Geometría y medición',
  temario: '2.1 Propiedades de figuras y cuerpos geométricos: ángulos, área, perímetro, volumen.',
  html: `
<h2>Figuras 2D</h2>
<ul><li><b>Triángulos</b>: por lados (equilátero, isósceles, escaleno) y por ángulos (acutángulo, rectángulo, obtusángulo). Suma de ángulos interiores = <b>180°</b>.</li>
<li><b>Cuadriláteros</b> (suma = 360°): <b>paralelogramos</b> (2 pares de lados paralelos: cuadrado, rectángulo, rombo, romboide); <b>trapecios</b> (<b>solo un par</b> de lados paralelos); trapezoides (ninguno).</li>
<li>Ángulos: agudo (&lt;90°), recto (90°), obtuso (entre 90° y 180°), extendido o llano (180° = <b>medio giro</b>), completo (360°).</li></ul>
<h2>Perímetro y área</h2>
<ul><li><b>Perímetro</b>: suma de lados (contorno). Rectángulo: 2(a + b).</li>
<li><b>Área</b>: superficie. Rectángulo: a · b. Cuadrado: l². Triángulo: b · h / 2.</li>
<li>Si un lado se duplica y el otro se reduce a la mitad, <b>el área se mantiene</b> (2a · b/2 = a·b), pero el perímetro cambia.</li>
<li>Unidades: cm, m, km (longitud); cm², m² (área); cm³ (volumen).</li></ul>
<h2>Cuerpos 3D</h2>
<ul><li><b>Prismas</b> (2 bases iguales y caras laterales rectangulares), <b>pirámides</b> (1 base y caras triangulares), cuerpos redondos (cilindro, cono, esfera).</li>
<li>Elementos: <b>caras, aristas, vértices</b>. Cubo: 6 caras, 12 aristas, 8 vértices. Fórmula de Euler (poliedros): C + V − A = 2.</li>
<li><b>Red</b> (plantilla): figura 2D que al plegarse forma el cuerpo.</li>
<li>Volumen del prisma: área de la base · altura; cubo: a³.</li>
<li>Ejemplo: prisma de base cuadrada de arista a y altura 2a: aristas = 8a + 4·2a = 16a = 48 → a = 3 → altura = <b>6 cm</b>.</li></ul>
<h2>Ubicación y transformaciones</h2>
<p>Localización absoluta (cuadrícula, coordenadas) y relativa (izquierda, derecha, arriba…). Transformaciones isométricas: <b>traslación</b>, <b>reflexión</b> (simetría axial) y <b>rotación</b>; conservan forma y tamaño.</p>` },

{ id: 'M6', d: 'M', tipo: 'didactica', titulo: 'Didáctica del sistema de numeración decimal',
  temario: '2.2 Representaciones para lectura y escritura de números, conteo, orden, comparación, descomposición aditiva y valor posicional.',
  html: `
<h2>Ideas clave del sistema decimal</h2>
<ul><li><b>Base 10</b>: 10 unidades forman 1 decena, 10 decenas 1 centena, etc. ("agrupar y canjear").</li>
<li><b>Valor posicional</b>: el valor del dígito depende de su posición (en 352, el 5 vale 50).</li>
<li>Diez dígitos (0–9) y el cero como marcador de posición (305).</li></ul>
<h2>Progresión de actividades</h2>
<ul><li><b>Conteo</b>: de 1 en 1, de 2 en 2, de 5 en 5, de 10 en 10, hacia adelante y hacia atrás.</li>
<li><b>Construcción del sistema</b>: agrupar palitos de helado de 10 en 10 (decenas) y luego 10 paquetes (centena), 10 centenas (mil). Esta actividad apunta a comprender <b>cómo se construye el sistema de numeración decimal</b>.</li>
<li><b>Valor posicional</b>: tabla posicional, bloques multibase, ábaco, dinero (monedas de $1, $10, $100).</li>
<li><b>Descomposición aditiva</b>: 352 = 300 + 50 + 2 = 3C + 5D + 2U; también 352 = 2C + 15D + 2U (descomposición no estándar, clave para restar con canje).</li>
<li><b>Orden y comparación</b>: recta numérica, comparar dígito a dígito desde la posición mayor.</li></ul>
<h2>Modelo COPISI</h2>
<p><b>Concreto</b> (material manipulable) → <b>Pictórico</b> (dibujos, diagramas) → <b>Simbólico</b> (números). Las preguntas de la prueba premian actividades que <b>usan varias representaciones</b> y las relacionan.</p>
<div class="box trap"><b>Errores típicos</b>• Escribir "trescientos cinco" como 3005 (escritura aditiva).<br>• Pensar que en 47 el 4 vale 4.<br>• Comparar por cantidad de dígitos en decimales (0,125 &gt; 0,3).</div>` },

{ id: 'M7', d: 'M', tipo: 'didactica', titulo: 'Didáctica de patrones, geometría y datos',
  temario: '2.2 Estrategias para Patrones y Álgebra, Geometría (localización, figuras 2D y 3D, transformaciones, simetría, ángulo) y Datos y Probabilidades.',
  html: `
<h2>Patrones y álgebra</h2>
<ul><li>Partir de patrones con <b>material concreto</b>, sonidos o movimientos; luego en tablas y la tabla del 100.</li>
<li>Pedir que <b>describan la regla</b>, la extiendan y creen sus propios patrones.</li>
<li>Igualdad: balanza de platillos; ecuaciones con cajas ocultas o vasos con fichas.</li></ul>
<h2>Geometría</h2>
<ul><li><b>Localización</b>: planos del colegio o del barrio, cuadrículas; explicar recorridos usando referencias ("a la derecha de la escuela").</li>
<li><b>2D–3D</b>: explorar cuerpos reales (cajas, latas), describirlos por caras, aristas y vértices, armarlos desde su <b>red</b>, reconocer vistas.</li>
<li><b>Transformaciones</b>: espejos, papel doblado (simetría), geoplano, mosaicos.</li>
<li><b>Ángulos</b>: reconocerlos en el entorno (esquinas, tijeras, manecillas); estimar con referentes de 45° y 90°; relacionar con giros (cuarto de giro = 90°, medio giro = 180°).</li></ul>
<h2>Medición</h2>
<p>Secuencia: comparar directamente → medir con <b>unidades no estandarizadas</b> (pasos, cuartas, clips) → descubrir que dan resultados distintos y <b>confrontarlos</b> → necesidad de <b>unidades estandarizadas</b> (cm, m).</p>
<h2>Datos y probabilidades</h2>
<ul><li>Recolectar datos <b>propios</b> (encuestas del curso, juegos con dados) y organizarlos en tablas de conteo, pictogramas y gráficos de barras.</li>
<li>Formular preguntas sobre los datos y conclusiones. Realizar experimentos repetidos con dados, monedas, ruletas.</li></ul>
<div class="box key"><b>Clave de la prueba</b>Cuando preguntan qué actividad es "más adecuada", gana la que pone al estudiante a <b>construir, explorar y explicar</b>, y que se alinea exactamente con el OA (no la que solo pide memorizar o clasificar).</div>` },

{ id: 'M8', d: 'M', tipo: 'didactica', titulo: 'Errores, recursos y evaluación en Matemática',
  temario: '2.2 Recursos didácticos; dificultades y aprendizaje a partir del error; evaluación, indicadores, retroalimentación y conocimientos previos.',
  html: `
<h2>Aprender a partir del error</h2>
<p>El error es una <b>fuente de información</b> sobre cómo piensa el estudiante. Estrategias:</p>
<ul><li><b>Reformular</b> el problema o el ejemplo; <b>simplificarlo</b> (números más pequeños).</li>
<li>Usar <b>otra representación</b> (concreta o pictórica) para que el estudiante <b>confronte</b> su idea: p. ej., si cree que no hay números entre 0,2 y 0,3, representar 0,2 y 0,3 en cuadrados de 10 columnas y 0,21 en uno de 100 cuadritos, y relacionarlos.</li>
<li>Preguntas que lleven al estudiante a <b>descubrir</b> su error ("¿Cuál es la diferencia entre el primer y segundo número? ¿Es la misma en todos?") en lugar de decirle la respuesta.</li></ul>
<h2>Recursos didácticos</h2>
<table><tr><th>Recurso</th><th>Sirve para</th></tr>
<tr><td>Bloques multibase, ábaco, palitos agrupados</td><td>Valor posicional, canje</td></tr>
<tr><td>Regletas, huinchas, círculos fraccionarios</td><td>Fracciones</td></tr>
<tr><td>Recta numérica</td><td>Orden, comparación, decimales, operaciones</td></tr>
<tr><td>Geoplano, tangrama, cuerpos y redes</td><td>Geometría</td></tr>
<tr><td>Balanza</td><td>Igualdad y ecuaciones</td></tr>
<tr><td>Dados, monedas, ruletas</td><td>Probabilidades</td></tr></table>
<h2>Evaluación</h2>
<ul><li>Para saber <b>qué error comete</b> el estudiante, pide que <b>describa el procedimiento</b> que usó ("explica cómo lo calculaste").</li>
<li>Un <b>indicador</b> debe incluir <b>todas</b> las partes del OA. Si el OA dice "describir figuras 3D por caras, aristas y vértices, reconocerlas por sus vistas y armarlas desde una red", el indicador correcto menciona las tres cosas.</li>
<li><b>Conocimientos previos</b>: antes de multiplicar, sumar iterativamente; antes de dividir, multiplicar y repartir; antes del área, el concepto de superficie y la multiplicación.</li></ul>` },

/* ======================= HISTORIA ======================= */
{ id: 'H1', d: 'H', tipo: 'conocimiento', titulo: 'Pueblos originarios de Chile',
  temario: '3.1 Organización política, económica y cultural de los pueblos originarios de Chile (atacameños, changos, aymaras, diaguitas, mapuche, chonos, cuncos, kawésqar, selk´nam, yaganes, rapa nui).',
  html: `
<h2>Sedentarios y nómades</h2>
<ul><li><b>Sedentarios</b>: viven en un lugar fijo; practican agricultura y/o ganadería.</li>
<li><b>Nómades</b>: se desplazan buscando alimento; caza, pesca y recolección. Los canoeros del sur se movían en <b>canoas</b> por canales y fiordos; su nomadismo se explica por <b>cómo obtenían su alimento</b> (recursos del mar).</li></ul>
<table><tr><th>Pueblo</th><th>Zona</th><th>Economía y rasgos</th></tr>
<tr><td><b>Aymaras</b></td><td>Altiplano (norte)</td><td>Sedentarios; agricultura en terrazas, ganadería de llamas y alpacas; ayllu (comunidad familiar); ritos a la Pachamama.</td></tr>
<tr><td><b>Atacameños (likan antai)</b></td><td>Oasis y quebradas del desierto</td><td>Sedentarios; agricultura con regadío, ganadería, comercio con caravanas de llamas; cerámica, pukaras (fortalezas).</td></tr>
<tr><td><b>Changos</b></td><td>Costa norte</td><td>Nómades pescadores; balsas de cuero de lobo marino.</td></tr>
<tr><td><b>Diaguitas</b></td><td>Valles transversales (Copiapó–Choapa)</td><td>Sedentarios; agricultura con regadío, destacada <b>cerámica</b> decorada (rojo, blanco, negro); organización dual.</td></tr>
<tr><td><b>Mapuche</b> (incluye picunche y huilliche)</td><td>Zona central y sur</td><td>Sedentarios/semisedentarios; agricultura, recolección; organización en lof liderado por el lonko; machi (autoridad espiritual); ruka; nguillatun; mapudungun.</td></tr>
<tr><td><b>Chonos</b></td><td>Archipiélagos (Chiloé–Taitao)</td><td>Nómades canoeros; pesca, mariscos, caza de lobos marinos; dalcas.</td></tr>
<tr><td><b>Cuncos</b></td><td>Costa de Valdivia a Chiloé</td><td>Pescadores y recolectores, cercanos a los huilliche.</td></tr>
<tr><td><b>Kawésqar (alacalufes)</b></td><td>Canales australes</td><td>Nómades canoeros; caza marina; la canoa era el hogar.</td></tr>
<tr><td><b>Selk´nam (onas)</b></td><td>Tierra del Fuego (estepa)</td><td>Nómades terrestres; cazadores de <b>guanacos</b>; ceremonia del Hain.</td></tr>
<tr><td><b>Yaganes (yámanas)</b></td><td>Canales del sur del Beagle</td><td>Nómades canoeros, los más australes; pesca y mariscos.</td></tr>
<tr><td><b>Rapa Nui</b></td><td>Isla de Pascua</td><td>Polinésicos; agricultura y pesca; <b>moai</b>, ahu, escritura rongo-rongo; ariki (rey).</td></tr></table>
<div class="box tip"><b>En la sala</b>Se valoran actividades que comparen modos de vida con el entorno (relación sociedad-paisaje), usen mapas, fuentes e imágenes, y eviten estereotipos (no "indios del pasado": son pueblos vivos hoy).</div>` },

{ id: 'H2', d: 'H', tipo: 'conocimiento', titulo: 'Recursos naturales y desarrollo sostenible',
  temario: '3.1 Recursos naturales renovables y no renovables de Chile, actividades económicas, desarrollo sostenible y medio ambiente.',
  html: `
<h2>Recursos naturales</h2>
<ul><li><b>Renovables</b>: se regeneran si se usan bien: agua, bosques, peces, suelo, energía solar y eólica. Se pueden agotar si se <b>sobreexplotan</b>.</li>
<li><b>No renovables</b>: existen en cantidades limitadas y no se regeneran a escala humana: <b>minerales</b> (cobre, litio, hierro, salitre), petróleo, gas, carbón.</li></ul>
<h2>Actividades económicas de Chile</h2>
<table><tr><th>Zona</th><th>Actividades principales</th></tr>
<tr><td>Norte Grande y Chico</td><td><b>Minería</b> (cobre, litio en salares), pesca, agricultura en valles</td></tr>
<tr><td>Zona Central</td><td>Agricultura (frutas, vino), industria, servicios</td></tr>
<tr><td>Zona Sur</td><td>Silvicultura (forestal), ganadería, salmonicultura, turismo</td></tr>
<tr><td>Zona Austral</td><td>Ganadería ovina, pesca, petróleo/gas (Magallanes), turismo</td></tr></table>
<p>Sectores: <b>primario</b> (extraen recursos: minería, pesca, agricultura, silvicultura), <b>secundario</b> (transforman: industria), <b>terciario</b> (servicios: comercio, turismo, educación).</p>
<h2>Desarrollo sostenible</h2>
<p>Satisfacer las necesidades actuales <b>sin comprometer</b> las de las generaciones futuras, equilibrando lo económico, lo social y lo ambiental. Ejemplos: vedas de pesca, reforestación, energías renovables, reciclaje, áreas protegidas. Efectos negativos de las actividades: contaminación de aguas y aire, erosión, pérdida de biodiversidad, sequía.</p>
<div class="box trap"><b>Trampa</b>La pesca, la ganadería y la silvicultura explotan recursos <b>renovables</b>; la <b>minería</b>, no renovables.</div>` },

{ id: 'H3', d: 'H', tipo: 'conocimiento', titulo: 'Formación ciudadana y democracia',
  temario: '3.1 Conceptos democráticos (libertad, fraternidad, igualdad ante la ley, derechos fundamentales, democracia, no discriminación, participación ciudadana) en situaciones concretas.',
  html: `
<h2>Conceptos clave</h2>
<ul><li><b>Democracia</b>: forma de gobierno donde el poder reside en el pueblo, que elige a sus autoridades en elecciones libres y periódicas. Principios: <b>soberanía popular, gobierno de la mayoría con respeto a las minorías</b>, separación de poderes, respeto a los derechos.</li>
<li><b>Gobierno de la mayoría</b>: se acepta la decisión que obtuvo más votos aunque no sea la propia. Desconocer el resultado de una votación vulnera este principio.</li>
<li><b>Libertad</b>: actuar, pensar y expresarse sin dañar a otros. <b>Igualdad ante la ley</b>: las normas se aplican a todos por igual. <b>Fraternidad</b>: solidaridad y trato respetuoso entre personas.</li>
<li><b>No discriminación</b>: no excluir a nadie por origen, género, religión, discapacidad, etc.</li>
<li><b>Participación ciudadana</b>: involucrarse en decisiones comunes (votar, directiva de curso, consejo escolar, juntas de vecinos).</li></ul>
<h2>Derechos</h2>
<ul><li><b>Derechos humanos</b>: universales, inalienables, indivisibles.</li>
<li><b>Convención sobre los Derechos del Niño</b> (1989, ratificada por Chile en 1990): derecho a la identidad (nombre y nacionalidad), educación, salud, juego, protección, a ser escuchado, etc.</li>
<li>Derechos y <b>deberes</b> van juntos: el derecho de uno implica el deber de respetarlo en otros.</li></ul>
<h2>Instituciones</h2>
<p>Chile: república democrática. Poder Ejecutivo (Presidente), Legislativo (Congreso: Senado y Cámara de Diputados), Judicial (tribunales). A nivel local: municipalidad (alcalde y concejo).</p>
<div class="box tip"><b>En la sala</b>Las virtudes ciudadanas se aprenden <b>viviéndolas</b>: votaciones del curso, normas de convivencia acordadas, resolución pacífica de conflictos, proyectos de servicio a la comunidad.</div>` },

{ id: 'H4', d: 'H', tipo: 'conocimiento', titulo: 'Geografía: ubicación, mapas y paisajes',
  temario: 'Contenidos de Geografía de las Bases Curriculares 1º–4º (aparecen en todas las pruebas anteriores): orientación, coordenadas, planisferio, paisajes de Chile y América.',
  html: `
<h2>Orientación</h2>
<ul><li><b>Puntos cardinales</b>: norte, sur, este (por donde sale el Sol), oeste (por donde se pone). Rosa de los vientos.</li>
<li><b>Categorías de ubicación relativa</b>: izquierda, derecha, delante, detrás, cerca, lejos — siempre respecto de un punto de referencia.</li>
<li><b>Ubicación absoluta</b>: con cuadrículas o coordenadas geográficas.</li></ul>
<h2>Líneas de referencia y coordenadas</h2>
<ul><li><b>Ecuador</b> (0°): divide la Tierra en hemisferio norte y sur. <b>Meridiano de Greenwich</b> (0°): hemisferio este (oriental) y oeste (occidental).</li>
<li><b>Paralelos</b> → <b>latitud</b> (0° a 90° N o S). <b>Meridianos</b> → <b>longitud</b> (0° a 180° E u O).</li>
<li>Una coordenada completa necesita grados <b>y dirección</b>: 33° S, 70° O (Santiago).</li>
<li><b>Trópicos</b> (de Cáncer 23,5° N y de Capricornio 23,5° S): latitudes máximas donde los rayos del Sol caen <b>verticalmente</b> (en los solsticios). <b>Círculos polares</b> (66,5°).</li></ul>
<h2>Representaciones</h2>
<ul><li><b>Globo terráqueo</b>: la representación más fiel. <b>Planisferio</b>: plano, deforma las zonas cercanas a los polos.</li>
<li>Proyecciones: <b>cilíndrica</b> (fiel en el ecuador), <b>cónica</b> (latitudes medias), <b>plana o azimutal</b> (tangente a un punto: la mejor para <b>altas latitudes/polos</b>).</li>
<li>Elementos de un mapa: título, simbología, escala, orientación (rosa de los vientos).</li></ul>
<h2>Paisajes</h2>
<p>Chile: desierto (norte), clima mediterráneo (centro), lluvioso y bosques (sur), estepa y hielos (austral), altiplano. América: selva amazónica, Altiplano, pampa, <b>Patagonia</b> (sur de Chile y Argentina), Gran Chaco. Zonas climáticas: cálida, templada, fría.</p>` },

{ id: 'H5', d: 'H', tipo: 'conocimiento', titulo: 'Civilizaciones: Grecia, Roma, mayas, aztecas e incas',
  temario: 'Contenidos de Historia de 3º y 4º básico (presentes en pruebas anteriores): civilizaciones antiguas y americanas.',
  html: `
<h2>Grecia y Roma (3º básico)</h2>
<ul><li><b>Grecia</b>: relieve <b>montañoso</b> y escasez de tierras cultivables → se formaron <b>polis</b> (ciudades-Estado) independientes y desarrollaron el <b>comercio marítimo</b> por el mar Egeo. Legados: democracia (Atenas), filosofía, teatro, Juegos Olímpicos, arquitectura de columnas.</li>
<li><b>Roma</b>: junto al mar Mediterráneo (al que llamaron <i>Mare Nostrum</i>), expansión por conquista; legados: derecho romano, latín (origen del español), acueductos, caminos, arcos.</li></ul>
<h2>Civilizaciones americanas (4º básico)</h2>
<table><tr><th></th><th>Mayas</th><th>Aztecas</th><th>Incas</th></tr>
<tr><td>Ubicación</td><td>Península de Yucatán, Centroamérica</td><td>Valle de México (Tenochtitlán)</td><td>Andes (capital Cuzco)</td></tr>
<tr><td>Organización</td><td>Ciudades-Estado</td><td>Imperio, tributos</td><td>Imperio (Tawantinsuyu), Sapa Inca</td></tr>
<tr><td>Economía</td><td>Maíz (roza)</td><td>Chinampas</td><td>Terrazas de cultivo; <b>ayllu</b>; trabajo por turnos</td></tr>
<tr><td>Legado</td><td>Calendario, escritura, cero, astronomía</td><td>Calendario, Tenochtitlán</td><td>Caminos (Qhapaq Ñan), quipus</td></tr></table>
<h2>Sistemas de trabajo incas</h2>
<ul><li><b>Mita</b>: trabajo obligatorio <b>por turnos</b> para el Estado (minas, caminos). Se parece a los turnos rotativos actuales (sistemas 4x4, 7x7 en la minería).</li>
<li><b>Minga</b>: trabajo comunitario y solidario en beneficio de un miembro o de la comunidad.</li>
<li><b>Ayllu</b>: comunidad familiar, base de la organización social.</li>
<li>La <b>encomienda</b> es colonial (española), no precolombina.</li></ul>
<div class="box trap"><b>Error frecuente de estudiantes: el presentismo</b>Juzgar el pasado con valores o criterios actuales ("eran pobres porque no tenían tecnología como nosotros"). También el <b>anacronismo</b>: poner elementos en una época que no les corresponde.</div>` },

{ id: 'H6', d: 'H', tipo: 'didactica', titulo: 'Habilidades del pensamiento histórico y geográfico',
  temario: '3.2 Estrategias para desarrollar pensamiento temporal y espacial, análisis y trabajo con fuentes, pensamiento crítico y comunicación; recursos didácticos.',
  html: `
<h2>Habilidades de la asignatura</h2>
<table><tr><th>Habilidad</th><th>Qué implica</th><th>Actividades</th></tr>
<tr><td><b>Pensamiento temporal</b></td><td>Secuenciar, usar categorías de tiempo (antes/después, década, siglo), reconocer cambio y continuidad</td><td>Líneas de tiempo personales y familiares, comparar fotos de antes y ahora</td></tr>
<tr><td><b>Pensamiento espacial</b></td><td>Orientarse, ubicar, leer e interpretar mapas y planos</td><td>Planos de la sala, explicar recorridos usando referencias, ubicar elementos en mapas</td></tr>
<tr><td><b>Análisis y trabajo con fuentes</b></td><td>Obtener información de fuentes (primarias y secundarias), formular preguntas, comparar</td><td>Analizar objetos, fotografías, relatos de abuelos, textos breves</td></tr>
<tr><td><b>Pensamiento crítico</b></td><td>Formular opiniones fundamentadas, comparar puntos de vista</td><td>Debates guiados, "¿qué opinas y por qué?"</td></tr>
<tr><td><b>Comunicación</b></td><td>Comunicar conclusiones de forma oral, escrita o visual</td><td>Exposiciones, afiches, maquetas, dramatizaciones</td></tr></table>
<h2>Geografía en el aula</h2>
<ul><li>Para "identificar Chile en mapas" lo pertinente es que los estudiantes <b>ubiquen</b> elementos en un mapa (p. ej., observar imágenes de paisajes y ubicarlos con plastilina como simbología).</li>
<li>Relacionar clima/paisaje con la vida de las personas → habilidad de <b>explicar y extraer conclusiones</b>.</li></ul>
<h2>Fuentes</h2>
<ul><li><b>Primarias</b>: creadas en la época estudiada (objetos, cartas, fotografías, testimonios).</li>
<li><b>Secundarias</b>: elaboradas después, interpretando primarias (libros de historia, documentales).</li></ul>
<h2>Recursos</h2>
<p>Ilustraciones, mapas, maquetas, líneas de tiempo, textos multimodales, salidas pedagógicas, entrevistas, metáforas y ejemplos cercanos (p. ej., comparar las capas de la Tierra con un huevo, o la mita con los turnos actuales).</p>` },

{ id: 'H7', d: 'H', tipo: 'didactica', titulo: 'Evaluar, retroalimentar y errores comunes en Historia',
  temario: '3.2 Errores comunes y aprendizaje a partir del error; indicadores de evaluación y evidencias; retroalimentación formativa; estrategias para Formación Ciudadana.',
  html: `
<h2>Errores comunes de los estudiantes</h2>
<ul><li><b>Presentismo</b>: juzgar el pasado con criterios actuales.</li>
<li><b>Anacronismo</b>: ubicar algo en una época equivocada (aztecas con caballos antes de la llegada española).</li>
<li><b>Estereotipos y generalizaciones</b>: "todos los pueblos originarios eran iguales".</li>
<li><b>Confusiones espaciales</b>: invertir hemisferios (confundir la ubicación de las líneas de referencia), confundir latitud y longitud, olvidar la dirección (N/S/E/O) en las coordenadas.</li></ul>
<h2>Retroalimentación efectiva</h2>
<p>Reconoce lo bien hecho, <b>nombra el error con precisión</b> y orienta cómo corregirlo. Ejemplo: si un estudiante escribe coordenadas solo con números, la buena retroalimentación le hace notar que <b>sin la dirección</b> no se puede ubicar el punto ("¿cómo sabría alguien que no ve el planisferio a cuántos grados y en qué dirección está?").</p>
<h2>Indicadores de evaluación</h2>
<p>Deben corresponder al verbo y al contenido del OA y de la actividad. Si la actividad pide comparar factores geográficos de Grecia y Roma y su influencia, el indicador alineado es "relacionan semejanzas y diferencias entre los factores geográficos que influyeron en ambas civilizaciones".</p>
<h2>Formación ciudadana en la sala</h2>
<ul><li>Partir de <b>situaciones cotidianas</b> del curso (elecciones de directiva, conflictos en el recreo).</li>
<li>Usar textos literarios para vincular con derechos: la pregunta debe conectar <b>directamente</b> lo leído con el derecho trabajado.</li>
<li>Modelar y practicar el diálogo, el respeto y la participación.</li></ul>` },

/* ======================= CIENCIAS ======================= */
{ id: 'C1', d: 'C', tipo: 'conocimiento', titulo: 'Animales: vertebrados e invertebrados',
  temario: '4.1 Clasificar animales según morfología, hábitos alimentarios, refugio, cubierta corporal, desplazamiento, reproducción y ciclo de vida.',
  html: `
<h2>Vertebrados (tienen columna vertebral y esqueleto interno)</h2>
<table><tr><th>Grupo</th><th>Cubierta corporal</th><th>Respiración</th><th>Reproducción</th><th>Temperatura</th></tr>
<tr><td><b>Mamíferos</b></td><td>Pelos</td><td>Pulmonar</td><td>Vivíparos (casi todos), amamantan</td><td>Constante</td></tr>
<tr><td><b>Aves</b></td><td>Plumas</td><td>Pulmonar</td><td>Ovíparas</td><td>Constante</td></tr>
<tr><td><b>Reptiles</b></td><td><b>Escamas</b> o placas córneas secas</td><td>Pulmonar</td><td>Ovíparos (mayoría)</td><td>Variable</td></tr>
<tr><td><b>Anfibios</b></td><td>Piel desnuda y húmeda</td><td>Branquial (larva) → pulmonar y cutánea</td><td>Ovíparos, <b>metamorfosis</b></td><td>Variable</td></tr>
<tr><td><b>Peces</b></td><td>Escamas</td><td>Branquial</td><td>Ovíparos (mayoría)</td><td>Variable</td></tr></table>
<p>Cocodrilo, iguana y serpiente: los agrupa la <b>cubierta corporal</b> (escamas), no el hábitat ni la alimentación.</p>
<h2>Invertebrados (sin columna vertebral, ~95 % de los animales)</h2>
<ul><li><b>Artrópodos</b>: exoesqueleto y patas articuladas — insectos (6 patas, 3 partes del cuerpo), arácnidos (8 patas), crustáceos, miriápodos.</li>
<li><b>Moluscos</b> (caracol, pulpo, almeja), <b>anélidos</b> (lombriz), <b>equinodermos</b> (estrella de mar), cnidarios (medusa), poríferos (esponja).</li></ul>
<h2>Otros criterios de clasificación</h2>
<ul><li><b>Alimentación</b>: herbívoros, carnívoros, omnívoros; también carroñeros, insectívoros.</li>
<li><b>Desplazamiento</b>: caminan, vuelan, nadan, reptan, saltan.</li>
<li><b>Hábitat y refugio</b>: terrestres, acuáticos, aéreos; madrigueras, nidos, colmenas.</li>
<li><b>Ciclo de vida</b>: nacimiento, crecimiento, reproducción, muerte. <b>Metamorfosis completa</b> (huevo–larva–pupa–adulto: mariposa) e <b>incompleta</b> (huevo–ninfa–adulto: saltamontes).</li></ul>
<div class="box trap"><b>Trampas</b>Ballena y delfín son mamíferos; murciélago es mamífero; pingüino es ave; la araña no es insecto; la tortuga es reptil.</div>` },

{ id: 'C2', d: 'C', tipo: 'conocimiento', titulo: 'La Tierra y el Universo',
  temario: '4.1 Características de componentes del Universo: estrellas, planetas, galaxias, satélites, sistema solar. (Incluye Ciencias de la Tierra de 1º–4º).',
  html: `
<h2>Componentes del Universo</h2>
<ul><li><b>Galaxia</b>: enorme conjunto de estrellas, gas y polvo. La nuestra: <b>Vía Láctea</b> (espiral).</li>
<li><b>Estrella</b>: cuerpo con <b>luz propia</b> (produce energía). El <b>Sol</b> es una estrella mediana.</li>
<li><b>Planeta</b>: gira alrededor de una estrella, no tiene luz propia, ha "limpiado" su órbita.</li>
<li><b>Satélite natural</b>: gira alrededor de un planeta (la Luna). Refleja la luz del Sol.</li>
<li>Otros: planetas enanos (Plutón), asteroides, cometas, meteoritos.</li></ul>
<h2>Sistema solar</h2>
<p>Orden: Mercurio, Venus, Tierra, Marte (<b>rocosos o interiores</b>) — cinturón de asteroides — Júpiter, Saturno, Urano, Neptuno (<b>gaseosos o exteriores</b>). Júpiter es el más grande.</p>
<h2>Movimientos de la Tierra</h2>
<ul><li><b>Rotación</b>: sobre su eje, ~24 horas → <b>día y noche</b>.</li>
<li><b>Traslación</b>: alrededor del Sol, ~365 días → con la <b>inclinación del eje</b>, produce las <b>estaciones</b> del año.</li>
<li>Fases de la Luna (~29,5 días): nueva, creciente, llena, menguante.</li></ul>
<h2>Ciencias de la Tierra (1º–4º)</h2>
<ul><li><b>Capas de la Tierra</b>: corteza, manto, núcleo (modelo: <b>huevo duro</b> — cáscara, clara, yema; o un durazno).</li>
<li>Tiempo atmosférico (variables: temperatura, precipitación, viento) vs. clima.</li>
<li>Suelo (tipos, capas), agua (ciclo del agua, estados), movimiento de placas: sismos, volcanes, tsunamis y medidas de prevención.</li></ul>
<div class="box trap"><b>Trampas</b>La Luna no tiene luz propia. Las estaciones no se deben a que la Tierra esté más cerca o lejos del Sol, sino a la inclinación del eje.</div>` },

{ id: 'C3', d: 'C', tipo: 'didactica', titulo: 'Investigación científica escolar',
  temario: '4.2 Actividades acordes a la investigación científica escolar (etapas) para Ciencias de la Vida y Ciencias de la Tierra y el Universo.',
  html: `
<h2>Habilidades y etapas de la investigación científica (1º–4º básico)</h2>
<ol><li><b>Observar y preguntar</b>: explorar con los sentidos, formular preguntas investigables.</li>
<li><b>Planificar y conducir una investigación</b>: predecir (hipótesis simple), definir procedimiento, materiales; en experimentos, <b>cambiar solo una variable</b> y mantener las demás iguales.</li>
<li><b>Analizar la evidencia</b>: registrar en tablas, dibujos, gráficos; comparar resultados.</li>
<li><b>Comunicar</b>: compartir resultados y conclusiones (oral, escrita, afiches).</li></ol>
<h2>Experimento controlado</h2>
<p>Ejemplo: dos plantas idénticas, una junto a la ventana y otra bajo la mesa, misma cantidad de agua; luego medir alturas. La única variable que cambia es la <b>luz</b> → la pregunta de investigación pertinente es "¿qué necesidad de las plantas se puede investigar con este procedimiento?" (la luz).</p>
<ul><li><b>Variable independiente</b>: la que cambio (luz). <b>Dependiente</b>: la que mido (altura). <b>Controladas</b>: las que mantengo iguales (agua, tipo de planta, macetero).</li></ul>
<h2>Actividades bien planteadas</h2>
<ul><li>Explorar con los sentidos (oler, mirar, tocar, saborear frutas) y luego <b>relacionar cada característica con el sentido</b> que la detectó → logra "identificar los sentidos y su función".</li>
<li>Usar <b>modelos</b> construidos por los propios estudiantes para explicar fenómenos (movimiento del cuerpo, capas de la Tierra, fases de la Luna).</li>
<li>Indagación guiada: el docente da la pregunta; los estudiantes diseñan cómo responderla.</li></ul>
<div class="box key"><b>Enfoque indagatorio (ECBI)</b>Focalización (ideas previas) → Exploración (experimentan) → Reflexión (comparan y concluyen) → Aplicación (usan lo aprendido en otra situación).</div>` },

{ id: 'C4', d: 'C', tipo: 'didactica', titulo: 'Didáctica de Ciencias de la Vida',
  temario: '4.2 Estrategias para los OA del eje Ciencias de la Vida (seres vivos, cuerpo humano, plantas, ecosistemas, salud).',
  html: `
<h2>Contenidos del eje (1º–4º básico)</h2>
<ul><li><b>1º</b>: seres vivos vs. objetos inertes; necesidades de los seres vivos; animales y plantas del entorno; los <b>sentidos</b>; hábitos de higiene y alimentación.</li>
<li><b>2º</b>: animales vertebrados e invertebrados; ciclos de vida; hábitats; <b>órganos internos</b> (corazón, pulmones, estómago, intestinos, esqueleto) y su función; alimentación saludable.</li>
<li><b>3º</b>: <b>plantas</b>: partes, necesidades (agua, luz, aire, nutrientes), ciclo de vida, polinización, germinación; uso responsable de las plantas; alimentación saludable.</li>
<li><b>4º</b>: <b>ecosistemas</b> (factores bióticos y abióticos), cadenas alimentarias (productores, consumidores, descomponedores), adaptaciones; <b>sistema músculo-esquelético</b> (huesos, músculos, tendones, articulaciones) y <b>nervioso</b>; efectos del alcohol y otras drogas.</li></ul>
<h2>Estrategias recomendadas</h2>
<ul><li>Trabajo con <b>seres vivos reales</b> (huertos, terrarios, salidas al entorno).</li>
<li><b>Modelos</b>: brazo articulado con cartón, elásticos y bombillas para explicar cómo participan huesos, músculos y tendones.</li>
<li>Evaluar funciones con imágenes: p. ej., en una lámina con pulmones, corazón, estómago e intestinos, pedir "encerrar el órgano que permite la respiración" evalúa <b>función</b>, no solo nombre.</li>
<li>Preguntas que hagan explicar el "para qué" y el "por qué", no solo nombrar.</li></ul>
<div class="box trap"><b>Concepciones alternativas frecuentes</b>• "Las plantas se alimentan de la tierra" (fabrican su alimento por fotosíntesis).<br>• "Los hongos son plantas".<br>• "Solo los animales que se mueven están vivos".<br>• "El corazón está en el lado izquierdo del pecho" (está al centro, levemente a la izquierda).</div>` },

{ id: 'C5', d: 'C', tipo: 'didactica', titulo: 'Evaluación y retroalimentación en Ciencias',
  temario: '4.2 Instrumentos para evaluar; retroalimentación formativa; dificultades de aprendizaje; análisis crítico de situaciones de aula.',
  html: `
<h2>Evaluar en Ciencias</h2>
<ul><li>El <b>indicador</b> debe reflejar <b>todo</b> el OA. Si el OA dice "explicar, <b>con apoyo de modelos</b>, el movimiento del cuerpo considerando músculos, huesos, tendones y articulaciones", el indicador correcto es "explican, usando un <b>modelo simple construido por ellos</b>, cómo participan huesos, músculos, ligamentos y tendones en el movimiento".</li>
<li>Instrumentos: rúbricas para informes y modelos, listas de cotejo para procedimientos de laboratorio, bitácora o cuaderno de ciencias, mapas conceptuales, preguntas abiertas de explicación.</li>
<li>Evaluar las <b>habilidades</b> (observar, predecir, registrar, concluir) además de los conceptos.</li></ul>
<h2>Dificultades y cómo abordarlas</h2>
<ul><li>Partir de las <b>ideas previas</b> de los estudiantes y generar <b>conflicto cognitivo</b> (una experiencia que contradiga su idea).</li>
<li>Reformular, usar analogías y otros tipos de representación (dibujos, maquetas, simulaciones).</li>
<li>Vocabulario científico: introducirlo después de la experiencia, no antes.</li></ul>
<h2>Retroalimentación</h2>
<p>Igual que en otras asignaturas: específica, orientada a la tarea, con preguntas que guían ("¿qué cambiarías en tu experimento para que la comparación sea justa?") y oportunidades de mejorar.</p>
<h2>Analizar críticamente una clase</h2>
<p>Pregúntate: ¿la actividad corresponde al OA y al nivel? ¿los estudiantes <b>hacen</b> ciencia (observan, experimentan) o solo escuchan? ¿se recogen sus ideas previas? ¿hay cierre y aplicación?</p>` }
];
