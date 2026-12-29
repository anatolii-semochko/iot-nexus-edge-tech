import type { LearningContent } from "./index";

export const es: LearningContent = {
  seoTitle: "Un sistema que aprende de sus propios datos: cómo usa Rasbora sus registros",
  description: "Rasbora anota lo que esperaba y lo que ocurrió, repasa el día cuando termina y por la mañana se fija en días parecidos. Un ciclo de siete pasos, tres días reales de la demo y sus límites, sin adornos.",
  hero: {
    eyebrow: "Aprende de sus propios datos",
    title: "Cada día hace más preciso el plan del siguiente",
    lead: "La mayoría de los sistemas reúne datos para dibujar una gráfica. Rasbora, además, vuelve a ellos: compara la previsión con lo que ocurrió, repasa las decisiones de ayer y lo tiene en cuenta mañana.",
    facts: [
      "Estadística sencilla que se puede comprobar en un papel",
      "Funciona en su propio servidor y no necesita IA",
      "Si faltan datos, el sistema no adivina: deja todo como está",
    ],
    docs: "Documentación",
    demo: "Demo en vivo",
    alt: "Una isla de noche en 3D: sobre ella cuelgan en arco las tarjetas de días pasados, tres parecidas brillan y pasan su luz a la tarjeta de hoy",
  },
  more: "Cómo aprende el sistema",
  principles: {
    title: "A qué llamamos aprender",
    lead: "Aquí no hay una red neuronal que cambie a escondidas el comportamiento de sus equipos. Hay tres reglas sencillas.",
    cards: [
      { title: "Se ve de dónde sale cada número", text: "Medias, proporciones, los días más parecidos. Junto a cada decisión consta en qué se apoya: qué días, qué diferencia, cuánto dinero." },
      { title: "Los datos se quedan en casa", text: "El historial está en una base de datos de su servidor, y allí se hacen también los cálculos. De fuera solo llegan la previsión del tiempo y los precios de la electricidad." },
      { title: "La prudencia viene de serie", text: "La corrección de la previsión solar o eólica no puede pasar del 50 %. Si hay pocos días parecidos o no coinciden entre sí, la estrategia no cambia." },
    ],
    note: "Cambian las cifras de la previsión y la elección de la estrategia. El sistema nunca reescribe sus reglas de seguridad.",
  },
  layers: {
    eyebrow: "Un ciclo",
    title: "Siete pasos del registro a la decisión",
    lead: "Donde el ciclo está más completo es en el Energy Ledger, el proceso que planifica la energía de una instalación. Por eso lo mostramos con él.",
    items: [
      {
        id: "record",
        title: "Anotar lo que se esperaba y lo que ocurrió",
        text: [
          "Cada 15 minutos el sistema pone dos números uno al lado del otro: la previsión y el dato real. Lo hace con el sol, el viento y el consumo, y añade el precio y la carga de las baterías.",
          "Las órdenes tienen su propio registro: qué se cambió, cuándo y quién lo hizo, ya sea una persona, un proceso o la IA. Cuando usted detiene a mano la venta a la red o cambia la reserva de las baterías, el sistema pregunta por qué. No es obligatorio contestar, pero un mes después esa respuesta es la que explica una gráfica extraña.",
        ],
        points: [
          "Si la previsión no se guarda, nunca se sabe cuánto falló",
          "Para los periodos largos hay resúmenes por hora y por día, así que la gráfica de un año se abre enseguida",
        ],
        alt: "Un contador con el rótulo 15 min y una fila de barras: las de cristal son la previsión, las de color el dato real y dos naranjas se apartaron de lo previsto",
        more: "Los registros que lleva el sistema",
      },
      {
        id: "forecast",
        title: "Ajustar la previsión a su instalación",
        text: [
          "La previsión del tiempo no sabe que por la tarde un árbol da sombra a sus paneles. El sistema, en cambio, ve que este mes dan, por ejemplo, un 12 % menos de lo que deberían. Así que mañana también esperará un 12 % menos.",
          "Del mismo modo averigua cuánto dan de verdad sus aerogeneradores y que los martes a las ocho el taller consume 38 kW más de lo calculado.",
        ],
        points: [
          "Las correcciones salen de las últimas cuatro semanas",
          "El sol se corrige por meses; el consumo, por día de la semana y hora",
          "El dato real se compara con la previsión sin corregir; si no, el sistema borraría lo que acaba de aprender",
        ],
        alt: "Paneles solares a la sombra de un árbol, un aerogenerador y una casa, cada uno con su corrección encima: -12 %, +7 %, +38 kW",
        more: "Lo que aprende el Ledger",
      },
      {
        id: "review",
        title: "Repasar el día cuando termina",
        text: [
          "Cuando el día acaba, ya se conocen con exactitud el tiempo, los precios y el consumo. El sistema vuelve a planificar ese día con cada una de sus estrategias y ve cuánto podría haber costado.",
          "La diferencia la divide en dos partes: lo que costó el error de la previsión y lo que costó elegir esa estrategia. Así se sabe qué hay que mejorar.",
        ],
        points: [
          "Se cuenta en dinero, incluidos el desgaste de las baterías y la energía que queda en ellas por la noche",
          "Solo aconseja cuando merece la pena: de fábrica, a partir de un euro al día",
          "Si el consejo tiene riesgo, lo dice: una reserva menor compensa \"solo si el riesgo de corte lo permite\"",
        ],
        alt: "Una balanza con monedas: a la izquierda el día tal como fue, a la derecha el mejor posible, casi en equilibrio",
        more: "La revisión del día en el Ledger",
      },
      {
        id: "notes",
        title: "Añadir lo que no dicen las cifras",
        text: [
          "Un sensor no sabe que mañana es festivo, que la distribuidora ha anunciado un corte o que un inversor está en reparación. Para eso están las notas del día.",
          "Una nota cambia el plan al momento: antes de un corte las baterías se cargan con antelación, y en un día libre el consumo se calcula con el perfil de los días libres. Más adelante, un día libre se compara ante todo con otros días libres.",
        ],
        points: [
          "Los festivos oficiales los anota el propio sistema según el calendario de su país",
          "Lo demás lo añade usted; la IA también puede proponer una nota",
          "La energía y la calefacción tienen sus propias notas: por ejemplo, una sala cerrada durante una semana",
        ],
        alt: "Un calendario de pared con tres marcas: una estrella para el festivo, un rayo para el corte y una llave para el mantenimiento; al lado, una persona pensativa",
        more: "Las notas del día en energía",
      },
      {
        id: "similar",
        title: "Buscar días parecidos",
        text: [
          "Por la mañana el sistema describe el día que empieza: cuánto sol, qué viento y qué temperatura, cómo están los precios y cuánto oscilan, si es laborable o no, en qué época del año. Después busca en el último año los cinco días más parecidos.",
          "No cuenta la estrategia que se usó entonces, sino la que resultó mejor en el repaso. Por eso sirve incluso un día que salió mal.",
        ],
        points: [
          "Cuanto más se parece un día, más pesa",
          "Hacen falta al menos tres días parecidos, y al menos la mitad del peso a favor de una misma estrategia",
          "Si no coinciden, sigue la estrategia actual, y el plan indica el motivo",
        ],
        alt: "Una fila de tarjetas de días pasados: tres soleadas, elevadas e iluminadas, con líneas que van a la tarjeta de hoy",
        more: "Las estrategias y cómo se elige una",
      },
      {
        id: "plan",
        title: "Convertir la experiencia en un plan",
        text: [
          "Una estrategia todavía no es una acción. Con ella, las previsiones corregidas y los precios, el sistema prepara el horario de las baterías: cuándo cargar, cuándo esperar y cuándo devolver energía. Lo recalcula cada hora y también cuando llegan precios nuevos o una nota nueva.",
          "Quién elige la estrategia lo decide usted: puede ser fija, puede proponerla el sistema o puede salir cada mañana de los días parecidos.",
        ],
        points: [
          "Cinco estrategias: menor coste, autosuficiencia, reserva, recorte de picos y ventas",
          "Los límites de carga, la reserva y el límite de la conexión valen con cualquiera de ellas",
        ],
        alt: "Una batería y el horario de un día: barras verdes para cargar, naranjas para devolver energía, límites rojos arriba y abajo y un candado",
        more: "Cómo se hace el plan",
      },
      {
        id: "reads",
        title: "Dejar que la IA lea el registro",
        text: [
          "Todo lo anterior funciona sin IA. Ella aporta lo que la estadística no sabe hacer: lee los registros en conjunto y los explica con palabras. ¿Por qué salió más caro ayer? ¿Qué pasó en la media hora anterior a la alarma? ¿Por qué un bloque de paneles rinde menos que sus vecinos?",
          "Sus respuestas se apoyan en los mismos registros, repasos y días parecidos que ve usted. Y si aconseja un cambio, su propuesta pasa por todas las comprobaciones, como cualquier otra.",
        ],
        points: [
          "Por la mañana, un plan del día y un informe del anterior, según el horario fijado",
          "Puede proponer una estrategia, una reserva o una nota del día",
          "Usted fija cuánto puede hacer: Off, Confirm o Auto",
        ],
        alt: "La IA sobre un libro de registro abierto, una línea que va a la tarjeta de una propuesta con botones y una persona al lado",
        more: "IA bajo control: siete niveles",
      },
    ],
  },
  also: {
    title: "La misma idea fuera de la energía",
    lead: "Aquí todavía no hay un ciclo completo con repaso diario. Pero el propio historial ya sustituye a las suposiciones.",
    cards: [
      { title: "Cuándo limpiar el filtro", text: "El acuario observa a qué ritmo se ensucia el filtro desde la última limpieza y calcula cuántos días le quedan. No \"una vez al mes\", sino cuando de verdad toca." },
      { title: "Cuándo se acaba el CO2", text: "La caída de presión o el contador de burbujas de los últimos días muestra cuánto se gasta. Así la siguiente botella se puede pedir con tiempo." },
      { title: "Cuánto cuesta el frío", text: "Los últimos 14 días muestran cuánta electricidad añade la calefacción por cada grado que baja la temperatura. Donde no hay planificador de calefacción, la previsión de consumo se apoya en ello." },
      { title: "Quién se queda atrás", text: "Los bloques de paneles se comparan entre sí bajo el mismo cielo. Si uno da claramente menos, está sucio, a la sombra o averiado, y la IA lo señala." },
    ],
  },
  example: {
    eyebrow: "Un ejemplo",
    title: "Tres días reales de la demo",
    lead: "En la demo el tiempo y los precios son reales y los equipos, simulados. La electricidad de la instalación costó esos días entre 790 y 1430 euros.",
    head: ["Día", "Qué ocurrió", "Qué mostró el repaso"],
    rows: [
      ["22 de diciembre", "Se consumió un 4 % más de lo esperado", "El error de la previsión costó 4,65 €. La estrategia era la acertada"],
      ["25 de diciembre", "El calendario esperaba un festivo, pero el taller trabajó: 3902 kWh en lugar de 2448", "El fallo de la previsión no costó nada. Eso sí, la estrategia Reserva habría salido 3,29 € más barata"],
      ["28 de diciembre", "Se consumió un 6 % más de lo esperado", "Una diferencia de 1,12 €. Nada que mejorar"],
    ],
    note: "La Navidad fue la que más enseñó: equivocarse en un 59 % de los kilovatios hora puede no costar casi nada, y un error del 4 %, otro día, casi cinco euros. Por eso el repaso cuenta dinero y no porcentajes.",
  },
  check: {
    eyebrow: "Otra respuesta del registro",
    title: "¿Conviene comprar más baterías?",
    lead: "Con los días registrados se puede comprobar antes de comprar. Tomamos 55 días de la demo, de noviembre a diciembre, y los pasamos por el mismo plan con baterías mayores.",
    head: ["Baterías", "Ahorro al mes", "Amortización según 55 días de invierno", "Amortización según un año entero"],
    rows: [["268 kWh, como ahora", "560 €", "17 años", "9,5 años"], ["536 kWh", "1000 €", "19 años", "11 años"], ["1072 kWh", "1590 €", "24 años", "15 años"]],
    note: "El registro de invierno, por sí solo, habría dicho que no. Un año con su sol de verano dice otra cosa: unas baterías el doble de grandes compensarían. Por eso, antes de una compra grande, deje que el registro vea todas las estaciones.",
    more: "La calculadora: cuántos paneles, aerogeneradores y baterías necesita",
    to: "/energy-sizing/",
  },
  start: {
    title: "Cómo empezar",
    lead: "No hace falta activarlo todo de golpe. Primero, deje que se acumule algo de historia.",
    steps: [
      { title: "Las primeras semanas: reunir", text: "Mantenga una estrategia fija. En una semana la previsión de consumo ya tendrá correcciones para cada día de la semana." },
      { title: "Después: leer los repasos", text: "Mire adónde va el dinero: a la previsión o a la estrategia. Marque con notas los días fuera de lo normal." },
      { title: "Más adelante: ceder la elección", text: "Cuando los consejos coincidan durante unas semanas con su propio criterio, active la elección por días parecidos. Puede volver a una estrategia fija en cualquier momento." },
    ],
  },
  honest: {
    eyebrow: "Con franqueza",
    title: "Lo que no hay que esperar",
    cards: [
      { title: "Un sistema nuevo aún no sabe nada", text: "El primer día no hay con qué comparar. Y para haber visto todas las estaciones necesita un año." },
      { title: "Un día raro altera la media", text: "Si el taller trabajó por excepción en un festivo, ese día influirá en las correcciones durante cuatro semanas más. Una nota ayuda al plan, pero no saca el día de la media." },
      { title: "Parecido no es igual", text: "Una máquina nueva o una tarifa nueva cambian la instalación, y los días antiguos no saben nada de ello. Tras un cambio grande, vuelva unas semanas a una estrategia fija." },
      { title: "No hará milagros en la factura", text: "En invierno las baterías de la demo ahorran unos 560 euros al mes, y elegir mejor la estrategia solo suma unos pocos euros al día. Lo que gane usted depende de sus baterías, de sus precios y de cuánto consumo se pueda mover de hora." },
    ],
  },
  sources: "Fuentes",
};
