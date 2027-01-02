// The light articles in Spanish (iot AGENTS_TO_DO.md, long task 16, 2026-11-09) - the Ukrainian ones
// (articles-uk.ts) are the originals.
import type { AqContent, AqDirection } from "./types";

export const articlesMetaEs: AqContent["articles"] = {
  eyebrow: "Artículos",
  title: "Artículos sobre la luz",
  lead: "La luz es más que un objetivo en Wh al día. Cómo partir el día para que las algas retrocedan, cómo la lluvia sustituye a una bomba de aire y cómo construir su propia luz - del espectro a las estaciones.",
  siestaChart: {
    title: "El día Siesta de la demo: 1800 Wh, tal como lo ejecuta el sistema",
    total: "toda la luz, W",
    plant: "el canal de plantas, W",
    active: "4 h",
    dip: "3 h de siesta",
    spectra: {
      moon: "Luz de luna",
      sunrise: "Amanecer",
      sun: "Día soleado",
      overcast: "Nublado",
      rain: "Lluvia",
      sunset: "Atardecer",
    },
  },
};

export const articlesEs: AqDirection[] = [
  {
    slug: "siesta",
    group: "article",
    title: "Siesta: un día de luz con una pausa",
    short: "Un día largo es lo que necesitan las plantas - y también las algas. Cómo partir el día en dos limpió de algas mi acuario plantado y cómo Rasbora gestiona ese día sin quitar a las plantas ni un vatio-hora.",
    lead: "Un acuario plantado necesita un día largo y luminoso, y las algas esperan justo eso. Partir el día en dos con una pausa en medio es una vieja discusión entre acuaristas. Lo probé en mi propio acuario - y en Rasbora ahora es un modo de luz corriente.",
    sections: [
      {
        title: "Luz para las plantas - y para las algas",
        text: [
          "Las plantas de un acuario plantado crecen justo hasta donde les deja la luz: para que las plantas de hoja roja se mantengan compactas en vez de estirarse, un acuario necesita de ocho a diez horas de luz intensa al día.",
          "Pero ese mismo día alimenta a las algas. Una película verde en el cristal y las piedras, algas filamentosas en las hojas, diatomeas marrones en un acuario joven - responden a la luz antes que las plantas y se quedan con lo que las plantas no aprovechan a tiempo. El consejo clásico es un día más corto y más tenue. Las algas retroceden, sí - y las plantas también, que son la razón de que haya luz.",
        ],
      },
      {
        title: "La discusión sobre el día partido",
        text: [
          "De ahí otro enfoque: no acortar el día, sino partirlo en dos con una pausa en medio. Sus defensores dicen que tras la pausa las plantas vuelven pronto a la fotosíntesis y tiran de sus reservas, mientras que las algas necesitan luz larga e ininterrumpida - la pausa las descoloca.",
          "La otra parte responde que la luz del día es la misma y a las algas les da igual si llega de una vez o en dos. Hay pocos estudios serios sobre acuarios, así que cada uno decide por sí mismo - en su propio acuario.",
        ],
      },
      {
        title: "Mi experimento",
        text: [
          "En un momento dado decidí comprobarlo yo mismo. Antes del experimento mi acuario plantado tenía ocho horas de luz sin pausa, y las algas verdes del cristal y de las hojas volvían una y otra vez.",
          "No cambié nada en el sistema salvo el día de luz: el mismo CO2, los mismos abonos, los mismos cambios de agua, las mismas plantas y peces. En lugar de ocho horas seguidas, dos partes activas de cuatro horas con tres horas de pausa entre ellas (4-3-4).",
          "En un par de semanas la diferencia saltaba a la vista: bastante menos película verde, hojas más limpias. Y se mantuvo en los meses siguientes. Un acuario no es un estudio - pero el resultado bastó para que ese día se convirtiera en un modo propio del sistema.",
          "La siesta no es por sí sola una forma de acabar con las algas en el acuario. Pero el enfoque funciona y, junto con las demás formas de combatir las algas y unos parámetros estables en el sistema, tiene buenas opciones de dar al final un resultado mejor que cualquiera de ellas por separado. Más aún cuando Rasbora lo ofrece de serie - sin dinero, equipo ni trabajo extra.",
        ],
        points: ["Anatolii Semochko, el autor de Rasbora"],
      },
      {
        title: "La siesta es un eslabón de la cadena",
        text: [
          "Ningún truco aislado vence a las algas - lo hace un equilibrio: las plantas deben aprovechar la luz y los nutrientes más deprisa que las algas. La siesta funciona junto con el resto de ese equilibrio:",
        ],
        points: [
          "CO2 constante durante el día de luz - lo que más les falta a las plantas y de lo que se aprovechan las algas",
          "Abonos equilibrados en pequeñas dosis diarias - sin exceso de nitrato ni fosfato, sin plantas hambrientas",
          "Cambios de agua regulares - una química estable en lugar de vaivenes entre grandes cambios",
          "Suficientes plantas de crecimiento rápido - les quitan los nutrientes a las algas",
          "Buena circulación y filtración - sin rincones muertos, un filtro que se colmata detectado a tiempo",
          "Un esterilizador UV contra las algas en suspensión",
          "Limpiadores entre los habitantes: gambas, caracoles, otocinclus",
          "Luz contada en Wh al día - exactamente la que las plantas pueden aprovechar",
        ],
      },
      {
        title: "Todo esto ya está en el Rasbora Aquarium System",
        text: [
          "El Rasbora Aquarium System tiene todo un conjunto de sistemas para este equilibrio, y la siesta es solo uno de ellos: CO2 según el pH, dosis diarias de abono comprobadas con el nivel de las botellas, un cambio de agua automático diario, circulación con la colmatación del filtro vigilada, un esterilizador UV, sondas de calidad del agua con su calibración y una luz gobernada por su energía diaria.",
          "Cada servicio mantiene estable su propio parámetro, y la siesta se ocupa de la luz. Juntos dan justo la estabilidad que gusta a las plantas y no a las algas.",
        ],
        links: [
          { label: "El servicio de CO2", page: "co2" },
          { label: "Abonos", page: "fertilizers" },
          { label: "Cambio de agua", page: "water-change" },
          { label: "Sondas y calidad del agua", page: "water-quality" },
          { label: "Esterilizador UV", page: "uv" },
        ],
      },
      {
        title: "Cómo gestiona Rasbora un día con siesta",
        chart: "siesta",
        text: [
          "En la demo es el perfil de día \"Siesta\" del acuario Planted Aquascape: dos partes luminosas de cuatro horas (09:00-13:00 y 16:00-20:00) y tres horas de siesta entre ellas.",
          "Ante todo, la dosis de luz no se pierde. El propietario fija la energía luminosa del día (1800 Wh en la demo) y el sistema recalcula la curva para que el día dé exactamente esos vatios-hora. La siesta no quita luz a las plantas - solo la reparte de otra forma en el tiempo: la línea verde del gráfico es el canal de plantas, a pleno en las dos partes luminosas.",
          "El CO2 y los abonos siguen el día de luz real, no el reloj: el CO2 se abre antes de cada parte luminosa, de modo que las plantas empiezan la fotosíntesis con dióxido de carbono de sobra.",
        ],
        shot: { name: "aq-light-day-siesta", caption: "El perfil de día \"Siesta\": periodos con sus espectros sobre una curva con un hueco en medio" },
      },
      {
        title: "Nubes en lugar de oscuridad",
        text: [
          "La siesta no es apagar la luz. En el hueco la luz se vuelve débil y nublada: primero la plantilla \"Nublado\", luego \"Día de lluvia\". Los peces ven un día normal, el acuario sigue vivo para quienes están alrededor, las plantas continúan con una fotosíntesis lenta - y a las algas les falta su luz larga e intensa.",
          "La mañana empieza con un amanecer, la tarde termina con un atardecer y luego una noche de luna. Cada uno es una plantilla de espectro propia, fácil de cambiar para su acuario.",
        ],
        shot: { name: "aq-light-curves-siesta", caption: "La curva del día \"Siesta\": dos mesetas de cuatro horas y el hueco entre ellas" },
        links: [
          { label: "Cómo editar los espectros, las curvas y las estaciones", page: "light-templates" },
          { label: "Configurar la luz: de la luminaria a los Wh al día", page: "light-setup" },
        ],
      },
      {
        title: "Pruébelo en la demo",
        steps: [
          "Abra el acuario Planted Aquascape y pulse Service - Main Light - Day.",
          "Despliegue \"Siesta\": sus periodos, espectros, curva y lo que da - el pico, los Wh al día.",
          "El botón de prueba rápida reproduce el día entero en unos segundos en la propia luminaria.",
          "Para activarlo, haga de \"Siesta\" la plantilla activa en la pestaña Control.",
        ],
      },
    ],
    docs: "/docs/modules/aquarium/light/",
  },
  {
    slug: "rain",
    group: "article",
    title: "Lluvia en lugar de bomba de aire",
    short: "Las gotas que caen al agua la oxigenan con menos ruido y más naturalidad que las burbujas. Cómo funciona la lluvia, por qué es cosa de la noche y cómo la manejará Rasbora.",
    lead: "Un acuario respira por la superficie del agua, así que esta tiene que moverse. Normalmente se encarga una bomba de aire. La lluvia hace lo mismo, pero con menos ruido, más naturalidad y más belleza. Rasbora ya tiene un sitio para la lluvia y los relámpagos; su control aún está en desarrollo.",
    sections: [
      {
        title: "Por qué debe moverse la superficie",
        text: [
          "Por la superficie entra el oxígeno y sale el dióxido de carbono que sobra. Cuanto más viva está, más rápido ocurre lo uno y lo otro.",
          "La bomba de aire lo consigue con burbujas: suben, rompen la superficie y remueven el agua. Pero las burbujas borbotean y el compresor zumba. En un acuario plantado hay otra pega: de día la bomba de aire expulsa el CO2 que usted compra para las plantas.",
        ],
      },
      {
        title: "Cómo funciona la lluvia",
        text: [
          "Sobre el agua hay una «flauta»: un tubo con una fila de agujeros. La alimenta el filtro o una bomba propia. Las gotas caen, rompen la superficie y arrastran aire hacia dentro. No hace falta compresor.",
          "La altura del tubo y la dirección de los agujeros deciden cuánto llueve. Muy por encima del agua es lluvia de verdad: mucho oxígeno y el sonido de las gotas. Justo sobre la superficie, apenas unas ondas. Si los chorros apuntan al cristal, el agua muere en él y casi no mueve la superficie. Y bajo el agua, el mismo tubo solo da una corriente uniforme.",
        ],
        points: [
          "Oxígeno sin compresor y sin burbujas en el agua",
          "La película de proteínas y bacterias se rompe y el agua respira libremente",
          "La lluvia suena siempre igual: es más tranquila que el zumbido de un compresor",
          "Los peces la conocen: muchos vienen de ríos tropicales donde las lluvias marcan el ritmo de la vida",
        ],
      },
      {
        title: "La noche es para la lluvia",
        text: [
          "De noche no hay luz y las plantas no producen oxígeno. Todos sueltan dióxido de carbono: los peces, las plantas y las bacterias del filtro. El CO2 está cerrado, así que puede llover con fuerza. La lluvia expulsa lo que sobra y trae oxígeno justo cuando menos hay.",
          "De día la lluvia es un chubasco suave de unos minutos, con luz nublada. Uno más largo y más fuerte se llevaría el CO2 que se está dando a las plantas.",
          "El CO2 solo se mantiene estable si la superficie se mueve igual todos los días. Por eso la lluvia sigue un horario ligado al día de luz, no el capricho del momento.",
        ],
        points: [
          "Salpicaduras y evaporación: hay que reponer agua más a menudo y la tapa se llena de condensación",
          "Elija una bomba silenciosa y busque de oído la altura del tubo",
          "A los peces que prefieren aguas tranquilas no les conviene una lluvia fuerte",
        ],
      },
      {
        title: "La estación de lluvias - con honestidad",
        text: [
          "Para que los peces desoven, los acuaristas les montan desde hace tiempo una estación de lluvias. Primero, una «estación seca» con el nivel más bajo. Después, varios días de cambios con agua blanda, 1-2 °C más fresca. La lluvia del tubo completa la escena.",
          "Pero los cuidadores con experiencia coinciden: los peces responden al cambio de temperatura y de composición del agua, no a las gotas. Además, cada especie es distinta: compruebe cómo vive en la naturaleza. Aquí la lluvia es un buen complemento, no un botón mágico.",
        ],
      },
      {
        title: "La lluvia en Rasbora",
        text: [
          "La lluvia la manejará la plantilla de luz. Ponga «Día de lluvia» o «Tormenta» a mediodía y, junto con el espectro, empezará a llover.",
          "La hará una bomba propia con niveles, de la llovizna al chaparrón. El nivel lo fija la plantilla o un horario: una llovizna suave en la siesta nublada, una lluvia constante por la noche.",
          "El acuario también puede seguir el tiempo de fuera. El sensor del nodo meteorológico detecta lluvia, y el sistema pasa a «Día de lluvia» y lanza un chubasco corto y suave. Si fuera hay tormenta, también habrá relámpagos.",
        ],
        links: [{ label: "Siesta: un día de luz con una pausa", page: "siesta" }],
      },
      {
        title: "Relámpagos - de dos maneras",
        points: [
          "Con la plantilla. «Tormenta» da destellos cortos de los canales blancos en medio de una luz nublada. Usted decide cada cuánto y con qué brillo.",
          "Con la tormenta real. El sensor de luz del nodo meteorológico capta un relámpago fuera y el sistema lo repite en el acuario.",
        ],
        text: ["Por ahora «Tormenta» es solo una luz de tormenta, sin destellos. Y para seguir el ritmo de los relámpagos de verdad, el nodo meteorológico tendrá que leer su sensor de luz más a menudo."],
      },
      {
        title: "La bomba de aire se queda - como reserva",
        points: [
          "Cuando la lluvia no basta. En una ola de calor el agua caliente retiene menos oxígeno, y un acuario muy poblado lo gasta deprisa.",
          "Cuando algo falla. Si la bomba de lluvia se para o el oxígeno baja, el sistema enciende por sí solo la bomba de aire y le avisa.",
        ],
        text: ["El servicio de aireación, con su horario y sus estados seguros, ya funciona. La lluvia será una ayuda más para él."],
        links: [{ label: "El servicio de aireación", page: "aeration" }],
      },
      {
        title: "Lo que hay y lo que viene",
        partsGrid: "plain",
        parts: [
          { title: "Ya está", points: ["El servicio de aireación: horario, protección, avisos", "Las plantillas de luz «Nublado», «Día de lluvia», «Tormenta»", "La nube, la lluvia y el relámpago en el panel del acuario", "El nodo meteorológico: luz, viento, lluvia"] },
          { title: "En desarrollo", points: ["La bomba de lluvia con niveles: por plantilla de luz, por horario o con la lluvia de fuera", "Los destellos de relámpago en las plantillas", "Los relámpagos al mismo tiempo que la tormenta de fuera"] },
        ],
      },
    ],
  },
  {
    slug: "light-templates",
    group: "article",
    title: "Plantillas de luz: espectros, curvas, estaciones",
    short: "Los cinco niveles de los que se compone la luz de un acuario: un espectro, una curva del día, un perfil de día, una semana, un mes y un año. Cómo funciona cada editor y para qué están las estaciones.",
    lead: "La luz en Rasbora se construye como un juego de piezas: los espectros forman un día, los días una semana, las semanas un mes y un año. Cada nivel tiene su propio editor y muestra lo que puede dar. El propietario elige una plantilla activa y fija un número - los Wh al día.",
    sections: [
      {
        title: "Los niveles de la luz",
        points: [
          "Un espectro - la parte de cada canal de la luminaria: qué color brilla y cuánto",
          "Una curva del día - la forma del día: cómo cambia la potencia de medianoche a medianoche",
          "Un perfil de día - una curva pintada con espectros: amanecer, día, nubes, atardecer, noche",
          "Una semana, un mes, un año - qué días van a cada día de la semana, día del mes o estación",
          "Por encima de todo - el objetivo en Wh al día: el sistema escala cualquier plantilla para que el día dé exactamente esa energía",
        ],
      },
      {
        title: "El espectro",
        text: [
          "Una plantilla de espectro son las partes de los canales, una potencia base, un icono y una descripción. Los canales de plantas están marcados, así que el sistema siempre sabe cuánta luz llega a las propias plantas. La vista previa muestra el color que dará la luminaria.",
          "La demo tiene trece: de la luz de luna a un día soleado, nubes, lluvia y tormenta. Copie una y cámbiela para su luminaria.",
        ],
        points: [
          "La potencia - todos los canales juntos; al cambiarla, cada control deslizante se mueve en proporción (el botón + se vuelve gris cuando un canal llega a su máximo)",
          "Un control deslizante por cada canal de la luminaria - en su color, de cero al máximo del canal",
          "La prueba muestra en la luminaria lo que hay ahora en el formulario - antes de guardar",
        ],
        shot: { name: "aq-light-spectrum", caption: "Las plantillas de espectro: el color, la potencia, los Wh al día" },
        shots: [
          { name: "aq-light-spectrum-edit", caption: "El editor de espectro: la plantilla \"Día soleado\"" },
          { name: "aq-light-spectrum-edit-2", caption: "El editor de espectro: \"Sol tropical\" - los canales de plantas y el blanco cálido cerca de su máximo" },
        ],
      },
      {
        title: "La curva del día",
        text: [
          "Una curva son puntos de potencia cada 30 o 60 minutos, arrastrados con el ratón directamente sobre el gráfico. Una curva suave redondea los escalones entre los puntos; una en bruto los mantiene.",
          "Todas las curvas se dibujan a la misma escala - así se ve cuál da más luz. Por eso \"Siesta\" parece modesta en el editor al lado de las curvas potentes: importa su forma, la dosis viene del objetivo en Wh al día.",
          "El botón de prueba rápida reproduce toda la curva en unos segundos en la propia luminaria.",
        ],
        points: [
          "El paso - la rejilla de los puntos: de 1 a 60 minutos",
          "Smooth / Raw - cambios suaves o escalones",
          "El zoom del gráfico (Fit, 2x ... 16x) - para arrastrar con comodidad los puntos de un paso fino",
          "La prueba - el espectro con que se reproduce la curva y la duración: una curva no tiene espectro propio",
        ],
        shot: { name: "aq-light-curves", caption: "Las curvas del día: la forma, el pico, los Wh al día" },
        shots: [
          { name: "aq-light-curves-edit", caption: "El editor de curvas: \"Día de verano\" - un día largo con una meseta" },
          { name: "aq-light-curves-siesta", caption: "El editor de curvas: \"Siesta\" - dos mesetas y el hueco entre ellas" },
        ],
      },
      {
        title: "El perfil de día",
        text: [
          "Un perfil de día toma una curva y la pinta con espectros: cada periodo - su plantilla desde una hora dada. La franja sobre el gráfico muestra el color de la luz a lo largo del día; las líneas azules, los límites de los periodos.",
          "La tabla del perfil muestra lo que puede dar: la potencia de pico, los Wh al día (todos y los de las plantas) y el día más grande sin recortar ningún canal. Si un periodo choca con el límite de un canal, la plantilla parpadea y muestra dónde.",
        ],
        points: [
          "La curva - la forma del día de la que el perfil toma su potencia",
          "Los periodos - una hora de inicio (los botones ± la mueven un paso), un espectro, un orden; Add Period añade uno",
          "El paso - solo por comodidad: cuántos minutos se mueven los límites de los periodos",
        ],
        shot: { name: "aq-light-day", caption: "Los perfiles de día: la franja de color, el pico y los Wh al día de cada uno" },
        shots: [
          { name: "aq-light-day-edit", caption: "El perfil de día \"Día de verano\": amanecer, un largo día soleado, atardecer, noche" },
          { name: "aq-light-day-siesta", caption: "El perfil de día \"Siesta\": ocho periodos de la luz de luna a una noche de luna" },
        ],
      },
      {
        title: "Las estaciones: una semana, un mes, un año",
        text: [
          "Las estaciones deciden qué día brilla hoy. La demo tiene una para cada nivel, y cada una explica para qué está.",
        ],
        points: [
          "La semana \"Semana laboral y fin de semana\": \"Siesta\" en los días laborables, cuando nadie admira el acuario; el \"Demo Day\" completo el fin de semana",
          "El mes \"Pausa contra las algas\": la semana laboral durante tres semanas, luego diez días de siesta",
          "El año \"Estaciones\": el día corto del invierno, el ritmo del mes en primavera y otoño, el día largo del verano",
        ],
        shot: { name: "aq-light-year", caption: "El año \"Estaciones\": periodos desde una fecha, cada uno un día, una semana o un mes" },
      },
      {
        title: "Una estación cambia la forma del día, no la dosis",
        text: [
          "El objetivo en Wh al día es el mismo todo el año, así que las plantas reciben la misma energía en invierno y en verano - solo cambia su reparto a lo largo del día.",
          "Hay un límite: un día más corto con la misma dosis necesita más potencia. Si la luminaria no puede dar la dosis en un día corto, el sistema lo dice en la tabla de las plantillas. Le pasó al primer día de invierno de la demo: seis horas a plena potencia no podían sostener 1800 Wh, y el día de invierno tuvo que crecer hasta nueve horas.",
        ],
        shot: { name: "aq-light-week", caption: "La semana \"Semana laboral y fin de semana\": un día para cada día de la semana" },
        links: [
          { label: "Siesta: un día de luz con una pausa", page: "siesta" },
        ],
      },
    ],
    docs: "/docs/modules/aquarium/light/",
  },
];
