import type { AiControlContent } from "./index";

export const es: AiControlContent = {
  seoTitle: "Permisos de la IA y protección ante errores",
  description: "La IA propone, el sistema comprueba, una persona decide. Siete niveles entre el asistente y una válvula: roles, Off / Confirm / Auto, propuestas que caducan, límites de valores, control manual, nodo seguro, registro.",
  hero: {
    eyebrow: "Permisos de la IA y protección ante errores",
    title: "La IA propone. El sistema comprueba. Usted decide",
    lead: "Un modelo de lenguaje puede equivocarse, y cuando lo hace suena convincente. Por eso Rasbora no confía en que la IA se porte bien. Entre su consejo y una válvula hay siete niveles, y cualquiera de ellos puede decir que no.",
    facts: [
      "La IA no tiene ninguna herramienta para escribir un valor directamente en un dispositivo",
      "Usted fija cuánto puede hacer, área por área",
      "Una salida peligrosa la apaga el nodo junto a la máquina, aunque el servidor haya enmudecido",
    ],
    docs: "Documentación",
    demo: "Demo en vivo",
    alt: "Una isla de noche en 3D: la petición de la IA vuela hacia un acuario a través de tres puertas de luz y otra queda detenida antes de la segunda",
  },
  more: "Cómo funciona",
  principles: {
    title: "Tres reglas de las que sale todo",
    lead: "OWASP señala tres motivos por los que una IA acaba con demasiado poder: demasiadas funciones, demasiados permisos, demasiada autonomía. Rasbora tiene una regla contra cada uno.",
    cards: [
      { title: "Menos funciones", text: "La IA trabaja con procesos, no con salidas: propone un ajuste o una orden. Los relés, las válvulas y las bombas los acciona el propio proceso, con sus reglas." },
      { title: "Menos permisos", text: "La IA tiene su propia cuenta y sus propios roles. Solo lee y cambia lo que estos permiten, y no se le puede dar el rol de administrador." },
      { title: "Menos autonomía", text: "De entrada, cada cambio espera a una persona. La IA actúa sola únicamente donde usted lo haya activado." },
    ],
    note: "Los límites están en el código del servidor y de los nodos, no en el texto que recibe el modelo. No se dejan convencer.",
  },
  layers: {
    eyebrow: "Siete niveles",
    title: "Qué hay entre la IA y una válvula",
    lead: "Una petición pasa los niveles uno tras otro. Los cuatro primeros los ajusta usted; del resto se encarga el sistema.",
    items: [
      {
        id: "sees",
        title: "Qué ve la IA",
        text: ["El asistente trabaja con su propia cuenta. Sus roles deciden qué partes de la instalación ve. Lo que no está en el rol tampoco aparece en sus respuestas."],
        points: [
          "El asistente de un acuario no cambia otro",
          "Un agente externo conectado por MCP tiene su propia cuenta, su token y sus niveles",
          "Lo que la IA lee son datos, no órdenes: así está instruida, y si lo olvida, los demás niveles siguen ahí",
        ],
        alt: "La petición de la IA llega a un control con un escudo y solo desde ahí a un compresor y a un acuario; la línea hacia la caldera, bajo una cúpula oscura con candado, está cortada",
        more: "Permisos de personas y programas",
      },
      {
        id: "levels",
        title: "Qué se le permite",
        text: ["Los ajustes, el control y la instalación tienen cada uno su interruptor. Se fija para todo el sistema y para cada proceso por separado."],
        points: [
          "Off: la IA solo lee y explica; no tiene herramienta para cambiar nada",
          "Confirm: prepara el cambio y lo aplica una persona",
          "Auto: actúa sola y con su propio nombre; las demás comprobaciones se mantienen",
          "Nunca cambia por su cuenta los permisos de las personas: eso lo decide siempre quien gestiona los usuarios",
        ],
        alt: "Tres selectores giratorios: Off, Confirm y Auto",
        more: "Off, Confirm, Auto",
      },
      {
        id: "person",
        title: "La decisión de una persona, mientras aún tiene sentido",
        text: [
          "La propuesta llega como una tarjeta: qué va a cambiar, de qué valor a cuál y por qué. Se acepta con un clic y se rechaza con otro.",
          "Pero las propuestas envejecen. Una hora después el agua puede haberse enfriado ya, y «apagar el calentador» sería un error. Por eso la tarjeta caduca, y antes de aplicar nada el propio sistema vuelve a leer las medidas en que se apoya.",
        ],
        points: [
          "Una orden espera 15 minutos y un ajuste, un día; después la propuesta caduca y no pasa nada",
          "Si las medidas han cambiado o hay una alarma nueva, la tarjeta muestra qué y vuelve a preguntar",
          "Si entretanto alguien ha cambiado el mismo ajuste, su edición no se sobrescribe",
        ],
        alt: "Una persona piensa ante la tarjeta de una propuesta: de 20 a 22, botones para aceptar y rechazar, un reloj al lado",
        more: "Conversaciones y propuestas",
      },
      {
        id: "range",
        title: "Los límites de un cambio",
        text: [
          "Hay dos. Los primeros están escritos en el paquete del proceso y valen para todos: un umbral del calentador de 250 °C en vez de 25 se rechaza en cualquier modo. Son amplios y frenan lo absurdo.",
          "Los segundos los pone usted, y solo para la IA: desde, hasta, el mayor paso en un cambio o «no para la IA». Para unos discos, por ejemplo: el calentador entre 24 y 30 °C, 1 °C cada vez, y el umbral de pH ni tocarlo.",
        ],
        points: [
          "Los límites del paquete del acuario: cambio de agua diario, 50 % como máximo",
          "Umbral del calentador: de 0 a 40 °C",
          "pH al que se corta el CO2: de 4 a 9",
          "Dosis de un fertilizante: 1000 ml al día como máximo",
        ],
        alt: "Un raíl con un tramo verde entre dos topes: la IA tira del cursor, pero este se ha quedado en MAX",
        more: "La matriz de seguridad del acuario",
      },
      {
        id: "manual",
        title: "El proceso y la mano de una persona",
        text: [
          "Un cambio aceptado va al proceso, no al equipo. Cada dos segundos el proceso lo contrasta con los sensores y con sus reglas de seguridad: si el pH ya es demasiado bajo, el CO2 sigue cerrado, lo pida quien lo pida.",
          "Y el control manual está por encima de todos. Si usted pone un dispositivo en MANUAL, ni el proceso ni la IA lo mueven hasta que usted mismo lo devuelva a AUTO.",
        ],
        points: [
          "Los estados prohibidos se comprueban antes de cada escritura: dos relés que no deben estar activos a la vez no lo estarán",
          "Un nodo que se ha reiniciado recibe enseguida el valor vigente, no el antiguo",
        ],
        alt: "Una persona sujeta la palanca de un armario con el rótulo MANUAL y la IA espera tras una barrera",
        more: "El camino de una orden, paso a paso",
      },
      {
        id: "valve",
        title: "La última palabra la tiene el nodo",
        text: [
          "Lo más importante se decide junto a la máquina, en un pequeño controlador sin ninguna IA. La válvula de CO2 no se abre «hasta que alguien la cierre», sino durante 60 segundos, y el proceso tiene que renovar ese plazo una y otra vez.",
          "Se pierde la conexión, se cuelga el servidor, se equivoca el modelo: nadie renueva, y la válvula se cierra sola.",
        ],
        points: [
          "Una dosis de fertilizante también es una ventana en milisegundos que el propio nodo termina",
          "Volver del modo manual a AUTO no repite la última dosis",
        ],
        alt: "Una válvula de CO2 entre una botella y un acuario, encima un temporizador de 60 segundos y debajo el nodo que los cuenta",
        more: "El nodo y su firmware",
      },
      {
        id: "log",
        title: "El rastro que queda",
        text: ["Cada propuesta queda registrada: quién la hizo, por qué, qué iba a cambiar, quién decidió y cuándo. Si se aceptó aunque las medidas habían cambiado, también consta."],
        points: [
          "El registro de órdenes indica que el origen es la IA, aunque el cambio lo aplicara una persona",
          "Las conversaciones y cada llamada a una herramienta se pueden releer",
          "Un límite diario de tokens evita que el asistente siga trabajando sin fin",
        ],
        alt: "Una larga tira de papel con marcas: la IA, una persona, aceptado, rechazado",
        more: "Qué se registra",
      },
    ],
  },
  example: {
    eyebrow: "Un ejemplo",
    title: "Un consejo y todos los puntos donde se puede detener",
    lead: "Las plantas crecen despacio y el asistente aconseja subir el objetivo de CO2 de 20 a 25 mg/l.",
    head: ["Dónde", "Qué se comprueba", "Cuándo se detiene"],
    rows: [
      ["Roles", "Si la IA puede ajustar este acuario", "El acuario no está en su rol"],
      ["Nivel", "Off, Confirm o Auto para los ajustes", "Off: solo puede explicarlo con palabras"],
      ["Límites", "Sus límites para la IA, por ejemplo hasta 30 mg/l", "35 en vez de 25: el servidor lo rechaza"],
      ["Persona", "La tarjeta «20 → 25» y el motivo", "Usted la rechazó o ya pasó un día"],
      ["Segunda comprobación", "El pH y las alarmas ahora", "El pH ha bajado: la tarjeta vuelve a preguntar"],
      ["Proceso", "El pH, el horario del CO2, las reglas de seguridad", "El pH está bajo el umbral: la válvula sigue cerrada"],
      ["Nodo", "El plazo de 60 segundos", "Nadie lo renovó: la válvula se cerró sola"],
    ],
    note: "Incluso un consejo aceptado solo cambia el objetivo. Cuándo abrir la válvula lo decide el proceso.",
  },
  start: {
    title: "Cómo empezar",
    lead: "La confianza en una IA debería crecer como con un compañero nuevo: poco a poco y según los resultados.",
    steps: [
      { title: "Que lea", text: "Off para todos los cambios. Pregunte por el historial y las alarmas y vea si las respuestas coinciden con lo que usted sabe." },
      { title: "Que proponga", text: "Confirm. En unas semanas el registro mostrará cuántos consejos aceptó y cuántos rechazó." },
      { title: "Dele un área", text: "Auto donde un error salga barato y se pueda deshacer, por ejemplo en el plan de energía del día. Deje los ajustes de seguridad en Confirm." },
    ],
  },
  honest: {
    eyebrow: "Con franqueza",
    title: "Lo que esto no garantiza",
    cards: [
      { title: "La IA puede equivocarse dentro de los límites", text: "Si 25 mg/l les convienen a sus peces lo decide usted. Cuanto más estrechos sean los límites que le dé, más barato saldrá su error." },
      { title: "Los límites estrechos no se ponen solos", text: "Mientras no los fije, para la IA solo rigen los del paquete, que son amplios. Fíjelos antes de activar Auto. Valen para los ajustes, no para las órdenes sueltas." },
      { title: "«Aceptar» se pulsa fácilmente sin leer", text: "Tendemos a dar la razón a la máquina. La tarjeta muestra el motivo y la diferencia, pero no puede leerlos por usted." },
      { title: "Esto no es un sistema de seguridad funcional", text: "La parada de emergencia, las válvulas de seguridad y la protección de las personas deben ser independientes y funcionar sin Rasbora." },
    ],
  },
  sources: "Fuentes",
};
