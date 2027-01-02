import type { AqDirection } from "./types";

// Circulation, water change, safety and UV - each page whole in one place (2027-01-02); the facts - rasbora-aquarium's
// control.ts, services.ts, safety.ts. The sections' pictures - pictures.ts.
export const servicesEs: Record<"circulation" | "water-change" | "safety" | "uv", AqDirection> = {
  "circulation": {
    slug: "circulation",
    title: "Circulación",
    short: "La bomba mantiene el caudal fijado, y su potencia muestra cuánto se ha ensuciado el filtro.",
    lead: "La bomba lleva el agua por el filtro y el calentador y la devuelve al acuario. Usted fija el caudal en litros por hora y el sistema lo mantiene. Por el esfuerzo que cuesta, ve si el filtro se está obstruyendo.",
    sections: [
      {
        title: "Mantiene el caudal, no la potencia",
        text: [
          "El filtro se va obstruyendo y la misma potencia mueve cada vez menos agua. Por eso el sistema vigila el propio caudal: si baja, da más fuerza a la bomba; si sube, menos.",
        ],
        points: [
          "La bomba acelera y frena con suavidad: de eso se encarga el nodo",
          "El sistema toma primero la potencia de la curva calibrada y luego la corrige poco a poco. Así el caudal no da saltos",
          "¿Su acuario no tiene bomba? También está bien: entonces tampoco aparece en la pantalla y nada la da por averiada",
        ],
      },
      {
        title: "Suciedad, una llave o una avería: lo dice el caudal",
        text: [
          "El sistema compara el caudal con el que daba la misma potencia con el filtro limpio. La diferencia es la obstrucción.",
        ],
        points: [
          "El caudal baja durante semanas: se acumula suciedad en el filtro. La tendencia de los últimos 30 días muestra cuándo limpiarlo, y la fecha está en la lista de mantenimiento",
          "El caudal cambió en unos minutos: alguien giró una llave o conectó un filtro adicional. No es suciedad, y el sistema no la cuenta como tal",
          "La bomba funciona y no hay caudal: está atascada o el circuito está cerrado. El sistema lo dice enseguida",
        ],
      },
      {
        title: "Sin caudal se paran el calentador y el CO2",
        text: [
          "En agua quieta, el calentador recalienta su propia carcasa y el CO2 sigue siendo gas. Por eso, sin caudal, ambos se apagan, diga lo que diga el horario.",
        ],
        points: [
          "El UV y los abonos también esperan hasta que el agua vuelva a moverse",
          "Si hay poca agua en el acuario, se para también la bomba para no trabajar en seco",
          "El umbral de «sin caudal» lo fija usted. Al principio son 100 L/h",
          "El sistema avisa si el caudal fijado es inalcanzable, si falta la curva o si el agua está parada",
        ],
        links: [{ label: "Todas las reglas de seguridad", page: "safety" }],
      },
      {
        title: "Calibración en tres minutos",
        text: [
          "La bomba se para, espera a que el agua se calme y pasa de cero a plena potencia. El sistema recuerda qué caudal da cada tanto por ciento.",
          "¿Hay filtros adicionales? Tendrán su propia curva. Si el sistema se reinicia a mitad, cancela la calibración y se lo dice: media curva lo confundiría.",
        ],
      },
      {
        title: "Cómo elegir la bomba",
        points: [
          "Elija una bomba de corriente continua con control PWM: solo su velocidad se puede cambiar gradualmente. Una de corriente alterna también sirve, pero solo sabe «encendida» y «apagada».",
          "Póngala después de los filtros que la protegen y antes del filtro ascendente, el calentador y el reactor, cuya resistencia debe vencer.",
          "Mire la altura de impulsión, no el número más grande de la caja. Ese caudal lo da la bomba sin ningún tubo; en un circuito real queda solo una parte. Cuánta, lo muestra la calibración.",
        ],
        calc: "pump",
      },
      {
        title: "Qué sensor de caudal elegir",
        text: [
          "El sensor 13 va justo después de la bomba. Hay dos tipos.",
        ],
        points: [
          "De paletas: barato, pero la suciedad va frenando la rueda y hay que limpiarla",
          "Por ultrasonidos: no hay nada dentro del agua, así que tampoco hay nada que mantener",
        ],
      },
      {
        title: "Qué conectar y qué ajustar",
        partsGrid: "plain",
        parts: [
          { title: "Equipo", points: ["Una bomba de circulación con control PWM", "Un caudalímetro en RS-485 (Modbus RTU), que lee el nodo Aquarium Control", "Un sensor de presión a la entrada del filtro"] },
          { title: "Ajustes", points: ["El caudal que se debe mantener y el umbral de «sin caudal»", "La potencia de la bomba y su caudal máximo según la ficha, hasta que haya calibración", "El horario. Al principio la bomba funciona las 24 horas"] },
        ],
      },
      {
        title: "En la pantalla",
        text: [
          "Service -> Control, tarjeta Filtration: el caudal actual y el motivo si el servicio está esperando. Si falta la curva, la tarjeta le recuerda que calibre.",
        ],
        shot: { name: "aq-service-control", caption: "Service - Control: una tarjeta por servicio con su valor, su estado y sus interruptores" },
      },
    ],
  },
  "water-change": {
    slug: "water-change",
    title: "Cambio de agua",
    short: "Un poco de agua nueva cada día, medida al litro. Si algo va mal, la válvula se cierra.",
    lead: "El sistema cambia él solo una parte del agua cada día: en dosis pequeñas, a horas fijas y con contador. Sin cubos y sin perder el fin de semana. Y si algo va mal, el agua se corta.",
    docs: "/docs/modules/aquarium/water/",
    sections: [
      {
        title: "Un poco cada día, no mucho una vez por semana",
        text: [
          "Tras un cambio grande el agua es distinta de golpe, y peces y plantas tienen que adaptarse otra vez. Tras uno pequeño apenas hay diferencia.",
        ],
        points: [
          "Usted fija la parte del volumen al día y las horas. Por ejemplo, el 10 % de 800 L son cuatro dosis de 20 L",
          "El sistema propone al principio las 02:00, 08:00, 14:00 y 20:00",
          "El cambio de hora no molesta: ninguna dosis se pierde ni se repite",
        ],
      },
      {
        title: "El contador mide cada dosis",
        text: [
          "La válvula se abre y se cierra en cuanto el contador ha contado los litros necesarios.",
        ],
        points: [
          "La válvula tiene permiso para estar abierta solo un tiempo. Si se pierde la conexión con el controlador, el nodo la cierra él mismo",
          "¿El sistema se reinició en mitad de una dosis? Cierra la válvula y anota cuánta agua ha entrado. Nunca rellena a ciegas",
          "La tarjeta del servicio muestra cuánta agua se ha cambiado hoy y cuánta falta",
        ],
      },
      {
        title: "Qué corta el agua",
        text: [
          "Lo peor que puede hacer un cambio de agua es inundar el suelo. Por eso varias comprobaciones vigilan cada dosis.",
        ],
        partsGrid: "plain",
        parts: [
          { title: "Poca presión", text: ["La presión de la red está por debajo de 1 bar: la dosis se omite."] },
          { title: "El contador no se mueve", text: ["La válvula está abierta y en 20 segundos el contador no ha avanzado: no hay agua y la dosis se detiene."] },
          { title: "Demasiado tiempo", text: ["La dosis dura el doble de lo previsto: la válvula se cierra."] },
          { title: "Demasiada agua", text: ["El sensor de arriba está mojado: el agua nueva se corta al momento. Esta regla no se puede desactivar."] },
          { title: "Falta agua", text: ["El nivel está bajo: quizá hay una fuga. El sistema no rellena a ciegas."] },
          { title: "La válvula deja pasar agua", text: ["Está cerrada, pero en 10 minutos ha pasado más de medio litro: recibe un mensaje de error."] },
        ],
        links: [{ label: "Seguridad y señalización", page: "safety" }],
      },
      {
        title: "El agua nueva en el esquema",
        figure: { pic: "water-receive", alt: "El esquema del agua nueva: la entrada de la red, la llave de paso, el contador, tres filtros, la válvula manual y la automática, el sensor de caudal y la antirretorno", caption: "Agua nueva: de la red al circuito", layout: "full", legend: [16, 17, 22, 18, 19, 20, 21, 23] },
        points: [
          "La llave 19 es manual: con ella se llena un acuario vacío o se cambia el agua a mano.",
          "La válvula 20 es automática: la abre el sistema.",
          "El sensor de caudal 21 cuenta los litros, esté abierta la que esté.",
          "El contador 22 es opcional: comprueba el sensor 21 y muestra el consumo total.",
          "La válvula antirretorno 23 impide que el agua del acuario pase a la red cuando allí baja la presión.",
          "El agua nueva entra después del biofiltro, porque el frío y el cloro dañan sus bacterias, y antes del calentador, que la templa.",
          "Además hacen falta un sensor de presión y dos de nivel: desbordamiento y poca agua.",
        ],
      },
      {
        title: "De dónde sale el agua nueva",
        text: [
          "Hay cuatro formas habituales y una quinta, la que elegimos: los filtros de cartucho. De ellos trata el apartado siguiente.",
        ],
        partsGrid: "plain",
        parts: [
          { title: "Directa del grifo", text: ["Lo más barato. Pero el cloro y la cloramina también llegan al acuario."] },
          { title: "Preparada de antemano", text: ["Reposada o mezclada. Control total, pero es lo que más trabajo y espacio pide."] },
          { title: "Ósmosis inversa", text: ["La más pura. Hay que devolverle las sales, parte del agua va al desagüe y la membrana necesita cuidados."] },
          { title: "Descalcificador", text: ["Quita la dureza. Su resina se regenera con sal."] },
        ],
      },
      {
        title: "Tres cartuchos, cada uno con sus litros",
        text: [
          "Un cartucho de malla, uno plisado y uno de carbón quitan suciedad, óxido, cloro y mal sabor. El agua no es perfecta, pero sí mucho mejor que la del grifo, y casi no da trabajo.",
        ],
        points: [
          "El sistema cuenta los litros que pasan por cada cartucho desde su cambio",
          "Usted ve qué parte queda y para cuántos días alcanza",
          "Si toca cambiar uno, llega un aviso. Cada cartucho tiene su propio umbral",
          "¿Ha cambiado uno? Pulse «cambiado» y la cuenta empieza de nuevo solo para ese",
        ],
      },
      {
        title: "Cloramina: el carbón normal no basta",
        text: [
          "Muchas compañías de agua usan cloramina en lugar de cloro: dura más en las tuberías. El carbón normal la elimina mal. El catalítico lo hace mejor si el agua pasa despacio.",
          "Es más sencillo un acondicionador de agua. El sensor 21 ya cuenta los litros y las bombas dosificadoras 28 están al lado: un canal libre lo añade según esos litros. Termina el cambio y la bomba da lo que esa agua necesita. ¿Añadió agua a mano? El contador también la midió.",
          "Una condición: una dosis muy pequeña es demasiado corta para la bomba y espera a que entre más agua. Diluya el acondicionador y se añadirá después de cada cambio.",
        ],
      },
      {
        title: "Ajustes",
        steps: [
          "Service -> Dosing -> Water exchange: qué porcentaje se cambia al día",
          "En el mismo lugar: la presión mínima de la red. Por debajo, la dosis se omite",
          "En el mismo lugar: el caudal habitual, L/min. Con él sabe el sistema cuánto debe durar una dosis",
          "Service -> Settings -> Schedules: las horas de las dosis",
          "Service -> Settings -> Parameters: cuándo avisar de los cartuchos",
        ],
        shot: { name: "aq-service-dosing", caption: "Service - Dosing: el cambio de agua y las dosis diarias de abono" },
      },
    ],
  },
  "safety": {
    slug: "safety",
    title: "Seguridad y señalización",
    short: "Una tabla de reglas para todos los servicios. Si algo va mal, lo peligroso se para y usted se entera.",
    lead: "Un sensor indica peligro y el sistema detiene lo que podría hacer daño y llama a una persona. Las reglas están en una sola tabla y ningún horario puede saltárselas.",
    docs: "/docs/modules/aquarium/maintenance/",
    sections: [
      {
        title: "Una tabla decide para todos los servicios",
        text: [
          "La fila dice qué ha pasado; la columna, el servicio. Donde se cruzan se ve qué hace el sistema.",
        ],
        matrix: {
          caption: "Qué hace cada regla",
          levels: ["no le afecta", "lo enciende a la fuerza o da la alarma", "lo detiene"],
          head: ["Filtración", "Calefacción", "Aireación", "Cambio de agua", "CO2", "Abonos", "UV"],
          rows: [
            { label: "Poca agua", cells: [2, 2, 0, 2, 2, 2, 2] },
            { label: "Desbordamiento", cells: [0, 0, 0, 2, 0, 0, 0] },
            { label: "Agua en el suelo", cells: [0, 0, 0, 2, 0, 0, 0] },
            { label: "Sin caudal", cells: [0, 2, 0, 0, 2, 0, 0] },
            { label: "O2 críticamente bajo", cells: [0, 0, 1, 0, 0, 0, 0] },
            { label: "O2 bajo para el CO2", cells: [0, 0, 0, 0, 2, 0, 0] },
            { label: "pH demasiado bajo", cells: [0, 0, 0, 0, 2, 0, 0] },
            { label: "Sobrecalentamiento", cells: [0, 1, 0, 0, 0, 0, 0] },
            { label: "Fallo del sensor de temperatura", cells: [0, 2, 0, 0, 0, 0, 0] },
          ],
          note: "La aireación se enciende a la fuerza: los peces tienen que respirar. El sobrecalentamiento da la alarma: quizá se ha pegado el relé del calentador o hace calor en la habitación.",
        },
        points: [
          "La tabla muestra solo lo que tiene su acuario: sin sonda de O2, tampoco están sus filas",
          "Los umbrales los cambia usted, y los procesos trabajan justo con ellos",
          "Una regla se puede desactivar para un servicio que no la necesita. Un calentador sumergido, por ejemplo, no necesita caudal",
          "Las reglas más importantes no se pueden desactivar: agua en el suelo, desbordamiento, falta de O2, pH bajo, sobrecalentamiento y fallo del sensor de temperatura",
        ],
      },
      {
        title: "Un servicio espera a aquel del que depende",
        text: [
          "La calefacción, el UV y los abonos necesitan la filtración: el agua tiene que moverse. El CO2 necesita además la luz.",
        ],
        points: [
          "La filtración está apagada: todo lo que depende de ella queda bloqueado",
          "Está encendida, pero ahora el agua está parada: los demás esperan y luego siguen solos",
          "¿Los horarios no encajan? Los ajustes lo señalan: un servicio está previsto para una hora en la que no trabaja aquel del que depende",
        ],
      },
      {
        title: "Agua donde no debe estar",
        text: [
          "El agua puede llegar al suelo por dos caminos, y cada uno necesita su propio sensor.",
        ],
        points: [
          "El sensor de nivel 24 está en el acuario. Si el agua ha subido, el desagüe está obstruido. El agua nueva se corta al momento",
          "El sensor de fugas 25 está en el punto más bajo, bajo el mueble. Nota lo que el primero no ve: una unión que gotea, un filtro agrietado, una manguera suelta",
          "Agua en el suelo: el agua fresca se corta al instante y usted recibe la alarma. Esto no se puede desactivar",
          "La bomba también se detiene si usted lo decide. Un filtro externo pierde agua mientras ella funciona, pero sin corriente sus bacterias mueren en pocas horas: por eso elige usted",
        ],
      },
      {
        title: "El agua y el enchufe no se encuentran",
        text: [
          "El agua baja por el cable. Si el cable va del acuario directo al enchufe, llegará hasta allí.",
        ],
        points: [
          "Haga un bucle de goteo: deje que el cable cuelgue por debajo del enchufe. Las gotas caerán desde el punto más bajo",
          "Instale un diferencial: corta la corriente cuando esta va por donde no debe",
          "Las fuentes de alimentación y las placas, más altas que los tubos y los filtros",
          "Apague los aparatos antes de meter las manos en el agua",
        ],
        links: [{ label: "Las reglas de la disposición", page: "system#the-rules-behind-the-layout" }],
      },
      {
        title: "Se va la luz y las válvulas se cierran solas",
        text: [
          "Un muelle mantiene cerradas las válvulas del agua nueva y del CO2. Para abrirlas hace falta corriente. Sin ella, el acuario no se desborda ni se intoxican los peces.",
        ],
        points: [
          "Vuelve la luz y los servicios siguen desde el estado guardado. Una dosis de agua interrumpida se cierra y se anota, pero nunca se completa a ciegas",
          "Un SAI pequeño para el controlador y los nodos conserva el historial y las alarmas",
          "La bomba y el calentador necesitan uno mayor. Calcule cuántas horas debe aguantar el acuario",
        ],
      },
      {
        title: "Quién se entera y cómo",
        text: [
          "Los LED de los nodos muestran el peor estado. El zumbador suena para los grupos de mensajes que usted ha elegido.",
        ],
        points: [
          "Para cada valor y cada regla se elige un nivel: silencio, sonido continuo o unos pitidos cada cierto tiempo",
          "En las horas de silencio los avisos callan y los errores suenan a partir del nivel fijado",
          "Si las notificaciones están configuradas, el mensaje llega también al teléfono",
          "Un nodo que ha perdido el controlador enciende él mismo su LED de alarma",
        ],
      },
      {
        title: "En la pantalla",
        text: [
          "Service -> System: la tabla de reglas con sus umbrales. Service -> Settings -> Messages: con qué fuerza se avisa de cada valor y de cada regla.",
        ],
        shot: { name: "aq-service-system", caption: "Service - System - Safety: qué ha pasado, el umbral y la acción para cada servicio" },
        shots: [{ name: "aq-settings-messages", caption: "Service - Settings - Messages: el nivel de aviso y de error de cada valor y cada regla" }],
      },
    ],
  },
  "uv": {
    slug: "uv",
    title: "Esterilizador UV",
    short: "Elimina el agua verde y las bacterias. Funciona por horario y las horas de la lámpara se cuentan.",
    lead: "La luz ultravioleta destruye las algas y bacterias que flotan en el agua. El sistema enciende la lámpara según el horario, no la deja brillar en agua parada y le recuerda cuándo cambiarla.",
    sections: [
      {
        title: "La lámpara limpia el agua que pasa junto a ella",
        text: [
          "El agua corre a lo largo de la lámpara y la luz ultravioleta daña las células de algas y bacterias. Los restos los recoge el biofiltro.",
        ],
        points: [
          "Ayuda contra el agua verde y una explosión de bacterias",
          "No toca las algas del cristal ni de las hojas: nunca pasan por la lámpara",
          "Si el agua va demasiado rápido, no recibe su dosis. El caudal máximo de su modelo lo indica el fabricante",
        ],
      },
      {
        title: "En un acuario plantado está casi siempre apagado",
        text: [
          "Las plantas necesitan hierro, y la luz ultravioleta destruye las sustancias que lo mantienen en el agua (EDTA y, en menor medida, DTPA). El hierro precipita y las plantas ya no pueden tomarlo.",
          "Una lámpara encendida todo el día destruye el abono. Enciéndala, pues, con un motivo: el agua se ha puesto verde o ha habido una explosión de bacterias. O un rato, como prevención.",
        ],
        links: [{ label: "Abonos", page: "fertilizers" }],
      },
      {
        title: "Las horas de la lámpara se cuentan",
        text: [
          "Una lámpara vieja todavía brilla, pero actúa menos. A simple vista no se nota, por eso el sistema cuenta las horas.",
        ],
        points: [
          "La vida útil la introduce usted; está en la caja de la lámpara. El sistema empieza con 9000 horas",
          "Si queda menos del 5 %, llega un recordatorio. La lista de mantenimiento muestra para cuántos días alcanza",
          "Un sistema nuevo aún no conoce su lámpara y le pide que la cambie e introduzca su vida útil",
        ],
        links: [{ label: "Mantenimiento", page: "maintenance" }],
      },
      {
        title: "Dónde está y cuándo trabaja",
        text: [
          "El esterilizador 10 está en el circuito, antes del biofiltro 11, en un relé del nodo base. Su horario es una fila en Service -> Settings -> Schedules.",
        ],
        points: [
          "Al principio son dos horas al día, de 12:00 a 14:00",
          "Si el agua está parada o hay poca, la lámpara no se enciende",
          "Para tratar a los peces, un especialista lo enciende a mano: el sistema no tiene un modo aparte",
          "La potencia de la lámpara cuenta en la estadística de consumo",
        ],
        shot: { name: "aq-settings-schedules", caption: "Service - Settings - Schedules: el UV entre los demás servicios" },
      },
    ],
  },
};
