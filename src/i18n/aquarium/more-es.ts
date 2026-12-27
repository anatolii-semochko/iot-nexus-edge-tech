import type { AqMore } from "./types";
import { articlesEs, articlesMetaEs } from "./articles-es";
import { EQUIPMENT } from "./equipment";
import { SYSTEM } from "./system";
import { AUTONOMY } from "./autonomy";

// The calibration pages, the light setup guide and the processes with the demo's popups
// (the user, 2026-11-01). Facts from nexus-edge-aquarium (the wizards, the light control).
export const moreEs: AqMore = {
  calibration: {
    eyebrow: "Calibración",
    title: "Cada sensor en el que se apoya el control - calibrado y comprobado",
    lead: "Un sistema de control vale lo que valen sus números. Cada calibración es un procedimiento guiado en la ventana Service del acuario: cada paso dice qué hacer con las manos, el sistema espera una lectura estable, guarda el resultado y avisa cuando vuelve a tocar.",
  },
  guides: {
    eyebrow: "Guía de configuración",
    title: "Guías",
    lead: "",
  },
  articles: articlesMetaEs,
  groups: { guide: "Guías", service: "Servicios", calibration: "Calibración", article: "Artículos" },
  equipment: EQUIPMENT.es,
  stubLabel: "Calculadora - próximamente",
  systemLabel: "Cómo está construido",

  pages: [
    SYSTEM.es,
    AUTONOMY.es,
    ...articlesEs,
    {
      slug: "light-setup",
      group: "guide",
      title: "Configurar la luz: de la luminaria a los Wh al día",
      short: "Elegir la luminaria LED y sus canales, los límites de los canales, perfiles de espectro, curvas del día, perfiles de día / semana / mes / año, el objetivo diario en Wh.",
      lead: "Todo el camino de la luz - desde los LED sobre el acuario hasta el único número que fija el propietario: la energía luminosa del día. Cada capa tiene su editor, cada capa muestra lo que puede dar.",
      sections: [
        {
          title: "1. La luminaria y sus canales",
          text: [
            "El nodo de luz gobierna hasta ocho canales principales y cuatro externos. Un canal principal es un grupo de LED gobernado por separado - un color, un espectro para plantas, un blanco - con su propio driver de potencia y su propio sensor de potencia. El nodo mantiene los vatios del canal con realimentación (potencia constante), así que sirve cualquier tira de LED: el número que fija el sistema es la potencia que los LED consumen de verdad, sea cual sea su tensión y su envejecimiento.",
          ],
          points: [
            "Elija una luminaria con canales independientes: el control del espectro los necesita - una luminaria con un solo regulador da solo una curva, no un espectro",
            "Conozca la potencia máxima de cada canal: es el techo del canal en cada cálculo",
            "Deje margen: el Max Total de las plantillas (más abajo) debe quedar por encima del objetivo del día - con una luminaria demasiado débil el espectro se desplaza en el pico, y el sistema lo dice",
            "Marque qué canales alimentan a las plantas (Plant) - la luz para las plantas se cuenta aparte del total",
            "Los canales externos (0 - 100 %, aplicados al momento) sirven para una luz adicional, una luz de luna o la luz de la sala",
          ],
        },
        {
          title: "2. Los canales en el sistema",
          points: [
            "Por canal principal: nombre, color, potencia máxima (W), Plant, activado",
            "Por canal externo: nombre, color",
            "Comprobación de potencia: tolerancia en %, tiempo de gracia del error, intervalo de comprobación - los vatios medidos frente a los ordenados",
            "Mensajes: a qué grupo de mensajes reacciona el panel de luz con sus avisos y errores",
          ],
        },
        {
          title: "3. Perfiles de espectro",
          text: [
            "Un perfil de espectro (plantilla) es la parte de cada canal más la potencia a la que se usa - Día soleado, Nublado, Amanecer, Luz de luna, Sol tropical... La tabla muestra para cada perfil la potencia (toda / plantas), la energía al día y el Max Total - la mayor energía diaria a la que se puede escalar antes de que un canal llegue a su techo y el espectro se desplace.",
          ],
          shot: { name: "aq-light-spectrum", caption: "Main Light - Spectrum Profiles: el editor «Partly Cloudy» abierto - la parte y la potencia de cada canal" },
        },
        {
          title: "4. Curvas del día",
          text: [
            "Una curva del día es la forma del día: la potencia en cada paso (30 o 60 minutos) del alba a la noche - un largo día de verano, uno corto de invierno, un día de crecimiento, un día natural con un pico al mediodía. Smooth convierte los escalones en una línea suave; Step los deja como están. Cada curva muestra su pico, su energía y su Max Total.",
          ],
          shot: { name: "aq-light-curves", caption: "Main Light - Day Curves: el editor «High Light» abierto - la potencia en cada paso del día" },
        },
        {
          title: "5. Perfiles de día - y las estaciones",
          text: [
            "Un perfil de día las une: los periodos del día, cada uno con su perfil de espectro y su curva - un amanecer en luz cálida, un día de espectro completo, un atardecer, una noche de luna. Los perfiles de semana dicen qué perfil de día recibe cada día de la semana, los de mes qué semana, los de año qué mes - así las estaciones llegan sin que nadie toque los ajustes. Cada luminaria tiene su propia biblioteca.",
          ],
          shot: { name: "aq-light-day", caption: "Main Light - Day: el editor «Summer Day» abierto - los periodos del día, el espectro y la curva" },
        },
        {
          title: "6. El objetivo: Wh al día",
          text: [
            "La energía del día se fija una vez, como número, en Service -> Settings -> Parameters. Sea cual sea la plantilla activa - una curva, un perfil, una semana, un año - su forma y su espectro se escalan a ese número: la tabla de los vatios de cada canal para cada minuto del día (DMCTW) se recalcula a partir de él. Cambie la curva o la estación: la dosis se mantiene. Cambie la dosis: solo entonces el acuario recibe más o menos luz.",
          ],
          points: [
            "Empiece por lo que recibe hoy el acuario: el Total de la plantilla actual es su energía diaria de ahora",
            "Cambie la dosis por pasos, como una dosis de abono - y mueva los abonos con ella",
            "Cuando una plantilla no alcanza el objetivo sin que un canal llegue a su techo, el sistema lo dice - elija otra plantilla o baje el objetivo",
          ],
          shot: { name: "aq-settings-parameters", caption: "Service - Settings - Parameters: los Wh al día de la luz junto a las botellas de abono, los cartuchos, la botella de CO2 y la temperatura" },
        },
        {
          title: "7. La pantalla de control",
          steps: [
            "Elija la plantilla activa: su tipo (curva del día, espectro, perfil de día, semana, mes o año) y el elemento",
            "Smooth o Step - cómo se calcula la tabla",
            "La pantalla muestra AUTO / MANUAL, el objetivo Wh/D, el pico de hoy (plantas / todo), la potencia ahora (plantas / todo) y el gráfico del día con el momento actual",
            "La prueba rápida reproduce el día entero en 10 segundos o más con la luz real - para ver una curva nueva antes de que funcione un día",
            "En el panel de la luz: el botón automático y el manual - una pulsación corta pasa por las plantillas, una larga cambia la lista",
          ],
          shot: { name: "aq-light-control", caption: "Main Light - Control: la plantilla activa, el objetivo del día, el pico y la potencia ahora, el gráfico del día" },
        },
        {
          title: "8. Lo que significan los números",
          points: [
            "Max - la potencia de pico (W) que una plantilla puede pedir nunca",
            "Plant / Total - la energía (Wh) al día de los canales de plantas / de todos los canales, cada canal limitado a su propio techo",
            "Max Total - la mayor energía diaria que acepta la plantilla con un escalado uniforme sin cambiar su espectro",
            "Para una semana, un mes, un año cuenta el día más ajustado, no la media - el objetivo debe ser seguro para cada día",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/light/",
    },
    {
      slug: "calibration",
      group: "calibration",
      title: "Calibración - resumen",
      short: "Una pestaña para cada calibración que necesita el equipo del acuario, con su estado, la última fecha y quién la hizo.",
      lead: "Service -> Calibration muestra una tarjeta por cada calibración que registran los nodos del acuario: las sondas, la curva de caudal de la circulación, los niveles de las botellas de abono, las bombas dosificadoras. Una tarjeta muestra su estado - nunca, pendiente, parcial, calibrada, en curso -, la última fecha y, en una sonda, quién la calibró.",
      sections: [
        {
          title: "Lo que se calibra",
          points: [
            "Sondas: pH, conductividad (EC), nitrato NO3, amonio NH4, O2 disuelto - con soluciones de referencia",
            "La curva de caudal: la bomba de circulación frente al caudalímetro, para cada recorrido del filtro",
            "Niveles de las botellas: los sensores de nivel de las botellas de abono, en ml",
            "Bombas dosificadoras: el caudal real de cada bomba peristáltica, ml/s",
            "Contrastes con instrumentos externos: la presión de suministro, el contador de agua, las temperaturas, la línea de CO2, los sensores de potencia de la luz",
          ],
          shot: { name: "aq-service-calibration", caption: "Service - Calibration: una tarjeta por calibración con su estado y su última fecha" },
        },
        {
          title: "Cómo las mantiene al día el sistema",
          points: [
            "Recordatorios por intervalo - \"calibración de sonda pendiente\", \"pruebas manuales pendientes\" - en la lista de mantenimiento",
            "Una prueba manual que no coincide con su sonda pide una calibración con los dos números",
            "Las calibraciones que faltan aparecen como avisos y van primero en la lista de mantenimiento",
            "Durante una calibración los procesos no usan lo que se está calibrando: sin falsas alarmas, sin control sobre una sonda metida en un tampón",
            "En un nodo simulado el asistente hace también la parte de la persona en el modelo - todo el procedimiento se puede probar en la demo",
          ],
        },
      ],
    },
    {
      slug: "calibration-probes",
      group: "calibration",
      title: "Sondas: pH, EC, NO3, NH4, O2",
      short: "Un asistente paso a paso con soluciones de referencia; la lectura se toma cuando es estable; desplazamiento y pendiente.",
      lead: "Cada sonda tiene su propio procedimiento - los puntos de referencia, la tolerancia, qué hacer con la sonda entre ellos. El asistente guía el recorrido y decide solo cuándo una lectura es estable.",
      sections: [
        {
          title: "Los procedimientos",
          points: [
            "pH - electrodo de vidrio, dos puntos: enjuagar con agua destilada, tampón pH 7,00 (el desplazamiento), enjuagar, tampón pH 4,01 (la pendiente); estable dentro de 0,02 pH",
            "EC - célula de conductividad, un punto: patrón de 1413 µS/cm a unos 25 °C; sin burbujas de aire en la célula; dentro de 5 µS/cm",
            "NO3 - electrodo de ion selectivo, dos puntos: 10 y luego 100 mg/L, acondicionado antes en el patrón bajo; dentro de 0,6 mg/L",
            "NH4 - electrodo de ion selectivo, dos puntos: 1 y luego 10 mg/L; no tocar la membrana; dentro de 0,02 mg/L",
            "O2 - un punto al aire: una membrana seca en aire saturado de agua = 100 %; dentro del 1 %",
          ],
        },
        {
          title: "El asistente paso a paso",
          steps: [
            "Abra Service -> Calibration y pulse Calibrate en la tarjeta de la sonda - la introducción dice los puntos y qué hace el proceso mientras tanto",
            "Saque la sonda del acuario y enjuáguela - Begin",
            "Póngala en la primera solución - la lectura en vivo se consulta cada 2 segundos",
            "Cuando cinco lecturas seguidas se quedan dentro de la tolerancia, la lectura es estable - Record",
            "La siguiente solución, igual",
            "El resumen: el desplazamiento y, con dos puntos, la pendiente - Save lo guarda con la fecha y el autor",
          ],
          shot: { name: "aq-cal-ph", caption: "El asistente de pH: dos puntos de referencia; el proceso ignora la sonda y mantiene el CO2 cerrado mientras tanto" },
        },
        {
          title: "Mientras tanto en el sistema",
          points: [
            "El proceso dueño de la sonda la ignora durante la sesión (hasta 30 minutos)",
            "pH: la válvula de CO2 sigue cerrada con el motivo \"calibración de la sonda de pH\"",
            "La calidad del agua no publica ningún valor - no hay alarmas de zona",
            "Cancelar o Guardar devuelven la sonda al control",
            "La corrección se guarda para que el firmware del nodo la aplique en origen",
          ],
        },
        {
          title: "Las pruebas manuales como control",
          text: ["Una prueba de gotas (KH, pH, NO3, NH4 y otras) se registra con su fecha y su autor. Cuando una prueba de menos de 6 horas difiere de su sonda más allá de una tolerancia, el sistema pide una calibración con los dos números - \"el pH marca 6,8, la prueba 7,1\"."],
        },
      ],
    },
    {
      slug: "calibration-flow",
      group: "calibration",
      title: "La curva de caudal",
      short: "La bomba de circulación recorrida de 0 a 100 % frente al caudalímetro; una curva por recorrido del filtro; la base del control de caudal y de la colmatación.",
      lead: "La curva de caudal dice cuántos litros por hora da el circuito con cada porcentaje de potencia de la bomba y los filtros limpios. El control de caudal parte de ella, y la colmatación del biofiltro se mide con ella.",
      sections: [
        {
          title: "Ajustes",
          points: [
            "Sweep length - cuánto dura el recorrido 0 - 100 % (3 minutos por defecto)",
            "Flow meter lag - la rampa de la bomba más el intervalo de actualización del sensor (4 s por defecto): las lecturas se desplazan en ese tiempo",
            "El recorrido del filtro: el biofiltro solo o con el paquete opcional en línea - una curva cada uno",
          ],
          shot: { name: "aq-cal-flow", caption: "Calibration - Flow curve: la duración del recorrido, el retardo del contador, una curva por recorrido del filtro" },
        },
        {
          title: "El procedimiento",
          steps: [
            "Limpie los filtros - la curva es la referencia limpia",
            "Ponga la válvula de derivación para el recorrido que se calibra",
            "Start - la bomba se detiene hasta que el caudal se calma",
            "La bomba recorre 0 - 100 %; se muestra el avance y la pasada se puede cancelar",
            "La curva se guarda: L/h por cada 1 % de potencia",
            "Para el segundo recorrido: gire la válvula de derivación, marque el paquete en línea y empiece otra vez",
          ],
        },
        {
          title: "Lo que aporta",
          points: [
            "El lazo de caudal: prealimentación desde la curva y luego una corrección lenta - sin oscilaciones",
            "Colmatación = 1 - caudal / curva(potencia) - un número al día y una tendencia hasta la próxima limpieza",
            "El máximo real de la bomba - la escala del indicador de caudal",
            "Una calibración interrumpida por un reinicio se cancela - nunca se guarda media curva",
          ],
        },
      ],
    },
    {
      slug: "calibration-bottles",
      group: "calibration",
      title: "Niveles de las botellas de abono",
      short: "Botellas vacías y luego una porción fija vertida paso a paso - una tabla no lineal por botella, en ml.",
      lead: "Un sensor de nivel da un número en bruto, y una botella rara vez es un cilindro perfecto. La calibración convierte el número en bruto en mililitros para cada botella, punto a punto.",
      sections: [
        {
          title: "El procedimiento",
          steps: [
            "Elija los canales que calibrar - varias botellas van en una misma pasada",
            "Fije la porción (50 ml por defecto)",
            "Vacíe las botellas elegidas - \"Las botellas están vacías - empezar\": se guarda el punto vacío",
            "Vierta una porción en cada botella y regístrela - una y otra vez, hasta llenarla",
            "Terminar - cada botella tiene su propia tabla, interpolada entre los puntos",
          ],
          shot: { name: "aq-cal-levels", caption: "Calibration - Bottle levels: los canales, la porción, primero el punto vacío" },
        },
        {
          title: "Lo que aporta",
          points: [
            "El contenido de cada botella en ml; los días restantes según la norma diaria; un aviso de reserva",
            "La comprobación diaria: la bajada del nivel desde la última recarga frente a los ml dosificados - más del 5 % un aviso, más del 10 % un error",
            "Una recarga se reconoce sola - el nivel sube de golpe",
            "Comprobado en simulación: una tabla de 5 puntos leyó 1996 ml en una botella de 2000 ml",
          ],
        },
      ],
    },
    {
      slug: "calibration-pumps",
      group: "calibration",
      title: "Bombas dosificadoras",
      short: "Botellas llenas vaciadas a impulsos - el caudal real de cada bomba, ml/s.",
      lead: "El caudal de una bomba peristáltica depende de su tubo, de su edad y de su tensión. El sistema lo mide con el propio sensor de nivel de la botella - no hace falta probeta.",
      sections: [
        {
          title: "El procedimiento",
          steps: [
            "Calibre antes los niveles de las botellas - la calibración de la bomba los lee",
            "Elija los canales; fije el impulso (30 s) y la pausa (10 s)",
            "Llene las botellas elegidas al 100 % - con agua: se bombea al acuario",
            "\"Las botellas están llenas - empezar\": las bombas funcionan a impulsos hasta que el sensor de cada botella la muestra vacía",
            "El caudal = el volumen de la botella / el tiempo efectivo de bombeo; se guarda por bomba",
          ],
          shot: { name: "aq-cal-pumps", caption: "Calibration - Dosing pumps: impulsos y pausas hasta vaciar cada botella; se recomienda calibrar antes los niveles" },
        },
        {
          title: "Lo que aporta",
          points: [
            "Cada dosis es una ventana con tiempo: los ml de la norma divididos por el caudal real de la bomba",
            "En simulación, medido con un 1 % de error en cinco canales a la vez",
            "El bombeo de calibración nunca cuenta como dosificado",
          ],
        },
      ],
    },
    {
      slug: "calibration-cross-checks",
      group: "calibration",
      title: "Contrastes con instrumentos externos",
      short: "La presión de suministro, el contador de agua, las temperaturas, la línea de CO2, los sensores de potencia de la luz - frente a un instrumento de confianza.",
      lead: "Algunos sensores no tienen solución de referencia, pero casi siempre hay al lado un instrumento de confianza. Un contraste compara el sensor con él y guarda una corrección, igual que una calibración de sonda.",
      sections: [
        {
          title: "Lo que se contrasta",
          points: [
            "La presión de suministro - frente al manómetro de la acometida del edificio o al del propio filtro: un desplazamiento",
            "El contador de agua nueva - frente al contador del edificio o un recipiente medido llenado a través de él: un factor",
            "Las temperaturas del agua y de la sala - frente a un termómetro de referencia: un desplazamiento",
            "La presión de la botella de CO2 - frente al manómetro de alta presión del regulador",
            "El contador de burbujas - frente a las burbujas contadas a ojo durante un minuto",
            "Los sensores de potencia de la luz - frente a un vatímetro en el canal",
            "Los interruptores de nivel - levantando el flotador: se comprueba el camino de la alarma desde el sensor hasta la parada",
          ],
        },
        {
          title: "El procedimiento",
          steps: [
            "Lea el instrumento de confianza y el sensor en el mismo momento - el sistema muestra el valor en vivo del sensor",
            "Introduzca el valor del instrumento - para un contador: el volumen del recipiente o la diferencia del contador",
            "La corrección se guarda con la fecha y el autor; los recordatorios siguen su intervalo",
          ],
        },
      ],
    },
  ],

  extra: {
    circulation: [
      {
        title: "En la interfaz",
        text: ["La tarjeta Filtration en Service -> Control muestra el caudal en vivo y lo que frena al servicio - \"Caudal sin calibrar - haga la calibración de caudal\" mientras no exista la curva."],
        shot: { name: "aq-service-control", caption: "Service - Control: una tarjeta por servicio con su valor, su estado y sus interruptores" },
      },
    ],
    filtration: [
      {
        title: "En la interfaz",
        text: ["Los filtros se describen en Service -> Profile: su número, tipo, volumen de material, eficacia, permanente u opcional - la simulación, las curvas de caudal y la escena lo siguen."],
        shot: { name: "aq-service-profile", caption: "Service - Profile: el acuario, el tanque, los peces y las plantas, los filtros" },
      },
    ],
    heating: [
      {
        title: "Configuración",
        steps: [
          "Service -> Settings -> Parameters: la temperatura objetivo y su tolerancia, la escala del indicador, las zonas de aviso y de error",
          "Service -> Settings -> Schedules: cuándo puede funcionar la calefacción (todo el día por defecto)",
          "Service -> System: qué detiene el calentador - sin caudal, nivel bajo, sobrecalentamiento, un sensor averiado",
        ],
        shot: { name: "aq-settings-parameters", caption: "Service - Settings - Parameters: el objetivo, la escala y las zonas de la temperatura" },
      },
    ],
    aeration: [
      {
        title: "Configuración",
        steps: [
          "Service -> Settings -> Schedules: las ventanas de aireación (por la noche, por defecto)",
          "Service -> Control: AUTO en la tarjeta Aeration pasa al modo O2 cuando hay una sonda de oxígeno",
          "Service -> System: el umbral de emergencia de O2 que fuerza la aireación",
        ],
        shot: { name: "aq-settings-schedules", caption: "Service - Settings - Schedules: el horario de cada servicio en una tabla" },
      },
    ],
    "water-change": [
      {
        title: "Configuración",
        steps: [
          "Service -> Dosing -> Water exchange: el cambio diario en % del volumen (p. ej. 10 % de 800 L - 4 dosis de 20 L)",
          "La presión mínima de suministro - por debajo, la dosis se salta",
          "El caudal esperado en L/min - fija el tiempo límite de la dosis (el doble del tiempo esperado)",
          "Service -> Settings -> Schedules: las horas de las dosis",
          "Service -> Settings -> Parameters: los umbrales de aviso y de error de los cartuchos",
        ],
        shot: { name: "aq-service-dosing", caption: "Service - Dosing: el cambio de agua y las normas diarias de los abonos" },
      },
    ],
    co2: [
      {
        title: "Configuración",
        steps: [
          "Service -> Control: AUTO en la tarjeta CO2 - por pH; apagado - por horario",
          "Service -> Settings -> Schedules: la ventana - p. ej. desde 60 minutos antes de que se encienda la luz hasta 60 minutos antes de que se apague",
          "Service -> Settings -> Parameters: las presiones de aviso y de error de la botella, las zonas de pH",
          "Service -> System: los umbrales de seguridad de los peces - O2 bajo para el CO2, pH demasiado bajo",
        ],
        shot: { name: "aq-service-devices", caption: "Service - Devices: cada dispositivo de los módulos del acuario, encendido y apagado uno a uno" },
      },
    ],
    fertilizers: [
      {
        title: "Configuración",
        steps: [
          "Service -> Dosing: la norma diaria de cada canal en ml - al lado, los días que dura una botella llena",
          "La pausa entre canales - para que, por ejemplo, el Fe y el P nunca se mezclen a la vez",
          "Service -> Settings -> Schedules: una hora o minutos antes de que se encienda la luz",
          "Service -> Settings -> Parameters: los umbrales de reserva de las botellas",
          "Service -> Calibration: primero los niveles de las botellas, luego las bombas",
        ],
        shot: { name: "aq-service-dosing", caption: "Service - Dosing: las normas diarias de los abonos y la pausa entre canales" },
      },
    ],
    "water-quality": [
      {
        title: "En la interfaz",
        text: ["Cada sonda que registran los nodos del acuario tiene su tarjeta de calibración; las pruebas manuales y sus intervalos están en Service -> Settings -> Parameters."],
        shot: { name: "aq-service-calibration", caption: "Service - Calibration: las sondas, la curva de caudal, las botellas y las bombas" },
      },
    ],
    uv: [
      {
        title: "Configuración",
        text: ["La ventana del UV es una fila de Service -> Settings -> Schedules; la vida útil de la lámpara se introduce al cambiarla, desde la lista de mantenimiento."],
        shot: { name: "aq-settings-schedules", caption: "Service - Settings - Schedules: la esterilización UV entre los demás servicios" },
      },
    ],
    light: [
      {
        title: "En la interfaz",
        text: ["Toda la configuración - de los canales de la luminaria a los Wh al día - es la guía de configuración de la luz."],
        shot: { name: "aq-light-control", caption: "Main Light - Control: AUTO, los Wh del día, el pico y la potencia ahora, el gráfico del día" },
      },
    ],
    safety: [
      {
        title: "En la interfaz",
        text: ["Service -> System es la matriz: una fila por condición con su umbral, una columna por servicio, una celda - Stop, Force on o Error. Service -> Settings -> Messages fija el nivel de aviso y de error de cada valor y de cada regla."],
        shot: { name: "aq-service-system", caption: "Service - System - Safety: condiciones con umbrales frente a cada servicio" },
      },
      {
        title: "Niveles de mensaje",
        text: [],
        shot: { name: "aq-settings-messages", caption: "Service - Settings - Messages: el nivel de aviso y de error de cada valor y de cada regla de seguridad" },
      },
    ],
    maintenance: [
      {
        title: "En la interfaz",
        text: ["La tarjeta Maintenance abre Service -> Control: guarde el estado normal, elija el periodo, Start. La pestaña Devices apaga físicamente cualquier dispositivo para el trabajo."],
        shot: { name: "aq-service-control", caption: "Service - Control: primero la tarjeta Maintenance, luego cada servicio" },
      },
    ],
  },
};
