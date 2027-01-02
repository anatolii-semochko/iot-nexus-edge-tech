import type { ControlUnitText } from "./types";

export const es: ControlUnitText = {
  eyebrow: "Hardware - la unidad de control",
  title: "Fiabilidad industrial sin precio industrial",
  description:
    "Una Raspberry Pi, una fuente de 24 V con batería y una pequeña placa que vigila a ambas: una unidad de control a la que puede confiar un proceso - noches y fines de semana, cortes de luz y bloqueos del software incluidos - por 140-325 euros.",
  lead:
    "Una Raspberry Pi, una fuente de 24 V con batería y una pequeña placa que vigila a ambas. Móntelas en una misma caja y tendrá una unidad de control que trabaja sin supervisión: de noche y en fin de semana, ante un corte de luz o un programa colgado, en un lugar que nadie visita durante semanas. Y por una fracción del precio de un controlador industrial.",
  heroImage: { key: "rcb-iso", alt: "La Raspberry Control Board con la Raspberry Pi 4 y el nodo de control", caption: "La Raspberry Control Board, rev. 0.4 - el diseño" },

  traits: {
    title: "Qué distingue a un sistema profesional",
    intro: "Un sistema económico y uno industrial pueden ejecutar el mismo programa. La diferencia está en lo que pasa a su alrededor cuando algo falla.",
    cards: [
      { title: "Fiabilidad", text: "Toda pieza que puede fallar acabará fallando. Cuantas menos piezas así - móviles, que se desgastan, baratas en puntos críticos -, menos averías." },
      { title: "Continuidad", text: "El sistema funciona por sí mismo todo lo posible y depende lo menos posible del exterior: de la red eléctrica, de internet, de una persona cerca." },
      { title: "Supervisión", text: "Cualquier sistema se caerá o se colgará algún día, por software o por hardware. Un reinicio suele bastar, pero alguien tiene que hacerlo. Para eso los sistemas profesionales llevan un watchdog." },
      { title: "Resistencia", text: "El hardware industrial trabaja donde hace calor, frío, humedad o polvo, junto a motores y sus interferencias." },
    ],
  },

  cost: {
    title: "Lo que cuesta una parada cuando no hay nadie",
    paragraphs: [
      "Un pequeño sistema de control parece sencillo y poco exigente, hasta que se para. A medianoche, un domingo, en vacaciones, en una caseta de bombeo a dos horas en coche: el ordenador se ha colgado y no hay nadie para reiniciarlo. Cuando alguien se da cuenta, la pérdida puede superar con creces el precio del sistema:",
    ],
    examples: [
      "una bodega pierde un depósito de vino porque la fermentación dejó de refrigerarse;",
      "mueren los peces de un acuario o de una piscifactoría cuando se paran la aireación o la calefacción;",
      "un invernadero pierde la cosecha: las bombas se pararon o, al revés, una válvula de abono quedó abierta toda la noche;",
      "una cámara frigorífica se calienta, una sala de calderas se congela... y la lista sigue.",
    ],
    gap: "Tampoco los controladores industriales caros ofrecen siempre justo lo que necesita cada caso, y menos aún un reinicio automático del propio ordenador cuando se cuelga el software.",
  },

  recipe: {
    title: "Cómo hacerlo fiable sin hacerlo caro",
    steps: [
      {
        title: "1. Una caja para el entorno",
        text: "Proteja la electrónica del mundo exterior según el lugar donde vaya a trabajar. Elija la caja:",
        chips: ["estanca", "estanca, con válvula de compensación", "con ventilación natural", "con ventilación forzada", "apantallada"],
      },
      { title: "2. Alimentación que no se corta", text: "Dé a la unidad más de una fuente de energía. Lo mínimo: la red y una batería que tome el relevo sin interrupción." },
      { title: "3. Un watchdog", text: "Añada un vigilante independiente que detecte cuando el sistema funciona mal y lo reinicie sin intervención humana." },
      { title: "4. Un ordenador probado", text: "Parta de un microordenador fabricado en serie y con una larga vida de producción, no de una placa rara que desaparecerá en dos años." },
    ],
  },

  pi: {
    title: "Por qué una Raspberry Pi",
    paragraphs: [
      "Para la inmensa mayoría de los sistemas de control actuales, una Raspberry Pi es más que suficiente. Un procesador de cuatro núcleos y hasta 8 GB de memoria mueven con soltura toda la pila de software de un servidor: Linux y Docker, una base de datos, los procesos, una interfaz web, el asistente de IA. Y el ordenador consume solo unos pocos vatios, así que una batería pequeña lo mantiene durante horas.",
      "Ya no es una placa de aficionados. Cerca de tres cuartas partes de los ordenadores y módulos Raspberry Pi vendidos van a clientes industriales y de sistemas embebidos. El fabricante se compromete a producir la Raspberry Pi 4 al menos hasta enero de 2034, de modo que la unidad que construya hoy podrá repararse con la misma pieza dentro de ocho años. Y cuando el proyecto crece, el mismo software pasa sin cambios a un Compute Module en caja para carril DIN, a un PC industrial o a un servidor.",
    ],
    facts: [
      { title: "Hasta 2034", text: "La Raspberry Pi 4 se seguirá fabricando al menos hasta enero de 2034." },
      { title: "Cerca del 75 %", text: "de las placas y módulos Raspberry Pi vendidos van a la industria y a productos embebidos (2025)." },
      { title: "Unos vatios", text: "El ordenador entero consume menos que una bombilla; una batería lo mantiene durante horas." },
      { title: "Una sola pila", text: "Linux y Docker: las mismas imágenes en una Pi y en un servidor." },
    ],
  },

  power: {
    title: "24 V ininterrumpidos",
    paragraphs: [
      "El control industrial usa varios estándares de alimentación para sus dispositivos, de 12 a 48 voltios, y el más extendido es 24 V DC: es la tensión de los PLC, los sensores y las válvulas de cualquier armario. Por eso la unidad también funciona a 24 V: una sola fuente alimenta el ordenador y, por el mismo conector, cada nodo del bus CAN.",
      "La alimentación ininterrumpida más sencilla es una fuente conmutada con función de carga. Mientras hay red, alimenta la unidad y mantiene cargada la batería; cuando la red falla, la batería toma el relevo. La placa convierte los 24 V en los 5 V que necesita la Raspberry Pi y mide ambas tensiones.",
    ],
    points: [
      "Una fuente de 24 V con función SAI / carga, de 35 W para la propia unidad, y más si los nodos del bus también se alimentan de ella.",
      "Dos baterías de plomo de 12 V en serie dan 24 V. Dos baterías de 5 Ah mantienen la unidad sola unas 7-12 horas.",
      "Compruebe la conmutación antes de instalarla: algunas fuentes caen un instante al perder la red. Los condensadores de entrada de la placa y su convertidor de rango amplio (9-36 V) aguantan una caída breve, pero no una bajada completa a cero.",
    ],
    images: [
      { key: "ups-supply", alt: "Fuentes conmutadas con función SAI / carga", caption: "Una fuente conmutada con función de carga" },
      { key: "battery", alt: "Una batería de plomo sellada de 12 V", caption: "Una batería de plomo de 12 V: dos en serie dan 24 V" },
    ],
    prices: [
      { item: "Fuente con función SAI, 24 V 35 W", price: "20,50 €" },
      { item: "Batería de plomo 12 V 5 Ah, dos unidades", price: "2 × 14,00 €" },
    ],
    note: "Precios: AliExpress, noviembre de 2026.",
  },

  watchdog: {
    title: "Un watchdog que también se vigila a sí mismo",
    questions: [
      {
        title: "¿Cómo saber que el sistema funciona mal?",
        text: "Tras un fallo, un sistema puede seguir activo y aun así no funcionar bien. Linux está en marcha, el núcleo de Rasbora responde, pero los procesos no hacen su trabajo. Un watchdog corriente solo comprueba que el ordenador está vivo, y no ve este tipo de fallo.",
      },
      {
        title: "¿Quién vigila al watchdog?",
        text: "El vigilante también puede fallar. Un proceso supervisor dentro del sistema, por listo que sea, se para junto con el sistema, y entonces ni avisa ni reinicia nada.",
      },
    ],
    answerTitle: "La respuesta: supervisión cruzada",
    answer: [
      "La placa lleva su propio nodo: un microcontrolador STM32 con su propio firmware, independiente de la Raspberry Pi. El nodo vigila a Rasbora y Rasbora vigila al nodo. Cada lado se da cuenta cuando el otro se queda callado.",
    ],
    sides: [
      {
        title: "El nodo vigila a Rasbora",
        points: [
          "Un proceso de Rasbora envía al nodo un pulso cada segundo por el bus CAN.",
          "Si el pulso se pierde, el nodo enciende los LED, después el zumbador y, por último, reinicia la Raspberry Pi.",
          "Todo ocurre en el firmware del nodo: no necesita nada del ordenador.",
        ],
      },
      {
        title: "Rasbora vigila al nodo",
        points: [
          "El nodo envía su propio latido: un contador que crece cada segundo.",
          "Si el contador se detiene, Rasbora emite un aviso y después un error, como con cualquier nodo mudo del bus.",
          "Así tampoco pasa desapercibido un watchdog caído.",
        ],
      },
    ],
    arrows: ["pulso, 1 s →", "← latido, 1 s"],
    chainTitle: "Un solo pulso demuestra que toda la cadena funciona",
    chain: ["Linux", "Docker y los contenedores", "el núcleo de Rasbora", "el planificador de los procesos", "la pasarela y su driver CAN", "el propio bus CAN"],
    escalationTitle: "Cuando se pierde el pulso",
    escalation: [
      { when: "2 s", what: "los LED amarillo y rojo parpadean alternándose" },
      { when: "1, 2, 3 min", what: "el zumbador: pitidos cortos, luego largos y luego una alarma continua de dos tonos; Mute lo silencia durante esta caída" },
      { when: "5, 15, 30 min", what: "un reinicio de la Raspberry Pi, tres intentos" },
      { when: "después", what: "el nodo se rinde: es un fallo de hardware y hace falta una persona" },
    ],
  },

  board: {
    title: "Qué hace la placa de control",
    intro: "La Raspberry Control Board aloja toda la unidad: la Raspberry Pi, su interfaz CAN, la alimentación de 24 V y el nodo de control. Cada módulo va en un zócalo y todos son opcionales: el firmware y Rasbora muestran un sensor que falta como ausente, no como un cero, de modo que la misma placa sirve para una unidad completa o para una reducida.",
    features: [
      { title: "Alimentación y consumo", text: "Dos medidores INA226: la entrada de 24 V, que también alimenta el bus, y los 5 V de la Raspberry Pi; de cada uno, tensión, corriente y potencia." },
      { title: "El clima en la caja", text: "Un sensor AHT20 mide la temperatura y la humedad dentro de la caja; Rasbora avisa cuando alguna sale de su rango." },
      { title: "El núcleo de Rasbora", text: "El nodo comprueba el pulso del núcleo en el bus físico y, con él, Linux, el núcleo, el driver CAN y el bus." },
      { title: "Supervisión cruzada", text: "El servicio de dispositivos de Rasbora vigila la trama de latido del nodo (como un consumidor de heartbeat en CANopen) y el nodo vigila el pulso: el sistema de control y su watchdog se comprueban mutuamente." },
      { title: "Luz y sonido", text: "LED verde, amarillo y rojo y un zumbador muestran el estado del sistema y el pulso del núcleo; un botón Mute; interruptores para desactivar el zumbador y el reinicio automático." },
      { title: "Refrigeración activa", text: "Un proceso de Rasbora regula el ventilador de la Raspberry Pi según su curva de temperatura (configurable). Si se pierde el control, el nodo lleva el ventilador a su velocidad máxima." },
    ],
    screen: { title: "Lo que se ve en Rasbora", text: "El monitor de recursos muestra la placa junto al propio ordenador: qué temperatura y humedad hay en el armario, si la alimentación mantiene sus 5 V, a qué velocidad gira el ventilador. El anillo de cada indicador marca dónde empieza un aviso y dónde un error. Esos límites los fija usted.", alt: "Cuatro indicadores con su gráfico del día: temperatura del armario, humedad, alimentación de 5 V y ventilador", caption: "Los datos de la placa de control en la demo; allí la placa es simulada." },
    images: [
      { key: "rcb-bare-top", alt: "La placa de control sin componentes, cara superior", caption: "Cara superior, sin componentes" },
      { key: "rcb-bare-bottom", alt: "La placa de control sin componentes, cara inferior", caption: "Cara inferior, sin componentes" },
      { key: "rcb-top", alt: "La placa de control con la Raspberry Pi y los módulos", caption: "Montada" },
    ],
    pricesTitle: "Los componentes de la placa",
    prices: [
      { item: "Blue Pill (STM32F103C8T6)", price: "2,00 €" },
      { item: "Transceptor CAN WCMCU-230 (SN65HVD230), dos unidades", price: "2 × 1,02 €" },
      { item: "Sensor de temperatura y humedad AHT20", price: "0,33 €" },
      { item: "Medidor de potencia INA226, dos unidades", price: "2 × 0,46 €" },
      { item: "Controlador CAN MCP2515, DIP-18", price: "0,71 €" },
      { item: "Módulo reductor XY-3606, de 9-36 V a 5 V 5 A", price: "3,00 €" },
      { item: "Pequeño material: conectores, fusibles, LED, zumbador, interruptores", price: "unos 5 €" },
    ],
    pricesTotal: { item: "Placa de control, sin el circuito impreso", price: "unos 15 €" },
    pricesNote: "Precios: AliExpress, noviembre de 2026. La Raspberry Pi 4 (2 GB), unos 90 €.",
  },

  prototype: {
    title: "¿Sin circuito impreso a mano? Móntela en una placa perforada",
    paragraphs: [
      "La unidad de control puede montarse en una placa perforada sin perder funciones ni fiabilidad: los mismos módulos en los mismos zócalos, solo que las conexiones son cables en lugar de pistas de cobre. Así se hizo la primera unidad: la Raspberry Pi con su disipador y su ventilador, la Blue Pill, los módulos CAN, los sensores y los indicadores en una sola placa.",
      "Hace todo lo que hace la placa impresa: el LED verde parpadea una vez por segundo con el pulso del núcleo, y ese mismo pulso aparece en la interfaz de Rasbora.",
    ],
    images: [
      { key: "prototype-top", alt: "El prototipo de la unidad de control en una placa perforada, vista superior" },
      { key: "prototype-iso", alt: "El prototipo de la unidad de control en una placa perforada, vista lateral" },
    ],
    video: {
      caption: "El prototipo en funcionamiento: el LED verde parpadea con el pulso de Rasbora, una vez por segundo.",
      alt: "La placa del prototipo junto a un portátil con la interfaz de Rasbora; el LED verde parpadea",
    },
  },

  total: {
    title: "Lo que cuesta la unidad completa",
    rows: [
      { item: "Raspberry Pi (según el modelo)", price: "80-160 €" },
      { item: "Raspberry Control Board", price: "unos 15 €" },
      { item: "Fuente con batería (según la potencia y la capacidad)", price: "35-70 €" },
      { item: "Caja (según el entorno)", price: "10-80 €" },
    ],
    sum: { item: "Total", price: "140-325 €" },
    paragraphs: [
      "Por ese dinero obtiene un sistema de control en el que puede confiar y que funciona sin que nadie lo vigile: sigue en marcha sin red eléctrica, se reinicia solo tras un bloqueo, controla su propio clima y su alimentación y se refrigera a sí mismo, por el precio de un solo módulo industrial económico.",
    ],
  },

  files: {
    title: "Documentación y archivos",
    intro: "Todo lo necesario para construir la unidad es abierto, con licencia Apache 2.0, y está en la Biblioteca, junto al paquete del nodo.",
    links: [
      { label: "Documentación", text: "La placa, sus funciones de supervisión, el mapa CAN, los dispositivos de Rasbora.", href: "/library/node-control-node/" },
      { label: "Esquema (PDF)", text: "El circuito de la placa base, con cada módulo y conector.", href: "/library-files/node-control-node/docs/images/rcb-schematic.pdf" },
      { label: "Cableado", text: "Los módulos a la Blue Pill y a la Raspberry Pi, pin a pin.", href: "/library/node-control-node/#doc-wiring" },
      { label: "Firmware", text: "El firmware del nodo: compilar y grabar con PlatformIO.", href: "/library/node-control-node/#doc-firmware" },
      { label: "Diseño del PCB", text: "Los proyectos KiCad de la placa y del puente GPIO, la lista de materiales.", href: "/library/node-control-node/#doc-pcb" },
      { label: "Gerbers", text: "Los archivos de fabricación de la placa, listos para subir a un fabricante de PCB.", href: "/library-files/node-control-node/pcb/fabrication/rcb-gerbers.zip" },
    ],
  },

  more: {
    title: "Para seguir leyendo",
    links: [
      { label: "Raspberry Pi", text: "El ordenador en el que funciona la plataforma, y cuándo elegir un servidor.", href: "/hardware/raspberry-pi/" },
      { label: "STM32", text: "El microcontrolador del nodo de control y de los nodos cableados del bus CAN.", href: "/hardware/stm32/" },
    ],
  },
  sourcesTitle: "Fuentes",
  card: {
    title: "La unidad de control",
    text: "Una Raspberry Pi, una fuente de 24 V con batería y una placa que vigila a ambas: fiabilidad industrial por 140-325 €.",
  },
};
