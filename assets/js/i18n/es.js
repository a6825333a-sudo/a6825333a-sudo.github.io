/* SympTalk — Español */
window.I18N = window.I18N || {};
window.I18N.es = {
  code: 'es',
  name: 'Español',
  intl: 'es-ES',
  meta: {
    title: 'SympTalk — Describe tus síntomas con claridad',
    description: 'Convierte síntomas difíciles de explicar en un resumen listo para la consulta con un mapa corporal y opciones simples. No es una herramienta de diagnóstico y todo se procesa en tu navegador.'
  },
  brand: {
    name: 'SympTalk',
    sub: '',
    tagline: 'Síntomas claros, mejor consulta'
  },
  creator: {
    eyebrow: 'Made by EROUN',
    title: 'EROUN',
    tagline: 'Un laboratorio creativo de IP que hace un mundo mejor',
    desc: 'EROUN ideó y desarrolló SympTalk. Lo publicamos como una herramienta gratuita con la accesibilidad y el cuidado en el centro, para que cualquiera pueda usarla sin dudar.'
  },
  nav: {
    app: 'Registro de síntomas',
    about: 'Acerca de',
    privacy: 'Privacidad',
    terms: 'Términos',
    disclaimer: 'Aviso médico',
    guide: 'Guía de consulta',
    lang: 'Idioma',
    menu: 'Menú'
  },
  common: {
    skipToContent: 'Ir al contenido',
    next: 'Siguiente',
    prev: 'Atrás',
    back: 'Volver',
    skip: 'Omitir',
    optional: 'Opcional',
    required: 'Obligatorio',
    none: 'Ninguno',
    add: 'Añadir',
    close: 'Cerrar',
    start: 'Empezar',
    edit: 'Editar',
    editParts: 'Añadir o editar zonas',
    restart: 'Nuevo registro',
    ad: 'Anuncio',
    part: 'Zona',
    step: 'Paso',
    of: '/',
    remove: 'Quitar'
  },
  start: {
    eyebrow: 'Organizador de síntomas',
    title: 'Síntomas difíciles de explicar,<br>ordenados eligiendo.',
    lead: 'Elige dónde y cómo sientes molestia. SympTalk convierte tus elecciones en un resumen que puedes mostrar a tu médico.',
    cta: 'Empezar mi registro',
    howTitle: 'Cómo funciona',
    how: [
      { t: 'Elige las zonas', d: 'Toca el mapa corporal donde te molesta. Puedes elegir varias zonas.' },
      { t: 'Registra cada zona', d: 'Anota sensación, intensidad, tiempo, factores y efecto diario por separado.' },
      { t: 'Comparte el resumen', d: 'Cópialo o guárdalo como imagen o PDF para mostrarlo en la consulta.' }
    ],
    privacyTitle: 'Lo que escribes no sale de tu navegador',
    privacyText: 'Todo se procesa solo en este navegador. Sin cuenta ni almacenamiento: al cerrar la pestaña desaparece.',
    notDiagTitle: 'No es una herramienta de diagnóstico',
    notDiagText: 'SympTalk no adivina enfermedades ni recomienda tratamientos. Lleva tus notas ordenadas a un profesional sanitario.',
    emergencyTitle: 'Una urgencia requiere urgencias, no esta app',
    emergency: 'Ante síntomas potencialmente graves como dificultad para respirar, dolor en el pecho o pérdida de conciencia, no use esta aplicación: llame al 112 o acuda a urgencias.',
    emergencyNumbers: 'España/UE 112 · Corea 119 · EE. UU. 911 · China 120',
    startNote: 'Unos 3 minutos. Todo son opciones y puedes parar cuando quieras.',
    guideTitle: 'Guía para preparar la consulta',
    guideText: 'Consejos para describir síntomas, palabras del dolor, uso en el extranjero y preguntas frecuentes.',
    guideCta: 'Ver la guía',
  },
  body: {
    title: '¿Dónde te sientes incómodo?',
    lead: 'Toca primero una zona grande y elige el punto exacto en el dibujo ampliado. Cada punto tiene su propio registro.',
    front: 'Parte delantera',
    back: 'Parte trasera',
    sideNoteFront: 'La izquierda y la derecha siguen tu propio cuerpo, no la pantalla. En la vista frontal, la izquierda de la pantalla es tu lado derecho.',
    sideNoteBack: 'En la vista trasera, la derecha de la pantalla es tu lado derecho.',
    myLeft: 'Mi izquierda',
    myRight: 'Mi derecha',
    tipTitle: 'Cada zona tiene su propio registro',
    tipText: 'Aunque elijas varias zonas, la sensación, la intensidad y el tiempo se guardan por separado. Las zonas completadas se marcan en verde.',
    tapHint: 'Toca una zona grande para elegir sus puntos',
    hoverHint: 'Pasa el dedo o el cursor para ver el nombre del área',
    listToggle: 'Elegir de la lista de zonas',
    listNote: 'Si te cuesta tocar el dibujo, elige las mismas zonas en esta lista.',
    selectedTitle: 'Zonas elegidas',
    selectedEmpty: 'Aún no has elegido ninguna zona. Toca el mapa corporal.',
    next: 'Registrar las zonas elegidas',
    count: '{n} seleccionadas',
    clear: 'Borrar todo',
    viewFront: 'Ver parte delantera',
    viewBack: 'Ver parte trasera'
  },
  detail: {
    backToBody: 'Volver a las zonas',
    title: 'Registro de {part}',
    progress: 'Zona {n} de {total}',
    tabsLabel: 'Zonas elegidas',
    steps: ['Sensación', 'Detalle', 'Intensidad', 'Tiempo', 'Factores', 'Día a día'],
    done: 'Completado',
    partial: 'Parcial',
    empty: 'Sin registro',
    sensation: {
      title: '¿Cómo se siente “{part}”?',
      lead: 'Elige la descripción más parecida.',
      noMatch: 'Ninguna encaja'
    },
    compare: {
      title: 'Cuéntanos un poco más',
      lead: 'Elige la opción que mejor encaje. Puedes omitirlo.',
      skip: 'No estoy seguro'
    },
    intensity: {
      title: '¿Qué tan intensa es la molestia?',
      lead: '0 significa ninguna molestia; 10, lo más difícil de soportar.',
      min: '0 · Nada',
      max: '10 · Muy intensa',
      value: 'Elegido: {n}'
    },
    timing: {
      title: '¿Cuándo y cómo aparece?',
      lead: 'Elige lo que corresponda. Puedes marcar varias opciones.',
      onset: '¿Cuándo empezó?',
      pattern: '¿Cómo aparece?',
      times: '¿A qué hora del día es peor?'
    },
    factors: {
      title: '¿Qué lo empeora y qué lo alivia?',
      lead: 'Elige todo lo que corresponda.',
      worse: 'Lo empeora',
      better: 'Lo alivia'
    },
    impact: {
      title: '¿Cómo afecta tu día a día?',
      lead: 'Elige todo lo que corresponda. Si no afecta, puedes omitirlo.',
      noImpact: 'Sin efecto'
    },
    nextPart: 'Siguiente zona: {part}',
    toSummary: 'Ver resumen',
    finish: 'Terminar y ver el resumen',
    saved: 'Esta zona está guardada'
  },
  summary: {
    title: 'Resumen para la consulta',
    lead: 'Muéstraselo a tu médico o léelo en voz alta. Solo contiene lo que tú elegiste.',
    generated: 'Creado',
    language: 'Idioma del resumen',
    sameAsInput: 'Igual que la entrada',
    langNote: 'Puedes ver el resumen en un idioma distinto al de entrada; útil si te atienden en el extranjero.',
    emptyTitle: 'Todavía no hay zonas registradas',
    emptyText: 'Elige una zona en el mapa corporal y anota cómo se siente; el resumen aparecerá aquí.',
    goRecord: 'Elegir zonas',
    partCard: 'Zona {n}',
    noRecord: 'Esta zona se eligió pero no se registró.',
    intensityOf: '{n} / 10',
    questionsTitle: 'Preguntas para tu médico',
    questionsLead: 'Elige las preguntas que quieres hacer. También puedes añadir las tuyas.',
    customLabel: 'Tu propia pregunta',
    customPlaceholder: 'Escribe una pregunta que quieras hacer',
    addQuestion: 'Añadir pregunta',
    copy: 'Copiar texto',
    copied: 'Copiado',
    png: 'Guardar imagen PNG',
    pngBusy: 'Creando la imagen…',
    pngError: 'No se pudo crear la imagen. Inténtalo de nuevo.',
    print: 'Imprimir / PDF',
    printHint: 'En el diálogo de impresión, elige «Guardar como PDF» para conservar una copia.',
    edit: 'Editar',
    editParts: 'Añadir o editar zonas',
    restart: 'Nuevo registro',
    disclaimer: 'Este resumen refleja únicamente lo que el paciente seleccionó. No es un diagnóstico.',
    emergency: 'Ante síntomas urgentes como dificultad para respirar, dolor en el pecho o pérdida de conciencia, llama al 112 o acude a urgencias ahora.',
    textTitle: 'SympTalk — Resumen para la consulta',
    noSensation: 'Sin sensación elegida',
    noAnswer: 'Sin registrar',
    questionPrefix: 'P',
    filename: 'SympTalk-resumen',
    customQuestions: 'Tus propias preguntas',
    rowLabels: {
      sensation: 'Sensación',
      compare: 'Comparación',
      intensity: 'Intensidad',
      onset: 'Inicio',
      pattern: 'Patrón',
      times: 'Peor momento del día',
      worse: 'Empeora con',
      better: 'Mejora con',
      impact: 'Efecto diario'
    }
  },
  parts: {
    head_top: 'coronilla',
    forehead: 'frente',
    temple_r: 'sien derecha',
    temple_l: 'sien izquierda',
    ear_r: 'oído derecho',
    ear_l: 'oído izquierdo',
    occiput: 'parte posterior de la cabeza',
    eye_r: 'ojo derecho',
    eye_l: 'ojo izquierdo',
    nose_sinus: 'nariz y senos paranasales',
    cheek_r: 'mejilla y pómulo derechos',
    cheek_l: 'mejilla y pómulo izquierdos',
    mouth: 'boca y cavidad oral',
    jaw: 'mandíbula y articulación temporomandibular',
    throat: 'parte frontal del cuello (garganta)',
    nape: 'parte posterior del cuello (nuca)',
    clavicle: 'clavícula y parte superior del pecho',
    chest_r: 'pecho derecho',
    chest_l: 'pecho izquierdo',
    epigastrium: 'boca del estómago',
    upper_abdomen: 'abdomen superior',
    navel: 'alrededor del ombligo',
    lower_abdomen: 'bajo vientre',
    flank_r: 'costado derecho',
    flank_l: 'costado izquierdo',
    pelvis: 'pelvis e ingle',
    trapezius: 'trapecio y línea del hombro',
    upper_back_r: 'espalda y omóplato derechos',
    upper_back_l: 'espalda y omóplato izquierdos',
    mid_back: 'centro de la espalda (columna)',
    lower_back: 'zona lumbar',
    glutes: 'nalgas y coxis',
    shoulder_r: 'hombro derecho',
    armpit_r: 'axila derecha',
    upper_arm_r: 'brazo superior derecho',
    elbow_r: 'codo derecho',
    forearm_r: 'antebrazo derecho',
    wrist_r: 'muñeca derecha',
    hand_r: 'palma y dorso de la mano derecha',
    fingers_r: 'dedos de la mano derecha',
    shoulder_l: 'hombro izquierdo',
    armpit_l: 'axila izquierda',
    upper_arm_l: 'brazo superior izquierdo',
    elbow_l: 'codo izquierdo',
    forearm_l: 'antebrazo izquierdo',
    wrist_l: 'muñeca izquierda',
    hand_l: 'palma y dorso de la mano izquierda',
    fingers_l: 'dedos de la mano izquierda',
    hip_r: 'cadera derecha',
    thigh_front_r: 'parte delantera del muslo derecho',
    thigh_back_r: 'parte trasera del muslo derecho',
    knee_front_r: 'parte delantera de la rodilla derecha',
    knee_back_r: 'parte posterior de la rodilla derecha',
    shin_r: 'espinilla derecha',
    calf_r: 'pantorrilla derecha',
    ankle_r: 'tobillo derecho',
    foot_r: 'empeine y planta del pie derecho',
    heel_r: 'talón derecho',
    toes_r: 'dedos del pie derecho',
    hip_l: 'cadera izquierda',
    thigh_front_l: 'parte delantera del muslo izquierdo',
    thigh_back_l: 'parte trasera del muslo izquierdo',
    knee_front_l: 'parte delantera de la rodilla izquierda',
    knee_back_l: 'parte posterior de la rodilla izquierda',
    shin_l: 'espinilla izquierda',
    calf_l: 'pantorrilla izquierda',
    ankle_l: 'tobillo izquierdo',
    foot_l: 'empeine y planta del pie izquierdo',
    heel_l: 'talón izquierdo',
    toes_l: 'dedos del pie izquierdo',
  },
  partGroups: { head_neck: 'cabeza y cuello', trunk_front: 'parte frontal del tronco', trunk_back: 'parte posterior del tronco', arm_r: 'brazo y mano derechos', arm_l: 'brazo y mano izquierdos', leg_r: 'pierna y pie derechos', leg_l: 'pierna y pie izquierdos' },
  zones: { head_neck: 'cabeza y cuello', trunk: 'tronco', arm_r: 'brazo y mano derechos', arm_l: 'brazo y mano izquierdos', leg_r: 'pierna y pie derechos', leg_l: 'pierna y pie izquierdos' },
  zoom: {
    title: 'Elige un punto en {zone}',
    lead: 'Toca el punto exacto en el dibujo. Puedes elegir varios a la vez.',
    nowHint: 'Toca el dibujo para ver el nombre de cada punto',
    chipTitle: 'Puntos de esta zona',
    done: 'Listo',
    close: 'Cerrar',
    count: '{n} seleccionados',
    tabFront: 'Frente',
    tabSide: 'Lado',
    tabBack: 'Espalda',
    viewFront: 'Frente',
    viewBack: 'Espalda',
    sideR: 'derecha',
    sideL: 'izquierda',
    zoneHint: 'Toca una zona grande para ver sus detalles',
  },
  sensations: {
    aching: { name: 'Dolor sordo', desc: 'Un dolor sordo, pesado y continuo' },
    sharp: { name: 'Pinchazo agudo', desc: 'Un pinchazo agudo, como una aguja' },
    burning: { name: 'Ardor', desc: 'Sensación de ardor, como una quemadura' },
    squeezing: { name: 'Presión o compresión', desc: 'Se siente apretado o comprimido' },
    stiffness: { name: 'Rigidez', desc: 'Rígido y difícil de mover' },
    tightness: { name: 'Tirantez', desc: 'Se siente tirante por dentro' },
    throbbing: { name: 'Latido doloroso', desc: 'Late como un pulso' },
    numbness: { name: 'Entumecimiento', desc: 'Adormecido, con hormigueo o sin sensibilidad' },
    fullness: { name: 'Sensación de llenura', desc: 'Se siente lleno u obstruido' },
    heaviness: { name: 'Pesadez', desc: 'Se siente como un peso encima' },
    prickling: { name: 'Hormigueo', desc: 'Pinchazos pequeños y repetidos' },
    cold: { name: 'Sensación de frío', desc: 'Frío o escalofrío' },
    itching: { name: 'Picazón', desc: 'Pica y dan ganas de rascarse' },
    nausea: { name: 'Náuseas', desc: 'Malestar en el estómago, ganas de vomitar' },
    dizzy: { name: 'Mareo', desc: 'Sensación de que todo gira o de inestabilidad' }
  },
  comparisons: {
    sharpness: { label: 'Cómo se siente el dolor', a: 'Agudo', b: 'Sordo' },
    depth: { label: 'Dónde duele', a: 'En la superficie (piel)', b: 'Muy por dentro' },
    spread: { label: 'Qué tan extendido está', a: 'En un solo punto', b: 'Extendido' },
    trigger: { label: 'En reposo o al moverse', a: 'Duele incluso en reposo', b: 'Solo al moverse' }
  },
  options: {
    onset: {
      today: 'Hoy', days1_3: 'Hace 1–3 días', week1: 'Hace aproximadamente una semana', weeks2_4: 'Hace 2–4 semanas',
      months1_6: 'Hace 1–6 meses', months6: 'Hace más de 6 meses', unknown: 'No lo recuerdo'
    },
    pattern: {
      constant: 'Constante', comes_goes: 'Va y viene', situational: 'Solo en ciertas situaciones',
      night: 'Peor por la noche', morning: 'Peor por la mañana', nopattern: 'Sin patrón claro'
    },
    times: {
      morning: 'Mañana', afternoon: 'Tarde', evening: 'Noche', night: 'Madrugada', dawn: 'Amanecer', varies: 'Sin hora concreta'
    },
    worse: {
      movement: 'Al moverse', rest: 'Al descansar', lying: 'Al tumbarse', sitting: 'Al estar sentado',
      after_meal: 'Después de comer', empty_stomach: 'Con el estómago vacío', stress: 'Con estrés',
      cold_weather: 'Con frío', hot_weather: 'Con calor', exercise: 'Después de hacer ejercicio',
      lack_sleep: 'Con falta de sueño', touch: 'Al tocarlo o presionarlo'
    },
    better: {
      rest_better: 'Descanso', warmth: 'Calor', cold_pack: 'Frío', medication: 'Medicación',
      massage: 'Masaje', position: 'Cambiar de postura', sleep: 'Dormir', nothing_helps: 'Nada ayuda'
    },
    impact: {
      sleep: 'Sueño', work: 'Trabajo o estudio', meal: 'Comer', exercise_impact: 'Ejercicio',
      mobility: 'Caminar o moverse', focus: 'Concentración', mood: 'Estado de ánimo', no_impact: 'Sin efecto'
    }
  },
  questions: {
    q1: '¿Qué pruebas pueden ayudar a revisar este síntoma?',
    q2: '¿Debo tener alguna precaución en mi vida diaria por ahora?',
    q3: '¿Cuándo debo volver si el síntoma empeora?',
    q4: '¿Podría estar relacionado con mis medicamentos o con otras enfermedades?',
    q5: '¿Cuánto suele durar este tipo de síntoma?',
    custom: 'Tu propia pregunta'
  },
  footer: {
    tagline: 'Una herramienta para preparar la consulta',
    desc: 'SympTalk no es un dispositivo médico y no diagnostica. Tus notas se procesan solo en tu navegador.',
    emergency: 'Urgencias: 112 / urgencias',
    copyright: '© 2026 SympTalk. Todos los derechos reservados.',
    links: 'Enlaces',
    creator: 'Made by EROUN'
  },
  ads: {
    label: 'Anuncio',
    placeholder: 'Espacio publicitario de Google',
    note: 'Añade tu ID de editor de AdSense y aparecerá un anuncio aquí.'
  },
  docs: {
    guide: {
      "title": "Guía para preparar la consulta",
      "updated": "Vigente: 2 de diciembre de 2026",
      "intro": "Anotar los síntomas antes de la cita ayuda a aprovechar mejor una consulta breve. Esta página explica qué preparar antes de ir al médico, en qué se diferencian las palabras que describen el dolor, cómo usar un resumen multilingüe en el extranjero y responde preguntas frecuentes. SympTalk no es una herramienta de diagnóstico y este contenido no sustituye el consejo médico.",
      "sections": [
        {
          "h": "1. Cinco consejos para describir los síntomas al médico",
          "p": [
            "Si la pregunta «¿dónde le duele y cómo?» le dejó sin palabras, preparar estos cinco puntos hace la conversación mucho más fácil."
          ],
          "ul": [
            "Anote cuándo empezó. Decir «desde el martes por la noche», con fecha y hora, ayuda a seguir la evolución.",
            "Señale la zona en un mapa corporal. Si le duelen varias zonas, registre cada una por separado.",
            "Convierta la sensación en palabras concretas. «Es como un pinchazo» o «siento un peso encima» transmite más que «me duele».",
            "Valore la intensidad de 0 a 10. Si cambia a lo largo del día —«6 ahora, 3 por la mañana»—, menciónelo también.",
            "Anote qué lo empeora y qué lo alivia. Estar sentado, tumbado o después de comer son pistas útiles."
          ],
          "p2": [
            "Mencione los medicamentos que toma, lesiones recientes y otras enfermedades. La consulta es corta, así que mostrar sus notas ya ayuda."
          ]
        },
        {
          "h": "2. Qué significan las palabras del dolor y en qué se diferencian",
          "p": [
            "El mismo «me duele» puede transmitir información distinta. Estas palabras describen la sensación que siente el paciente; no indican una enfermedad concreta."
          ],
          "ul": [
            "Punzante — corto y agudo, como una aguja. A veces aparece un instante al inspirar.",
            "Sordo — profundo, apagado y continuo. A veces se describe como un dolor dentro del hueso.",
            "Ardiente o quemante — caliente y con escozor; la ropa al rozar puede empeorarlo.",
            "Opresivo o constrictivo — como si apretaran una banda o apoyaran algo pesado.",
            "Pulsátil — duele al ritmo del pulso.",
            "Adormecimiento u hormigueo — más que dolor, una sensación apagada y cosquilleo. No es lo mismo que no sentir nada.",
            "Rigidez — más que dolor, una sensación de dureza que dificulta el movimiento."
          ],
          "p2": [
            "Si se combinan varias, descríbalas en orden. Un cambio como «al principio era hormigueo y ahora es pulsátil» también es información útil."
          ]
        },
        {
          "h": "3. Usar un resumen multilingüe en hospitales y urgencias en el extranjero",
          "p": [
            "Cuando se atiende en otro idioma, mostrar un resumen escrito es más preciso que hablar. SympTalk puede generar el resumen en un idioma distinto al de la entrada."
          ],
          "ul": [
            "Al terminar, cambie «Idioma del resumen» en la pantalla de resumen al idioma del país.",
            "Guárdelo como imagen PNG o PDF para poder mostrarlo sin conexión.",
            "En recepción, muestre primero el resumen y pida intérprete si lo necesita.",
            "En urgencias, avise al personal de que tiene un resumen. Si tiene dificultad para respirar, dolor en el pecho o pérdida de conciencia, dígalo antes que el resumen."
          ],
          "p2": [
            "La traducción ayuda a entender, pero no sustituye la confirmación directa con el personal sanitario. Conviene escribir a mano los nombres de los medicamentos y las alergias."
          ]
        },
        {
          "h": "4. Preguntas frecuentes",
          "faq": [
            {
              "q": "¿SympTalk me diagnostica?",
              "a": "No. SympTalk organiza lo que usted elige para mostrarlo al personal sanitario. No supone una enfermedad ni recomienda tratamiento."
            },
            {
              "q": "¿Se guarda mi registro?",
              "a": "No. Todo se procesa solo en su navegador y nunca se envía a un servidor. Al cerrar la pestaña o actualizar, se borra. Solo se guarda el idioma elegido."
            },
            {
              "q": "¿Necesito una cuenta?",
              "a": "No. Puede usarlo sin nombre, teléfono ni correo electrónico."
            },
            {
              "q": "¿Puedo cambiar el idioma del resumen?",
              "a": "Sí. En la pantalla de resumen puede elegir coreano, inglés, chino simplificado o español."
            },
            {
              "q": "¿Puedo imprimirlo o guardar un archivo?",
              "a": "Puede copiar el texto, guardar una imagen PNG o imprimir (guardar como PDF). En el diálogo de impresión elija «Guardar como PDF»."
            },
            {
              "q": "¿Es apto para niños?",
              "a": "Úselo junto con un tutor. No está dirigido principalmente a menores de 14 años."
            },
            {
              "q": "¿Y si los síntomas empeoran de repente?",
              "a": "Ante una urgencia como dificultad para respirar, dolor en el pecho o pérdida de conciencia, no use la aplicación: llame al 119 o acuda de inmediato a urgencias."
            },
            {
              "q": "¿Cómo se lo muestro al personal sanitario?",
              "a": "Muestre la pantalla del resumen tal cual, o imprímala y entréguela. Está organizado por zonas, lo que facilita iniciar la conversación."
            }
          ]
        },
        {
          "h": "5. Tenga en cuenta",
          "p": [
            "SympTalk no es un dispositivo médico y no diagnostica, trata ni receta. El resumen es solo un registro de lo que el paciente eligió.",
            "En una urgencia, no use la aplicación: llame al 119 (Corea) · 911 (EE. UU.) · 120 (China) · 112 (España/UE) o acuda al servicio de urgencias más cercano."
          ]
        }
      ]
    },
    about: {
      title: 'Acerca de SympTalk',
      updated: 'Vigente desde: 2 de diciembre de 2026',
      intro: 'SympTalk es una herramienta web que ayuda a ordenar molestias difíciles de describir mediante opciones simples, para compartirlas con un profesional sanitario.',
      sections: [
        {
          h: 'Por qué lo creamos',
          p: [
            'En la consulta, la pregunta «¿dónde le duele y cómo?» puede resultar difícil de responder. La sensación es clara, pero convertirla en palabras precisas no lo es.',
            'SympTalk cubre ese hueco con preguntas de opción múltiple. Elige la zona en un mapa corporal y luego sensación, intensidad, tiempo, factores y efecto diario: los síntomas dispersos se convierten en un registro ordenado.'
          ]
        },
        {
          h: 'Qué puedes hacer',
          ul: [
            'Toca una zona grande (cabeza y cuello / tronco / brazos y manos / piernas y pies) para abrir su detalle y elige entre 70 puntos concretos para registrarlos juntos.',
            'Registrar por separado sensación, comparaciones, intensidad (0–10), inicio, patrón, momento del día, factores que empeoran o alivian y efecto diario.',
            'Usar la interfaz en coreano, inglés, chino simplificado o español.',
            'Generar el resumen en un idioma distinto al de entrada, útil para consultas en el extranjero.',
            'Copiar el texto, guardarlo como imagen PNG o imprimir / guardar como PDF.',
            'Todo se procesa en tu navegador y nunca se envía a un servidor.'
          ]
        },
        {
          h: 'Qué no hace',
          ul: [
            'No adivina una enfermedad ni diagnostica.',
            'No recomienda tratamientos ni medicamentos.',
            'No valora el riesgo ni la gravedad como juicio médico.',
            'No añade ni interpreta nada que no hayas elegido.'
          ]
        },
        {
          h: 'Cómo usarlo',
          ul: [
            'Pulsa «Empezar mi registro» en la pantalla de inicio.',
            'Toca una zona grande en la vista delantera o trasera y elige los puntos concretos en el dibujo ampliado.',
            'Cambia entre las pestañas de zona y anota sensación, intensidad, tiempo, factores y efecto diario.',
            'En el resumen, comprueba el idioma y copia, guarda una imagen o imprime a PDF.',
            'Muestra o lee el resumen a tu médico durante la consulta.'
          ]
        },
        {
          h: 'Privacidad y seguridad',
          p: [
            'No hay registro de usuario y tus notas de síntomas nunca se envían ni se guardan en un servidor. Al cerrar la pestaña desaparecen. Consulta la Política de privacidad para más detalles.',
            'Esta herramienta no es un dispositivo médico. En una urgencia, llama al 112 o acude al servicio de urgencias más cercano en lugar de usar la app.'
          ]
        },
        {
          h: 'Contacto',
          p: [
            'Para sugerencias o informes de errores, escríbenos.',
            'Correo: symptalk.official@gmail.com'
          ]
        }
      ]
    },
    privacy: {
      title: 'Política de privacidad',
      updated: 'Vigente desde: 2 de diciembre de 2026',
      intro: 'SympTalk no envía tu información de salud a un servidor. Esta política explica qué se procesa y cómo.',
      sections: [
        {
          h: '1. Información que recopilamos',
          p: [
            'SympTalk no tiene registro y no solicita tu nombre, teléfono, correo electrónico ni fecha de nacimiento.',
            'Tus notas de síntomas (zonas, sensaciones, intensidad, tiempo, factores, efecto diario, preguntas) se procesan solo en la memoria de tu navegador y nunca se envían ni se guardan en un servidor. Al cerrar o actualizar la pestaña desaparecen.',
            'Solo tu elección de idioma se guarda en el almacenamiento local del navegador. No es información personal y puedes borrarla en cualquier momento desde la configuración del navegador.'
          ]
        },
        {
          h: '2. Finalidad del uso',
          p: [
            'Lo que introduces se usa únicamente para mostrar la pantalla y generar el resumen, la imagen y la impresión. No se usa con otros fines ni se comparte con terceros.'
          ]
        },
        {
          h: '3. Cookies y publicidad',
          p: [
            'SympTalk es gratuito y puede mostrar anuncios de Google AdSense.',
            'Los proveedores externos, incluido Google, pueden usar cookies para mostrar anuncios basados en tus visitas previas a este u otros sitios web.',
            'El uso de cookies publicitarias por parte de Google te permite desactivar la publicidad personalizada en la Configuración de anuncios de Google (https://adssettings.google.com). También puedes desactivar la publicidad personalizada de proveedores externos en www.aboutads.info.',
            'Consulta la Política de privacidad de Google (https://policies.google.com/privacy) para saber cómo trata los datos.',
            'Tus notas de síntomas nunca se comparten con los anunciantes.'
          ]
        },
        {
          h: '4. Cesión a terceros',
          p: [
            'No vendemos ni cedemos tu información a terceros salvo cuando la ley lo exija. Las cookies publicitarias descritas las gestionan directamente Google y otros proveedores.'
          ]
        },
        {
          h: '5. Conservación',
          p: [
            'Como no se guardan notas de síntomas en un servidor, no hay datos de servidor que eliminar. Al cerrar el navegador se borra lo que introdujiste.'
          ]
        },
        {
          h: '6. Tus opciones',
          p: [
            'Puedes borrar el idioma guardado desde los datos de sitio del navegador en cualquier momento. Puedes desactivar la publicidad personalizada en la Configuración de anuncios de Google.'
          ]
        },
        {
          h: '7. Privacidad de menores',
          p: [
            'SympTalk no está dirigido principalmente a menores de 14 años y no recopila información de menores de forma consciente. Los menores deben usarlo con un tutor.'
          ]
        },
        {
          h: '8. Seguridad',
          p: [
            'Recomendamos acceder a SympTalk mediante HTTPS. En un dispositivo compartido, cierra la pestaña al terminar.'
          ]
        },
        {
          h: '9. Cambios en esta política',
          p: [
            'Si esta política cambia, publicaremos la versión actualizada en esta página con su fecha de entrada en vigor. Los cambios importantes se anunciarán en el sitio.'
          ]
        },
        {
          h: '10. Contacto',
          p: [
            'Para consultas sobre privacidad, escríbenos.',
            'Correo: symptalk.official@gmail.com'
          ]
        }
      ]
    },
    terms: {
      title: 'Términos de uso',
      updated: 'Vigente desde: 2 de diciembre de 2026',
      intro: 'Estos términos regulan el uso del sitio y del servicio SympTalk. Al usar el servicio, aceptas lo siguiente.',
      sections: [
        {
          h: '1. Objeto',
          p: ['Estos términos establecen los derechos, obligaciones y responsabilidades entre el operador y los usuarios de SympTalk (el «Servicio»).']
        },
        {
          h: '2. No es un servicio médico',
          p: [
            'El Servicio es una herramienta que organiza los síntomas que describes. No es un dispositivo médico y no ofrece diagnóstico, tratamiento ni recetas.',
            'Nada de lo que muestra el Servicio sustituye el consejo de un médico, farmacéutico u otro profesional sanitario. Consulta siempre a un profesional para decisiones de salud.',
            'En una urgencia, llama al 112 o acude al servicio de urgencias más cercano en lugar de usar el Servicio.'
          ]
        },
        {
          h: '3. Permiso de uso',
          p: [
            'Te concedemos permiso para usar el Servicio con fines personales y no comerciales.',
            'Puedes imprimir o guardar un resumen para tu propia consulta. No puedes copiar, distribuir ni crear obras derivadas del código, diseño o textos del Servicio sin permiso.'
          ]
        },
        {
          h: '4. Conductas prohibidas',
          ul: [
            'Incumplir la ley o vulnerar los derechos de terceros',
            'Introducir información personal o de salud de otra persona sin su consentimiento',
            'Interferir en el funcionamiento normal del Servicio',
            'Extraer o copiar el Servicio de forma masiva con herramientas automatizadas',
            'Aplicar ingeniería inversa o modificar el Servicio sin permiso'
          ]
        },
        {
          h: '5. Propiedad intelectual',
          p: ['Los derechos sobre el diseño, código, textos y marcas del Servicio pertenecen al operador o a sus legítimos titulares. No puedes usarlos más allá de lo permitido en estos términos.']
        },
        {
          h: '6. Publicidad y enlaces de terceros',
          p: [
            'El Servicio puede incluir publicidad de terceros, como Google AdSense. Los anuncios los proporcionan los proveedores y no somos responsables de su contenido ni de los sitios externos a los que se acceda a través de ellos.'
          ]
        },
        {
          h: '7. Exclusión de garantías',
          p: ['El Servicio se ofrece «tal cual». No garantizamos que no se interrumpa ni que esté libre de errores, ni que sea adecuado para un fin concreto.']
        },
        {
          h: '8. Limitación de responsabilidad',
          p: [
            'En la medida permitida por la ley, no somos responsables de los daños derivados del uso o de la imposibilidad de usar el Servicio, ni de las consecuencias de decisiones médicas tomadas confiando en él.',
            'Nada en estos términos limita la responsabilidad por dolo o negligencia grave conforme a la ley aplicable.'
          ]
        },
        {
          h: '9. Ley aplicable',
          p: ['Estos términos se rigen por las leyes de la República de Corea y las controversias se resolverán en el tribunal competente según la ley aplicable.']
        },
        {
          h: '10. Cambios y contacto',
          p: [
            'Podemos actualizar estos términos y los cambios entrarán en vigor al publicarse en esta página.',
            'Contacto: symptalk.official@gmail.com'
          ]
        }
      ]
    },
    disclaimer: {
      title: 'Aviso médico',
      updated: 'Vigente desde: 2 de diciembre de 2026',
      intro: 'SympTalk organiza los síntomas para que puedas compartirlos. No sustituye la atención médica ni el diagnóstico.',
      sections: [
        {
          h: '1. No es una herramienta de diagnóstico',
          p: [
            'SympTalk no es un dispositivo médico y no diagnostica enfermedades ni adivina una afección. El resumen que genera es solo un registro de lo que seleccionaste.',
            'El resumen no es un hallazgo verificado médicamente y no puede sustituir el criterio de un profesional sanitario.'
          ]
        },
        {
          h: '2. Urgencias',
          p: [
            'Si tienes síntomas potencialmente graves como dificultad para respirar, dolor en el pecho o pérdida de conciencia, no uses la app: llama al 112 o acude de inmediato a urgencias.'
          ]
        },
        {
          h: '3. Naturaleza de la información',
          p: [
            'El Servicio enumera las sensaciones y opciones que elegiste. No emite ningún juicio sobre la causa, gravedad o evolución de un síntoma.',
            'La intensidad del dolor es subjetiva y el mismo número puede sentirse de forma distinta en cada persona.'
          ]
        },
        {
          h: '4. Sin interpretación automática',
          p: ['El Servicio no usa inteligencia artificial para inferir una enfermedad ni calcular riesgos. Cada resultado es una ordenación de tus propias elecciones.']
        },
        {
          h: '5. Límites de la traducción',
          p: ['Las traducciones a coreano, inglés, chino y español son para facilitar la comprensión. El matiz puede variar entre idiomas, así que confirma los detalles con tu médico durante la consulta.']
        },
        {
          h: '6. Enlaces externos',
          p: ['No somos responsables del contenido ni de la exactitud de los sitios externos enlazados desde el Servicio.']
        },
        {
          h: '7. Contacto',
          p: ['Las consultas sobre este aviso pueden enviarse a symptalk.official@gmail.com.']
        }
      ]
    }
  }
};
