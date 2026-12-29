// The Platform page in Spanish (the Ukrainian one - uk.ts - is the original).
import type { PlatformContent } from "./types";

export const es: PlatformContent = {
  lead: "Un solo entorno de ejecución, del cable a la decisión. El sensor junto a la máquina, el proceso que la maneja, la pantalla del operador y el asistente de IA trabajan con los mismos datos, en un ordenador en la instalación, y cada capa hace solo su trabajo.",
  diagramTitle: "El recorrido de un valor",
  diagramLead: "En un extremo del bus, un ordenador de la clase Raspberry Pi; en el otro, nodos con sus dispositivos (en la imagen, agrupados en acuarios). Un valor recorre cinco pasos y después lo leen a la vez todos los que lo necesitan. Pulse un paso para leer sobre él en detalle.",
  steps: [
    { title: "Dispositivos", text: "Sensores y actuadores, físicos o simulados", to: "#devices" },
    { title: "Nodos", text: "Controladores en el bus: STM32, ESP32", to: "#node" },
    { title: "Buses", text: "CAN, CANopen, Modbus RTU / TCP, MQTT", to: "#node-bus" },
    { title: "Pasarela", text: "EdgeX Foundry y el device-service", to: "#gateway" },
    { title: "Bus de eventos", text: "Cada valor y cada comando, en vivo", to: "#bus" },
  ],
  consumers: {
    title: "Leen los mismos datos",
    text: "Nadie guarda su propia copia: todos miran una sola fuente",
    items: [
      { label: "Procesos", to: "#processes" },
      { label: "Simulador", to: "#model" },
      { label: "Panel e interfaz", to: "#people" },
      { label: "Asistente de IA y MCP", to: "/integrations/#ai" },
    ],
  },
  journey: {
    title: "Un ejemplo: 25,8 °C en el agua de un acuario",
    lead: "Cómo una medida se convierte, en una fracción de segundo, en una decisión, una línea de historia y una cifra en la pantalla.",
    picture: { name: "journey", alt: "El camino de un valor: la sonda en el acuario, el nodo bajo él, los mensajes por el cable CAN naranja hasta el armario de Rasbora; de él, la orden de vuelta al calentador, el gráfico del historial, la pantalla del operador y un móvil" },
    steps: [
      "Un DS18B20 en el agua da su temperatura por 1-Wire; el nodo bajo el acuario lo lee varias veces por segundo, quita el ruido y ve el agua 0,2 °C más fría: un cambio por encima de su umbral.",
      "El nodo mete el valor en una trama CAN y lo envía por el bus. Si nada hubiera cambiado, enviaría igualmente su latido: el silencio en el bus significa \"todo estable\", no \"algo se rompió\".",
      "Nuestro device-service en el ordenador recibe la trama, reconoce el nodo y el dispositivo y entrega a EdgeX no bytes, sino un valor: \"Planted Aquascape, temperature, 25,8 °C, 08:14:03\".",
      "El valor se convierte en un evento del bus de eventos. Ya no importa de dónde vino (CAN, MQTT o la simulación): a partir de aquí, todos ven el mismo registro.",
      "El proceso del acuario recibe el evento y decide encender el calentador. Antes de que la orden baje, la comprobación de estado se asegura de que el calentador y el enfriador nunca funcionen a la vez.",
      "En ese mismo instante cambia la cifra en el Panel del operador, el valor entra en la historia y la orden en el registro con su autor; y el asistente de IA, si se le pregunta, ve lo mismo que la persona.",
    ],
  },
  devices: {
    eyebrow: "01 / Campo - los dispositivos",
    title: "Los dispositivos: qué mide y qué actúa",
    lead: "Un dispositivo es una medida o una acción: la temperatura del agua, la presión de un depósito, el relé de una bomba. Los sensores y actuadores se conectan a un nodo; los equipos con controlador propio, directamente al bus. En el sistema todos se ven igual: un rol, un valor, una unidad y una hora.",
    parts: [
      {
        id: "sense",
        title: "Los sensores cuentan lo que pasa",
        text: [
          "Temperatura, humedad, presión, nivel, caudal, pH, corriente, potencia: cada sensor convierte algo real en un número. Una cámara también es un sensor: la IA mira la imagen y lo que encuentra pasa a ser una lectura más.",
          "Un número solo dice poco, así que el sistema sabe más de cada sensor: dónde está, en qué unidad mide, qué valores son normales para él y cuándo respondió por última vez. Si un sensor calla o marca algo imposible, se ve, y ningún proceso trabaja con una cifra inventada.",
        ],
        built: [{ label: "El catálogo de dispositivos", to: "/library/#device" }, { label: "pH, conductividad, nivel", to: "/solutions/aquarium/water-quality/" }, "Presión, caudal, potencia", { label: "Cámara con IA", to: "/library/#node" }],
        alt: "Sobre una plataforma: un manómetro en una tubería, una sonda en un vaso de agua, un contador de energía y una cámara en su trípode",
      },
      {
        id: "act",
        title: "Los actuadores hacen el trabajo",
        text: [
          "Un relé, una bomba, una válvula, un calentador, una lámpara, un motor. Unos solo tienen dos estados, encendido y apagado; otros aceptan un número: brillo, velocidad, consigna.",
          "Una orden no significa que haya ocurrido algo. Por eso, siempre que se puede, el sistema tiene al lado una medida: la corriente de la bomba, la potencia de un canal de luz, el caudal de la tubería. Si la orden salió y no hay corriente, una persona se entera enseguida y no a la mañana siguiente.",
        ],
        built: [{ label: "El catálogo de dispositivos", to: "/library/#device" }, "Válvulas, motores, calentadores", { label: "Bombas dosificadoras", to: "/solutions/aquarium/fertilizers/" }, { label: "Luz: canales y potencia", to: "/solutions/aquarium/light/" }],
        alt: "Sobre una plataforma: una bomba, una válvula motorizada en una tubería, una bomba dosificadora con su botella y una lámpara sobre una planta",
      },
      {
        id: "ready",
        title: "Equipos que ya tienen su controlador",
        text: [
          "Un contador, un inversor, un variador de frecuencia, una bomba de calor, un PLC. Ya traen su propia electrónica y no hace falta cambiarla: el sistema se conecta a su interfaz, lee los valores y, si está permitido, escribe consignas. La protección propia de la máquina sigue siendo suya.",
          "Si no hay controlador o su protocolo es cerrado, se coloca al lado un nodo con sensores y relés. Así entra en el sistema también una máquina antigua.",
        ],
        built: [{ label: "Modbus RTU / TCP", to: "/protocols/modbus/#equipment" }, { label: "CANopen", to: "/protocols/can/#canopen" }, { label: "Un PLC bajo Rasbora", to: "/protocols/opcua/#plc" }, { label: "Máquinas antiguas", to: "/your-equipment/" }],
        alt: "Sobre una plataforma: un compresor con pantalla, un variador con su motor, un PLC en un armario pequeño y una bomba de calor",
      },
    ],
    twin: { text: "Cada dispositivo puede ser físico o simulado.", label: "Cómo funciona el gemelo", to: "#node-twin" },
  },
  sections: [
    {
      id: "gateway",
      eyebrow: "02 / Pasarela",
      title: "Cada dispositivo entra por una sola puerta",
      text: [
        "Cada fabricante tiene su protocolo, y cada protocolo sus manías. Si la lógica de control sabe por qué cable habla cada dispositivo, cualquier cambio de equipo obliga a reescribir la lógica. Por eso Rasbora tiene una sola puerta, y lo que la cruza se ve siempre igual: un dispositivo, su valor, la hora, la unidad.",
        "Bajo esa puerta está EdgeX Foundry, la plataforma abierta para el edge que acoge la Linux Foundation (LF Edge), sin atarse a ningún fabricante, procesador ni sistema operativo. Los buses los atiende nuestro propio device-service en Go: CAN mediante SocketCAN, una interfaz de red corriente de Linux, Modbus RTU y TCP para contadores, inversores y controladores, y MQTT para los nodos inalámbricos. Cada bus se conecta por una única interfaz de transporte, así que el siguiente bus es un paquete más, no reescribir el núcleo.",
        "Por la misma puerta entra el mundo que rodea la instalación: los precios del mercado eléctrico, la previsión del tiempo, el calendario de festivos. Para un proceso, el precio de mañana es un valor como la temperatura del agua.",
      ],
      points: [
        "Los dispositivos se encuentran por su rol (heater, pump, meter) y se registran en marcha, sin reiniciar",
        "Dispositivos virtuales para todo lo que aún no está construido, con los mismos perfiles y comandos",
        "Fuentes externas (precios, tiempo, calendarios) junto a los sensores propios",
      ],
      visual: "devices-expanded",
      alt: "La página Dispositivos: un dispositivo desplegado, con su backend, su nombre en EdgeX, su valor y sus ajustes",
      picture: { name: "gateway", alt: "Una sola puerta: los cables de los nodos (CAN), de un compresor (RS-485) y de un inversor (Ethernet), el Wi-Fi de un nodo inalámbrico y los precios y el tiempo de fuera entran en el armario por una puerta iluminada" },
      links: [
        { label: "Sin límites de bus ni fabricante", to: "/capabilities/#universal" },
        { label: "Los dispositivos en la documentación", to: "/docs/platform/devices/devices/" },
      ],
    },
    {
      id: "model",
      eyebrow: "03 / Modelo",
      title: "La instalación vive en el sistema como un modelo",
      text: [
        "Sobre la pasarela, el sistema guarda un modelo de toda la instalación: qué nodos hay, qué dispositivos tiene cada uno y con qué rol, qué procesos los usan, cómo se agrupa todo en edificios, plantas y salas. No es un dibujo en papel: es con lo que trabajan los procesos, el Panel y la IA.",
        "Cada nodo y cada dispositivo del modelo puede ser físico o simulado, y pasa de uno a otro en marcha. Uno simulado da los valores que daría el real y acepta los mismos comandos. Así se construye y se comprueba un sistema antes de comprar el primer sensor, y así su gemelo sustituye un nodo averiado durante un día sin que el resto de la instalación lo note.",
        "El modelo sabe también lo que nunca debe pasar. Las reglas de estado viven en el nodo; por ejemplo, \"el calentador y el enfriador nunca funcionan a la vez\". Una orden que llevaría a un estado prohibido se rechaza antes de llegar al hardware, la envíe quien la envíe: una persona, un proceso o la IA.",
      ],
      points: [
        "Físico / simulado por nodo, sin reiniciar",
        "Tipos de nodos y dispositivos de la Biblioteca, con sus límites, fotos y documentación",
        "Los estados prohibidos se rechazan antes de que una orden salga al bus",
      ],
      visual: "simulator",
      alt: "El simulador: nodos y dispositivos simulados con sus valores",
      links: [
        { label: "Un gemelo antes del hardware", to: "#node-twin" },
        { label: "El simulador en la documentación", to: "/docs/platform/devices/simulator/" },
      ],
    },
    {
      id: "bus",
      eyebrow: "04 / Bus e historial",
      title: "Todo lo que pasa por los buses se ve al momento y se recuerda",
      text: [
        "Dentro del sistema, cada valor, cada orden y cada cambio de estado es un evento en un solo bus (RabbitMQ). Puede escucharlo quien quiera: un proceso, sus propios dispositivos; el registro, todo; el Panel, lo que ve su rol. Nadie consulta a nadie y un oyente nuevo no rompe nada.",
        "Los eventos llegan al navegador por un WebSocket, de modo que la pantalla se actualiza sola, sin botón de recargar, pero cada persona recibe solo los objetos sobre los que tiene permisos. Lo que vale la pena guardar va a TimescaleDB: series temporales con agregados por hora y por día que la base de datos mantiene sola en segundo plano; por eso un gráfico de un año se abre tan rápido como uno de una hora.",
        "Al lado viven los registros: quién dio una orden, cuándo y en nombre de quién (una persona, un proceso o la IA), y los mensajes de los procesos en tres niveles (aviso, error, mensaje) con grupos, sonido y luz en el nodo del operador.",
      ],
      points: [
        "Eventos en vivo, en el momento en que ocurren",
        "Series temporales con agregados por hora y por día",
        "Registros de órdenes, dispositivos y mensajes, con sus autores",
        "Avisos y errores por niveles y grupos, un centro de notificaciones",
      ],
      visual: "live-events",
      alt: "Eventos en vivo: valores, órdenes y mensajes en el momento en que ocurren",
      picture: { name: "bus", alt: "El anillo de eventos: los valores y las órdenes circulan por él; un proceso, la base del historial, los registros y una pantalla lo escuchan, y un nodo del bus lo alimenta" },
      links: [
        { label: "Comunicación", to: "/docs/platform/devices/communication/" },
        { label: "Registros", to: "/docs/platform/logs/logs/" },
      ],
    },
    {
      id: "processes",
      eyebrow: "05 / Procesos",
      title: "Un control que no espera a una persona",
      text: [
        "Un proceso es la lógica de control de un tipo: la calefacción de un edificio, un campo de energía, la luz de un acuario, la ronda de un técnico de servicio. Funciona al ritmo del orquestador (lee sus dispositivos, decide, da órdenes, publica sus métricas y mensajes) y lo hace en la instalación, sin internet.",
        "Los ajustes de un proceso se comprueban con el esquema de su tipo, así que un ajuste erróneo se ve antes de guardarlo, no cuando algo se rompe. Si alguien cambió mientras tanto los mismos ajustes, el guardado se rechaza: nadie sobrescribe en silencio el trabajo de otro. Un proceso puede actuar en nombre de una persona, con sus permisos y su nombre en los registros: así un proceso de mantenimiento hace el trabajo de un técnico.",
        "Cada orden sigue el mismo camino sea quien sea su autor (una persona en el Panel, el propio proceso o una propuesta de la IA) y pasa las mismas comprobaciones de seguridad. Mientras tanto, el nodo mantiene sus propios límites, de modo que ni siquiera una parada de la plataforma dejará una bomba funcionando en seco.",
      ],
      points: [
        "Ajustes con esquema, órdenes, grupos, mensajes en tres niveles",
        "Reglas de seguridad que ninguna orden rompe, ni de una persona ni de la IA",
        "Un proceso puede actuar en nombre de una persona, con sus permisos",
        "Un nodo mantiene su tarea aunque la plataforma calle",
      ],
      visual: "processes-expanded",
      alt: "La página Procesos: el proceso del campo de energía desplegado, con su panel, sus modos y sus baterías",
      links: [
        { label: "Los procesos en la documentación", to: "/docs/platform/processes/" },
        { label: "Módulos: energía, calefacción, tiempo", to: "/docs/modules/" },
      ],
    },
    {
      id: "people",
      eyebrow: "06 / Personas e IA",
      title: "Todos miran los mismos datos, cada uno los suyos",
      text: [
        "Las personas trabajan mediante roles. Un rol es una tabla: qué objetos ve, cuáles maneja, cuáles configura, qué páginas recibe. El propietario lo ve todo, para mirar; el operador de calefacción, sus edificios; un inquilino, solo su unidad y su contador. Los permisos los comprueba el servidor, así que la interfaz nunca muestra lo que el rol no tiene ni deja hacer lo que no le está permitido.",
        "El Panel es un árbol de carpetas, avatares y componentes, igual para cada instalación: un edificio, una planta, una sala, un dispositivo. Cada rol ve lo suyo, en cuatro idiomas, en tema claro u oscuro. Una instalación también puede abrirse a todos sin iniciar sesión: un rol de invitado muestra la página pública que usted eligió para él.",
        "El asistente de IA es un participante más con las mismas reglas. Ve lo que ve una persona con ese rol, explica, analiza y propone cambios, y para cada área decide una persona: solo lectura, cada cambio con confirmación o acciones propias con registro. Mediante MCP, las mismas herramientas están abiertas a sus propios agentes, cada uno con su propia cuenta de servicio y sus roles.",
      ],
      points: [
        "Roles sobre objetos y secciones; el rol actual, en la cabecera",
        "Un Panel por rol, roles de invitado para páginas públicas",
        "La IA en Off / Confirm / Auto para cada área",
        "MCP para sus propios agentes, con sus roles y un registro de llamadas",
      ],
      visual: "roles",
      alt: "La página Roles: lo que cada rol puede ver y cambiar",
      links: [
        { label: "Integraciones e IA", to: "/integrations/" },
        { label: "Los roles en la demo", to: "/docs/getting-started/roles/" },
        { label: "El asistente de IA en la documentación", to: "/docs/ai/" },
      ],
    },
    {
      id: "operations",
      eyebrow: "En la instalación",
      title: "Funciona sin supervisión en hardware modesto",
      text: [
        "Todo el sistema es una pila de contenedores Docker Compose en un solo ordenador, desde una Raspberry Pi hasta un servidor industrial. Se instala en el sitio, junto al bus, y no necesita la nube: los horarios, las reglas, la historia y la interfaz funcionan sin internet. Internet solo hace falta para lo que llega de fuera: los precios, la previsión del tiempo, un modelo de IA en la nube si eligió uno.",
        "La interfaz web se abre desde cualquier navegador de la red de la instalación o por una entrada segura desde fuera, y los datos se quedan en el sitio. Una instantánea del sistema guarda una copia de todo (ajustes, modelo, historia) y la restaura en hardware nuevo; los registros se pueden descargar o vaciar y los comandos del equipo, ejecutar desde la interfaz.",
      ],
      points: [
        "Una pila Docker Compose, en una Pi o en un servidor",
        "Sin cuenta en la nube para el trabajo en la instalación",
        "Instantáneas del sistema: copia y restauración",
        "API REST y MCP para integraciones",
      ],
      visual: "stack",
      alt: "",
      links: [
        { label: "Raspberry Pi o un servidor", to: "/hardware/raspberry-pi/" },
        { label: "La operación en la documentación", to: "/docs/operations/" },
      ],
    },
  ],
  stackBox: {
    title: "Un ordenador en la instalación",
    site: "Raspberry Pi o servidor, Docker Compose",
    groups: [
      { title: "Hardware", items: ["EdgeX Foundry", "device-service (Go): CAN, MQTT"] },
      { title: "Núcleo", items: ["api: el modelo, permisos, IA", "orchestrator: el ritmo de los procesos"] },
      { title: "Bus", items: ["RabbitMQ", "pasarela WebSocket"] },
      { title: "Datos", items: ["PostgreSQL + TimescaleDB", "Redis: valores en vivo"] },
      { title: "Interfaz", items: ["React, cuatro idiomas"] },
    ],
    // the outside services and the people / agents - each to its page (2026-12-01, the user; the phone - the demo on a phone, 2026-12-02)
    outside: { label: "Desde fuera, si lo desea", items: [{ text: "precios", to: "/integrations/#services" }, { text: "tiempo", to: "/docs/modules/weather/" }, { text: "un modelo de IA en la nube", to: "/docs/ai/connections/" }] },
    people: [
      { label: "Personas", items: [{ text: "navegador", to: "/docs/platform/dashboard/" }, { text: "teléfono", to: "/docs/examples/phone/" }] },
      { label: "agentes", items: [{ text: "MCP", to: "/integrations/#mcp" }] },
    ],
  },
  sourcesTitle: "Fuentes",
};
