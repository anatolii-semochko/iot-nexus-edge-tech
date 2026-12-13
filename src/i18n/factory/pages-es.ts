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
    description: "Una guía para automatizar un taller de metal con línea de anodizado: por dónde empezar, cómo personas y automatización trabajan como una sola línea, qué cambia en cada zona y cómo se implanta, con Nexus Edge.",
    lead: "Una guía para pasar un taller del trabajo manual a la automatización: por dónde empezar, cómo personas y automatización trabajan como una sola línea, qué cambia en cada zona y cómo se implanta. Todo se construye con las piezas de la propia plataforma: nodos con sus dispositivos, procesos que calculan los modelos y conmutan las salidas, paneles con pulsadores, avisos, el historial.",
    labels: { before: "A mano", now: "Con Nexus Edge", how: "Con qué", handover: "Donde se encuentran la persona y la automatización", people: "Queda en manos de las personas" },
    toc: { approach: "Por dónde empezar", together: "Personas y automatización", zones: "Zona por zona", rollout: "Implantación", faq: "Preguntas" },
    approach: {
      title: "Cómo abordar la automatización",
      lead: "No por el hardware. Un taller se automatiza bien cuando primero está claro en qué consiste el trabajo, qué parte hace mejor una máquina y dónde se pasan el trabajo la máquina y la persona.",
      steps: [
        { title: "1. Describir el proceso", text: "Recorrerlo con quienes lo hacen: cada operación, cuánto dura, quién la hace, con qué frecuencia y qué espera a qué. Así se planificó también el taller de la demo: siete zonas a lo largo del recorrido de una pieza, de la barra al palé." },
        { title: "2. Repartir el trabajo", text: "A la automatización, lo que se repite al ritmo del reloj y se puede medir: llevar los bastidores de baño en baño según la receta, mantener la temperatura y la química de los baños, anotar. A las personas, lo que necesita manos y criterio: colgar las piezas de la caja en el bastidor es demasiado variado para automatizarlo a un precio razonable, así que queda en manos de una persona, igual que la valoración química, la primera pieza y la decisión ante una desviación." },
        { title: "3. Diseñar el relevo", text: "Donde se encuentran la persona y la máquina, decidir quién espera a quién y cómo cada uno avisa al otro de que su paso está hecho. Sin esto, la automatización se queda esperando o una persona se queda a su lado por si acaso." },
        { title: "4. Medir y mejorar", text: "Contar el tiempo en cada estado, de máquinas y de personas: trabaja, espera, camina. Encontrar el cuello de botella y sus pérdidas. Nexus Edge lo cuenta desde el primer día: lo muestran las ventanas de eficiencia y de utilización del taller." },
      ],
    },
    together: {
      title: "Personas y automatización: una sola línea",
      lead: "La automatización y las personas forman una sola línea solo si cada uno sabe cuándo ha terminado el otro. Cuatro reglas sencillas lo sostienen:",
      rules: [
        { title: "La máquina espera a la persona", text: "La grúa no recoge un bastidor de la estación de carga hasta que las piezas están colgadas, y nunca baja un bastidor a una estación todavía ocupada." },
        { title: "La persona dice «listo»", text: "Un pulsador verde en cada puesto: bastidor cargado, piezas descolgadas, puerta del horno cerrada, pieza en bruto sujeta. Solo entonces sigue la automatización." },
        { title: "La máquina llama a la persona", text: "Una luz en el equipo parpadea en amarillo cuando un paso espera a una persona y en rojo cuando algo va mal. La persona acude cuando hace falta, no según un horario." },
        { title: "Cualquiera puede pararla", text: "Un pulsador rojo detiene el equipo al instante. El aviso se mantiene hasta que una persona lo libera con el verde." },
      ],
      named: "Nada de esto es nuevo. Toyota lo llama jidoka, «automatización con toque humano»: una máquina se detiene ante una anomalía en lugar de fabricar piezas defectuosas, y las personas atienden las anomalías en lugar de vigilar las máquinas. La luz que llama es el andon. La estación que rechaza un segundo bastidor es un poka-yoke, una protección contra el error. Nexus Edge les da las piezas de la plataforma: los pulsadores y las luces de los paneles, los procesos que los esperan, los avisos y el historial de cada pulsación.",
      result: "Lo que aporta: nadie se queda junto a la línea por si acaso y nadie corre a cada paso. La línea automática llama a su operario dos veces por bastidor, para colgar las piezas y para descolgarlas, en lugar de nueve.",
    },
    zonesTitle: "Zona por zona",
    rollout: {
      title: "Cómo se implanta",
      lead: "Por pasos, y cada uno es útil por sí mismo: el taller nunca se detiene para un gran cambio.",
      steps: [
        { title: "Auditoría: una o dos semanas", text: "El proceso recorrido y cronometrado, las zonas y sus operaciones descritas, la economía calculada con las cifras del propio taller (la calculadora de la página de economía)." },
        { title: "Primero medir", text: "Sensores y contadores conectados a Nexus Edge: historial y avisos, todavía sin control. El taller ve adónde van su tiempo y su energía, y las personas se acostumbran al panel." },
        { title: "Una zona piloto", text: "La de más horas manuales; aquí, la línea: la grúa, los baños, los pulsadores y las luces. Su modo manual se mantiene como camino de vuelta." },
        { title: "Las demás zonas", text: "Una tras otra. Cada nueva zona sale más barata: el servidor, la plataforma y el panel ya están." },
        { title: "Analizar y ajustar", text: "La eficiencia, la utilización, el cuello de botella que se ha desplazado. Las recetas, los tiempos y las rondas se ajustan con datos, no por intuición." },
      ],
      risksTitle: "A qué prestar atención",
      risks: [
        "El límite: automatizar lo que se repite, no lo raro; un paso que se hace dos veces al mes sale más barato a mano.",
        "Las personas: implicarlas desde la auditoría, saben adónde va el tiempo. La formación lleva días, no semanas: el panel muestra lo que hace la línea.",
        "Un camino de vuelta: el modo manual y el pulsador rojo se mantienen. La línea debe funcionar sin la automatización, aunque más despacio.",
        "La parada por la reforma: planificarla en festivos o un fin de semana; la calculadora no la cuenta.",
      ],
    },
    faq: {
      title: "Lo que suele preguntar un taller",
      items: [
        { q: "¿Sustituye a las personas?", a: "No. La automatización asume los traslados, el control de los tiempos y las anotaciones; las personas pasan al trabajo que una máquina no hace. El taller produce más con las mismas personas: la página de economía lo calcula." },
        { q: "¿Se puede conservar la línea antigua?", a: "Normalmente sí. Los baños se quedan y reciben sensores de temperatura y nivel; la grúa, un accionamiento y un sensor de posición; el rectificador, una interfaz. Es una reforma, no una línea nueva." },
        { q: "¿Y si fallan la red o el servidor?", a: "Nexus Edge funciona en las instalaciones, no en la nube: el taller no depende de internet. Un nodo pasa a un estado seguro cuando su servidor deja de responder: el nodo de control, por ejemplo, pone el ventilador a toda velocidad y avisa con el zumbador. Los pulsadores rojos y el modo manual funcionan sin servidor, y el historial muestra después qué pasó." },
        { q: "¿Cuánto tiempo se para la línea por la reforma?", a: "Los sensores se instalan en uno o dos días por línea. Lo más largo es la automatización de la grúa: conviene prever una semana, mejor en una parada planificada." },
        { q: "¿Por dónde empezar?", a: "Por las mediciones: la zona con más horas manuales y unas semanas de datos antes de decidir nada. La calculadora da el orden de magnitud." },
        { q: "¿Por qué no automatizar también el colgado?", a: "Existen robots para colgar piezas, pero con lotes pequeños de piezas variadas se amortizan en 10-15 años (Products Finishing). La línea se amortiza ya; el colgado lo hará cuando crezcan los lotes." },
      ],
    },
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
        handover: ["El operario cuelga las piezas en el bastidor en la estación de carga y pulsa el botón verde del poste izquierdo; solo entonces la grúa recoge el bastidor.", "Un bastidor terminado espera en la estación de descarga; la luz de la línea parpadea en amarillo hasta que el operario descuelga las piezas y pulsa el botón del poste derecho.", "En el horno, la puerta se abre cuando llega el operario con el carro y se cierra tras las piezas; el secado cuenta desde su pulsación.", "El pulsador rojo detiene la grúa; solo el verde de una persona la libera."],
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
        handover: ["El aviso para volver a pedir llega con días de antelación; una persona recibe la entrega.", "La lista de mantenimiento dice qué toca ahora, pronto y según el plan: los concentrados, la tela del filtro prensa, las reposiciones de los baños."],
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
        handover: ["El operario sujeta la pieza en bruto y pulsa el verde; solo entonces arranca el ciclo, y su espera y la de la máquina se cuentan por separado.", "La luz de la sierra parpadea en amarillo cuando a una máquina se le acaban las piezas en bruto."],
        people: ["Preparar la máquina y comprobar la primera pieza", "Cambiar las herramientas"],
      },
      {
        key: "ovenQc",
        title: "Horno de secado, control y embalaje",
        before: ["Alguien vigilaba la cola de la línea y el tiempo de secado de cada lote.", "Las medidas de espesor se anotaban; las piezas aceptadas, las rechazadas y los palés se contaban a mano."],
        now: ["El proceso del horno recibe los bastidores de la línea, mide su tiempo y los entrega al control.", "El medidor de espesor escribe cada medida en su lote; los rechazos y los palés se cuentan solos."],
        how: ["Nodos: drying-oven, coating-gauge", "Procesos: drying-oven, quality-control"],
        handover: ["La luz del horno llama al embalador cuando espera una carga seca; la puerta se abre solo para él y vuelve a cerrarse: la cámara conserva el calor."],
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
        handover: ["Los avisos y la lista de mantenimiento llaman a una persona; entre tanto, los equipos funcionan solos."],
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
        handover: ["El encargado ve todo el taller en un solo plano: las luces, los avisos y las ventanas de eficiencia, utilización, mantenimiento, consumo, eventos, trazabilidad y pedidos."],
        people: [],
      },
    ],
  },
  economics: {
    title: "Fábrica: la economía de la automatización",
    description: "Cuántas horas de trabajo manual asume la automatización de un taller de metal, cuánto valen para el empleador, qué inversión necesita y cuándo se amortiza, con calculadora.",
    lead: "Cuántas horas de trabajo manual asume la automatización, cuánto valen para el empleador, qué inversión necesita y cuándo se amortiza. Las cifras salen del taller de la demo; en la calculadora de abajo puede poner las suyas.",
    time: {
      title: "Adónde va realmente el tiempo",
      text: [
        "Un traslado manual no es el minuto y medio que dura. La persona deja su otro trabajo, va a la línea, hace el traslado, vuelve y retoma lo que dejó. La investigación sobre interrupciones llama a esto último el retraso de reanudación: crece con la complejidad de la tarea y con la duración de la interrupción, y es menor cuando la interrupción llega en un momento previsible.",
        "Con los volúmenes del taller de la demo, una línea manual llama a una persona {visitsManual} veces por bastidor, en cada traslado de la grúa: {interrDay} veces al día. La automática llama dos veces por bastidor, para colgar las piezas y para descolgarlas: {interrDayLeft} veces al día, y en el momento justo, porque la luz indica cuándo espera la estación.",
        "La calculadora cuenta cada interrupción como {walk} min de camino y {resume} min para retomar el trabajo: cifras prudentes, ajústelas a su nave. Con ellas, solo las interrupciones por la línea suman {intH} horas al mes.",
      ],
    },
    walking: {
      title: "Cuánto caminan las personas",
      text: "Lean lo dibuja como un diagrama de espagueti: los recorridos de una persona sobre el plano de la nave durante un día se enredan como espaguetis. La demo lo mide: el día de cada persona se divide en trabajo, camino y espera (la ventana de utilización), y el plano del taller sigue el recorrido de la pieza, del almacén y la sierra al CNC, la línea, el horno y el embalaje, para que cada desplazamiento sea corto. La demo va acelerada, así que sus proporciones no son las de un taller real; el método sí.",
    },
    method: {
      title: "Cómo calculamos",
      text: [
        "Calculamos desde el lado del empleador, porque la inversión y el ahorro son suyos. Para cada operación tomamos los minutos que lleva a mano, los que quedan con Nexus Edge y cuántas veces al mes ocurre con los volúmenes del taller. La diferencia son las horas que asume la automatización; las multiplicamos por lo que cuesta al empleador una hora de trabajo. Frente a ese ahorro están la inversión (el equipo y el trabajo del integrador) y los costes corrientes.",
        "Los volúmenes del taller de la demo: un bastidor cada 48 minutos día y noche (unos 30 bastidores y 1200 piezas al día), el CNC en dos turnos los días laborables. La tarifa: {rate} € por hora de trabajo en la industria (Destatis, 2025), todo lo que un empleador paga por una hora, el salario bruto y sus cotizaciones. Para comparar: el salario bruto de un trabajador cualificado es de {gross} € al mes, y un puesto a jornada completa de 160 horas cuesta al empleador unos {post} €. Los minutos por operación son estimaciones nuestras; en la calculadora se pueden cambiar, igual que los volúmenes y la tarifa. La demo ejecuta estos procesos acelerados (los minutos se vuelven segundos para que el visitante vea el movimiento); las cifras de esta página son las de un taller real.",
      ],
    },
    result: {
      title: "El resultado para el taller de la demo, al mes",
      total: "La automatización asume el {share} del tiempo manual del taller: {freed} horas-persona al mes, unos {people} puestos a jornada completa y {eur} € al mes.",
      notCut: "No es un recorte. Las personas liberadas pasan al trabajo que una máquina no hará: cargan bastidores, inspeccionan piezas, preparan el CNC, analizan los baños y aceptan pedidos nuevos. Las mismas personas sacan más trabajo.",
      careful: "La estimación es prudente, porque solo cuenta las operaciones y las interrupciones por la línea. En una línea manual suele haber un gruista en cada turno, aunque no haya nada que trasladar; la línea automática solo necesita a una persona para colgar y descolgar las piezas, entre su otro trabajo.",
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
    bottleneck: {
      title: "Antes de comprar: encontrar el cuello de botella",
      text: [
        "La automatización desplaza el cuello de botella, no lo elimina. La teoría de las restricciones lo dice claramente: la producción de un sistema la fija su única restricción, y mejorar cualquier otra cosa no la aumenta.",
        "Nos lo encontramos en la propia demo. Con baños más largos, la línea puede llevar dos bastidores a la vez, y su modelo, simulado horas por delante, mostró que la producción apenas cambia: el ritmo lo marca la única grúa, no los baños. Antes, a un ritmo más rápido, las máquinas esperaban a su operario la mayor parte del tiempo: el cuello de botella era él, no las máquinas.",
        "El proceso de la línea ya simula su horario por delante antes de admitir un bastidor nuevo. Los mismos modelos pueden simular un taller modificado (una segunda grúa, otra máquina, un tercer turno) para que el cuello de botella se vea antes de gastar el dinero.",
      ],
    },
    beyond: {
      title: "Más allá de las horas",
      lead: "Algunas ganancias no caben en horas al mes. Merece la pena nombrarlas:",
      points: [
        { title: "Calidad estable", text: "Cada bastidor recibe exactamente su tiempo en cada baño y sus amperios-hora; la capa varía menos y hay menos rechazos." },
        { title: "Trazabilidad", text: "Queda registrado el recorrido de cada lote: baños, tiempos, corriente, espesor, palé. Es la base de un certificado para el cliente y del control interno que exige un sello de calidad." },
        { title: "Seguridad", text: "Menos personas junto a los baños abiertos de ácido y sosa." },
        { title: "Energía", text: "Los baños se calientan en las horas baratas, y se vigila el pico de 15 minutos que factura la red." },
        { title: "El libro de registro de aguas residuales", text: "Sale de las series medidas, tal como lo exige el reglamento." },
        { title: "Personas difíciles de encontrar", text: "En Alemania, la escasez de profesionales del metal está cerca de sus máximos anteriores (KOFA, 2025). Un taller que necesita menos manos por bastidor crece sin contratar." },
      ],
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
