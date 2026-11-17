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
    short: "Un día largo es lo que necesitan las plantas - y también las algas. Cómo partir el día en dos limpió de algas mi acuario plantado y cómo Nexus Edge gestiona ese día sin quitar a las plantas ni un vatio-hora.",
    lead: "Un acuario plantado necesita un día largo y luminoso, y las algas esperan justo eso. Partir el día en dos con una pausa en medio es una vieja discusión entre acuaristas. Lo probé en mi propio acuario - y en Nexus Edge ahora es un modo de luz corriente.",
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
          "La siesta no es por sí sola una forma de acabar con las algas en el acuario. Pero el enfoque funciona y, junto con las demás formas de combatir las algas y unos parámetros estables en el sistema, tiene buenas opciones de dar al final un resultado mejor que cualquiera de ellas por separado. Más aún cuando Nexus Edge lo ofrece de serie - sin dinero, equipo ni trabajo extra.",
        ],
        points: ["Anatolii Semochko, el autor de Nexus Edge"],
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
        title: "Todo esto ya está en el Nexus Edge Aquarium System",
        text: [
          "El Nexus Edge Aquarium System tiene todo un conjunto de sistemas para este equilibrio, y la siesta es solo uno de ellos: CO2 según el pH, dosis diarias de abono comprobadas con el nivel de las botellas, un cambio de agua automático diario, circulación con la colmatación del filtro vigilada, un esterilizador UV, sondas de calidad del agua con su calibración y una luz gobernada por su energía diaria.",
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
        title: "Cómo gestiona Nexus Edge un día con siesta",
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
    short: "Aireación por lluvia sobre la superficie: las gotas que caen al agua meten oxígeno de forma más silenciosa y natural que las burbujas. Cómo funciona la lluvia, qué vigilar en un acuario plantado y cómo Nexus Edge gestionará la lluvia y los relámpagos.",
    lead: "Todo acuario necesita una superficie en movimiento: el agua respira a través de ella. Normalmente lo hace una bomba de aire. La lluvia - la aireación por pulverización de la superficie - hace lo mismo con menos ruido, de forma más natural y más bonita. En Nexus Edge la lluvia y los relámpagos están integrados en el sistema de luz y en el panel del acuario; ahora terminamos la lógica de control.",
    sections: [
      {
        title: "Por qué debe moverse la superficie",
        text: [
          "El oxígeno entra en el agua por la superficie, y el dióxido de carbono sobrante sale por ella. Cuanto más se mueve la superficie, más rápido es el intercambio de gases - en ambos sentidos: el agua toma oxígeno más deprisa y suelta CO2 más deprisa.",
          "Una bomba de aire lo consigue con burbujas: suben, rompen la superficie y remueven el agua. Pero las burbujas borbotean, el compresor zumba y, en un acuario plantado, una bomba de aire expulsa de día el CO2 que el propietario paga para dárselo a las plantas.",
        ],
      },
      {
        title: "Cómo funciona la lluvia",
        text: [
          "Un sistema de lluvia es una flauta: un tubo con una fila de agujeros sobre el agua. El agua de la salida del filtro o de una bomba propia sale por los agujeros en chorros, las gotas caen al agua, rompen la superficie y arrastran aire hacia dentro - sin compresor.",
          "La altura de la flauta y la dirección de los agujeros deciden la fuerza de la lluvia: muy por encima del agua, lluvia de verdad, aireación fuerte y el sonido de las gotas; justo sobre la superficie, una ligera ondulación; chorros contra el cristal, el agua muere en él y apenas mueve la superficie. Bajo el agua, la misma flauta da solo una corriente uniforme, sin aireación.",
        ],
        points: [
          "Oxígeno sin compresor y sin burbujas en la columna de agua",
          "La película de la superficie (proteínas, bacterias) se rompe - el agua respira libremente",
          "El sonido constante de la lluvia - más tranquilo que cualquier ruido de fondo",
          "Familiar para los habitantes: muchos peces de acuario vienen de ríos tropicales donde las lluvias marcan el ritmo de la vida",
        ],
      },
      {
        title: "La estación de lluvias - con honestidad",
        text: [
          "Los acuaristas imitan desde hace tiempo la estación de lluvias para que los peces desoven: primero una \"estación seca\" con el nivel del agua más bajo, luego varios días de cambios con agua blanda más fresca (1-2 °C). Una flauta que llueve durante esos cambios forma parte de la imitación.",
          "Pero los cuidadores con experiencia coinciden: los peces responden primero al cambio de temperatura y de química, no a las gotas en sí. Y las especies son distintas - compruebe cada una con su hábitat natural. Aquí la lluvia es un buen complemento, no un botón mágico.",
        ],
      },
      {
        title: "Mejor de noche",
        text: [
          "La regla principal de la lluvia en el acuario: la lluvia de verdad de noche; de día, solo chubascos cortos y suaves.",
          "De noche no hay luz, la fotosíntesis se detiene y todo suelta dióxido de carbono: los peces, las plantas, las bacterias del filtro. El aporte de CO2 está apagado, así que la lluvia nocturna expulsa activamente ese sobrante y mete oxígeno justo cuando el acuario tiene menos. El agua recibe la mañana con oxígeno estable y sin CO2 sobrante.",
          "De día la lluvia es un chubasco corto y suave de pocos minutos: bonito, con luz nublada, pero no lo bastante largo para lavar el CO2 que se da a las plantas.",
        ],
      },
      {
        title: "Cuidado: lluvia y CO2",
        text: [
          "En un acuario plantado con inyección de CO2, una aireación fuerte de día lava el dióxido de carbono que se da a las plantas. Por eso de día la lluvia es corta o suave, y el trabajo principal se hace de noche: el CO2 está apagado, las plantas también respiran oxígeno y la lluvia expulsa el resto del dióxido de carbono y sube el oxígeno hasta la mañana.",
          "La constancia también importa: un CO2 estable necesita una superficie que se mueva de forma constante. Por eso la lluvia sigue un horario ligado al día de luz en vez de encenderse y apagarse al azar.",
        ],
        points: [
          "Salpicaduras y evaporación - reponer agua más a menudo, condensación en la tapa",
          "El ruido de la bomba de lluvia - una bomba silenciosa y la altura correcta de la flauta",
          "Lluvia fuerte sobre zonas tranquilas - no apta para peces que prefieren el agua quieta",
        ],
      },
      {
        title: "La lluvia en Nexus Edge - tal como está diseñada",
        text: [
          "La lluvia y los relámpagos forman parte del sistema desde el principio. Los indicadores ya están en el panel del acuario: la nube, la lluvia y el relámpago. Los ajustes viven en las plantillas de luz: un periodo del día con una plantilla de lluvia o de tormenta (\"Día de lluvia\", \"Tormenta\") puede encender la lluvia y la tormenta junto con su espectro. Ahora terminamos la lógica de control.",
          "Una bomba propia hará la lluvia, con niveles - de la llovizna al chaparrón, cada nivel con su potencia de bomba. El nivel viene de la plantilla de luz o de un horario, de modo que una siesta nublada de día puede traer una llovizna suave y la noche una lluvia constante que expulsa el CO2 y aporta oxígeno.",
          "La lluvia también puede seguir a la lluvia de fuera: cuando el sensor de lluvia del nodo meteorológico detecta lluvia, el sistema cambia a la plantilla de espectro de lluvia (\"Día de lluvia\" por defecto), lanza un chubasco corto y suave y, si fuera hay tormenta, los relámpagos. El acuario vive con el tiempo que hace tras la ventana.",
        ],
        links: [{ label: "Siesta: un día de luz con una pausa", page: "siesta" }],
      },
      {
        title: "Relámpagos - de dos maneras",
        points: [
          "Por la plantilla: \"Tormenta\" da destellos cortos de los canales blancos en la luz nublada; su frecuencia y su brillo son parámetros de la plantilla",
          "Por el tiempo real: el nodo meteorológico tiene un sensor de luz; los destellos cortos que capta - una tormenta fuera - se repiten en el acuario, para que su tormenta coincida con la de la ventana",
          "Ahora: el espectro \"Tormenta\" sin destellos; para la sincronización, el nodo meteorológico tiene que leer su sensor de luz más a menudo y captar un destello",
        ],
      },
      {
        title: "La bomba de aire se queda - como reserva",
        points: [
          "Un complemento - cuando la lluvia no basta: el agua caliente retiene menos oxígeno en una ola de calor, y un acuario muy poblado lo gasta deprisa",
          "Una emergencia - cuando la bomba de lluvia se para o el oxígeno baja: el sistema enciende la bomba de aire por sí mismo y avisa al propietario",
          "El servicio de aireación, con su horario y sus estados seguros, ya existe en Nexus Edge - la lluvia será una salida más a su lado",
        ],
        links: [{ label: "El servicio de aireación", page: "aeration" }],
      },
      {
        title: "Lo que hay y lo que viene",
        points: [
          "Hay: el servicio de aireación con horarios, protección y mensajes",
          "Hay: las plantillas de espectro \"Nublado\", \"Día de lluvia\", \"Tormenta\" para los periodos nublados y lluviosos del día",
          "Hay: los indicadores en el panel del acuario - la nube, la lluvia, el relámpago",
          "Hay: el nodo meteorológico con su sensor de luz, viento y lluvia",
          "En desarrollo: la bomba de lluvia con niveles, activada por las plantillas de luz, un horario o la lluvia de fuera",
          "En desarrollo: los destellos de relámpago en las plantillas y la sincronización con una tormenta exterior a través del nodo meteorológico",
        ],
      },
    ],
  },
  {
    slug: "light-templates",
    group: "article",
    title: "Plantillas de luz: espectros, curvas, estaciones",
    short: "Los cinco niveles de los que se compone la luz de un acuario: un espectro, una curva del día, un perfil de día, una semana, un mes y un año. Cómo funciona cada editor y para qué están las estaciones.",
    lead: "La luz en Nexus Edge se construye como un juego de piezas: los espectros forman un día, los días una semana, las semanas un mes y un año. Cada nivel tiene su propio editor y muestra lo que puede dar. El propietario elige una plantilla activa y fija un número - los Wh al día.",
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
          { label: "Configurar la luz: de la luminaria a los Wh al día", page: "light-setup" },
        ],
      },
    ],
    docs: "/docs/modules/aquarium/light/",
  },
];
