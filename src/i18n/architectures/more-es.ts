// The Architectures section's second stage (2026-12-19): the gateway and the network of sites.
import type { ArchMore } from "./types";
import { SOURCES } from "./sources";

const status = { live: "Implementado", possible: "Posible", planned: "Previsto" } as const;

export const moreEs: ArchMore = {
  gateway: {
    title: "Una pasarela entre protocolos",
    description:
      "Rasbora como pasarela: lo que entra por Modbus, CAN, CANopen o MQTT sale por OPC UA, Sparkplug B, Modbus TCP o CANopen - a través de un modelo de dispositivos, con los nombres, las unidades y los permisos de la instalación; un Unified Namespace alimentado desde el edge; a qué velocidad y hasta dónde.",
    eyebrow: "Arquitecturas / Pasarela",
    h1: "Entra por un protocolo, sale por otro",
    lead: "El contador habla Modbus, el compresor CANopen y los sensores envían por wifi. El SCADA entiende OPC UA y la plataforma de datos espera MQTT. Rasbora se pone en medio: los lee a todos y responde a cada uno en su idioma.",
    pictureAlt: "A la izquierda, dispositivos de distintos buses - un contador de energía en un poste, un compresor, un pequeño nodo inalámbrico - unidos con finas líneas rojas al logotipo del armario de Rasbora; a la derecha, un arco ámbar con mensajes sube hasta un broker MQTT bajo un anillo dorado, y uno verde va a una pantalla SCADA",
    back: "Arquitecturas",
    status,
    contents: "En esta página",
    sections: [
      {
        id: "bridge",
        eyebrow: "Un modelo en el centro",
        title: "Primero entender, después transmitir",
        paragraphs: [
          "Un conversor sencillo copia el número del registro 40001 y lo pasa. Qué significa debe saberlo quien lo recibe. Rasbora lo aclara primero: esto es una temperatura en grados, esto una potencia en kilovatios, esto un relé con sus límites. Lo que sale ya se entiende.",
        ],
        points: [
          "Un valor leído una vez sale por todas las vías: OPC UA, Sparkplug B, Modbus TCP y CANopen.",
          "¿Ha cambiado el contador por uno de otra marca? Para Rasbora es el mismo dispositivo y el SCADA no nota nada.",
        ],
        figure: "bridge",
        alt: "A la izquierda, las entradas: Modbus RTU / TCP, nodos CAN, CANopen, nodos MQTT; en el centro, el modelo de dispositivos de Rasbora (un valor con su unidad, su hora, sus permisos); a la derecha, las salidas: servidor OPC UA, nodo Sparkplug B, servidor Modbus TCP, nodo CANopen",
        see: [{ label: "Las entradas: buses y protocolos", to: "/protocols/" }],
      },
      {
        id: "uns",
        eyebrow: "Unified Namespace",
        title: "Un lugar donde se ve toda la fábrica",
        paragraphs: [
          "Cuando cada sistema está unido a todos los demás, los cables y los ajustes se multiplican. Un Unified Namespace lo hace de otro modo: todos publican su estado actual en un solo lugar, normalmente un broker MQTT, y de allí toman el de los otros.",
          "Las reglas de ese lugar las pone Sparkplug B. Quien llega nuevo conoce enseguida todo el estado, y si alguien desaparece, todos se enteran. Rasbora participa como nodo Sparkplug B.",
        ],
        points: [
          "Envía solo lo que ha cambiado. Si se lo piden, repite el estado completo.",
          "Acepta órdenes solo donde están permitidas y en nombre del usuario elegido.",
          "La dirección de los datos: spBv1.0 / <grupo> / NDATA | DDATA ... / <nodo> / [<dispositivo>]. El grupo y el nodo los nombra usted.",
        ],
        picture: "uns",
        alt: "En el centro, un broker bajo un anillo dorado; a la izquierda, el armario de Rasbora y un horno le entregan su estado; a la derecha, una pantalla y un teléfono lo toman de allí; entre ellos no están conectados",
        see: [{ label: "MQTT y Sparkplug B", to: "/protocols/mqtt/#sparkplug" }],
      },
      {
        id: "maps",
        eyebrow: "Lo que decide un mapa",
        title: "Cada uno ve solo lo suyo",
        paragraphs: [
          "Una pasarela que lo abre todo es un agujero. Por eso cada salida de Rasbora tiene su propio mapa: qué se muestra y qué se puede cambiar.",
        ],
        points: [
          "Qué dispositivos se ven y con qué nombres (OPC UA, Sparkplug) o direcciones (Modbus, CANopen).",
          "La escala, cuando un protocolo solo transmite números enteros.",
          "La escritura, valor por valor. Al principio está desactivada.",
          "El mapa se edita en los ajustes y Rasbora lo comprueba antes de guardarlo.",
        ],
        picture: "maps",
        alt: "Ante el armario de Rasbora, cuatro cubos de colores: los valores de la instalación; la pantalla izquierda muestra tres, la derecha uno, y el cubo rojo bajo el candado no lo ve nadie",
        see: [
          { label: "Escrituras desde arriba", to: "/architectures/supervised/#writes" },
          { label: "Puertos y para quién", to: "/architectures/network-security/#ports" },
        ],
      },
      {
        id: "timing",
        eyebrow: "A qué velocidad",
        title: "Segundos, no milisegundos",
        paragraphs: [
          "El camino de un valor tiene dos pasos. Primero Rasbora lee el dispositivo por su bus y después actualiza los valores en las salidas: normalmente una vez por segundo, y eso se puede cambiar.",
        ],
        points: [
          "Para un operador, los informes, la energía y una plataforma de datos es suficiente.",
          "Parar una máquina en milisegundos es tarea de un cable o de un PLC. Una señal así nunca pasa por una pasarela.",
        ],
        picture: "timing",
        alt: "Detrás, el armario de Rasbora envía datos a una pantalla, con un reloj sobre la línea; delante, un pulsador de parada de emergencia está unido al compresor por su propio cable rojo, sin pasar por la pasarela",
        see: [{ label: "Dónde va un lazo", to: "/architectures/controller/#levels" }],
      },
    ],
    figures: {
      bridge: {
        inTitle: "Entradas",
        outTitle: "Salidas",
        modbus: "Modbus RTU / TCP",
        can: "Nodos CAN",
        canopen: "Dispositivos CANopen",
        mqtt: "Nodos MQTT",
        model: "Modelo de dispositivos",
        modelSub1: "valor + unidad + hora",
        modelSub2: "nombre - propietario - permisos",
        opcua: "Servidor OPC UA",
        sparkplug: "Nodo Sparkplug B",
        modbusOut: "Servidor Modbus TCP",
        canopenOut: "Nodo CANopen (EDS)",
      },
    },
    nexus: {
      eyebrow: "En Rasbora",
      title: "Qué funciona ya y qué está por venir",
      lead: "En la demo, el contador de red (Modbus), el compresor (CANopen) y el PLC del horno salen a la vez por las cuatro interfaces.",
      items: [
        { status: "live", text: "Cuatro entradas (Modbus RTU / TCP, CAN, CANopen, MQTT) y cuatro salidas (OPC UA, Sparkplug B, Modbus TCP, CANopen)." },
        { status: "live", text: "Un valor se lee una vez y todas las salidas muestran lo mismo." },
        { status: "live", text: "Un mapa para cada salida: nombres, direcciones, escala, permiso de escritura." },
        { status: "live", text: "Un nodo Sparkplug B para un Unified Namespace: al principio el estado completo, después solo los cambios, y un aviso si desaparece." },
        { status: "live", text: "La página Comunicación -> Interfaces: quién se conectó a cada salida, qué pidió y escribió, qué se le rechazó." },
        { status: "possible", text: "Otras entradas, como BACnet o M-Bus: para cada una hay que añadir un transporte al servicio de dispositivos." },
        { status: "planned", text: "Salidas cifradas: OPC UA con certificados, MQTT con TLS." },
      ],
      links: [
        { label: "La demo en vivo", to: "/demo/" },
        { label: "OPC UA", to: "/protocols/opcua/" },
        { label: "Qué va por cada canal", to: "/engineers/data-flow/#channels" },
      ],
    },
    sourcesTitle: "Fuentes",
    sources: [SOURCES.uns, SOURCES.sparkplug, SOURCES.mqtt5, SOURCES.opcuaPart3, SOURCES.modbusTcp, SOURCES.ciaCanopen],
  },

  multisite: {
    title: "Una red de instalaciones",
    description:
      "Varias instalaciones, cada una con su Rasbora: cómo verlas todas - en la pantalla de su propio Rasbora, en un broker común (Unified Namespace), en un SCADA o a través de un agente de IA. Qué decide cada instalación por sí misma y qué falta todavía.",
    eyebrow: "Arquitecturas / Varias sedes",
    h1: "Muchas instalaciones, cada una dueña de sí misma",
    lead: "Tres talleres, una casa y otra de vacaciones, las decenas de salas de calderas de una empresa de servicios. Cada instalación trabaja por sí misma, pero alguien tiene que verlas todas. Aquí hay cuatro maneras de hacerlo y, con franqueza, lo que todavía falta.",
    pictureAlt: "Delante, tres pequeñas superficies, cada una con su armario de Rasbora y su máquina - un compresor, un horno, un acuario; desde el logotipo de cada armario, un arco ámbar con un mensaje sube hasta un único broker MQTT sobre una columna alta detrás de ellas, bajo un anillo dorado",
    back: "Arquitecturas",
    status,
    contents: "En esta página",
    sections: [
      {
        id: "each",
        eyebrow: "Cada instalación",
        title: "Cada instalación trabaja por sí misma",
        paragraphs: [
          "En cada instalación hay un Rasbora propio, con sus dispositivos, procesos, reglas de seguridad, historial y usuarios. Si se pierde la conexión con la central, simplemente deja de verse desde arriba. El control en el lugar continúa. Esta regla vale para las cuatro maneras que siguen.",
        ],
        alt: "Abajo, tres instalaciones, cada una con su Rasbora; un canal protegido (VPN o HTTPS) sube desde ellas a tres lugares: un broker común con un SCADA o una plataforma de datos, su Rasbora y un agente de IA",
        figure: "sites",
        see: [{ label: "Segmentos de una instalación", to: "/architectures/reliability/#segments" }, { label: "Instalación autónoma", to: "/architectures/standalone/" }],
      },
      {
        id: "link",
        eyebrow: "Un Rasbora para los demás",
        title: "Instalaciones remotas en su pantalla",
        paragraphs: [
          "El Rasbora de otro lugar envía sus informes al suyo: lecturas, problemas, trabajos pendientes. Un controlador de otra marca puede hacer lo mismo. Los primeros en usarlo son los acuarios: los cercanos y los lejanos están en una misma lista y se abren igual.",
        ],
        points: [
          "La conexión la inicia siempre el lado remoto, por HTTPS y con su propia clave. Allí no se abren puertos ni hace falta una VPN.",
          "Con la respuesta recoge los cambios que usted hizo.",
          "¿Se ha perdido la conexión? Usted ve el último estado y su cambio espera.",
          "Su cambio no sobrescribe lo que entretanto se cambió en el lugar.",
        ],
        note: "Lo probamos con dos ordenadores: un Raspberry Pi 4 enviaba sus informes a un portátil. Sus diez acuarios aparecieron en el parque junto a los locales. Cortamos la conexión dos minutos y cambiamos los ajustes de dos acuarios. Al volver, un cambio se aplicó en cerca de medio minuto. El otro lo rechazó el Raspberry Pi, porque ese mismo ajuste se había cambiado entretanto en el lugar. La prueba se hizo en una red doméstica, sin HTTPS.",
        picture: "link",
        alt: "Una persona ante una pantalla con tres fichas de colores; dos instalaciones remotas - un acuario con un armario de Rasbora y un horno con otro controlador - envían sus informes a esa pantalla",
        see: [
          { label: "El parque de acuarios", to: "/solutions/aquarium/#park" },
          { label: "Cómo se configura", to: "/docs/modules/aquarium/park/" },
          { label: "El centro pide, el segmento decide: la prueba", to: "/architectures/reliability/#checked" },
        ],
      },
      {
        id: "broker",
        eyebrow: "Un broker común",
        title: "Todas las instalaciones en el broker de la empresa",
        paragraphs: [
          "Cada Rasbora publica sus datos en el broker de la empresa como nodo Sparkplug B: el grupo es común, el nombre del nodo es propio. Un SCADA o una plataforma de datos ve todas las instalaciones en un solo árbol.",
        ],
        points: [
          "Una instalación se ha desconectado: lo avisa el broker.",
          "Una instalación ha vuelto: envía su estado completo.",
          "Rasbora todavía no sabe cifrar esta conexión, así que por internet va solo dentro de una VPN.",
        ],
        picture: "broker",
        alt: "Tres armarios de Rasbora; dos envían mensajes al broker de la empresa, la línea del tercero está rota y su ficha en la pantalla de al lado es roja",
        see: [
          { label: "El Unified Namespace", to: "/architectures/gateway/#uns" },
          { label: "Acceso remoto", to: "/architectures/network-security/#remote" },
        ],
      },
      {
        id: "scada",
        eyebrow: "Un SCADA",
        title: "Un SCADA lee cada instalación",
        paragraphs: [
          "En cada instalación funciona su propio servidor OPC UA; el SCADA se conecta a todos y los muestra juntos. Qué se muestra y qué se puede cambiar lo decide cada instalación.",
        ],
        points: [
          "El servidor OPC UA aún trabaja sin cifrado. Estas conexiones deben ir dentro de la VPN de la empresa, no por internet abierto.",
        ],
        picture: "scada",
        alt: "Una persona ante una pantalla grande; desde el armario de cada una de las tres instalaciones llega su propia línea protegida con candado",
        see: [{ label: "Bajo SCADA", to: "/architectures/supervised/" }],
      },
      {
        id: "agent",
        eyebrow: "Un agente de IA",
        title: "Preguntar por todas a la vez",
        paragraphs: [
          "Cada Rasbora tiene su propio servidor MCP. Un agente de IA, por ejemplo Claude Code, puede conectarse a varios al mismo tiempo. Para cada instalación tiene una clave aparte y los permisos que esa instalación le dio.",
        ],
        points: [
          "Comparar cuánta energía gastan las instalaciones.",
          "Encontrar aquella cuya calefacción se comporta de otro modo.",
          "Proponer el mismo cambio a cada una. En el nivel «Confirmar», lo acepta o lo rechaza una persona de esa instalación.",
        ],
        picture: "agent",
        alt: "La IA sobre tres instalaciones; a cada armario llega su propia línea, y de cada una cuelga una llave de otro color",
        see: [{ label: "Permisos y funciones", to: "/architectures/network-security/#rights" }, { label: "Permisos de la IA y protección ante errores", to: "/ai-control/" }],
      },
      {
        id: "limits",
        eyebrow: "Todavía no",
        title: "Lo que todavía falta",
        paragraphs: [
          "Con muchas instalaciones, una parte del trabajo aún hay que hacerla en cada una por separado.",
        ],
        points: [
          "En una misma pantalla solo se reúnen los acuarios; la energía y la calefacción, todavía no. Para ellas están el SCADA, la plataforma de datos o el agente de IA.",
          "No hay usuarios comunes: las personas y las funciones se añaden en cada instalación.",
          "Los ajustes no se copian solos. Se pueden trasladar a mano: guardar una instantánea del sistema y cargarla en la nueva instalación.",
        ],
      },
    ],
    figures: {
      sites: {
        above: "Desde dónde se ven todas",
        scada: "SCADA / plataforma de datos",
        main: "Su Rasbora",
        agent: "Agente de IA",
        channel: "Canal protegido: VPN o HTTPS",
        toScada: "Sparkplug B / OPC UA",
        toMain: "informes",
        mcp: "MCP",
        site: "Instalación",
        ne: "Rasbora",
        buses: "sus buses y dispositivos",
      },
    },
    nexus: {
      eyebrow: "En Rasbora",
      title: "Qué funciona ya y qué está por venir",
      lead: "Cada instalación tiene un Rasbora completo. Unirlas solo añade la vista desde arriba.",
      items: [
        { status: "live", text: "Cada instalación trabaja por sí misma: control, reglas de seguridad, historial y usuarios propios." },
        { status: "live", text: "Acuarios remotos en su pantalla: estado, trabajos, problemas y ajustes. Por HTTPS, sin puertos abiertos en su lado." },
        { status: "live", text: "Instalaciones en un broker común, cada una con su nombre; en cada una, un servidor OPC UA para un mismo SCADA." },
        { status: "live", text: "Un agente de IA para varias instalaciones, con una clave y un nivel de acceso para cada una." },
        { status: "live", text: "Una instantánea del sistema lleva los ajustes de una instalación a un ordenador nuevo." },
        { status: "possible", text: "Unir instalaciones por internet: una VPN hasta el broker o el SCADA." },
        { status: "planned", text: "TLS en los enlaces Sparkplug y OPC UA; una API pública y versionada para construir sobre muchas instalaciones." },
      ],
      links: [
        { label: "Integraciones e IA", to: "/integrations/" },
        { label: "Conexiones y MCP", to: "/docs/ai/connections/" },
        { label: "Red y seguridad", to: "/architectures/network-security/" },
      ],
    },
    sourcesTitle: "Fuentes",
    sources: [SOURCES.uns, SOURCES.sparkplug, SOURCES.opcuaPart1, SOURCES.mcp, SOURCES.wireguard, SOURCES.iec62443],
  },
};
