import type { IntegrationsContent } from "./types";

export const es: IntegrationsContent = {
  title: "Integraciones e IA",
  description:
    "Cómo Nexus Edge conecta un sitio con el mundo que lo rodea: el tiempo y los precios de la energía, los propios sistemas del negocio, un Dashboard para cada rol, un asistente de IA desde la instalación hasta el mantenimiento y MCP para cualquier agente de IA.",
  eyebrow: "Integraciones e IA",
  slogan: "El sitio, el mundo que lo rodea y la IA. Un solo sistema de control.",
  lead: "Un sitio no funciona en el vacío: el tiempo, los precios, las cuentas, las personas y sus roles deciden lo que debe hacer el equipo. Nexus Edge los reúne en el mismo sistema donde están los dispositivos. Cada afirmación lleva su marca: implementado, posible o previsto.",
  status: { live: "Implementado", possible: "Posible", planned: "Previsto" },
  services: {
    eyebrow: "Servicios externos",
    title: "El mundo alrededor del sitio, leído una vez para todos los sistemas",
    lead: "Una fuente externa entra por la misma pasarela que un dispositivo: se lee una vez, se guarda en el historial y sirve a cada proceso, pantalla y a la IA.",
    items: [
      { status: "live", text: "Previsión del tiempo (Open-Meteo) - para la calefacción, el plan de energía, la luz y la IA." },
      { status: "live", text: "Precios de la energía: el mercado diario (Energy-Charts, con aWATTar de reserva), tramos horarios de tarifa, un precio de venta fijo o de mercado." },
      { status: "live", text: "La estación meteorológica exterior - zonas de luz, temperatura, viento - compartida por los acuarios, el campo energético y la calefacción." },
      { status: "possible", text: "Tipos de cambio, precios y tarifas de bienes y servicios, calendarios externos - cualquier fuente HTTP / REST como un paquete." },
    ],
    alt: "Un armario de Nexus Edge en el centro, alrededor el tiempo, los precios, una pantalla, un teléfono y las cuentas, la marca de la IA encima - y detrás un sistema mayor que lo controla desde fuera",
  },
  systems: {
    eyebrow: "Sus otros sistemas",
    title: "Habla con el negocio, no solo con el equipo",
    lead: "Energía y dinero, alarmas e informes - los datos que produce un sitio sirven mucho más allá de su sala de control.",
    items: [
      { status: "live", text: "El diario de energía y dinero: un registro al día, el ahorro de un día, un mes, un año, y los costes por cuenta - privada, empresa, lo que se refactura a los inquilinos." },
      { status: "live", text: "Alarmas y mensajes por nivel y por grupo - quién recibe qué, con sonido y los LED del nodo de un operador." },
      { status: "live", text: "La API REST detrás de la interfaz - cada acción con los mismos permisos que una persona." },
      { status: "possible", text: "Exportación a sistemas de contabilidad e informes - archivos o un envío programado." },
      { status: "planned", text: "Una API pública y documentada y webhooks para manejar el sitio desde fuera; avisos por correo y mensajería." },
    ],
  },
  external: {
    eyebrow: "Control desde fuera",
    title: "Todo un sitio como un nodo inteligente",
    lead: "Nexus Edge no tiene que ser la cima del sistema. Un sitio con su propio control, seguridad e historial puede ser a su vez un nodo de algo mayor - un grupo de sitios, el SCADA o el ERP de una empresa, un agente de IA - que recibe órdenes de arriba y sigue cumpliendo sus propias reglas.",
    items: [
      { status: "live", text: "MCP: un agente de IA externo lee el sitio y propone o aplica cambios - configuración, órdenes, instalación - con el nivel de acceso que el sitio le dio." },
      { status: "live", text: "La API REST: las mismas acciones que la interfaz, con los permisos de un usuario." },
      { status: "live", text: "Las reglas de seguridad se quedan en el sitio: una orden externa que rompería una se rechaza allí, la envíe quien la envíe." },
      { status: "live", text: "Valores hacia arriba, a un SCADA, un MES o un Unified Namespace - como servidor Modbus TCP, nodo Sparkplug B y servidor OPC UA; una escritura desde fuera es el comando de una persona." },
      { status: "planned", text: "Una API pública y versionada para construir sobre muchos sitios." },
    ],
  },
  people: {
    eyebrow: "Personas",
    title: "Un sistema, una vista distinta para cada rol",
    lead: "El dueño, el operador, el técnico y el invitado miran los mismos datos - cada uno ve y cambia solo lo que su rol permite.",
    items: [
      { status: "live", text: "Un Dashboard por rol - paneles, tarjetas, las pantallas de cada paquete." },
      { status: "live", text: "Permisos en cada objeto: invitado, observador, operador, administrador - y los grupos." },
      { status: "live", text: "Cuatro idiomas de interfaz; el historial recuerda quién hizo qué." },
      { status: "live", text: "El centro de notificaciones: mensajes nuevos, avisos y errores activos - y el objeto al que se refieren." },
    ],
    more: "Los roles en la guía",
  },
  ai: {
    eyebrow: "El asistente de IA",
    title: "Desde la instalación hasta el mantenimiento diario",
    lead: "El asistente lee el mismo sistema que ve el operador y trabaja con las mismas herramientas - así cada paso se puede revisar, aceptar o rechazar.",
    stages: [
      { tag: "01 / Instalar", title: "Monta el sitio", text: "Propone los nodos, los dispositivos y los procesos que instalar, de la biblioteca - la persona acepta." },
      { tag: "02 / Configurar", title: "Lo ajusta", text: "Lee los ajustes de un paquete y su documentación, propone cambios con el motivo - el plan de luz, el plan de calefacción, los límites." },
      { tag: "03 / Controlar", title: "Lo lleva", text: "Propone órdenes - un modo, una consigna, un test del agua - dentro de reglas de seguridad que nada puede saltarse." },
      { tag: "04 / Mantener", title: "Lo cuida", text: "Notas del día, anomalías de energía y dinero, los registros alrededor de un evento, días parecidos - y trabajos programados en su propio calendario con un informe." },
    ],
    limits: [
      { status: "live", text: "Niveles de acceso por instancia del asistente - Off, Confirm o Auto - para leer, configurar, controlar e instalar." },
      { status: "live", text: "Modelos: OpenAI, Anthropic o un servidor local compatible con OpenAI (Ollama, LM Studio, vLLM) - entonces los datos se quedan en el sitio." },
      { status: "live", text: "Límites de tokens por conexión y por persona al día; la clave se guarda cifrada y nunca se muestra." },
      { status: "live", text: "Análisis de imágenes: una cámara envía una imagen, la IA la describe y encuentra los objetos buscados - el resultado vuelve a un dispositivo." },
    ],
    more: "El asistente de IA en la guía",
    alt: "La marca de la IA sobre un armario de Nexus Edge, con rayos tenues desde cada dispositivo",
  },
  mcp: {
    eyebrow: "MCP",
    title: "Cualquier agente de IA, los mismos límites",
    text: "Las herramientas del asistente están abiertas a cualquier cliente MCP - Claude Code y otros agentes - por Streamable HTTP. Un agente externo trabaja como una de las instancias del asistente del sitio: los mismos niveles de acceso, las mismas propuestas, el mismo historial.",
    points: [
      "Un token bearer creado en la interfaz, mostrado una vez y guardado como hash.",
      "Las propuestas esperan el Aceptar de una persona - o se aplican al momento donde el nivel es Auto.",
      "Las mismas herramientas que usa el asistente integrado: la vista general, el historial, los planes, la documentación.",
    ],
    more: "Conexiones y MCP",
  },
  cta: { title: "Véalo funcionando", lead: "La demo es el propio sistema, con dispositivos simulados - asistente de IA incluido.", demo: "Abrir la demo en vivo", capabilities: "Capacidades" },
};
