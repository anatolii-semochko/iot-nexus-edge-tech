import type { WhyContent } from "./types";

export const es: WhyContent = {
  title: "Por qué Nexus Edge",
  description:
    "Por qué existe Nexus Edge: el problema de un zoológico de controladores aislados, los requisitos, lo que existía y por qué no encajaba, las decisiones detrás de la plataforma y lo que dieron.",
  eyebrow: "Por qué Nexus Edge",
  lead: "Una respuesta de ingeniería a un problema práctico: el problema, los requisitos, las opciones que existían, las decisiones tomadas - y lo que dieron.",
  toc: { problem: "El problema", requirements: "Requisitos", options: "Lo que existía", decisions: "Decisiones", results: "Lo que dio", next: "Lo siguiente" },
  problem: {
    eyebrow: "Cómo empezó",
    title: "Necesitaba un noveno canal de luz",
    paragraphs: [
      "Estaba diseñando un nuevo sistema de acuario por el camino habitual: un controlador de luz, un controlador de temperatura, dosificación de CO2 y fertilizantes, relleno por nivel de agua, control del caudal y de los parámetros del agua. El mejor controlador de luz del mercado tenía ocho canales. Yo necesitaba nueve. Solo se programaba por USB, y el brillo iba del 1 al 100 %, sin ninguna idea de cuánta luz recibía el acuario al día.",
      "Luego, repasando los planos, vi que el problema no era el noveno canal. Era el propio enfoque, probado por los acuaristas durante años y equivocado de raíz: un zoológico de controladores aislados entre sí. Ninguno cubre toda la necesidad, no pueden coordinarse y cada uno se configura por separado. Mi casa tenía el mismo zoológico: el suministro eléctrico, las baterías, la calefacción, la luz dentro y fuera, la alarma y el control de acceso. Todos dependen del mismo tiempo, y ninguno sabe de los demás.",
      "Cada controlador hay que configurarlo, vigilarlo, mantenerlo y reajustarlo. Los temporizadores aislados se desfasan y el sistema pierde el paso. Están en rincones distintos del edificio, y cada uno pide su tiempo y su paciencia. Tarde o temprano el mantenimiento se aplaza, y el final es conocido: el acuario se descuida, las plantas y los peces mueren, y se desmonta o se convierte en un estanque muerto.",
    ],
    needsTitle: "Lo que necesitaba era otra cosa:",
    needs: [
      "ningún zoológico de controladores aislados;",
      "nada duplicado: el tiempo, la energía y el agua una sola vez, para todos los sistemas;",
      "el control y los datos en un solo lugar.",
    ],
    closing: [
      "Los sistemas del mercado no me lo daban. La domótica no podía llevar un sistema complejo de dispositivos industriales; los demás eran limitados en funciones, cerrados en su arquitectura o limitados por ella. Así que decidí construir mi propia plataforma, flexible y abierta a la ampliación.",
      "Puse todos los dispositivos finales en una red de nodos STM32 y ESP32 baratos. Reuní todos los puntos de control en un solo lugar y conecté allí también los servicios externos: precios, tiempo, calendarios. Encima construí un sistema capaz de atenderlo todo: para la persona, la interfaz, el simulador, los procesos de control y la IA. Así nació Nexus Edge.",
    ],
    signature: "Anatolii Semochko, autor de Nexus Edge",
    alt: "Una casa en corte: un controlador para cada sistema, cables enredados entre ellos, el dueño rascándose la cabeza",
  },
  requirements: {
    eyebrow: "Requisitos",
    title: "Lo que el sistema tenía que hacer",
    lead: "De esa historia salieron seis requisitos. Cada decisión de abajo responde a uno de ellos.",
    cards: [
      { title: "Un centro de control y de datos", text: "Cada dispositivo, valor y orden en un solo lugar: para la persona, la pantalla, el calendario, el simulador, los procesos de control y la IA." },
      { title: "Nada duplicado", text: "El tiempo, la energía, el agua y los precios se leen una vez y sirven a todos los sistemas." },
      { title: "Funciona sin internet", text: "El control corre en el sitio. La nube y la IA ayudan, pero no son una dependencia: si se cae la línea, el horario se cumple igual." },
      { title: "Seguro por diseño", text: "Un estado físicamente prohibido se rechaza antes de que la orden llegue al hardware." },
      { title: "Se amplía sin fork", text: "Un dispositivo, bus o proceso nuevo es un paquete, no un cambio en el núcleo." },
      { title: "Hardware barato", text: "Un sensor, relé o bomba simple no necesita controlador propio: lo atiende un nodo barato STM32 o ESP32." },
    ],
  },
  options: {
    eyebrow: "Lo que existía",
    title: "Las opciones - y por qué no encajaban",
    lead: "Antes de construir nada, los candidatos obvios. Cada uno es bueno en aquello para lo que se hizo.",
    head: { name: "Opción", good: "Fuerte en", short: "Por qué no aquí" },
    rows: [
      {
        name: "Controladores de fabricante",
        good: "Fiables, hechos para una tarea.",
        short: "Cerrados y aislados: un dispositivo, una app, sus propios datos. Sin coordinación con los demás, y los límites los pone el fabricante: ocho canales, no nueve.",
      },
      {
        name: "Domótica (Home Assistant y similares)",
        good: "Una comunidad enorme, miles de integraciones.",
        short: "Hecha para una casa, no para dispositivos industriales y procesos largos: sin modelo del dominio, sin estados seguros, sin buses de campo como CAN.",
      },
      {
        name: "PLC y SCADA",
        good: "El estándar industrial, probado en plantas.",
        short: "Caros, cerrados y difíciles de cambiar; sin simulación de todo el sitio, sin IA que trabaje dentro de límites fijados.",
      },
      {
        name: "Node-RED y scripts propios",
        good: "Arranque rápido, flexibles.",
        short: "Flujos, no un modelo: sin historial, permisos ni gemelo digital - y crece hasta un sistema que nadie puede mantener.",
      },
    ],
    note: "Ninguno se hizo para un sitio entero de dispositivos simples con un solo cerebro en el lugar. Así que había que construir la plataforma.",
  },
  decisions: {
    eyebrow: "Decisiones",
    title: "Cómo está construido - y por qué",
    lead: "Seis decisiones, cada una ligada a los requisitos de arriba.",
    cards: [
      { title: "Edge-first", text: "Todo el sistema corre en un ordenador tipo Raspberry Pi en el sitio, en contenedores, sin supervisión. Nada importante espera a la nube." },
      { title: "Nodos baratos en buses reales", text: "Nodos STM32 en CAN y ESP32 en MQTT con firmware propio; como pasarela, EdgeX Foundry con un device-service propio para CAN." },
      { title: "Un gemelo digital para cada dispositivo", text: "Cada nodo y dispositivo es real o simulado y se cambia en vivo: un sitio se puede montar y probar antes de que llegue el hardware." },
      { title: "Paquetes (DNP)", text: "Un dispositivo, nodo o proceso es un paquete que atraviesa todas las capas: el modelo, la lógica, la interfaz, la documentación, la IA." },
      { title: "IA dentro de límites", text: "El asistente lee el sistema y propone cambios; los aplica solo con el nivel de acceso que usted le dio: Off, Confirm o Auto. Las mismas herramientas están abiertas a cualquier agente por MCP." },
      { title: "Abierto", text: "El núcleo es de código abierto. El proyecto de un sitio se construye encima, no en un fork." },
    ],
    alt: "Seis capas en escalones: los nodos y dispositivos, la pasarela, el modelo, el bus y el historial, los procesos, las personas y la IA",
  },
  results: {
    eyebrow: "Lo que dio",
    title: "La prueba está funcionando",
    cards: [
      { title: "Una demo en vivo", text: "Un sitio energético, la calefacción de una casa y una oficina, tres acuarios - todo en la plataforma, ahora.", to: "demo" },
      { title: "22 636 € → 11 609 €", text: "Un mes del sitio energético en la demo: lo que habría costado la energía sin el sistema y lo que se pagó.", to: "/solutions/energy-costs/#proof" },
      { title: "Un acuario que funciona durante meses", text: "Luz por Wh al día, CO2 por pH, dosificación y cambios de agua: el acuario lo atiende el sistema, no la memoria.", to: "/solutions/aquarium/" },
      { title: "Documentado", text: "Una guía de usuario en cuatro idiomas, una biblioteca de paquetes y un servidor MCP para agentes de IA.", to: "/docs/" },
    ],
  },
  next: {
    eyebrow: "Lo siguiente",
    title: "El mismo núcleo, más allá",
    text: "Los procesos cuyo resultado se ve semanas después son donde un sistema con cámara, historial e IA rinde más.",
    chips: ["Colmenas", "Granjas verticales", "Líneas de pintura", "Acuarios"],
    more: "Procesos lentos",
  },
  cta: { title: "Véalo funcionando", lead: "La demo es el propio sistema, con dispositivos simulados.", demo: "Abrir la demo en vivo", author: "Sobre el autor" },
};
