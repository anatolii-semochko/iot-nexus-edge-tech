import type { WhyContent } from "./types";

export const es: WhyContent = {
  title: "Por qué Rasbora",
  description:
    "De dónde viene Rasbora: faltaba un canal de luz y el verdadero problema resultó ser un zoológico de controladores. Seis requisitos, qué había en el mercado, cómo está hecho el sistema y qué ha dado.",
  eyebrow: "Por qué Rasbora",
  slogan: "Un cerebro en lugar de un zoológico de controladores",
  lead: "Cada sistema de un edificio tiene su propio controlador, y ninguno sabe nada de los demás. Aquí contamos cómo de esa molestia nació una plataforma: qué faltaba, qué había ya en el mercado y qué decidimos.",
  alt: "Un compresor, una bomba de calor y una placa conectados a un solo armario, del que sale un enlace hacia una casa",
  toc: { problem: "El comienzo", requirements: "Requisitos", options: "Qué había", decisions: "Decisiones", results: "Qué ha dado", next: "Lo siguiente" },
  problem: {
    eyebrow: "Cómo empezó",
    title: "Todo empezó con un acuario",
    parts: [
      {
        title: "Necesitaba un noveno canal de luz",
        text: [
          "Diseñaba un acuario nuevo como lo hace todo el mundo: un controlador para la luz, otro para la temperatura y luego CO2, abonos, relleno, caudal y parámetros del agua.",
          "El mejor controlador de luz del mercado tenía ocho canales. Yo necesitaba nueve. Solo se configuraba por USB, medía el brillo en porcentajes y no sabía cuánta luz recibía el acuario al día.",
        ],
        alt: "Un controlador con ocho tomas: ocho lámparas encendidas, la novena apagada y su enchufe en el suelo",
      },
      {
        title: "El problema no era el canal",
        text: [
          "Repasando los planos lo vi claro: lo que fallaba era el planteamiento. Era un zoológico de controladores. Cada uno hace una sola cosa, se configura por separado y no puede ponerse de acuerdo con los demás.",
          "En mi casa había el mismo zoológico: electricidad, baterías, calefacción, luces, alarma. Todos dependen del mismo tiempo y ninguno sabe de los otros.",
        ],
        alt: "Una casa en sección: un controlador para cada sistema, cables enredados entre ellos y el dueño rascándose la cabeza",
      },
      {
        title: "Cómo acaba",
        text: [
          "Los temporizadores se desajustan, los controladores cuelgan en rincones distintos y cada uno pide su tiempo y su paciencia. Tarde o temprano se aplaza el cuidado.",
          "Lo demás ya se sabe: mueren las plantas y los peces, y el acuario se desmonta o se convierte en una charca muerta.",
        ],
        alt: "Un acuario abandonado, lleno de algas, y su dueño al lado con las manos abiertas",
      },
    ],
    needsTitle: "Yo quería otra cosa:",
    needs: ["ningún zoológico de controladores sueltos;", "tiempo, electricidad y agua, una sola vez para todos los sistemas;", "el control y los datos en un mismo lugar."],
    closing:
      "En el mercado no había nada así, de modo que lo construí. Conecté todos los dispositivos a una sola red con placas STM32 y ESP32 baratas y llevé a ella los precios, el tiempo y los calendarios. Encima puse un único sistema para las personas, los procesos, el simulador y la IA. Así nació Rasbora.",
    signature: "Anatolii Semochko, autor de Rasbora",
  },
  requirements: {
    eyebrow: "Requisitos",
    title: "Qué debía saber hacer el sistema",
    lead: "De esta historia salieron seis requisitos.",
    cards: [
      { title: "Un solo centro", text: "Cada dispositivo, valor y orden en un mismo lugar, para las personas, los procesos, el calendario, el simulador y la IA.", alt: "El armario de Rasbora en el centro, con máquinas, un compresor y un acuario conectados" },
      { title: "Nada por duplicado", text: "El tiempo, los precios, la electricidad y el agua se leen una vez y sirven a todos los sistemas.", alt: "Un armario en una isla reparte tiempo, precios, pantallas y facturas a todo su alrededor" },
      { title: "Funciona sin internet", text: "Todo se decide en el sitio. La nube y la IA ayudan, pero si se corta la conexión, el horario se cumple igual.", alt: "Una instalación bajo una cúpula sigue trabajando aunque el cable a la nube esté cortado" },
      { title: "Lo peligroso no pasa", text: "Si una orden incumple una regla de seguridad, el sistema la rechaza antes de que llegue al equipo.", alt: "Una orden de la pantalla pasa por un arco con escudo y solo entonces llega al compresor" },
      { title: "Crece sin rehacerse", text: "Un dispositivo, un bus o un proceso nuevo es un paquete. El núcleo no se toca.", alt: "Cuatro cajas como paquetes: un dispositivo, un medidor, un proceso y un nodo" },
      { title: "Equipos sencillos", text: "Un sensor, un relé o una bomba no necesitan controlador propio: basta un nodo barato con STM32 o ESP32.", alt: "Una placa, un manómetro y una bomba en tomas iguales de un mismo bus, con un sitio libre" },
    ],
  },
  options: {
    eyebrow: "Qué había",
    title: "Por qué no usar algo ya hecho",
    lead: "Primero miramos lo que ya existía. Cada opción es buena en lo suyo.",
    head: { name: "Opción", good: "Qué hace bien", short: "Por qué no servía" },
    rows: [
      { name: "Controladores de fabricantes", good: "Fiables, hechos para una tarea.", short: "Cerrados: su aplicación, sus datos. No hablan con los demás, y el techo lo pone el fabricante: ocho canales, no nueve." },
      { name: "Domótica (Home Assistant y otros)", good: "Una comunidad enorme, miles de integraciones.", short: "Hecha para el hogar. Los equipos industriales, el bus CAN, los estados seguros y los procesos de semanas no son lo suyo." },
      { name: "PLC y SCADA", good: "El estándar industrial, probado en fábricas.", short: "Caro, cerrado y difícil de cambiar. No se puede simular toda la instalación y falta una IA con permisos claros." },
      { name: "Node-RED y scripts propios", good: "Arranque rápido, libertad total.", short: "Hay flujos, pero no historial, ni permisos, ni gemelo digital. En uno o dos años ya nadie se orienta." },
    ],
    note: "Ninguna se hizo para una instalación entera en la que dispositivos sencillos comparten un cerebro en el sitio. Por eso construimos la plataforma.",
  },
  decisions: {
    eyebrow: "Decisiones",
    title: "Cómo está hecho",
    lead: "Seis decisiones responden a los seis requisitos.",
    cards: [
      { title: "Todo en el sitio", text: "El sistema vive en un ordenador de la clase Raspberry Pi, en la propia instalación, y trabaja sin vigilancia. Nada importante espera a la nube." },
      { title: "Nodos baratos en buses de verdad", text: "STM32 en CAN y ESP32 por MQTT, con firmware propio. Entre ellos y el sistema está la pasarela EdgeX Foundry." },
      { title: "Un gemelo para cada dispositivo", text: "Cualquier nodo se puede cambiar por una simulación y volver atrás en marcha. La instalación se prueba antes de que llegue el equipo." },
      { title: "Paquetes (DNP)", text: "Un dispositivo, un nodo o un proceso llega en un solo paquete: modelo, lógica, pantalla, ayuda y lo que debe saber la IA." },
      { title: "Una IA con permisos claros", text: "El asistente lee el sistema y propone cambios. El nivel lo pone usted: Off - apagado, Confirm - solo con su aprobación, Auto - por su cuenta. Por MCP, cualquier otro agente trabaja igual." },
      { title: "Código abierto", text: "El núcleo es abierto. Su proyecto se construye encima, no en una copia aparte." },
    ],
    alt: "Seis capas en escalera: nodos y dispositivos, pasarela, modelo, bus e historial, procesos, personas e IA",
  },
  results: {
    eyebrow: "Qué ha dado",
    title: "Ya funciona",
    cards: [
      { title: "Demo en vivo", text: "Energía, calefacción, un taller y acuarios en una sola plataforma. Puede entrar ahora mismo.", to: "demo", alt: "La pantalla de energía de la demo: potencia, carga de las baterías, precio, estrategia" },
      { title: "42 649 € → 20 771 €", text: "Un mes de la instalación de energía de la demo: cuánto habría costado la energía sin el sistema y cuánto costó con él.", to: "/solutions/energy-costs/#proof", alt: "Un edificio con paneles y aerogeneradores, y su dueño satisfecho al lado" },
      { title: "Un acuario que cuida el sistema", text: "Luz, CO2, abonos y cambios de agua: del cuidado se acuerda el sistema, no la persona.", to: "/solutions/aquarium/", alt: "Un acuario con filtros, depósitos y una botella de CO2 en una misma línea" },
      { title: "Todo documentado", text: "Una guía en cuatro idiomas, una biblioteca de paquetes y una documentación que también lee la IA.", to: "/docs/", alt: "La página de la Biblioteca: una lista de dispositivos con descripciones" },
    ],
  },
  next: {
    eyebrow: "Lo siguiente",
    title: "Lo más interesante está donde el resultado tarda semanas",
    text: "Una colmena, una granja o una línea de pintura no muestran el error enseguida. Ahí es donde más ayudan la cámara, el historial y la IA en un mismo sistema.",
    chips: ["Colmenas", "Granjas verticales", "Líneas de pintura", "Acuarios"],
    more: "Procesos lentos",
    alt: "Cuatro islas pequeñas en fila: un acuario, colmenas, una granja vertical y una línea de pintura, cada una con su cámara",
  },
  cta: { title: "Vea cómo funciona", lead: "La demo es el mismo sistema; solo los dispositivos son simulados.", demo: "Abrir la demo en vivo", author: "Sobre el autor" },
};
