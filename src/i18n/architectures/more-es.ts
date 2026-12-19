// The Architectures section's second stage (2026-12-19): the gateway and the network of sites.
import type { ArchMore } from "./types";
import { SOURCES } from "./sources";

const status = { live: "Implementado", possible: "Posible", planned: "Previsto" } as const;

export const moreEs: ArchMore = {
  gateway: {
    title: "Una pasarela entre protocolos",
    description:
      "Nexus Edge como pasarela: lo que entra por Modbus, CAN, CANopen o MQTT sale por OPC UA, Sparkplug B, Modbus TCP o CANopen - a través de un modelo de dispositivos, con los nombres, las unidades y los permisos de la instalación; un Unified Namespace alimentado desde el edge; a qué velocidad y hasta dónde.",
    eyebrow: "Arquitecturas / Pasarela",
    h1: "Entra por un protocolo, sale por otro",
    lead: "Una fábrica tiene contadores en RS-485, una máquina en CANopen, sensores en wifi - y un SCADA que habla OPC UA, una plataforma de datos que lee MQTT. Entre ellos hay una pasarela. Nexus Edge no lo hace traduciendo tramas, sino pasando cada valor por su propio modelo de la instalación: un valor recibe una sola vez su nombre, su unidad y su propietario, y todas las interfaces muestran lo mismo.",
    pictureAlt: "A la izquierda, dispositivos de distintos buses - un contador de energía en un poste, un compresor, un pequeño nodo inalámbrico - unidos con finas líneas rojas al logotipo del armario de Nexus Edge; a la derecha, un arco ámbar con mensajes sube hasta un broker MQTT bajo un anillo dorado, y uno verde va a una pantalla SCADA",
    back: "Arquitecturas",
    status,
    contents: "En esta página",
    sections: [
      {
        id: "bridge",
        eyebrow: "Un modelo en el centro",
        title: "No un traductor de tramas, sino un modelo",
        paragraphs: [
          "Un conversor de protocolos sencillo copia el registro 40001 a un tópico o a un nodo, y cada consumidor tiene que saber qué significa ese número. Nexus Edge lee un dispositivo por su propio bus y lo lleva al modelo de dispositivos - una temperatura en grados, una potencia en kilovatios, un relé con sus límites -, y las interfaces exportan ese modelo. Si un contador se cambia por el de otro fabricante, el dispositivo sigue siendo el mismo y el SCADA no nota nada.",
          "Cada entrada alimenta cada salida: un valor leído por Modbus RTU puede ser a la vez una variable OPC UA, una métrica Sparkplug B y un objeto CANopen, a partir de la misma lectura.",
        ],
        figure: "bridge",
        alt: "A la izquierda, las entradas: Modbus RTU / TCP, nodos CAN, CANopen, nodos MQTT; en el centro, el modelo de dispositivos de Nexus Edge (un valor con su unidad, su hora, sus permisos); a la derecha, las salidas: servidor OPC UA, nodo Sparkplug B, servidor Modbus TCP, nodo CANopen",
        see: [{ label: "Las entradas: buses y protocolos", to: "/protocols/" }],
      },
      {
        id: "uns",
        eyebrow: "Unified Namespace",
        title: "El edge alimenta un único espacio de nombres",
        paragraphs: [
          "Un Unified Namespace es un único lugar - normalmente un broker MQTT - donde cada sistema publica su estado actual bajo una jerarquía con los nombres de la empresa, y del que cada otro sistema se suscribe, en lugar de enlaces punto a punto entre cada pareja. Sparkplug B da forma a ese espacio: grupos, nodos, dispositivos, métricas con sus tipos, nacimientos que cuentan a quien llega todo el estado, y muertes que avisan a todos de lo que ya no está.",
          "Nexus Edge se une a él como nodo Sparkplug B: el mapa nombra el grupo y el nodo, las métricas y cuáles puede mandar un host. Los valores de la instalación aparecen en el espacio de nombres por excepción - solo lo que cambia -, y la petición de renacimiento de un host devuelve el estado completo.",
        ],
        points: [
          "Tópico: spBv1.0 / <grupo> / NDATA | DDATA ... / <nodo> / [<dispositivo>] - el grupo y el nodo, del mapa.",
          "Nacimientos con nombres, alias y tipos; datos por excepción solo con alias; la muerte del nodo como Will del broker.",
          "Órdenes de un host (NCMD / DCMD) solo donde el mapa y la métrica lo permiten, ejecutadas en nombre del usuario de la interfaz.",
        ],
        see: [{ label: "MQTT y Sparkplug B", to: "/protocols/mqtt/#sparkplug" }],
      },
      {
        id: "maps",
        eyebrow: "Lo que decide un mapa",
        title: "Cada salida muestra solo lo que se le da",
        paragraphs: [
          "Una pasarela que lo expone todo es un agujero, no una pasarela. Cada interfaz de Nexus Edge tiene su propio mapa: qué dispositivos muestra, sus nombres (un nombre de exploración OPC UA, una métrica Sparkplug) o direcciones (un registro Modbus, un índice CANopen), la escala donde un protocolo necesita enteros y, por etiqueta, una marca de escritura desactivada hasta que alguien la activa. Los mapas se editan en los ajustes del proceso y los comprueba el mismo esquema que usa la API.",
        ],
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
          "Dos relojes marcan el camino de un valor: cada cuánto se lee su dispositivo en su propio bus y cada cuánto refrescan las interfaces los valores que exportan - una vez por segundo por defecto, un ajuste del servicio. Es lo adecuado para la supervisión, una plataforma de datos, la energía y los informes; no es un enlace para un enclavamiento entre dos máquinas. Una señal que debe parar una máquina en milisegundos sigue cableada o en un PLC, nunca a través de una pasarela.",
        ],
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
      eyebrow: "En Nexus Edge",
      title: "Qué tiene la pasarela",
      lead: "En la demo, el contador de red (Modbus), el compresor (CANopen) y el PLC del horno salen a la vez por las cuatro interfaces.",
      items: [
        { status: "live", text: "Cuatro entradas (Modbus RTU / TCP, CAN, CANopen, MQTT) y cuatro salidas (OPC UA, Sparkplug B, Modbus TCP, CANopen) sobre un modelo de dispositivos." },
        { status: "live", text: "Una lectura alimenta todas las interfaces: el mismo valor en el mismo momento." },
        { status: "live", text: "Mapas de interfaces: nombres, direcciones, escala, escritura por etiqueta, desactivada por defecto; se editan en los ajustes y los comprueba el esquema." },
        { status: "live", text: "Nodo Sparkplug B para un Unified Namespace: nacimientos, datos por excepción, renacimiento, la muerte como Will." },
        { status: "live", text: "Comunicación -> Interfaces: los clientes, las peticiones, las escrituras y los rechazos de cada salida." },
        { status: "possible", text: "Más entradas del mismo tipo - BACnet, M-Bus - como transportes del servicio de dispositivos." },
        { status: "planned", text: "Salidas cifradas: OPC UA con certificados, MQTT con TLS." },
      ],
      links: [
        { label: "La demo en vivo", to: "/demo/" },
        { label: "OPC UA", to: "/protocols/opcua/" },
        { label: "Comunicación en la guía", to: "/docs/platform/devices/communication/" },
      ],
    },
    sourcesTitle: "Fuentes",
    sources: [SOURCES.uns, SOURCES.sparkplug, SOURCES.mqtt5, SOURCES.opcuaPart3, SOURCES.modbusTcp, SOURCES.ciaCanopen],
  },

  multisite: {
    title: "Una red de instalaciones",
    description:
      "Varias instalaciones, cada una con su Nexus Edge: cómo se encuentran arriba - en un broker común (un Unified Namespace), en un SCADA, a través de un agente de IA -, qué se queda cada instalación para sí y qué todavía no existe.",
    eyebrow: "Arquitecturas / Varias sedes",
    h1: "Muchas instalaciones, cada una dueña de sí misma",
    lead: "Una empresa con tres talleres, un propietario con su casa y su casa de vacaciones, una empresa de servicios con decenas de salas de calderas: cada instalación necesita su propio control, y alguien necesita verlas todas. La respuesta de Nexus Edge es que cada instalación siga siendo autónoma y que se encuentren arriba: en un broker común, en un SCADA, a través de un agente de IA. Lo que todavía no hace es ser él mismo el sistema central sobre las instalaciones; esta página dice con claridad dónde está esa línea.",
    pictureAlt: "Delante, tres pequeñas superficies, cada una con su armario de Nexus Edge y su máquina - un compresor, un horno, un acuario; desde el logotipo de cada armario, un arco ámbar con un mensaje sube hasta un único broker MQTT sobre una columna alta detrás de ellas, bajo un anillo dorado",
    back: "Arquitecturas",
    status,
    contents: "En esta página",
    sections: [
      {
        id: "each",
        eyebrow: "Cada instalación",
        title: "La instalación sigue entera",
        paragraphs: [
          "Cada instalación funciona con su propio Nexus Edge, con sus dispositivos, procesos, reglas de seguridad, historial y usuarios, exactamente como una instalación autónoma. Perder el enlace con el centro quita la vista desde arriba, no el control in situ. Es la regla que respetan todas las formas de unirlas que siguen.",
        ],
        figure: "sites",
        alt: "Tres instalaciones abajo, cada una un Nexus Edge con sus buses; por encima, un broker común (un Unified Namespace) en el que publican las instalaciones y, sobre él, un SCADA y un agente de IA; los enlaces hacia arriba pasan por el conducto protegido propio de cada instalación",
        see: [{ label: "Instalación autónoma", to: "/architectures/standalone/" }],
      },
      {
        id: "broker",
        eyebrow: "Un broker común",
        title: "Encontrarse en un espacio de nombres",
        paragraphs: [
          "El Nexus Edge de cada instalación publica en el broker de la empresa como nodo Sparkplug B: el mismo grupo, su propio nombre de nodo. Un host Sparkplug (un SCADA, una plataforma de datos) ve entonces todas las instalaciones en un solo árbol, sabe por su mensaje de muerte qué instalación se ha caído y recupera su estado completo por los nacimientos cuando vuelve.",
          "Por internet, ese enlace necesita cifrado, y el cliente Sparkplug de Nexus Edge todavía no configura TLS; mientras tanto, las instalaciones llegan al broker a través de una VPN.",
        ],
        see: [
          { label: "El Unified Namespace", to: "/architectures/gateway/#uns" },
          { label: "Acceso remoto", to: "/architectures/network-security/#remote" },
        ],
      },
      {
        id: "scada",
        eyebrow: "Un SCADA",
        title: "Un servidor por instalación, un cliente para todas",
        paragraphs: [
          "Un SCADA que hable OPC UA puede mantener una conexión con el servidor OPC UA de cada instalación y mostrarlas una junto a otra. Cada instalación decide por su cuenta qué muestra su servidor y qué escrituras permite. Como hoy el servidor funciona sin cifrado, esas conexiones deben ir dentro de la VPN de la empresa, nunca por internet abierto.",
        ],
        see: [{ label: "Bajo SCADA", to: "/architectures/supervised/" }],
      },
      {
        id: "agent",
        eyebrow: "Un agente de IA",
        title: "Varias instalaciones en una conversación",
        paragraphs: [
          "Cada Nexus Edge tiene su propio servidor MCP. Un cliente MCP - Claude Code u otro agente - puede conectarse a varios a la vez, a cada uno con su propio token y con el nivel de acceso que le dio esa instalación. El agente puede entonces comparar la energía de las instalaciones, encontrar aquella cuya calefacción se comporta distinto o proponer el mismo cambio a cada una; cada propuesta se sigue aceptando o rechazando en su propia instalación.",
        ],
        see: [{ label: "Permisos y funciones", to: "/architectures/network-security/#rights" }],
      },
      {
        id: "limits",
        eyebrow: "Todavía no",
        title: "Lo que no hay",
        paragraphs: [
          "Hoy no existe una instancia central de Nexus Edge sobre las demás: ni usuarios comunes para varias instalaciones, ni configuración que se copie de una instalación a otra, ni un Dashboard que muestre varias instalaciones. Esa parte la hacen el broker común, el SCADA y el agente de IA de arriba. Una instantánea del sistema puede llevar a mano la configuración de una instalación a otra nueva.",
        ],
        points: [
          "Usuarios y funciones: por instalación.",
          "Configuración: por instalación; una instantánea del sistema la traslada a mano.",
          "Una vista de muchas instalaciones: el SCADA o la plataforma de datos de arriba, o el agente de IA.",
        ],
      },
    ],
    figures: {
      sites: {
        above: "Arriba",
        scada: "SCADA / plataforma de datos",
        agent: "Agente de IA (MCP)",
        broker: "Broker común - Unified Namespace",
        site: "Instalación",
        ne: "Nexus Edge",
        buses: "buses - dispositivos",
        sparkplug: "Sparkplug B",
        mcp: "MCP",
        vpn: "VPN",
      },
    },
    nexus: {
      eyebrow: "En Nexus Edge",
      title: "Qué hay para varias instalaciones",
      lead: "Cada instalación es un Nexus Edge completo; la unión se hace por encima.",
      items: [
        { status: "live", text: "Cada instalación autónoma: su propio control, reglas de seguridad, historial y usuarios." },
        { status: "live", text: "Cada instalación, un nodo Sparkplug B con su propio nombre en un broker común; cada una, un servidor OPC UA para un SCADA." },
        { status: "live", text: "Un agente de IA sobre varias instalaciones: un servidor MCP por instalación, un token y un nivel de acceso por instalación." },
        { status: "live", text: "Una instantánea del sistema lleva la configuración de una instalación a un ordenador nuevo." },
        { status: "possible", text: "Instalaciones unidas por internet, a través de una VPN hasta el broker o el SCADA." },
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
