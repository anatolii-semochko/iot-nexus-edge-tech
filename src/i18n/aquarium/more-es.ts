import type { AqMore } from "./types";
import { articlesEs, articlesMetaEs } from "./articles-es";
import { EQUIPMENT } from "./equipment";
import { SYSTEM } from "./system";
import { AUTONOMY } from "./autonomy";

// The calibration pages, the light setup guide and the processes with the demo's popups
// (the user, 2026-11-01). Facts from rasbora-aquarium (the wizards, the light control).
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
      title: "Calibración: resumen",
      short: "Qué hay que calibrar, cada cuánto y cómo lo recuerda el sistema.",
      lead: "Con el tiempo un sensor empieza a desviarse y el tubo de una bomba se desgasta. La calibración devuelve la verdad a los números. El sistema avisa cuando toca, le guía paso a paso y anota el resultado.",
      sections: [
        {
          title: "Lo que se calibra",
          text: [
            "Cada calibración tiene su página: para qué sirve, cómo se hace y qué aporta.",
          ],
          cards: [
            { label: "Sondas: pH, EC, NO3, NH4, O2", text: "Con soluciones de referencia, en uno o dos puntos", page: "calibration-probes", pic: "cl-probes" },
            { label: "La curva de caudal", text: "La bomba de cero al máximo, junto al caudalímetro", page: "calibration-flow", pic: "cl-flow" },
            { label: "Niveles de las botellas de abono", text: "La altura en la botella convertida en mililitros", page: "calibration-bottles", pic: "cl-bottles" },
            { label: "Bombas dosificadoras", text: "Cuánto da de verdad cada bomba por segundo", page: "calibration-pumps", pic: "cl-pumps" },
            { label: "Contrastes con instrumentos externos", text: "Sensores frente a un instrumento de confianza; en desarrollo", page: "calibration-cross-checks", pic: "cl-cross" },
          ],
        },
        {
          title: "Cómo lleva el sistema los plazos",
          text: [
            "Todo está en un mismo lugar: Service -> Calibration. Cada tarjeta muestra si la calibración está hecha, cuándo y si vuelve a tocar; en una sonda, también quién la hizo.",
          ],
          points: [
            "Avisa por sí solo. Por defecto: pH cada 30 días, EC 60, NO3 y NH4 14, oxígeno 90. Los plazos se pueden cambiar",
            "Duda. Si su test de gotas no coincide con la sonda, el sistema muestra los dos números y pide una calibración",
            "Lo que nunca se ha calibrado va primero en la lista de mantenimiento",
            "Mientras usted calibra, los procesos no escuchan esa sonda: no hay falsas alarmas",
            "Puede practicar en la demo: en un nodo simulado el asistente hace también la parte de la persona",
          ],
          shot: { name: "aq-service-calibration", caption: "Service - Calibration: una tarjeta por calibración con su estado y su última fecha" },
        },
      ],
    },
    {
      slug: "calibration-probes",
      group: "calibration",
      title: "Sondas: pH, EC, NO3, NH4, O2",
      short: "El asistente le lleva de una solución a otra y dice él mismo cuándo la lectura es estable.",
      lead: "Una sonda se comprueba en una solución cuyo valor se conoce con exactitud. El asistente dice qué hacer a continuación, espera a que la lectura se calme y calcula la corrección.",
      sections: [
        {
          title: "Por qué dos puntos",
          text: [
            "Una sonda puede equivocarse de dos maneras. O marca de más o de menos siempre en la misma cantidad: es el desplazamiento. O el error crece a lo largo de la escala: es la pendiente.",
            "Una solución muestra solo el desplazamiento; dos muestran ambas cosas. Por eso pH, NO3 y NH4 se calibran en dos puntos. Para la conductividad y el oxígeno basta uno.",
          ],
        },
        {
          title: "Los procedimientos",
          text: [
            "Enjuague la sonda con agua destilada antes de cada solución. «Estable» indica cuánto pueden diferir las lecturas para que el asistente las acepte.",
          ],
          partsGrid: "plain",
          parts: [
            { title: "pH: dos puntos", text: ["Un electrodo de vidrio. Primero el tampón pH 7,00 y después pH 4,01. Estable: dentro de 0,02 pH."] },
            { title: "EC: un punto", text: ["Una célula de conductividad. Patrón de 1413 µS/cm a unos 25 °C, sin burbujas de aire en la célula. Estable: dentro de 5 µS/cm."] },
            { title: "NO3: dos puntos", text: ["Un electrodo de ion selectivo. Déjelo primero en el patrón más débil; después, 10 y 100 mg/L. Estable: dentro de 0,6 mg/L."] },
            { title: "NH4: dos puntos", text: ["Un electrodo de ion selectivo. 1 y después 10 mg/L; no toque la membrana. Estable: dentro de 0,02 mg/L."] },
            { title: "O2: un punto", text: ["Al aire, sin solución: una membrana seca en aire saturado de humedad es el 100 %. Estable: dentro del 1 %."] },
          ],
        },
        {
          title: "El asistente paso a paso",
          steps: [
            "Abra Service -> Calibration y pulse Calibrate en la tarjeta de la sonda. El asistente nombra las soluciones y dice qué hará el sistema mientras tanto.",
            "Saque la sonda del acuario, enjuáguela y pulse Begin.",
            "Póngala en la primera solución. La lectura se actualiza cada 2 segundos.",
            "Espere. Cuando cinco lecturas seguidas coinciden, la lectura es estable: pulse Record.",
            "Haga lo mismo con la segunda solución.",
            "Mire la corrección y pulse Save. Se guarda con la fecha y su nombre.",
          ],
          shot: { name: "aq-cal-ph", caption: "El asistente de pH: dos puntos de referencia; el proceso ignora la sonda y mantiene el CO2 cerrado mientras tanto" },
        },
        {
          title: "Mientras tanto en el sistema",
          text: [
            "Una sonda en el tampón mide el tampón, no su acuario. Por eso el sistema no la escucha hasta que usted termina: 30 minutos como máximo.",
          ],
          points: [
            "Mientras calibra el pH, la válvula de CO2 sigue cerrada y el motivo aparece en la pantalla",
            "Water Quality no muestra ningún valor, así que no salta ninguna alarma",
            "Save o Cancel, y la sonda vuelve al trabajo",
            "La corrección se guarda con la calibración; aplicarla en el propio nodo es tarea del firmware",
          ],
        },
        {
          title: "Las pruebas manuales como control",
          text: [
            "Un test de gotas es una segunda opinión. Anote su resultado (KH, pH, NO3, NH4 u otro) y el sistema lo guarda con la fecha y su nombre.",
            "Si el test tiene menos de 6 horas y difiere claramente de la sonda, el sistema pide una calibración y muestra los dos números: «el pH marca 6,8, el test 7,1».",
          ],
        },
      ],
    },
    {
      slug: "calibration-flow",
      group: "calibration",
      title: "La curva de caudal",
      short: "En 3 minutos la bomba va de cero al máximo y el sistema recuerda qué caudal da cada porcentaje.",
      lead: "¿Cuántos litros por hora da la bomba al 40 % de su potencia? Depende de sus tuberías, codos y filtros. El sistema lo mide él mismo, y así sabe cómo mantener el caudal y cuándo se ha atascado un filtro.",
      sections: [
        {
          title: "El procedimiento",
          steps: [
            "Limpie los filtros: la curva debe mostrar el circuito limpio.",
            "Gire la válvula de derivación hacia el recorrido que va a calibrar.",
            "Pulse Start. La bomba se detiene hasta que el agua se calma.",
            "La bomba va de 0 a 100 %. Usted ve el avance y puede cancelar.",
            "El sistema guarda el caudal para cada porcentaje de potencia.",
            "¿Hay un paquete de filtros adicional? Gire la válvula, marque el paquete como en línea y empiece otra vez: ese recorrido tiene su propia curva.",
          ],
        },
        {
          title: "Ajustes",
          text: [
            "Los valores ya están puestos; casi nunca hace falta cambiarlos.",
          ],
          points: [
            "Sweep length: cuánto tarda la bomba en ir de 0 a 100 %, 3 minutos",
            "Flow meter lag: con cuánto retraso muestra el caudal el sensor, 4 segundos. Las lecturas se desplazan ese tiempo",
          ],
          shot: { name: "aq-cal-flow", caption: "Calibration - Flow curve: la duración del recorrido, el retardo del contador, una curva por recorrido del filtro" },
        },
        {
          title: "Lo que aporta",
          points: [
            "Un caudal constante. La bomba va directa a la potencia correcta, luego se corrige con suavidad y no oscila",
            "El atasco en porcentaje. Si con el filtro limpio pasaban 1400 L/h a esta potencia y ahora pasan 980, está atascado al 30 %. Así se ve con antelación cuándo limpiarlo",
            "El máximo real de la bomba, no el que dice la caja",
            "Nada de medias curvas. Si el sistema se reinicia durante la calibración, esta se cancela y le pide que empiece de nuevo",
          ],
        },
      ],
    },
    {
      slug: "calibration-bottles",
      group: "calibration",
      title: "Niveles de las botellas de abono",
      short: "Usted añade una porción tras otra y el sistema aprende cuántos mililitros hay detrás de cada altura.",
      lead: "El sensor de la botella mide la altura, y lo que usted necesita son mililitros. Por eso la botella se llena en porciones iguales y el sistema recuerda el nivel después de cada una.",
      sections: [
        {
          title: "Por qué la altura no basta",
          text: [
            "Una botella rara vez es un cilindro recto. Donde se estrecha, la misma porción sube más el nivel.",
            "Por eso el sistema no calcula el volumen con una fórmula. Guarda una tabla para cada botella: a esta altura, tantos mililitros.",
          ],
        },
        {
          title: "El procedimiento",
          steps: [
            "Elija las botellas; pueden ser varias a la vez.",
            "Fije la porción: 50 ml por defecto.",
            "Vacíe las botellas y pulse «Bottles are empty - start». Ese es el primer punto.",
            "Vierta una porción en cada botella y regístrela. Repita hasta que estén llenas.",
            "Termine. Entre los puntos, el sistema calcula el volumen por su cuenta.",
          ],
          shot: { name: "aq-cal-levels", caption: "Calibration - Bottle levels: los canales, la porción, primero el punto vacío" },
        },
        {
          title: "Lo que aporta",
          points: [
            "Los mililitros de cada botella, para cuántos días alcanzan y un aviso cuando aún hay tiempo",
            "Una comprobación diaria: ¿ha bajado el nivel tanto como ha dado la bomba? Una diferencia de más del 5 % es un aviso; de más del 10 %, un error",
            "Usted rellena una botella y el sistema lo nota solo: el nivel ha subido de golpe",
            "Comprobado en simulación: con una tabla de cinco puntos, una botella de 2000 ml marcó 1996 ml",
          ],
        },
      ],
    },
    {
      slug: "calibration-pumps",
      group: "calibration",
      title: "Bombas dosificadoras",
      short: "El sistema vacía una botella llena y calcula el caudal real de cada bomba.",
      lead: "Una dosis es tiempo: la bomba funciona tantos segundos y da tantos mililitros. Para que la dosis sea exacta hay que saber cuánto da por segundo justo esta bomba. El sistema lo averigua con el sensor de nivel de la botella, sin probeta.",
      sections: [
        {
          title: "Por qué medir cada bomba",
          text: [
            "Una bomba dosificadora empuja el líquido apretando un tubo blando. El tubo se desgasta y la bomba da cada vez menos.",
            "También influye la tensión. Por eso dos bombas iguales pueden dosificar distinto, y la misma bomba, dentro de un año, distinto que hoy.",
          ],
        },
        {
          title: "El procedimiento",
          steps: [
            "Calibre antes los niveles de las botellas: con ellos se mide la bomba.",
            "Elija las bombas. Por defecto funcionan 30 segundos y descansan 10.",
            "Llene las botellas hasta arriba con agua, no con abono: todo irá a parar al acuario.",
            "Pulse «Bottles are full - start». Las bombas trabajan hasta que los sensores indican que las botellas están vacías.",
            "El sistema divide el volumen de la botella entre el tiempo de bombeo y guarda el caudal de cada bomba.",
          ],
          shot: { name: "aq-cal-pumps", caption: "Calibration - Dosing pumps: impulsos y pausas hasta vaciar cada botella; se recomienda calibrar antes los niveles" },
        },
        {
          title: "Lo que aporta",
          points: [
            "Dosis exactas: los mililitros fijados divididos entre el caudal real de la bomba; ese tiempo funcionará",
            "En simulación, el error no pasó del 1 % en cinco bombas a la vez",
            "El agua bombeada durante la calibración no cuenta como dosis",
          ],
        },
      ],
    },
    {
      slug: "calibration-cross-checks",
      group: "calibration",
      title: "Contrastes con instrumentos externos",
      short: "Cómo comprobar los sensores que no tienen solución de referencia: presión, contador de agua, temperatura, CO2, luz.",
      lead: "Para la presión o la potencia no existe solución de referencia. Pero a menudo hay al lado un instrumento de confianza: un manómetro, un termómetro, el contador de agua de la casa. Compárelos y sabrá si puede creer al sensor.",
      sections: [
        {
          title: "Lo que se contrasta",
          text: [
            "La corrección es un desplazamiento (sumar o restar siempre el mismo número) o un factor por el que se multiplica.",
          ],
          partsGrid: "plain",
          parts: [
            { title: "Presión de suministro", text: ["Con el manómetro de la acometida de la casa o del filtro. Un desplazamiento."] },
            { title: "Contador de agua nueva", text: ["Con el contador de la casa o un recipiente de volumen conocido. Un factor."] },
            { title: "Temperatura del agua y de la habitación", text: ["Con un termómetro de referencia. Un desplazamiento."] },
            { title: "Presión de la botella de CO2", text: ["Con el manómetro de alta presión del regulador."] },
            { title: "Contador de burbujas", text: ["Cuente usted las burbujas durante un minuto."] },
            { title: "Potencia de la luz", text: ["Con un vatímetro en el canal."] },
            { title: "Interruptores de nivel", text: ["Levante el flotador con la mano: la alarma debe recorrer todo el camino, hasta detener el agua."] },
          ],
        },
        {
          title: "El procedimiento",
          text: [
            "La pestaña Calibration todavía no sabe hacerlo: estamos trabajando en ello. Por ahora se compara a mano, y en el sistema será así:",
          ],
          steps: [
            "Lea el instrumento y el sensor en el mismo momento.",
            "Introduzca el valor del instrumento. En un contador: el volumen del recipiente o la diferencia de sus lecturas.",
            "El sistema guardará la corrección con la fecha y su nombre, y le recordará el siguiente contraste.",
          ],
        },
      ],
    },
  ],

  extra: {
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
    light: [
      {
        title: "En la interfaz",
        text: ["Toda la configuración - de los canales de la luminaria a los Wh al día - es la guía de configuración de la luz."],
        shot: { name: "aq-light-control", caption: "Main Light - Control: AUTO, los Wh del día, el pico y la potencia ahora, el gráfico del día" },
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
