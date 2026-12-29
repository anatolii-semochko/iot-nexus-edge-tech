import type { AqContent } from "./types";

// Facts from nexus-edge-aquarium AGENTS.md (the modules, their settings, calibrations and guards).
export const es: Omit<AqContent, "calibration" | "guides" | "groups"> = {
  title: "Automatización de sistemas de acuario",
  description:
    "Rasbora para acuarios: cada servicio de un acuario plantado bajo control - circulación, filtración, calefacción, aireación, cambio de agua, CO2, abonos, sondas, la luz por Wh al día - con IA, asistentes de calibración, reglas de seguridad y un año de autonomía.",
  eyebrow: "Soluciones - acuarios",
  lead: "Un sistema de control completo para un acuario - o para toda una flota: cada equipo medido, gobernado y protegido, cada servicio con sus ajustes, calibraciones y mantenimiento, y un asistente de IA encima. Construido alrededor del acuario plantado, el caso más exigente, y abierto a cualquier equipo que traiga un fabricante.",
  toc: {
    automation: "Automatización e IA",
    light: "La luz",
    autonomy: "Un año de autonomía",
    directions: "Los servicios en detalle",
    partners: "Para fabricantes de equipos",
  },

  automation: {
    eyebrow: "Automatización máxima",
    title: "Cada servicio del acuario - un solo sistema",
    lead: "El acuario se divide en servicios: filtración, calefacción, aireación, cambio de agua, UV, CO2, nutrición, la luz. Cada uno funciona por su horario o por su sensor, sabe de qué servicios depende y se detiene solo cuando el agua lo pide. La persona fija los objetivos; el sistema los mantiene y avisa de lo que necesita manos.",
    modules: [
      { title: "Aquarium Control - la base", text: "La calefacción, la bomba de circulación con lazo cerrado de caudal, la aireación, el cambio de agua diario, el UV, el nivel del agua, la temperatura de la sala, los filtros internos y externos, los cartuchos del filtro de agua nueva." },
      { title: "CO2 Control", text: "El pH y su temperatura, la presión de la botella, el contador de burbujas, la válvula de CO2; CO2 gaseoso o líquido; cuatro modos de control, nunca a oscuras." },
      { title: "Water Quality", text: "O2 disuelto (% y mg/L), conductividad con TDS, NO3, NH4 - cada sonda opcional, cada una con sus zonas, su calibración y sus comprobaciones manuales." },
      { title: "Nutrient Dosing", text: "Cinco canales con bombas peristálticas y sensores de nivel de las botellas; una dosis diaria antes de la fotosíntesis, el volumen dosificado comprobado con las botellas." },
      { title: "Light Control", text: "Ocho canales principales con su potencia medida, cuatro canales de regulación externos, un panel con pantalla, botones y zumbador; la luz por Wh al día." },
      { title: "Cámara de IA", text: "Un nodo de cámara para el análisis de imagen: fotos del acuario según horario, leídas por un modelo de IA - plantas, algas, peces, el test permanente." },
    ],
    functionsTitle: "Lo que hace el sistema",
    functions: [
      "Mantiene la temperatura con un termostato con enclavamientos - sin calefacción sin caudal, con nivel bajo o con un sensor averiado",
      "Gobierna la bomba de circulación sin escalones hacia un caudal objetivo en L/h; mide la colmatación del filtro con una curva calibrada",
      "Airea por horario o por el oxígeno disuelto; la fuerza a encendida en una emergencia de oxígeno, diga lo que diga el horario",
      "Cambia agua cada día en dosis medidas por un contador, con protecciones contra falta de presión, falta de avance, desbordamiento y una válvula que fuga",
      "Dosifica CO2 por la bajada de pH desde la base de la mañana, por un pH objetivo, por mg/L a través del KH o por horario - solo en el fotoperiodo",
      "Dosifica cinco abonos antes de que se encienda la luz; lleva los niveles de las botellas en ml y los días que duran",
      "Hace funcionar el UV por horario y cuenta las horas de la lámpara; los filtros internos como servicios con sus propios horarios",
      "Vigila el pH, el O2, la conductividad, el NO3, el NH4 y las temperaturas en zonas verde / amarilla / roja; avisa cuando un valor se queda fuera del objetivo",
      "Aplica una sola matriz de reglas de seguridad - una condición (nivel bajo, desbordamiento, sin caudal, poco O2, pH bajo, sobrecalentamiento, un sensor averiado) frente a cada servicio: parar, forzar encendido o alarma",
      "Lleva la lista de mantenimiento - limpiezas, cambios, calibraciones, pruebas manuales, recargas - con los días que le quedan a cada consumible",
      "Avisa por grupos: LED y zumbadores en los nodos, niveles de mensaje, horas de silencio, un periodo de mantenimiento que silencia lo esperado",
      "Guarda la historia de cada valor, estadísticas con el consumo de energía, fotos y copias de seguridad de toda la configuración",
    ],
    aiTitle: "La IA en el funcionamiento del acuario",
    aiLead: "El asistente trabaja con todo el acuario - su módulo base y cada módulo conectado a él - con las mismas herramientas que usa una persona y con los permisos que le da el propietario.",
    ai: [
      { title: "Experto a mano", text: "Explica una curva, un mensaje o un ajuste; busca en la documentación; responde en el idioma de la persona." },
      { title: "Revisiones programadas", text: "Análisis de estado e informes Tank Health según horario; una revisión del crecimiento de las plantas; el resultado espera en los informes." },
      { title: "Niveles de acceso", text: "Apagado, Confirmar (propone y una persona acepta) o Auto (actúa dentro de sus permisos) - por asistente y por acción." },
      { title: "Análisis de imagen", text: "Fotos del nodo de cámara o de la galería leídas por un modelo de visión: plantas, algas, peces, el color del test permanente como control del CO2." },
      { title: "Cualquier modelo", text: "OpenAI, Anthropic o un modelo local; las mismas herramientas están abiertas a agentes externos mediante un servidor MCP." },
      { title: "Instala equipos", text: "Puede dar de alta un acuario o un módulo de la Biblioteca a partir de su descripción - primero virtual, físico con un interruptor." },
    ],
    archTitle: "Cómo está construido",
    arch: [
      "Cada módulo es un nodo - un controlador STM32 en un bus CAN; un sensor en RS-485 (un caudalímetro) lo consulta su nodo por Modbus RTU",
      "Un ordenador tipo Raspberry Pi atiende a una flota: un edificio con varios acuarios de distinta configuración en un mismo bus",
      "Cada nodo y cada dispositivo es físico o simulado, con cambio en caliente - todo el sistema funciona y se ajusta antes de construir el hardware",
      "Las salidas que pueden hacer daño - la válvula de agua nueva, la de CO2, las bombas dosificadoras - son concesiones con tiempo: un controlador perdido nunca puede dejarlas abiertas",
      "Un sensor averiado da un valor imposible; cada lectura se comprueba en su rango y se vigila su edad - una lectura vieja pasa el control al modo de reserva",
      "Los dispositivos se encuentran por su rol, no por su nombre - un módulo de otro fabricante se conecta bajo los mismos roles",
    ],
  },

  light: {
    theses: [
      { title: "Energía, no porcentaje", text: "El objetivo es un número: Wh al día. La curva, el espectro y la estación solo reparten esa dosis a lo largo del día; cambie cualquiera de ellos y las plantas recibirán la misma luz.", links: ["La dosis del día: Wh en lugar de porcentajes", "La estación cambia la forma del día, no la dosis"] },
      { title: "Independiente de la luminaria", text: "La potencia de cada canal se mide y se mantiene en lazo cerrado: sin curvas de LED, sin tablas de drivers, sin calibración; al sistema le basta la potencia máxima del canal.", links: ["En qué se diferencia esta luz", "La luminaria y sus canales"] },
      { title: "La luz guía lo demás", text: "El CO2 se abre antes de que llegue la luz y los abonos se dosifican antes de la fotosíntesis, según el día real de la luz y no según un reloj aparte.", links: ["CO2: una ventana en torno a la luz", "Abonos: una dosis antes de encender la luz"] },
    ],
    storyShort: "Cincuenta años contando lo que no es. El giro: fijar la luz del día como una dosis y calcular todo lo demás a partir de ella.",
    articlesMore: "Todos los artículos sobre la luz",
    eyebrow: "Innovación en la luz",
    title: "La luz, contada como es debido",
    lead: "La luz es la entrada principal de un acuario plantado - y la que nadie medía. Rasbora fija la energía luminosa del día como un número y la mantiene exacta, sea cual sea la curva, el espectro o la estación.",
    moreTitle: "El módulo de luz en el sistema",
    more: [
      "Ocho canales principales, cada uno un par - la potencia ordenada y la medida en el canal - la luz se comprueba, no se supone",
      "Plantillas de espectro, curvas del día, perfiles de semana / mes / año y programas - cada luminaria tiene su propia biblioteca",
      "Transiciones suaves en cada cambio; la prueba rápida reproduce un día entero en minutos",
      "Un panel de luz con pantalla y botones: automático, manual, una pulsación corta y una larga",
      "El CO2 y los abonos siguen el día real de la luz: el CO2 se abre antes, la dosis llega antes de la fotosíntesis",
      "Cuatro canales de regulación externos para una luz adicional o la luz de la sala",
    ],
  },

  autonomy: {
    eyebrow: "Un año de autonomía",
    title: "Un acuario que funciona solo durante un año",
    lead: "El objetivo es un acuario plantado de alta tecnología en el que el propietario solo poda y a veces da de comer - todo lo demás automatizado durante un año. Hacen falta tres cosas: la automatización misma, reservas para un año y un sistema que sepa cuánto queda de cada reserva.",
    items: [
      { title: "Agua", text: "El cambio de agua diario en pequeñas dosis - la química del agua se mantiene estable; los cartuchos del filtro de agua nueva contados en litros, cada uno con sus días restantes." },
      { title: "Abonos", text: "Botellas para meses, el nivel de cada una leído en ml; la dosis diaria comprobada con lo que bajó el nivel - una bomba atascada o una manguera obstruida se nota en un día." },
      { title: "CO2", text: "La presión de la botella y su tendencia - o, con CO2 líquido, el gas usado contado por las burbujas; los días restantes, una recarga reconocida sola." },
      { title: "Luz", text: "La misma dosis diaria todo el año, estaciones incluidas; los canales de la luminaria comprobados con su potencia medida." },
      { title: "Sondas", text: "Recordatorios de calibración, pruebas manuales comparadas con las sondas, la deriva detectada antes de que engañe al control." },
      { title: "Ojos a distancia", text: "La cámara, las revisiones programadas de la IA, los mensajes y la lista de mantenimiento - el propietario conoce el estado del acuario desde cualquier lugar." },
      { title: "Comida", text: "Un comedero automático con reserva para un año - un concepto que encaja en los mismos servicios, horarios y reservas." },
      { title: "A prueba de fallos", text: "Cada salida que puede hacer daño se cierra sola; un reinicio devuelve todo a un estado seguro - una dosis en curso nunca se continúa a ciegas." },
    ],
    ownerTitle: "Lo que le queda al propietario",
    owner: [
      "Podar las plantas",
      "A veces dar de comer a los peces - o recargar el comedero",
      "El trabajo que pide la lista de mantenimiento, cuando lo pide: una limpieza, un cartucho, una recarga, una calibración",
    ],
  },

  directions: {
    eyebrow: "Los servicios en detalle",
    title: "Cada parte del cuidado del acuario",
    lead: "Cada servicio: lo que hace, el equipo y cómo se instala y se conecta, su configuración y ajustes, la calibración, el mantenimiento y la protección.",
    back: "Automatización de sistemas de acuario",
    others: "Otros servicios",
    guide: "En la guía del usuario",
    prev: "Anterior",
    next: "Siguiente",
  },

  list: [
    {
      slug: "circulation",
      title: "Circulación",
      short: "Una bomba sin escalones cerrada sobre un caudal objetivo en L/h; la colmatación del filtro medida con una curva calibrada.",
      lead: "La bomba de circulación mueve el agua del acuario por el filtro externo y el calentador. El sistema no se limita a encenderla: mantiene el caudal que necesita el acuario y lee el estado del filtro por la potencia que cuesta ese caudal.",
      sections: [
        {
          title: "Lo que hace",
          points: [
            "Mantiene un caudal objetivo en L/h - una bomba PWM sin escalones que el nodo acelera y frena con suavidad",
            "Prealimentación desde la curva de calibración y luego una corrección integral lenta - el caudal se asienta sin sobrepasarse",
            "Colmatación = 1 - caudal / caudal calibrado a la misma potencia, para el recorrido actual del filtro",
            "Distingue una bomba atascada o un circuito bloqueado (sin caudal con potencia real) de la colmatación lenta",
            "Un salto brusco de la colmatación se lee como un cambio del recorrido del agua (una válvula girada), no como suciedad",
            "El caudal calibrado al 100 % se convierte en la ganancia del lazo y en la escala del indicador de caudal",
          ],
        },
        {
          title: "Equipo e instalación",
          points: [
            "Una bomba de circulación controlada por PWM en el circuito externo",
            "Un caudalímetro en RS-485 (Modbus RTU) en el circuito, consultado por el nodo Aquarium Control",
            "El sensor de presión de suministro en la entrada del cabezal del filtro",
            "Un acuario sin bomba es un perfil válido: la bomba y su contador faltan entonces en todas partes y nada los da por averiados",
          ],
        },
        {
          title: "Configuración",
          points: [
            "La potencia de la bomba al 100 % y su caudal nominal máximo (hasta que una calibración lo sustituya)",
            "El caudal objetivo; el umbral de \"sin caudal\" del que dependen los demás servicios",
            "Un horario - todo el día por defecto; los servicios que dependen del caudal: calefacción, UV, nutrición, CO2",
          ],
        },
        {
          title: "Calibración",
          text: [
            "La curva de caudal se calibra desde el panel: la bomba se detiene hasta que el caudal se calma, luego recorre 0 - 100 % en un tiempo fijado (3 minutos por defecto) y guarda los L/h de cada 1 % de potencia. Las lecturas se desplazan según la rampa de la bomba y el intervalo de actualización del sensor. Se guarda una curva para cada recorrido del filtro: el biofiltro solo y con el paquete de filtros opcional en línea. Una calibración interrumpida por un reinicio se cancela con un mensaje: su resultado sería erróneo.",
          ],
        },
        {
          title: "Mantenimiento y protección",
          points: [
            "La tendencia de la colmatación en 30 días predice cuándo habrá que limpiar el filtro - entra en la lista de mantenimiento",
            "Sin caudal se paran el calentador y el CO2; un nivel bajo puede parar la bomba",
            "Mensajes: caudal inalcanzable, sin calibrar, sin caudal al X % de potencia",
          ],
        },
      ],
    },
    {
      slug: "filtration",
      title: "Filtración",
      short: "Filtros internos como servicios, un circuito externo con un biofiltro y un paquete opcional que entra y sale.",
      lead: "Un acuario puede no tener ningún filtro, tener filtros internos con sus propias bombas, un circuito externo - o todo a la vez. El sistema conoce cada filtro, su volumen de material y su eficacia, y la simulación calcula su trabajo biológico.",
      sections: [
        {
          title: "Lo que hace",
          points: [
            "Hasta cuatro filtros en el perfil: internos (en el acuario, con su propia bomba) o externos (en el circuito de circulación)",
            "Un biofiltro externo permanente y cualquier filtro opcional - un paquete que entra en el circuito y sale junto",
            "Cada filtro interno es un servicio: encendido / apagado, su horario, sus servicios padre, una línea de relé en el nodo",
            "El biofiltro trabaja con el caudal que pasa por él - una bomba parada detiene la nitrificación, y el sistema lo sabe",
          ],
        },
        {
          title: "Equipo e instalación",
          points: [
            "Filtros internos en las líneas de relé del nodo (cinco en el nodo Aquarium Control)",
            "Un filtro de bote externo en el circuito; un filtro opcional (p. ej. de carbón o fino) tras una válvula de derivación",
            "La persona gira la válvula de derivación y marca el paquete \"en línea\" - desde entonces se usa la curva de caudal de ese recorrido",
          ],
        },
        {
          title: "Configuración",
          points: [
            "Para cada filtro: el tipo, el nombre, el volumen de material, la eficacia (baja / media / alta), permanente u opcional, interno o externo",
            "Los horarios de los filtros internos (todo el día por defecto) y si un nivel bajo los detiene",
          ],
        },
        {
          title: "Cómo se mide la colmatación",
          figure: {
            pic: "aq-filter-clogging",
            alt: "La misma potencia de bomba, 60 %: un filtro limpio deja pasar 1400 L/h, uno colmatado 980 L/h; en la pantalla entre ambos, la curva de la bomba y un punto un 30 % por debajo",
            caption: "La misma potencia, 60 %. El filtro limpio deja pasar 1400 L/h, el colmatado 980: un 30 % por debajo de la curva",
            layout: "full",
          },
          text: [
            "No hace falta un sensor de colmatación aparte, basta con un caudalímetro. El sistema conoce la curva de la bomba: cuántos litros por hora da a cada porcentaje de potencia con el filtro limpio. La suciedad frena el agua y, con la misma potencia, pasa menos caudal. El porcentaje que falta hasta la curva es lo que está colmatado el filtro.",
          ],
          parts: [
            {
              title: "De dónde sale la curva",
              points: [
                "La calibración se inicia desde el panel con el filtro limpio. La bomba sube poco a poco de 0 a 100 %, en 3 minutos por defecto, y el sistema registra el caudal.",
                "Cada recorrido del agua tiene su propia curva: solo el biofiltro, o el biofiltro junto con los filtros opcionales.",
                "Después la bomba trabaja como siempre: mantiene el caudal objetivo y añade algo de potencia a medida que el filtro se colmata. La colmatación se calcula todo el tiempo, sin parar nada.",
              ],
              link: { label: "Calibración del caudal", page: "calibration-flow" },
            },
            {
              title: "Qué no se confunde con la colmatación",
              points: [
                "La bomba funciona pero casi no se mueve agua: está atascada o el circuito está cerrado. Es un error, no una colmatación del 100 %.",
                "El valor cambia un 15 % o más en pocos minutos: alguien ha girado una válvula y el agua va por otro recorrido. La suciedad no se acumula tan rápido.",
              ],
            },
            {
              title: "Cuándo limpiar",
              points: [
                "Con los últimos 30 días desde la limpieza anterior, el sistema ve a qué ritmo crece la colmatación, y la lista de mantenimiento muestra los días que quedan.",
                "Si no se alcanza el caudal objetivo ni a plena potencia, aparece un aviso.",
              ],
              link: { label: "La lista de mantenimiento", page: "maintenance#the-maintenance-list" },
            },
            {
              title: "Un biofiltro del tamaño adecuado",
              text: [
                "Un biofiltro con volumen suficiente se estabiliza al cabo de un tiempo: las bacterias descomponen la materia orgánica tan rápido como llega, y a partir de ahí apenas se colmata. En la gráfica es una línea plana. Si la colmatación sigue creciendo mes tras mes, lo más probable es que el filtro sea pequeño para el acuario o que le llegue suciedad gruesa.",
              ],
              link: { label: "La calculadora del biofiltro", page: "filtration#the-biological-filter" },
            },
          ],
        },
        {
          title: "Mantenimiento",
          points: [
            "\"Filtro limpiado\" se registra con su fecha; después se puede recalibrar la curva de caudal",
            "La tendencia de la colmatación dice cuándo toca la próxima limpieza",
            "Los filtros aparecen en la escena del acuario - los rotores de los internos giran mientras funcionan",
          ],
        },
      ],
    },
    {
      slug: "heating",
      title: "Calefacción",
      short: "Un termostato con enclavamientos: nunca sin caudal, con nivel bajo o con un sensor averiado.",
      lead: "El calentador es el aparato que más daño puede hacer en un acuario. El sistema mantiene la temperatura en su banda y deja el calentador apagado siempre que calentar no sería seguro.",
      sections: [
        {
          title: "Lo que hace",
          points: [
            "Un termostato entre \"encender por debajo de\" y \"apagar por encima de\" - la banda en °C",
            "Apagado forzoso con un sensor de temperatura del agua averiado o con lectura vieja",
            "Opcionalmente apagado sin caudal (el agua no se lleva el calor) y con nivel bajo (el calentador puede quedar fuera del agua)",
            "El sobrecalentamiento - la temperatura un margen fijado por encima de la banda - para el calentador y da la alarma",
            "Un calentador sin sensor de temperatura se mantiene apagado con un aviso - nunca calienta a ciegas",
            "La temperatura de la sala también se mide y entra en la historia y las estadísticas",
          ],
        },
        {
          title: "Equipo e instalación",
          points: [
            "Un calentador en un relé del nodo Aquarium Control; una sonda de temperatura del agua; un sensor de temperatura de la sala",
            "En el circuito externo el calentador va detrás del filtro - de ahí el enclavamiento con el caudal",
          ],
        },
        {
          title: "Configuración y ajustes",
          points: [
            "La banda; la potencia del calentador (entra en las estadísticas de energía)",
            "Su horario (todo el día por defecto) y su servicio padre - la filtración",
            "Las celdas de seguridad: parar sin caudal, con nivel bajo, el margen de sobrecalentamiento",
          ],
        },
        {
          title: "Protección",
          points: [
            "Decide la matriz de seguridad, diga lo que diga el horario",
            "Un aviso cuando la temperatura se queda fuera de su banda más tiempo del fijado",
          ],
        },
      ],
    },
    {
      slug: "aeration",
      title: "Aireación y oxígeno",
      short: "Por horario o por el O2 disuelto; forzada en una emergencia de oxígeno, sean cuales sean los ajustes.",
      lead: "Un acuario plantado con CO2 necesita poca aireación de día y más de noche. El sistema airea por horario - o por el oxígeno realmente disuelto en el agua, cuando hay una sonda.",
      sections: [
        {
          title: "Lo que hace",
          points: [
            "Modo horario - ventanas a lo largo del día",
            "AUTO - por el O2 disuelto en %, con la sonda de un módulo Water Quality",
            "Una sonda de O2 averiada o con lectura vieja vuelve sola al horario",
            "El O2 por debajo del umbral de emergencia (70 % por defecto) enciende la aireación en cualquier modo, aunque esté apagada",
            "Demasiado poco O2 para el CO2 cierra la válvula de CO2 - primero la seguridad de los peces",
          ],
        },
        {
          title: "Equipo",
          points: [
            "Una bomba de aire en un relé del nodo base; su potencia para las estadísticas",
            "Una sonda de oxígeno (opcional) en el nodo Water Quality",
          ],
        },
        {
          title: "Zonas",
          text: ["Zonas de oxígeno acordadas para un acuario plantado: rojo por debajo del 50 %, amarillo 50 - 70 %, verde 70 - 110 %, amarillo 110 - 130 %, rojo por encima del 130 %."],
        },
      ],
    },
    {
      slug: "water-change",
      title: "Cambio de agua",
      short: "El agua nueva del día en dosis medidas, protegida contra falta de suministro, una válvula atascada y el desbordamiento; los cartuchos contados.",
      lead: "Los pequeños cambios de agua diarios mantienen la química estable - lo contrario de un gran cambio semanal. El sistema da al acuario cada día su parte de agua nueva en dosis iguales y mide cada litro.",
      sections: [
        {
          title: "Lo que hace",
          points: [
            "Un porcentaje diario del volumen del acuario en dosis iguales a horas fijas",
            "Una dosis es una concesión con tiempo de la válvula de agua nueva, medida por el contador y cerrada al completarse",
            "Protecciones: sin presión de suministro, sin avance del contador, tiempo de dosis agotado, desbordamiento, una válvula que fuga (el contador se mueve con la válvula cerrada)",
            "Tras un reinicio, una dosis en curso se cierra y se cuenta por el contador - nunca se continúa a ciegas",
            "Los cambios de hora se tienen en cuenta: una hora que se salta desplaza la dosis, una que se repite la ejecuta una vez",
          ],
        },
        {
          title: "Equipo e instalación",
          points: [
            "Una válvula de agua nueva (salida con tiempo), un contador de volumen, un sensor de presión de suministro",
            "Un interruptor de desbordamiento y uno de nivel bajo; el desbordamiento corta el agua nueva al instante",
            "Un filtro de agua nueva con hasta tres cartuchos",
          ],
        },
        {
          title: "Configuración",
          points: [
            "El volumen del acuario, el porcentaje diario, las horas de las dosis",
            "Los valores de las protecciones: el tiempo sin avance, el volumen de fuga y su ventana",
            "Los cartuchos: nombres y su capacidad en litros, introducida al cambiarlos",
          ],
        },
        {
          title: "Mantenimiento",
          points: [
            "Cada cartucho: los litros que pasaron desde el cambio, la parte que queda, los días restantes con el cambio diario",
            "Umbrales de aviso y de error por cartucho; \"cartucho cambiado\" pone uno a cero",
            "El plan de hoy y lo hecho - en la tarjeta del servicio",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/water/",
    },
    {
      slug: "co2",
      title: "CO2",
      short: "Por la bajada de pH desde la base de la mañana - solo en el fotoperiodo; la botella y las burbujas vigiladas.",
      lead: "El CO2 hace crecer un acuario plantado - y en exceso mata a los peces. El sistema lo dosifica según lo que muestra el agua, solo mientras las plantas pueden usarlo, y vigila toda la línea de CO2.",
      sections: [
        {
          title: "Modos de control",
          points: [
            "Bajada de pH (por defecto) - el objetivo es la base de la mañana menos 1,0; la base es el pH medio de los últimos 10 minutos antes de la ventana, una vez al día",
            "pH objetivo - con dos campos de histéresis",
            "CO2 en mg/L - un pH objetivo calculado con el último test de KH",
            "Horario - toda la ventana",
          ],
        },
        {
          title: "La ventana",
          text: [
            "Nunca a oscuras: la ventana es el fotoperiodo del plan real de la luminaria conectada, con márgenes antes y después - el CO2 empieza antes que la luz, para que esté ahí cuando empieza la fotosíntesis. Sin luminaria, un horario.",
          ],
        },
        {
          title: "Equipo e instalación",
          points: [
            "Un nodo CO2 Control: una sonda de pH con su temperatura, un manómetro, un contador de burbujas, una válvula de CO2",
            "Botellas de gas (la presión baja con lo que queda) o CO2 líquido (la presión de vapor se mantiene hasta que se acaba el líquido - el gas usado se cuenta por las burbujas)",
          ],
          cards: [
            {
              label: "La cámara de sondas",
              text: "Todas las sondas en una cámara de la línea principal: el agua a su alrededor está tranquila y ninguna cuelga en el acuario",
              page: "water-quality#the-probe-chamber",
              pic: "aq-probe-chamber",
            },
            {
              label: "El sistema de CO2",
              text: "Un reactor que disuelve el gas, expulsa solo los gases extraños y no pierde nada durante el mantenimiento",
              page: "co2-system#the-co2-system-of-rasbora",
              pic: "co2-circulating-mode",
            },
            {
              label: "La estación generadora de CO2",
              text: "En las botellas hay gas, no líquido: la presión baja por igual con cada gramo, así que el manómetro siempre muestra cuánto queda",
              page: "co2-generator-station#the-storage",
              pic: "co2-station-scheme",
            },
          ],
        },
        {
          title: "Vigilancia de la línea",
          points: [
            "Válvula abierta y estable: burbujas fuera de su banda - \"ajuste el regulador\"",
            "Válvula cerrada: cualquier burbuja - la válvula fuga",
            "La tendencia de la presión - los días restantes; una recarga reconocida por el salto de presión",
            "La presión y las burbujas de cada día se guardan 60 días",
          ],
        },
        {
          title: "Protección",
          points: [
            "El pH por debajo de su mínimo o el O2 por debajo del suyo cierran la válvula - un error",
            "Opcional: sin caudal, nivel bajo",
            "Una sonda de pH averiada - el horario; sin base todavía - el horario hasta la próxima ventana",
            "La válvula es una concesión de 60 segundos renovada mientras hace falta - un controlador perdido la cierra",
            "Mientras se calibra la sonda de pH, la válvula sigue cerrada",
          ],
        },
      ],
    },
    {
      slug: "fertilizers",
      title: "Abonos",
      short: "Cinco canales dosificados antes de la fotosíntesis; botellas en ml, la dosis comprobada con el nivel, dos asistentes de calibración.",
      lead: "Los abonos funcionan cuando están en el agua al encenderse la luz. El sistema dosifica cada canal una vez al día antes de la luz, sabe cuánto hay en cada botella y demuestra cada dosis con el nivel.",
      sections: [
        {
          title: "Lo que hace",
          points: [
            "Cinco canales con nombre del usuario (N, P, K, Fe, Micro), cada uno con su norma diaria en ml",
            "Una dosis por canal al día: a una hora fija o un número fijo de minutos antes de que se encienda la luz",
            "Los canales funcionan uno tras otro con una pausa; una hora perdida se recupera en 2 horas",
            "Cada dosis es una ventana con tiempo de la bomba - el nodo la termina solo",
            "La corriente de la bomba debe quedarse en su banda mientras funciona - una marcha en seco o un atasco se notan al momento",
          ],
        },
        {
          title: "Las botellas y la comprobación diaria",
          points: [
            "Los niveles de las botellas leídos en ml con la tabla de calibración de cada una; un aviso de reserva; los días restantes según la norma",
            "Una vez al día, antes de la dosis, la bajada del nivel desde la última recarga se compara con los ml dispensados",
            "Más del 5 % - un aviso, más del 10 % - un error: una manguera obstruida o una línea que fuga se encuentra en un día",
            "Una recarga se reconoce por la subida del nivel",
          ],
        },
        {
          title: "Calibración",
          figure: {
            pic: "aq-fert-calibration",
            alt: "La calibración en cuatro pasos: una botella vacía, agua en porciones medidas, la bomba saca el agua, una botella con abono",
            caption: "Botella vacía - agua en porciones medidas - la bomba la saca hasta el fondo - el abono está dentro y el sistema trabaja",
            layout: "full",
          },
          text: [
            "Para dosificar con precisión, el sistema tiene que saber dos cosas: cuánto líquido hay en cada botella y cuánto da cada bomba por segundo. Las mide él mismo, con agua corriente.",
          ],
          parts: [
            {
              title: "Lo que no hace falta",
              points: [
                "Equipo adicional: basta un vaso medidor",
                "Tocar la mecánica: las bombas, los tubos y los sensores se quedan en su sitio, no se desconecta nada",
                "Parar el acuario: la circulación, la filtración y los demás servicios siguen; solo espera la dosificación",
                "Conocimientos especiales: la interfaz guía cada paso y el asistente de IA responde a las preguntas",
              ],
            },
            {
              title: "Cómo se hace",
              steps: [
                "Vacíe una botella - una, varias o todas a la vez - e inicie la calibración. El sistema recuerda el nivel vacío.",
                "Vierta una porción medida de agua corriente y pulse el botón. El sistema espera a que el nivel se calme y guarda el punto.",
                "Repita hasta llenar la botella y termine: el sensor de nivel queda calibrado.",
                "Inicie la calibración de la bomba. La botella ya está llena, no hay nada que preparar.",
                "La bomba saca el agua por porciones hasta que el sensor indica que la botella está vacía. El volumen dividido por el tiempo de marcha es el caudal de la bomba.",
                "Eche el abono: el sistema vuelve al trabajo normal.",
              ],
            },
            {
              title: "Qué porción elegir",
              text: [
                "El número de rellenos es el volumen de la botella dividido por la porción. Con una botella de 2 l y porciones de 100-200 ml salen 10-20 rellenos, y suele bastar. Cuantos más puntos, mejor conoce el sistema la forma de la botella.",
              ],
              points: [
                "La porción debe caber un número entero de veces en la botella",
                "Una porción demasiado pequeña no ayuda: el sensor tiene que notar que el nivel ha subido",
                "El agua de las botellas acaba en el acuario: cinco botellas de 2 l son 10 l. Use agua que sirva para un cambio",
              ],
            },
          ],
          links: [{ label: "Niveles de las botellas: la calibración en la interfaz", page: "calibration-bottles" }],
        },
        {
          title: "Equipo",
          points: [
            "Un nodo Nutrient Dosing: cinco bombas peristálticas con medida de corriente, cinco sensores de nivel de las botellas",
            "Un nivel bajo en el acuario puede detener la dosificación",
          ],
        },
      ],
    },
    {
      slug: "water-quality",
      title: "Sondas y calidad del agua",
      short: "pH, O2, conductividad/TDS, NO3, NH4 en zonas; calibración paso a paso con soluciones de referencia; pruebas manuales comparadas con las sondas.",
      lead: "Cada decisión del sistema se apoya en sus sondas - por eso las sondas se comprueban con tanto cuidado como el agua. La calibración es un procedimiento guiado, y cada prueba manual se compara con la sonda que comprueba.",
      sections: [
        {
          title: "Lo que se mide",
          points: [
            "pH (con su temperatura), O2 disuelto en % y mg/L, conductividad con TDS (conductividad x 0,64), NO3, NH4, temperaturas del agua y de la sala",
            "Cada sonda opcional; cada valor con sus zonas verde / amarilla / roja, y un objetivo donde se controla",
            "Una sonda averiada es un error; una lectura vieja se descarta y el control pasa a su reserva",
          ],
        },
        {
          title: "Calibración de las sondas",
          text: [
            "Un asistente paso a paso: cada solución de referencia por turno - pH 7,00 / 4,01, conductividad 1413 µS/cm, NO3 10 / 100 mg/L, NH4 1 / 10 mg/L, O2 100 % al aire. La lectura en vivo se consulta cada 2 segundos y es \"estable\" cuando cinco lecturas se mantienen dentro de la tolerancia; la persona registra el punto. El resumen da el desplazamiento y, con dos puntos, la pendiente.",
            "Mientras una sonda está en una solución, los procesos no la usan: el CO2 mantiene su válvula cerrada, la calidad del agua no publica ningún valor, no se dan alarmas de zona. Cancelar o Guardar devuelven la sonda.",
          ],
        },
        {
          title: "Pruebas manuales",
          points: [
            "KH, pH, NO3, NH4 y otras registradas con su fecha y su autor",
            "Una prueba de menos de 6 horas que difiere de la sonda más allá de una tolerancia - \"Calibre: el pH marca X, la prueba Y\"",
            "Recordatorios: pruebas manuales pendientes, calibración de sondas pendiente, según sus intervalos",
            "El KH de la última prueba convierte un objetivo de CO2 en mg/L en un pH objetivo",
          ],
        },
        {
          title: "En manos de la IA",
          text: ["El test permanente en la foto de la cámara es una lectura independiente del CO2 - el concepto: la IA vigila con él la calibración de la sonda de pH."],
        },
      ],
      docs: "/docs/modules/aquarium/water/",
    },
    {
      slug: "uv",
      title: "Esterilizador UV",
      short: "Por horario, con las horas de la lámpara contadas y el cambio recordado; apagado sin caudal.",
      lead: "Un esterilizador UV limpia el agua de esporas de algas y bacterias libres - si su lámpara aún funciona. El sistema lo hace funcionar por horario y cuenta cada hora de la lámpara.",
      sections: [
        {
          title: "Lo que hace",
          points: [
            "Funciona según su horario; su servicio padre es la filtración - sin caudal, no hay UV",
            "Cuenta las horas de la lámpara; un recordatorio de cambio según su vida útil",
            "Una lámpara que nunca se cambió en el sistema está \"sin configurar\" - la lista de mantenimiento pide introducir su vida útil",
            "Un tratamiento es una operación manual de un especialista - se registra, no se programa",
          ],
        },
        {
          title: "Equipo",
          points: ["Un esterilizador UV en un relé del nodo base, en el circuito de circulación; su potencia para las estadísticas"],
        },
      ],
    },
    {
      slug: "light",
      title: "Luz",
      short: "La luz del día fijada en Wh y mantenida exacta - espectro, curvas, estaciones, programas, la potencia de cada canal medida.",
      lead: "El módulo de luz convierte la luz de un efecto secundario de los ajustes en una entrada controlada: la energía del día es el objetivo y todo lo demás se calcula a partir de ella.",
      sections: [
        {
          title: "Lo que hace",
          points: [
            "El objetivo son Wh al día; una tabla por minuto y por canal mantiene el espectro y la forma de la curva y acierta exactamente los Wh del día",
            "Cuando la luminaria no da el objetivo, el panel muestra la diferencia en vez de ocultarla",
            "Transiciones suaves en cada cambio; la prueba rápida reproduce el día en minutos",
          ],
        },
        {
          title: "Ajustes",
          points: [
            "Plantillas de espectro - la parte de cada canal",
            "Curvas del día - la forma del día",
            "Perfiles de semana, mes y año y programas - las estaciones",
            "Cada luminaria tiene su propia biblioteca - un acuario es un sistema aislado",
          ],
        },
        {
          title: "Equipo y conexión",
          gallery: { caption: "Prototipo", pics: [{ pic: "light-node-prototype-1", alt: "El prototipo del nodo de luz (1)" }, { pic: "light-node-prototype-2", alt: "El prototipo del nodo de luz (2)" }, { pic: "light-node-prototype-3", alt: "El prototipo del nodo de luz (3)" }] },
          points: [
            "Un nodo Light Control: ocho canales principales, cada uno con un driver de potencia y un sensor de potencia (los vatios ordenados y los medidos), cuatro canales de regulación externos",
            "Un nodo de panel: una pantalla, tres botones (automático, una pulsación manual corta y una larga), un zumbador",
            "El nodo está pensado para mantener los vatios de cada canal sean cuales sean los LED (potencia constante con realimentación) - la cifra es física, no una estimación",
          ],
        },
        {
          title: "Protección",
          text: [
            "La luz tiene cuatro niveles de protección. Los dos primeros funcionan en el propio nodo y no dependen ni del servidor ni de la red.",
          ],
          parts: [
            {
              title: "1. El límite de potencia del canal",
              text: [
                "La potencia máxima de cada canal se fija en la interfaz y se guarda en la memoria del nodo, incluso sin corriente. Llegue la orden que llegue, el nodo no supera el límite y avisa de que el canal está limitado. Un canal sin límite no se enciende.",
              ],
              link: { label: "Dónde se fija el límite del canal", page: "light-setup#2-the-channels-in-the-system" },
            },
            {
              title: "2. Control constante en el nodo",
              text: [
                "La misma realimentación que mantiene los vatios fijados vigila también las averías. El nodo mide la corriente de cada canal más de diez veces por segundo.",
              ],
              points: [
                "La potencia supera el límite: el nodo la baja al momento y, si no basta, apaga el canal",
                "Una tira de LED cortada o un sensor que no responde: el canal se apaga",
                "El canal está apagado, pero pasa corriente: el nodo avisa de un driver averiado",
                "Un canal apagado por una avería no vuelve solo hasta que se borra el error o se reinicia el nodo",
              ],
              link: { label: "El nodo, los drivers y los sensores de potencia", page: "light#equipment-and-connection" },
            },
            {
              title: "3. La conexión del nodo con el sistema",
              text: [
                "Cada segundo el nodo confirma que funciona. Si calla unos segundos, el sistema avisa de que el nodo no responde. Si se cuelga el programa del propio nodo, un temporizador de vigilancia lo reinicia; durante el reinicio la luz está apagada.",
                "Si falta el sistema pero el nodo funciona, el nodo mantiene la última potencia fijada, y los dos primeros niveles de protección siguen activos.",
              ],
              link: { label: "Cómo avisa el sistema de una avería", page: "safety#signaling" },
            },
            {
              title: "4. La comprobación en el sistema",
              text: [
                "El proceso de luz compara los vatios medidos con los fijados. Si a un canal le falta más que la tolerancia y durante más del tiempo fijado, aparece un error con las dos cifras. Así se ve una tira de LED averiada, un driver defectuoso o un mal contacto.",
              ],
              link: { label: "Niveles de los mensajes", page: "safety#message-levels" },
            },
          ],
        },
      ],
      docs: "/docs/modules/aquarium/light/",
    },
    {
      slug: "safety",
      title: "Seguridad y señalización",
      short: "Una matriz de reglas - cada condición frente a cada servicio; LED y zumbadores, niveles de mensaje, horas de silencio.",
      lead: "La seguridad no está repartida por los módulos: un solo evaluador decide qué hace cada condición medida con cada servicio - y cada módulo sigue su veredicto, sea cual sea su horario.",
      sections: [
        {
          title: "La matriz de seguridad",
          points: [
            "Condiciones: nivel bajo, desbordamiento, sin caudal, O2 críticamente bajo, O2 bajo para el CO2, pH demasiado bajo, sobrecalentamiento, un sensor de temperatura averiado",
            "Frente a cada servicio presente: parar, forzar encendido o alarma - una celda por pareja",
            "Filas solo para las condiciones que miden los dispositivos del acuario, columnas solo para sus servicios",
            "Los umbrales son los ajustes reales que leen los procesos; las celdas integradas están bloqueadas",
          ],
        },
        {
          title: "Dependencias entre servicios",
          points: [
            "Cada servicio tiene padres: la calefacción, el UV y la nutrición dependen de la filtración; el CO2, de la filtración y de la luz",
            "Un padre apagado bloquea a sus dependientes; un padre parado los detiene",
            "Un conflicto de horarios - un servicio programado cuando su padre no lo está - se marca en los ajustes",
          ],
        },
        {
          title: "Señalización",
          points: [
            "Los LED de estado de los nodos muestran el peor estado; los zumbadores suenan para los grupos de mensajes elegidos",
            "Niveles de mensaje por servicio - cómo suena un aviso o un error: silencio, continuo, N pitidos cada S segundos",
            "Horas de silencio: los avisos callan, los errores suenan a partir de un nivel fijado",
            "Sin el controlador, los nodos vuelven a su propio LED de alarma",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/maintenance/",
    },
    {
      slug: "maintenance",
      title: "Mantenimiento y servicio",
      short: "La lista de mantenimiento con los días restantes, periodos de mantenimiento, historia, fotos, copias de seguridad.",
      lead: "El sistema dice al propietario qué necesita manos y cuándo - y hace que el propio trabajo sea seguro: un periodo de mantenimiento apaga lo que el trabajo exige y al final lo devuelve todo a su sitio.",
      sections: [
        {
          title: "La lista de mantenimiento",
          points: [
            "Calculada en el servidor a partir de los mismos datos que dibuja el panel: limpiezas, cambios, recargas, calibraciones, pruebas manuales",
            "Cada elemento en su zona: rojo - un error o un suministro agotado; amarillo - pronto; con los días restantes",
            "Los consumibles nuevos nunca configurados en el sistema van primero - \"introduzca su capacidad\"",
          ],
        },
        {
          title: "Periodo de mantenimiento",
          points: [
            "Guardar el estado normal - qué servicios están encendidos, sus modos AUTO, la luz, los dispositivos apagados",
            "Iniciar un periodo - la cuenta atrás; durante él solo llegan los mensajes críticos (desbordamiento, oxígeno, pH, sobrecalentamiento)",
            "Al final - o con Parar - el estado normal vuelve solo y queda registrado",
          ],
        },
        {
          title: "Herramientas de servicio",
          points: [
            "Las tarjetas de servicio: el estado, el valor, el horario y los ajustes de cada servicio de un vistazo",
            "Dispositivos encendidos y apagados uno a uno - apagados físicamente",
            "El perfil: el acuario, los peces y las plantas, los filtros, el equipo, el CO2, los nutrientes, la ubicación, el responsable",
            "La historia de cada valor, las estadísticas con el consumo de energía, el registro de cambios",
            "Una galería de fotos con el análisis de la IA; copias de seguridad de toda la configuración - guardar, descargar, aplicar a otro acuario",
          ],
        },
      ],
      docs: "/docs/modules/aquarium/maintenance/",
    },
  ],

  partners: {
    seoTitle: "Para fabricantes de equipos de acuario",
    description: "Para fabricantes de luminarias, bombas, dosificadores y controladores de acuario: una función nueva en su dispositivo, control común, una gama modular, IA.",
    eyebrow: "Para fabricantes de equipos",
    line: "¿Fabrica bombas, luminarias, sistemas de CO2 o controladores? Así encaja su equipo en este sistema",
    lineLink: "Para fabricantes de equipos",
  },
};
