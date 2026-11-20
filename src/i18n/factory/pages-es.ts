// The Factory section's pages - Spanish (2026-11-20).
import type { FactoryContent } from "./types";

export const pages: FactoryContent = {
  overview: {
    title: "Fábrica: un taller de metal con línea de anodizado",
    description:
      "Un pequeño taller de metal que Nexus Edge gestiona de la barra al palé: sierra, CNC, una línea de anodizado con carro automático, química y aguas residuales, horno, control. En vivo en la demo, con la economía de su automatización.",
    eyebrow: "Soluciones",
    lead: "Un pequeño taller fabrica piezas de aluminio de la barra al palé. Corta las piezas en bruto, las mecaniza en CNC, las anodiza en una línea con carro automático, las seca, comprueba la capa y las embala. La línea trabaja día y noche y el CNC en dos turnos: más de mil piezas al día. Nexus Edge gestiona todo el taller, y la demo lo muestra en vivo.",
    toc: { route: "El taller", live: "En vivo", pages: "Automatización y economía", people: "Personas" },
    route: {
      eyebrow: "El taller",
      title: "Siete zonas y el recorrido de una pieza",
      lead: "Una pieza pasa por las cinco primeras zonas en este orden; las otras dos mantienen la línea en marcha.",
      zones: [
        { title: "Piezas en bruto y sierra", text: "El almacén de barras, con la aleación, la medida y los metros que quedan, y una sierra de cinta. Corta las piezas para la máquina que las necesita primero." },
        { title: "Mecanizado CNC", text: "Dos centros de mecanizado. Se ve su estado (en marcha, preparación, espera, cambio de herramienta), las piezas contadas, el OEE de cada turno y la electricidad." },
        {
          title: "Línea de anodizado",
          text: "Ocho baños: desengrase, enjuague, decapado, enjuague, anodizado, enjuague, coloreado, sellado. El carro por encima lleva los bastidores de baño en baño según la receta; el rectificador alimenta el baño de anodizado y la enfriadora lo mantiene a 20 °C.",
        },
        { title: "Horno de secado", text: "Recibe los bastidores de la línea, los seca por tiempo y temperatura y entrega los lotes al control." },
        { title: "Control y embalaje", text: "El espesor de la capa en una muestra, las piezas aceptadas y rechazadas, los palés." },
        {
          title: "Química y aguas residuales",
          text: "Desde los depósitos de concentrados, las bombas dosificadoras alimentan los baños. El agua de los enjuagues pasa por la neutralización, el decantador y el filtro prensa antes de ir al alcantarillado.",
        },
        { title: "Servicios", text: "El aire comprimido, la enfriadora de proceso y el agua desmineralizada para los enjuagues." },
      ],
      batch: "Por todo el taller pasa el lote. Desde el corte hasta el palé se ve dónde está, qué le ocurre, cuándo estará listo y cuánta electricidad ha consumido.",
      picAlt: "El taller de metal desde arriba: piezas en bruto y sierra, dos máquinas CNC, la línea de anodizado con su carro, química y aguas residuales, servicios, horno, control y embalaje",
    },
    live: {
      eyebrow: "En vivo",
      title: "El taller funciona en la demo",
      text: [
        "El taller de la demo es la simulación de uno real. El carro saca un bastidor del baño, lo deja escurrir, lo lleva y lo baja al baño siguiente; sobre cada bastidor un temporizador cuenta su paso. Las puertas del CNC se levantan para la preparación, el cabezal trabaja tras el cristal, la sierra avanza la barra y corta, y las bombas de la química arrancan cuando un baño lo necesita.",
        "Un invitado ve el taller como lo ve el encargado de turno: el plano, la ventana de cada zona con sus cifras y curvas, los lotes en curso, los avisos.",
      ],
      demo: "Abrir el taller en la demo",
    },
    pages: {
      eyebrow: "En detalle",
      title: "Qué está automatizado y cuánto vale",
      automation: { title: "Qué está automatizado y cómo", text: "Zona por zona: qué hacía una persona a mano, qué hace ahora Nexus Edge y con qué, qué queda en manos de las personas." },
      economics: {
        title: "La economía de la automatización",
        text: "Las horas liberadas y lo que valen para el empleador, la inversión y su amortización, con una calculadora para su propio taller.",
      },
    },
    people: {
      eyebrow: "Personas",
      title: "Las personas se quedan, en el trabajo que las necesita",
      lead: "La automatización se encarga de lo que se repite al ritmo del reloj: trasladar, vigilar los tiempos, anotar, hacer rondas. Lo que necesita manos y criterio queda en manos de las personas, y ahora tienen tiempo para ello.",
      points: [
        "Cargan y descargan los bastidores",
        "Inspeccionan las piezas y miden la capa",
        "Analizan los baños y deciden ante una desviación",
        "Preparan las máquinas CNC y lanzan los pedidos nuevos",
      ],
    },
  },
  automation: {
    title: "Fábrica: qué está automatizado y cómo",
    description: "Zona por zona en un taller de metal con línea de anodizado: qué hacía una persona a mano, qué hace ahora Nexus Edge, con qué nodos y procesos, qué queda en manos de las personas.",
    lead: "Para cada zona: qué hacía una persona a mano, qué hace ahora Nexus Edge y con qué, y qué queda en manos de las personas. Los medios son los de la propia plataforma: nodos con sus dispositivos, procesos que calculan los modelos y conmutan las salidas, avisos, el historial.",
    labels: { before: "A mano", now: "Con Nexus Edge", how: "Con qué", people: "Queda en manos de las personas" },
    zones: [
      {
        key: "line",
        title: "Línea de anodizado",
        before: [
          "Un operador de grúa llevaba cada bastidor por ocho baños (nueve traslados) y vigilaba cuánto tiempo pasaba en cada baño y si había escurrido.",
          "La corriente del rectificador se ajustaba a mano según el área del bastidor; los amperios-hora y el tiempo hasta el espesor se calculaban en papel.",
          "Dos veces por turno alguien recorría todos los baños y anotaba su temperatura y su nivel.",
          "El registro del lote se llevaba a mano: baños, tiempos, corriente, espesor.",
        ],
        now: [
          "El proceso de la línea maneja el carro según la receta: subir, escurrir, desplazar, bajar. Llega a un bastidor diez segundos antes de que acabe su paso y espera sobre el baño.",
          "Fija la densidad de corriente y cuenta los amperios-hora y la capa de cada bastidor: según la regla del 720, unas 20 µm en 45 minutos a 1,5 A/dm².",
          "Cada baño tiene sus sensores de temperatura y nivel y su termostato; si un baño sale de su rango, llega un aviso.",
          "Los baños, los tiempos, la corriente y el espesor de cada bastidor se guardan solos en el historial.",
        ],
        how: [
          "Nodos: process-bath (temperatura, nivel, calentador o enfriador), hoist (posición, elevación), rectifier",
          "Proceso: anodizing-line - la receta, el horario del carro, los modelos de los baños",
          "El panel: el carro en movimiento y el temporizador de paso de cada bastidor",
        ],
        people: ["Cargar y descargar los bastidores", "Valorar los baños", "Decidir cuando algo sale mal"],
      },
      {
        key: "chem",
        title: "Química y aguas residuales",
        before: [
          "En cada turno alguien comprobaba la concentración de los baños y añadía los concentrados a mano.",
          "Las existencias de concentrados se calculaban a ojo y se pedían cuando un depósito parecía casi vacío.",
          "Varias veces al día se medía el pH de las aguas residuales, se dosificaba el reactivo y se rellenaba el libro de registro; la normativa alemana de aguas residuales (AbwV) exige un libro de explotación con los resultados del autocontrol.",
        ],
        now: [
          "Cada bastidor arrastra algo de solución de cada baño que deja. Cuando la concentración sale de su rango, la bomba dosificadora repone el concentrado.",
          "De cada depósito se conocen el nivel, el consumo diario y para cuántos días queda; un aviso recuerda hacer el pedido y un mensaje crítico llega antes de que se detenga la dosificación.",
          "La bomba de trasvase vacía el depósito de recogida según sus niveles, las bombas de sosa y de ácido mantienen el pH de la neutralización y el filtro prensa convierte el lodo del decantador en tortas. El libro de registro sale de las series medidas.",
        ],
        how: [
          "Nodos: chemical-tank (nivel, bomba dosificadora), wastewater-treatment (niveles, pH, caudal, bombas, prensa)",
          "Proceso: chem-wastewater - los depósitos, la dosificación, el tratamiento",
          "El panel: los flujos recorren las tuberías mientras trabajan sus bombas",
        ],
        people: ["El análisis de los baños y sus correcciones", "Recibir las entregas", "Retirar las tortas del filtro prensa"],
      },
      {
        key: "machining",
        title: "Piezas en bruto y mecanizado CNC",
        before: [
          "El estado de cada máquina se anotaba en el registro del turno; el OEE se calculaba a mano al final.",
          "El operador de la sierra preguntaba qué cortar; las barras se contaban en el almacén.",
        ],
        now: [
          "El estado y los contadores de las máquinas se leen directamente; el OEE se calcula para cada turno.",
          "La sierra corta para la máquina con menos piezas en bruto. Se ven los metros que quedan de cada barra, y la entrega llega antes de que se acabe.",
        ],
        how: [
          "Nodos: cnc-machine (potencia, husillo, ciclo), band-saw",
          "Proceso: machining - los trabajos, la sierra, el OEE",
          "El panel: la puerta se levanta para la preparación, el cabezal trabaja tras el cristal",
        ],
        people: ["Preparar la máquina y comprobar la primera pieza", "Cambiar las herramientas"],
      },
      {
        key: "ovenQc",
        title: "Horno de secado, control y embalaje",
        before: ["Alguien vigilaba la cola de la línea y el tiempo de secado de cada lote.", "Las medidas de espesor se anotaban; las piezas aceptadas, las rechazadas y los palés se contaban a mano."],
        now: ["El proceso del horno recibe los bastidores de la línea, mide su tiempo y los entrega al control.", "El medidor de espesor escribe cada medida en su lote; los rechazos y los palés se cuentan solos."],
        how: ["Nodos: drying-oven, coating-gauge", "Procesos: drying-oven, quality-control"],
        people: ["La inspección de las piezas y la propia medición"],
      },
      {
        key: "utilities",
        title: "Servicios",
        before: ["Rondas por el compresor, la enfriadora y el agua desmineralizada, con notas."],
        now: [
          "La presión, las temperaturas y la conductividad del agua desmineralizada se miden sin parar. El compresor carga según su banda, durante una regeneración toma el relevo la segunda columna, los avisos llegan a tiempo y la electricidad se cuenta.",
        ],
        how: ["Nodos: air-compressor, process-chiller, di-water", "Proceso: shop-utilities"],
        people: ["El mantenimiento de los equipos"],
      },
      {
        key: "shop",
        title: "El taller en su conjunto",
        before: ["El informe del turno y el informe mensual de energía se preparaban a mano."],
        now: [
          "El informe del turno (fabricado, rechazado, electricidad) y el informe mensual de energía se hacen solos.",
          "El taller es una carga del sitio con su propio contador y su cuenta en el Ledger; el pico del día es la mayor media de 15 minutos, como la factura la red. Los baños se calientan según el precio: en las horas baratas hasta el borde superior de su rango, en las caras en el inferior, sin salir nunca de él.",
          "El asistente de IA conoce todo el taller: hace el informe del turno y dice lo que viene, muestra el recorrido de un lote y encuentra lo que no va bien y por qué.",
        ],
        how: ["Proceso: metal-shop - resumen, lotes, pico; Energy Field y Energy Ledger", "Herramientas de IA: metalShop.shift, metalShop.batch, metalShop.anomalies"],
        people: [],
      },
    ],
  },
  economics: {
    title: "Fábrica: la economía de la automatización",
    description: "Cuántas horas de trabajo manual asume la automatización de un taller de metal, cuánto valen para el empleador, qué inversión necesita y cuándo se amortiza, con calculadora.",
    lead: "Cuántas horas de trabajo manual asume la automatización, cuánto valen para el empleador, qué inversión necesita y cuándo se amortiza. Las cifras salen del taller de la demo; en la calculadora de abajo puede poner las suyas.",
    method: {
      title: "Cómo calculamos",
      text: [
        "Calculamos desde el lado del empleador, porque la inversión y el ahorro son suyos. Para cada operación tomamos los minutos que lleva a mano, los que quedan con Nexus Edge y cuántas veces al mes ocurre con los volúmenes del taller. La diferencia son las horas que asume la automatización; las multiplicamos por lo que cuesta al empleador una hora de trabajo. Frente a ese ahorro están la inversión (el equipo y el trabajo del integrador) y los costes corrientes.",
        "Los volúmenes del taller de la demo: un bastidor cada 48 minutos día y noche (unos 30 bastidores y 1200 piezas al día), el CNC en dos turnos los días laborables. La tarifa: {rate} € por hora de trabajo en la industria (Destatis, 2025), todo lo que un empleador paga por una hora, el salario bruto y sus cotizaciones. Para comparar: el salario bruto de un trabajador cualificado es de {gross} € al mes, y un puesto a jornada completa de 160 horas cuesta al empleador unos {post} €. Los minutos por operación son estimaciones nuestras; en la calculadora se pueden cambiar, igual que los volúmenes y la tarifa.",
      ],
    },
    result: {
      title: "El resultado para el taller de la demo, al mes",
      total: "La automatización asume el {share} del tiempo manual del taller: {freed} horas-persona al mes, unos {people} puestos a jornada completa y {eur} € al mes.",
      notCut: "No es un recorte. Las personas liberadas pasan al trabajo que una máquina no hará: cargan bastidores, inspeccionan piezas, preparan el CNC, analizan los baños y aceptan pedidos nuevos. Las mismas personas sacan más trabajo.",
      careful: "La estimación es prudente, porque solo cuenta las operaciones en sí. Una línea manual que trabaja día y noche necesita a una persona en la grúa en cada turno, aunque no haya nada que trasladar; la línea automática trabaja sola de noche.",
      peopleRow: "Queda en manos de las personas: carga, inspección, valoración",
      totalRow: "Total",
    },
    capex: {
      title: "La inversión",
      lead: "Lo que necesita un taller con línea manual, en la que la grúa se maneja desde una botonera y los baños no tienen sensores:",
      note: "La hora del integrador cuesta {eng} € (los desarrolladores autónomos en Alemania cobran una mediana de 90 € netos, la mitad entre 80 y 100 €). Los costes corrientes de soporte, actualizaciones y sensores de repuesto son {run} € al mes. Los precios son estimaciones a nivel de tarifa; no se cuenta la parada de la línea durante la reforma.",
    },
    payback: {
      title: "La amortización",
      useful: "No todo el tiempo liberado se convierte en trabajo útil; una parte se pierde entre tareas. Por eso la amortización cuenta solo la parte útil, el {usefulShare} por defecto: {eurAll} € × {usefulShare} = {eurUseful} € al mes.",
      formula: "{capex} € / ({eurUseful} € - {run} €) al mes ≈ {payback} meses",
      why: "El plazo es corto porque la partida más cara, la automatización del carro, también asume la mayoría de las horas. Si no hay otro trabajo para las personas, la parte útil es menor y el plazo más largo: con el 50 % son unos {payback50} meses.",
    },
    profiles: {
      title: "Tres talleres",
      cols: { profile: "Taller", what: "Qué tiene", freed: "Liberado, h al mes", share: "Parte", people: "Puestos", eur: "€ al mes (útil)", capex: "Inversión, €", payback: "Amortización" },
      what: {
        small: "1 línea en 2 turnos los días laborables, 12 bastidores al día; 1 CNC en 1 turno",
        medium: "1 línea día y noche, 30 bastidores al día; 2 CNC en 2 turnos (la demo)",
        large: "2 líneas de 10 baños día y noche, 64 bastidores al día; 6 CNC en 3 turnos",
      },
    },
    calculator: { title: "Haga la cuenta para su taller", lead: "Elija un perfil para ver el orden de magnitud y luego introduzca sus propios volúmenes, tarifas y minutos." },
  },
  common: { back: "Fábrica", sources: "Fuentes", demo: "Abrir el taller en la demo", months: "meses" },
};
