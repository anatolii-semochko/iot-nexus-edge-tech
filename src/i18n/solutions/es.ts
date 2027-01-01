import type { SolutionsContent } from "./types";

export const es: SolutionsContent = {
  seoTitle: "Soluciones: energía, taller, máquinas viejas, acuarios",
  title: "Soluciones para un edificio, un taller, un invernadero y un acuario",
  lead: "En cada caso: qué hace el sistema y qué aporta. El edificio, el taller y el acuario ya funcionan en la demo con equipo simulado; puede abrirlos ahora mismo.",
  tiles: [
    "Energía y calor del edificio",
    "Taller de metal",
    "Máquinas viejas",
    "Invernaderos y campos",
    "Acuarios",
  ],
  energy: {
    eyebrow: "Energía y calor del edificio",
    title: "Calefacción, sol y baterías con un solo plan",
    text: "Cada 15 minutos el sistema mira el precio, el tiempo y lo que necesita la gente, y decide: comprar energía, sacarla de la batería o guardarla como calor en un depósito.",
    points: [
      "Cómo elige el sistema la estrategia del día",
      "De qué depende el ahorro",
      "Qué sigue funcionando sin red o sin internet",
    ],
    more: "Cómo bajan los costes",
    cards: [
      {
        title: "Calefacción planificada con un día de antelación",
        text: "Las bombas de calor calientan los depósitos en las horas baratas y cada estancia mantiene su temperatura según el horario. Un contador en cada local muestra cuánto gastó cada inquilino.",
      },
      { title: "Un plan que afina cada día", text: "Por la noche el sistema compara la previsión con lo que pasó y ve qué estrategia habría sido la mejor. El plan de mañana lo tiene en cuenta." },
    ],
  },
  factory: { eyebrow: "Producción" },
  equipment: {
    eyebrow: "Máquinas viejas",
    title: "La máquina aún funciona. Le falta control",
    text: [
      "Una prensa sin automatismos o un compresor con temporizador no hay por qué cambiarlos. Unos sensores y un nodo pequeño le dan pantalla, historial, avisos y horario, y su propio controlador y sus protecciones se quedan como están.",
      "El aire comprimido es un buen comienzo. Consume cerca del 10 % de la electricidad de una planta típica, y por las fugas se pierde hasta un 20-30 % del aire.",
    ],
    figure: "325-700 € en lugar de 3 300-14 000 €",
    figureNote: "Precio aproximado de las piezas para un compresor de tornillo de 15 kW frente a uno nuevo. Sin mano de obra ni IVA.",
    cards: [
      { title: "Ejemplos con precios", text: "Un compresor, una inyectora, una sala de calderas: la lista de piezas y lo que cuesta cada una." },
      { title: "Comprar nuevo o renovar lo viejo", text: "Inversión, plazos, parada y riesgos, lado a lado en una tabla." },
      { title: "Para quien restaura y vende", text: "El comprador ve las gráficas de la prueba y no tiene que fiarse de promesas." },
    ],
    more: "Un sistema para su equipo",
  },
  farm: {
    eyebrow: "Invernaderos, campos y colmenares",
    title: "Una explotación que puede ver por dentro cada día",
    text: "Los sensores del suelo, el invernadero, un dron y las colmenas envían sus datos a un solo sistema. Riega, ventila e ilumina según el tiempo y el estado de las plantas, y avisa de un cambio cuando todavía es fácil corregirlo.",
    cards: [
      { title: "Invernadero", text: "El clima, el riego y la luz siguen el tiempo y la fase de crecimiento. Una cámara sobre un raíl junto a los bancales mide hojas, frutos y la parte amarilla." },
      { title: "Campo", text: "Los sensores de humedad funcionan con batería y panel solar, sin cable. El dron vuela siempre la misma ruta y muestra dónde hay que tratar." },
      { title: "Granja vertical", text: "La solución nutritiva y la luz de cada estante se ajustan según el color de las hojas y las puntas quemadas." },
      { title: "Colmenar", text: "La actividad en la piquera se registra toda la temporada: una colonia débil se nota pronto, sin abrir la colmena más de lo necesario." },
    ],
    note: "El análisis de imágenes, la dosificación y los programas de luz ya están en la plataforma. Los sensores y accionamientos de su explotación se añaden en el proyecto.",
    more: "Cómo una foto se convierte en cifras",
    slow: "Por qué conviene no tener prisa",
  },
  aquarium: {
    eyebrow: "Acuarios, acuicultura, zoos",
    title: "Un acuario que se cuida solo durante un año",
    text: "La luz, el CO2, los abonos, los cambios de agua y los filtros trabajan como un solo sistema. Unas horas sin oxígeno o con el calentador atascado les cuestan la vida a los peces, así que el nodo cierra por sí mismo cada salida peligrosa, incluso sin conexión con el servidor.",
    cards: [
      { title: "Cómo está construido el sistema", text: "Diseño y montaje de la automatización que cuida un acuario: enfoques, problemas habituales y sus soluciones." },
      { title: "Un año sin rutina", text: "Cuánta agua, abono y CO2 hay que guardar para que el acuario viva un año sin usted." },
      { title: "La luz como dosis", text: "A las plantas les importa la energía al día, no el porcentaje del regulador." },
      { title: "Estación de generación de CO2", text: "Gas para un año sin rellenar botellas: el esquema, la seguridad y el cálculo." },
    ],
    links: [
      "Todos los servicios del acuario",
      "Calibrar sondas y bombas",
      "Por qué un fallo es seguro",
    ],
    makers: "Para fabricantes",
  },
  calcs: {
    eyebrow: "Calculadoras",
    title: "Haga las cuentas de su instalación",
    lead: "Sin registro. Ponga sus cifras y verá, más o menos, cuánto cuesta y cuánto ahorra.",
    co2: { title: "Estación de CO2", text: "Cuántas botellas, reactivos y dinero hacen falta para un año de gas" },
  },
  industries: {
    eyebrow: "Otros sectores",
    title: "Dónde más hace falta",
    lead: "La Biblioteca aún no tiene paquetes listos para estos sectores. El control, el historial, las alarmas y la simulación ya están en la plataforma; los dispositivos y la lógica de su instalación se añaden en el proyecto.",
    own: {
      title: "¿Su sector no está aquí?",
      text: "Si la instalación tiene sensores, accionamientos y reglas con las que una persona los maneja, esas reglas pueden pasar al sistema.",
      points: [
        "Empezamos por una máquina o una zona",
        "La lógica se prueba primero en el simulador",
        "Después se conecta el equipo real por partes",
      ],
      link: "Por dónde empezar",
    },
  },
  base: {
    eyebrow: "Por dentro",
    title: "En qué se apoyan todas estas soluciones",
    lead: "En todos los ejemplos funciona la misma plataforma. Solo cambian los paquetes con los dispositivos y la lógica.",
    aiTitle: "Qué hace el asistente de IA",
    note: "En la demo el equipo está simulado. Los controladores de sus inversores, baterías y bombas se añaden en el proyecto.",
  },
};
