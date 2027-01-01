import type { CapabilitiesContent } from "./types";

export const es: CapabilitiesContent = {
  title: "Capacidades",
  description:
    "Lo que hace Rasbora: cualquier bus y cualquier equipo, desde un nodo de pocos euros hasta máquinas industriales, control que funciona sin internet, reglas de seguridad que nada puede saltarse y un núcleo abierto que crece por paquetes.",
  eyebrow: "Capacidades",
  slogan: "Del relé a la línea de producción. Del sensor a la IA. Un solo sistema de control.",
  lead: "Una plataforma para dispositivos físicos de cualquier tipo - simples o complejos, baratos o industriales, nuevos o viejos. Cada afirmación lleva su marca: lo que funciona hoy, lo que la arquitectura ya permite, lo que está previsto.",
  status: { live: "Implementado", possible: "Posible", planned: "Previsto" },
  universal: {
    eyebrow: "Cualquier bus, cualquier equipo",
    title: "Sin límites de bus ni de fabricante",
    lead: "Trabajar con cualquier bus fue un requisito desde el primer commit. La respuesta es una capa de pasarela abstracta: hoy es EdgeX Foundry; si algún día deja de servir para un bus, la capa se adapta o se sustituye - el resto del sistema no lo nota.",
    items: [
      { status: "live", text: "CAN con nodos STM32 - el bus del proyecto de acuarios; device-service y firmware propios.", to: "/protocols/can/" },
      { status: "live", text: "MQTT con nodos de red ESP32 - con cable o inalámbrico, sobre el mismo modelo.", to: "/protocols/mqtt/" },
      { status: "live", text: "Modbus RTU / TCP por RS-485 y Ethernet: contadores, inversores, controladores; el contador de red de la demo funciona con él.", to: "/protocols/modbus/" },
      { status: "live", text: "Vista desde fuera: un servidor Modbus TCP, un nodo Sparkplug B y un servidor OPC UA - para un SCADA, un MES o un Unified Namespace, con los mismos permisos y enclavamientos que una persona.", to: "/architectures/supervised/" },
      { status: "possible", text: "BACnet, SNMP, GPIO, REST - un transporte nuevo en el device-service o un servicio EdgeX ya hecho.", to: "/protocols/" },
      { status: "live", text: "Sin atarse a un fabricante: un dispositivo se describe con un paquete - su modelo, su lógica, su interfaz, su documentación y sus herramientas de IA.", to: "/your-equipment/" },
      { status: "live", text: "Cada dispositivo es real o simulado - un gemelo digital que se cambia en vivo: un sitio funciona antes de que llegue su hardware.", to: "/platform/#model" },
      { status: "live", text: "Desde un acuario hasta un sitio energético con campos solares, aerogeneradores y baterías - ambos en la demo en vivo.", to: "/architectures/#sizes" },
    ],
    alt: "Una prensa vieja, un compresor, un acuario y un inversor solar con cables de colores distintos, una bomba de calor y colmenas por Wi-Fi - todo a un armario de Rasbora",
  },
  scale: {
    alt: "Una pequeña mesa de madera con un acuario, una Raspberry Pi y una placa de nodo, junto a una nave con un armario, una máquina CNC y un compresor - una sola marca de Rasbora sobre ambos",
    eyebrow: "Precio y escala",
    title: "Barato donde se puede, industrial donde hace falta",
    lead: "El mismo núcleo lleva un sitio pequeño y uno complejo. Lo que cambia es el hardware alrededor, no el sistema.",
    small: {
      tag: "Un proyecto simple",
      title: "Cientos de euros, no miles",
      points: [
        "Nodos STM32 y ESP32 - pocos euros cada uno, firmware propio.",
        "Un ordenador tipo Raspberry Pi como servidor.",
        "Un sensor, un relé o una bomba no necesita controlador propio - lo atiende el nodo.",
        "Sin licencias que pagar: el núcleo es de código abierto.",
      ],
    },
    big: {
      tag: "Un sitio industrial",
      title: "El mismo núcleo, más músculo",
      points: [
        "Un servidor o un PC industrial - sin cambiar la arquitectura.",
        "Equipos industriales por sus propias interfaces: Modbus, contactos secos, 4-20 mA a través de un nodo.",
        "Muchos procesos y cientos de dispositivos en un solo bus y un solo historial.",
        "Roles y permisos para todo un equipo.",
      ],
    },
  },
  reliability: {
    eyebrow: "Fiabilidad y seguridad",
    title: "Funciona en el sitio, sin supervisión",
    lead: "Un sistema de control se juzga el día en que algo sale mal.",
    items: [
      { status: "live", text: "Funciona sin internet: los lazos de control, los horarios y las reglas de seguridad corren en el sitio; la nube y la IA ayudan, pero no son una dependencia.", to: "/architectures/standalone/#internet" },
      { status: "live", text: "Un estado prohibido se rechaza antes de que la orden llegue al hardware - ninguna persona ni ninguna IA puede saltarse una regla de seguridad.", to: "/architectures/controller/#command" },
      { status: "live", text: "El historial y los registros recuerdan cada valor, cada orden y quién la dio.", to: "/docs/platform/logs/" },
      { status: "live", text: "Roles y permisos en cada objeto: invitado, observador, operador, administrador.", to: "/architectures/network-security/#rights" },
      { status: "live", text: "Todo corre en contenedores; una actualización conserva los datos y las migraciones se ejecutan solas.", to: "/architectures/standalone/#backups" },
      { status: "live", text: "Instantáneas del sistema: toda la configuración se guarda, se descarga y se vuelve a aplicar, con una comprobación de compatibilidad antes.", to: "/docs/platform/configuration/service/database/" },
      { status: "live", text: "El problema encuentra a la persona adecuada: por correo, en Telegram o por un webhook, según su rol y su horario; quien lo asume queda a la vista de todos.", to: "/integrations/#notifications" },
      { status: "live", text: "Ayuda donde surge la duda: un «?» en cada página la explica junto con sus partes, en su idioma y sin internet.", to: "/docs/platform/help/" },
    ],
    alt: "Un sitio que sigue funcionando solo: las luces encendidas, las baterías cargando, ningún cable al mundo exterior",
  },
  extend: {
    eyebrow: "Ampliación",
    title: "Crece por paquetes, no por forks",
    lead: "Un dispositivo, bus o proceso nuevo es un paquete. El proyecto de un sitio se construye encima del núcleo - el núcleo sigue igual y sigue recibiendo actualizaciones.",
    items: [
      { status: "live", text: "Un paquete atraviesa todas las capas como una sola pieza: el modelo, la lógica, la interfaz, la documentación, la IA.", to: "/engineers/#package" },
      { status: "live", text: "Una biblioteca de {n} paquetes de dispositivos y procesos - energía, calefacción, acuarios, los nodos.", to: "/library/" },
      { status: "live", text: "Los paquetes privados construidos sobre el núcleo pueden seguir siendo privados.", to: "/engineers/#repos" },
      { status: "live", text: "Todo un sitio puede ser a su vez un nodo de un sistema mayor - controlado desde fuera por MCP y la API, con sus reglas de seguridad en el sitio.", to: "/architectures/multisite/#agent" },
      { status: "live", text: "El núcleo es de código abierto con la licencia Apache 2.0 - úselo, cámbielo, véndalo; conserve los avisos." },
    ],
    repo: "El núcleo en GitHub",
    library: "La biblioteca",
  },
  simple: {
    eyebrow: "Lo complejo, simple",
    title: "Lo difícil se queda dentro",
    lead: "El sentido de la plataforma es que un sitio complejo parezca simple a quien lo maneja.",
    cards: [
      { title: "Seis capas, cada una con un trabajo", text: "Un bus nuevo no toca los procesos; un sensor nuevo no toca la interfaz. Eso es lo que mantiene simple un sistema complejo.", to: "/platform/", more: "La plataforma" },
      { title: "Un número para la luz", text: "Vatios-hora al día en lugar de nueve canales en porcentaje - el sistema calcula la curva de cada canal.", to: "/solutions/aquarium/", more: "Acuarios" },
      { title: "Una pantalla para la energía", text: "Sol, viento, baterías, la red y los precios en una página en lugar de una docena de apps de inversores - y un mes que costó la mitad.", to: "/solutions/energy-costs/", more: "Costes de energía" },
    ],
  },
  cta: { title: "Véalo funcionando", lead: "La demo es el propio sistema, con dispositivos simulados.", demo: "Abrir la demo en vivo", platform: "Cómo está construido" },
};
