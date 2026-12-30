// The industries block in Spanish (the Ukrainian one - uk.ts - is the original).
import type { IndustriesContent } from "./types";

export const es: IndustriesContent = {
  capsTitle: "Lo que Rasbora hace en cualquier industria",
  capsLead: "Las industrias son distintas, pero las tareas de automatización se repiten. Esto es lo que la plataforma aporta a cualquier instalación, del taller al invernadero.",
  caps: [
    {
      title: "Da vida a equipos antiguos sin ninguna automatización",
      text: "Según estimaciones del sector, la mayoría de las máquinas de las fábricas aún no tiene ningún vínculo con el mundo digital. Rasbora no pide sustituirlas: sensores de corriente, presión y temperatura y un nodo de pocos euros junto a la máquina le dan estado, registro, alarmas y control; un torno de los años 90 funciona en el mismo sistema que uno nuevo.",
      links: [
        { label: "Tus equipos", to: "/your-equipment/" },
        { label: "Ejemplo: un compresor de 15 kW", to: "/your-equipment/#example" },
      ],
    },
    {
      title: "Reúne equipos de distintos fabricantes y estándares en un solo sistema",
      text: "Modbus, CAN, MQTT, protocolos propios, servicios externos: cada dispositivo entra por una sola pasarela y pasa a formar parte de un único modelo de la instalación. El compresor de un fabricante, el inversor de otro y los sensores de un tercero se controlan desde un mismo lugar con las mismas reglas.",
      links: [
        { label: "Buses y protocolos", to: "/protocols/" },
        { label: "Todos los buses en un modelo", to: "/architectures/controller/#star" },
      ],
    },
    {
      title: "Construye la automatización desde cero",
      text: "Desde un nodo STM32 o ESP32 de pocos euros hasta un servidor industrial: una sola pila del firmware a la interfaz. El sistema se puede montar y comprobar en el simulador antes de comprar el primer sensor, y después pasar parte por parte al hardware real.",
      links: [
        { label: "La unidad de control", to: "/hardware/control-unit/" },
        { label: "Por dónde empieza un ingeniero", to: "/engineers/#start" },
      ],
    },
    {
      title: "Controla con inteligencia, no con un temporizador",
      text: "Planes para el día siguiente según los precios y la previsión del tiempo, estrategias para distintos tipos de días, la elección según los días más parecidos del historial, y el Ledger, que muestra cada día en dinero lo que ha aportado.",
      links: [
        { label: "Cómo bajan los costes", to: "/solutions/energy-costs/" },
        { label: "Aprende de sus propios datos", to: "/learning-from-data/" },
        { label: "La energía en la demo", to: "demo:energy" },
      ],
    },
    {
      title: "Usa la IA, dentro de los límites que tú fijas",
      text: "El asistente explica, comprueba, planifica y propone cambios, para todo el sistema o para un solo paquete. Para cada área decide una persona: solo lectura, cada cambio con confirmación o acciones propias con registro. A través de MCP, las mismas herramientas están abiertas a tus propios agentes.",
      links: [
        { label: "IA bajo control", to: "/ai-control/" },
        { label: "El asistente de IA en la demo", to: "demo:ai" },
      ],
    },
    {
      title: "Sostiene sistemas complejos de muchos niveles",
      text: "Edificio - planta - sala - dispositivo, muchas instalaciones en una sola interfaz, roles y permisos en cada objeto. La seguridad vive en el nodo: un flotador para la bomba incluso sin conexión con el servidor, y el servidor ve lo que ha pasado.",
      links: [
        { label: "El nodo y su firmware", to: "/platform/#node" },
        { label: "Permisos de personas y programas", to: "/architectures/network-security/#rights" },
      ],
    },
  ],
  listTitle: "Industrias, de la más demandada a la menos",
  listLead: "El orden sigue la demanda del mercado de automatización edge y los campos donde la plataforma aporta más de lo habitual.",
  problem: "La tarea",
  does: "Lo que hace Rasbora",
  items: [
    {
      title: "Energía y microrredes",
      problem: "Paneles solares, aerogeneradores, baterías y una red cuya tarifa cambia cada hora: cargar «cuando hay sol» ya no basta, y cada error cuesta dinero todos los días. Según los informes del mercado, la energía es el campo de la automatización edge que más rápido crece.",
      does: [
        "Un plan para cada 15 minutos según los precios del día siguiente y la previsión del tiempo",
        "Estrategias para distintos días: menor coste, autoconsumo, reserva antes de una tormenta",
        "Modo isla y comportamiento seguro cuando cae la red",
        "El Ledger: lo que habría costado la energía sin el sistema y lo que se pagó de verdad",
      ],
      links: [
        { label: "Cómo bajan los costes", to: "/solutions/energy-costs/" },
        { label: "Calculadora: paneles y baterías", to: "/energy-sizing/#calculator" },
        { label: "La energía en la demo", to: "demo:energy" },
      ],
      image: "Un diorama: dos aerogeneradores, paneles solares, una casa y tres baterías, un gráfico de precios en un panel; de cada uno, un rayo fino al armario Rasbora.",
    },
    {
      title: "Fabricación: modernizar la planta",
      problem: "Una nave funciona desde hace años con máquinas sin telemetría: las paradas se notan tarde y se repara cuando ya se ha roto. Aparte está el aire comprimido: cerca del 10 % de la electricidad de una fábrica típica, y un sistema descuidado puede perder por fugas el 20-30 % de su aire comprimido.",
      does: [
        "El estado y las paradas de cada máquina con sensores de corriente y vibración, sin tocar su propio control",
        "Compresores: arranques escalonados, desgaste uniforme, consumo y fugas en cifras",
        "Un aviso antes de la avería, por la tendencia, no después",
        "Energía según la tarifa: el trabajo pesado en las horas baratas",
      ],
      links: [
        { label: "El taller de la demo", to: "/solutions/factory/" },
        { label: "Calcular la amortización", to: "/solutions/factory/economics/#calculator" },
        { label: "Tus equipos", to: "/your-equipment/" },
      ],
      image: "Una nave: un torno antiguo y un compresor, cada uno con un pequeño nodo, rayos al armario Rasbora; un operario con casco.",
    },
    {
      title: "Edificios y calor",
      problem: "Las bombas de calor, los depósitos y los fancoils de una casa, una oficina o un taller suelen funcionar «como los dejó el instalador»: calientan en las horas más caras y no saben cuánto consumió cada inquilino.",
      does: [
        "El calor se guarda en los depósitos cuando la energía es barata o hay sol",
        "Cada sala con su propia consigna, horario y margen de confort",
        "Un contador para cada unidad: la factura del inquilino sin discusiones",
        "La calefacción como parte de la energía: un solo sistema ve el calor y la electricidad",
      ],
      links: [
        { label: "Calculadora de calefacción", to: "/heating-planning/#calculator" },
        { label: "La calefacción en la demo", to: "demo:heating" },
      ],
      image: "Un edificio en sección: dos plantas con un radiador y un contador cada una, abajo un depósito de inercia, tuberías calientes y frías por la pared, fuera una bomba de calor, rayos al armario Rasbora.",
    },
    {
      title: "Cadena de frío y alimentación",
      problem: "Una cámara frigorífica que se calentó sin que nadie lo notara por la noche significa mercancía perdida y problemas en la auditoría. Los registros de temperatura para APPCC todavía se llevan a menudo a mano.",
      does: [
        "La temperatura de cada cámara sin interrupción, una alarma en cuanto sale de sus límites",
        "El registro para la auditoría se forma solo: cada valor y cada acción con su hora y su autor",
        "Los compresores de frío según la tarifa, con reserva de frío antes de las horas caras",
        "La IA detecta una cámara que empieza a mantener peor el frío, antes de la avería",
      ],
      links: [
        { label: "La vida de una alarma", to: "/engineers/data-flow/#alarm" },
        { label: "Funciona sin internet", to: "/architectures/standalone/#internet" },
      ],
      image: "Un almacén frigorífico: cuatro cámaras con escarcha en las puertas, una puerta iluminada en ámbar, dos unidades condensadoras, un gráfico de temperaturas en un panel; un operario.",
    },
    {
      title: "Logística y almacenes",
      problem: "Los grandes almacenes y las flotas de vehículos suponen zonas climáticas, cargadores, puertas e iluminación controlados por sistemas separados que no saben nada unos de otros.",
      does: [
        "Clima y luz de las zonas según horario y ocupación",
        "Carga de los vehículos en las horas baratas, sin superar nunca la potencia contratada",
        "Puertas, sensores y alarmas en una sola imagen",
        "Muchas instalaciones: una interfaz con permisos para cada una",
      ],
      links: [
        { label: "Todos los buses en un modelo", to: "/architectures/controller/#star" },
        { label: "Varias instalaciones juntas", to: "/architectures/multisite/" },
      ],
      image: "Un almacén: estanterías con palés, una carretilla cargando, una lámpara brillante y otra tenue, paneles solares en la pared del fondo sobre una puerta enrollable, rayos al armario Rasbora.",
    },
    {
      title: "Agricultura",
      problem: "Invernaderos, campo abierto, granjas verticales y colmenares son procesos lentos: lo que haces hoy se ve semanas después, cuando ya es tarde para corregirlo.",
      does: [
        "Clima, riego y luz del invernadero según el tiempo, el suelo y el estado de las plantas",
        "Una cámara y la visión artificial comparan cada día el campo con cómo estaba",
        "La IA nota una desviación semanas antes que el ojo",
        "Nodos ESP32 con batería donde no llega ningún cable",
      ],
      links: [
        { label: "Procesos lentos", to: "/solutions/slow-processes/" },
        { label: "Aprende de sus propios datos", to: "/learning-from-data/" },
      ],
      image: "Un invernadero junto a un campo en hileras, un dron con cámara encima, tres colmenas, pequeños sensores solares en el suelo, rayos al armario Rasbora.",
    },
    {
      title: "Agua y estaciones de bombeo",
      problem: "Una bomba que funciona en seco o contra una válvula cerrada muere en minutos, y una estación a menudo solo se nota cuando el agua deja de llegar.",
      does: [
        "Niveles, presión y corriente de las bombas sin interrupción: la marcha en seco y los atascos se ven al momento",
        "Protección en el nodo: la bomba se para sola, incluso sin conexión",
        "Bombas que se turnan, desgaste uniforme",
        "Energía según la tarifa: los depósitos se llenan en las horas baratas",
      ],
      links: [
        { label: "El nodo y su firmware", to: "/platform/#node" },
        { label: "Qué queda en el nodo y el PLC", to: "/architectures/controller/#levels" },
      ],
      image: "Una estación de bombeo: un depósito con indicador de nivel, dos bombas con tuberías, manómetros en las salidas, rayos al armario Rasbora.",
    },
    {
      title: "Laboratorios, farmacia y enología",
      problem: "Aquí cuentan la precisión y la prueba: la temperatura de fermentación, el tiempo, el orden de los pasos, y la respuesta a «¿quién cambió qué y cuándo?».",
      does: [
        "Control preciso de temperaturas y procesos con un registro de cada acción",
        "Todo el sistema simulado antes del hardware: una receta comprobada sin riesgo para un lote",
        "Roles y permisos: el operador ve lo suyo, el tecnólogo lo suyo",
        "La IA vigila las curvas y explica una desviación",
      ],
      links: [
        { label: "El camino de una orden, paso a paso", to: "/engineers/data-flow/#command" },
        { label: "Permisos de personas y programas", to: "/architectures/network-security/#rights" },
      ],
      image: "Tres depósitos de fermentación de acero inoxidable, una mesa de laboratorio con matraces y una pantalla con curvas, un operario; rayos al armario Rasbora.",
    },
    {
      title: "Acuarios, acuicultura y zoológicos",
      problem: "Los sistemas vivos no perdonan los fallos: unas horas sin oxígeno o con un calentador bloqueado, y la pérdida es irreparable. Cuidarlos a mano cada día lleva horas.",
      does: [
        "Luz, CO2, fertilizantes, cambios de agua, filtros y sondas, como un solo sistema",
        "Fallo seguro: cada salida que pueda hacer daño se cierra sola",
        "El mantenimiento y los suministros listados con meses de antelación",
        "Un acuario pensado para funcionar solo durante un año",
      ],
      links: [
        { label: "Automatización de sistemas de acuario", to: "/solutions/aquarium/" },
        { label: "Un acuario que funciona solo un año", to: "/solutions/aquarium/autonomy/" },
        { label: "El acuario en la demo", to: "demo:aquarium" },
      ],
      image: "Un acuario plantado con peces y su lámpara, al lado una bombona de CO2 y botellas de fertilizante, rayos al armario Rasbora.",
    },
  ],
  sourcesTitle: "Fuentes",
};
