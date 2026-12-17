import type { ProtocolsContent } from "./types";
import { SOURCES } from "./sources";

export const es: ProtocolsContent = {
  hub: {
    title: "Buses y protocolos",
    description:
      "Cómo habla el equipo con Nexus Edge: los buses físicos (RS-485, CAN, Ethernet) y los protocolos que van por ellos - Modbus, CAN, MQTT -, qué funciona hoy y qué viene después.",
    eyebrow: "Buses y protocolos",
    slogan: "El cable, el idioma y lo que de ello habla Nexus Edge.",
    lead: "Un contador, un inversor o un controlador solo sirve cuando el sistema sabe hablar con él. Para eso hacen falta dos cosas: un enlace físico - un par de hilos, un cable, la radio - y un protocolo, el idioma que se habla por él. Aquí explicamos los dos y mostramos lo que Nexus Edge hace hoy y lo que está previsto. Cada afirmación lleva su marca: activo, posible o previsto.",
    status: { live: "Activo", possible: "Posible", planned: "Previsto" },
    layers: {
      eyebrow: "Dos niveles",
      title: "El bus es la carretera, el protocolo es el idioma",
      lead: "Se nombran juntos a menudo - \"Modbus RTU sobre RS-485\" -, pero son dos decisiones distintas. Una avería se encuentra antes cuando se sabe en qué nivel buscarla.",
      items: [
        { name: "Nivel físico", text: "RS-485 (un par trenzado, hasta un kilómetro, decenas de equipos), CAN (un par trenzado con arbitraje: coches, máquinas, yates), Ethernet, radio. Aquí viven el cableado equivocado, la terminación que falta y el ruido." },
        { name: "Protocolo", text: "Modbus, CANopen, NMEA 2000, MQTT, OPC UA: quién pregunta, quién responde, cómo se direcciona y se codifica un valor. Aquí viven una dirección equivocada, el orden de palabras cruzado y la escala." },
        { name: "En Nexus Edge", text: "Cada protocolo es un transporte del servicio de dispositivos detrás de una misma interfaz: un dispositivo nombra su transporte y su lugar en él, y todo lo de encima - los procesos, el historial, la IA - ve el mismo modelo, sea cual sea el bus." },
      ],
    },
    list: {
      eyebrow: "Lo que habla Nexus Edge",
      title: "Hoy y después",
      lead: "Hacia los equipos (pregunta Nexus Edge) y, después, desde fuera (un SCADA o un PLC ajeno pregunta a Nexus Edge).",
      more: "Más información",
      items: [
        { name: "Modbus RTU / TCP", status: "live", text: "Contadores, inversores, variadores y controladores: Nexus Edge como cliente por RS-485 y Ethernet. El contador de red de la demo funciona con él.", to: "/protocols/modbus/" },
        { name: "CAN (nodos de Nexus Edge)", status: "live", text: "Los nodos propios de la plataforma (STM32) en un bus CAN: drivers de luz, la placa de control, sensores." },
        { name: "MQTT", status: "live", text: "Nodos de red por Wi-Fi o Ethernet - una cámara, una estación meteorológica - a través del broker de dispositivos de la plataforma." },
        { name: "Servidor Modbus TCP", status: "planned", text: "Nexus Edge como dispositivo para el SCADA o el PLC de otro: sus valores y comandos como registros." },
        { name: "MQTT Sparkplug B, OPC UA", status: "planned", text: "El modelo de la instalación publicado en un Unified Namespace o un SCADA, y valores leídos de los PLC." },
        { name: "CANopen, NMEA 2000", status: "planned", text: "Nexus Edge como nodo estándar en el bus CAN de una máquina o de un yate." },
        { name: "BACnet, KNX, M-Bus", status: "possible", text: "Edificios y contadores de calor: un transporte del mismo tipo que Modbus." },
      ],
    },
    sourcesTitle: "Fuentes",
    sources: [SOURCES.modbusSpecs, SOURCES.tiRs485, SOURCES.cia, SOURCES.nmea, SOURCES.mqtt, SOURCES.sparkplug, SOURCES.opcua],
  },
  modbus: {
    title: "Modbus RTU y TCP",
    description:
      "Modbus para la práctica: las cuatro tablas de datos, las tramas RTU y TCP, el cableado RS-485 con terminación y polarización, los errores habituales y cómo lee Nexus Edge los equipos Modbus.",
    eyebrow: "Buses y protocolos / Modbus",
    h1: "Modbus: una pregunta, una respuesta",
    lead: "Modbus es el idioma más extendido de los equipos industriales: contadores de energía, inversores solares, variadores, bombas de calor, controladores. Lo publicó Modicon en 1979 y hoy lo mantiene la Modbus Organization. La idea es sencilla: un cliente pregunta y un servidor responde. En los detalles - las direcciones, el orden de palabras, el cableado - los proyectos pierden días.",
    back: "Buses y protocolos",
    status: { live: "Activo", possible: "Posible", planned: "Previsto" },
    sections: [
      {
        id: "model",
        eyebrow: "Modelo de datos",
        title: "Cuatro tablas que se leen y escriben con códigos de función",
        paragraphs: [
          "Un equipo Modbus muestra sus datos como cuatro tablas. La potencia de un contador, una consigna o el estado de un relé ocupan un lugar en una de ellas, y cuál lo dice el mapa de registros del fabricante.",
          "El protocolo cuenta las direcciones desde 0. La documentación, en cambio, suele escribir \"40001\" para el primer holding register: es un número de referencia, no la dirección que se envía. Quien los confunde lee el registro vecino.",
        ],
        points: [
          "Coils: 1 bit, lectura y escritura (un relé, una habilitación). Funciones 01 leer, 05 / 15 escribir.",
          "Discrete inputs: 1 bit, solo lectura (un contacto). Función 02.",
          "Input registers: 16 bits, solo lectura (una medida). Función 04.",
          "Holding registers: 16 bits, lectura y escritura (ajustes y, a menudo, también medidas). Funciones 03 leer, 06 / 16 escribir.",
          "Un registro viaja con el byte alto primero (big-endian). Un valor de 32 bits (un float, un contador de energía) ocupa dos registros, y cuál va primero no lo fija la especificación: cada fabricante lo hace a su manera, así que debe decirlo el mapa de registros.",
        ],
      },
      {
        id: "frames",
        eyebrow: "Tramas",
        title: "RTU por línea serie, TCP por Ethernet",
        paragraphs: [
          "La petición y la respuesta llevan el mismo núcleo: el código de función y sus datos (como mucho 253 bytes). RTU añade la dirección del equipo y un CRC y separa las tramas con silencios; TCP añade una cabecera de 7 bytes y deja la comprobación de errores al propio TCP. El puerto registrado es el 502.",
          "Cuando un equipo no puede hacer lo pedido, responde con el código de función más 0x80 y un código de excepción: 01 función no válida, 02 dirección no válida, 03 valor no válido, 04 fallo del equipo, 06 ocupado. Una excepción significa que el enlace funciona y la petición está mal; un tiempo agotado, que no volvió nada.",
        ],
        figure: "frames",
        alt: "Dos tramas: Modbus RTU - dirección, función, datos y CRC entre silencios de 3,5 caracteres, como mucho 256 bytes; Modbus TCP - una cabecera MBAP de 7 bytes, función y datos, como mucho 260 bytes",
      },
      {
        id: "rs485",
        eyebrow: "Cableado RS-485",
        title: "Un par, una línea, los dos extremos terminados",
        paragraphs: [
          "Modbus RTU suele ir por RS-485: un par trenzado lleva la señal como una diferencia de tensión, y por eso resiste el ruido y la distancia. Las reglas de las que depende son pocas, y casi toda avería en campo incumple alguna.",
        ],
        points: [
          "Una línea, no una estrella: el par va de equipo en equipo y las derivaciones se quedan cortas.",
          "Una resistencia de terminación en cada extremo de la línea: la especificación Modbus para línea serie indica 150 ohmios, o 120 ohmios en serie con 1 nF si la línea está polarizada.",
          "La polarización de la línea en un solo punto, normalmente el maestro: un par de resistencias de 450-650 ohmios que mantienen la línea en reposo en un estado conocido.",
          "Una referencia común - el hilo de 0 V - entre todos los equipos.",
          "Hasta 32 equipos sin repetidor, direcciones 1-247 (0 - una escritura de difusión); hasta 1000 m a 9600 bit/s con AWG26 o más grueso.",
          "La misma velocidad, paridad y bits de parada en todos. La especificación exige 9600 y 19200 bit/s, paridad par por defecto y dos bits de parada sin paridad; muchos equipos vienen con 8N1, así que hay que revisar cada uno.",
          "Una petición cada vez: la línea es semidúplex y al siguiente equipo se le pregunta solo cuando el anterior respondió o se agotó el tiempo.",
        ],
        figure: "bus",
        alt: "Una línea RS-485: a la izquierda el maestro con las resistencias de polarización, tres equipos en un mismo par trenzado con masa común y una terminación en cada extremo",
      },
      {
        id: "mistakes",
        eyebrow: "En la práctica",
        title: "Dónde pierden tiempo los proyectos con Modbus",
        paragraphs: [
          "La mayoría de los fallos no están en el protocolo, sino en el acuerdo sobre él: en el mapa de registros y en los ajustes de la línea.",
        ],
        points: [
          "Los valores parecen aleatorios: las palabras de un valor de 32 bits están cruzadas.",
          "Se lee el registro vecino: se tomaron los números de referencia por direcciones (desfase de uno).",
          "El número es correcto y la magnitud no: una escala, como un registro en 0,1 kWh o el registro de factor de escala propio de un inversor (SunSpec).",
          "Tiempos agotados en todos los equipos: difieren la velocidad, la paridad o los bits de parada, o A y B están cruzados.",
          "Tiempos agotados en algunos equipos, errores que van y vienen: falta una terminación, el cableado es en estrella o no hay masa común.",
          "Excepción 02: la dirección no está en el mapa de ese modelo o la tabla es otra (input en vez de holding).",
        ],
      },
    ],
    frames: {
      rtu: "Modbus RTU",
      tcp: "Modbus TCP",
      address: "Dirección",
      fn: "Función",
      data: "Datos",
      crc: "CRC",
      mbap: "Cabecera MBAP",
      silence: "silencio 3,5 caracteres",
      bytes: "bytes",
      max: "máx.",
    },
    bus: {
      master: "Maestro (Nexus Edge)",
      device: "Equipo",
      terminator: "Terminación",
      bias: "Polarización",
      pair: "Par trenzado A / B",
      ground: "0 V común",
    },
    nexus: {
      eyebrow: "En Nexus Edge",
      title: "Modbus, otra carretera hacia el mismo modelo",
      lead: "Modbus es un transporte del servicio de dispositivos, junto a CAN y MQTT. Un contador Modbus se convierte en dispositivos de los mismos tipos que cualquier otro - potencia, energía, tensión - con el mismo historial, las mismas alarmas y la misma IA.",
      items: [
        { status: "live", text: "Cliente por TCP y RTU (RS-485): las cuatro tablas, enteros de 16 a 64 bits y floats, los dos órdenes de palabras, escala y desplazamiento, factores de escala SunSpec." },
        { status: "live", text: "El lugar de un valor forma parte del dispositivo: un tipo de dispositivo compartido, muchos contadores con sus propios mapas de registros (la Biblioteca los guarda por tipo de nodo, con fuentes)." },
        { status: "live", text: "Una conexión por enlace y una petición cada vez; un enlace perdido se reintenta con una conexión nueva, una excepción del equipo no." },
        { status: "live", text: "El tráfico de cada enlace en la página Comunicación: peticiones, respuestas, tiempos agotados, excepciones y los dispositivos que atiende." },
        { status: "live", text: "El contador de red de la demo funciona con Modbus TCP real contra un simulador: la simulación escribe los registros del contador y Nexus Edge los vuelve a leer." },
        { status: "planned", text: "Un servidor Modbus TCP: Nexus Edge como dispositivo para un SCADA o un PLC, con sus valores y comandos como registros y los mismos permisos y enclavamientos que para una persona." },
      ],
      links: [
        { label: "La página Comunicación en la guía", to: "/docs/platform/devices/communication/" },
        { label: "Todos los buses y protocolos", to: "/protocols/" },
      ],
    },
    sourcesTitle: "Fuentes",
    sources: [SOURCES.modbusSpecs, SOURCES.modbusApp, SOURCES.modbusSerial, SOURCES.modbusTcp, SOURCES.tiRs485, SOURCES.modbusLib],
  },
};
