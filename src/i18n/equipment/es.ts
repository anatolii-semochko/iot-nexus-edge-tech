import type { EquipmentContent } from "./types";

export const es: EquipmentContent = {
  title: "Un sistema para su equipo",
  description:
    "Nexus Edge para el equipo de una empresa: control nuevo para máquinas viejas en lugar de máquinas nuevas, mejoras para las que funcionan, adaptadores para las que no encajan, un sistema sobre los dispersos - o un sitio integrado desde cero.",
  eyebrow: "Su equipo",
  slogan: "Máquinas viejas y nuevas. Sitios simples y complejos. Un solo sistema de control.",
  lead: "Una prensa sin automatización, un compresor con temporizador, una línea donde cada máquina tiene su controlador y nadie ve el conjunto. Sustituirlas es la respuesta cara. Darles un solo sistema de control suele ser la mejor.",
  status: { live: "Funciona", possible: "Posible", planned: "Previsto" },
  kinds: {
    eyebrow: "Lo que hacemos",
    title: "Cinco tipos de trabajo",
    cards: [
      { tag: "01 / Modernizar", title: "Control para máquinas que no lo tienen", text: "Sensores, accionamientos y relés en una máquina que funciona a mano o con un interruptor - y entra en un sistema con horarios, protecciones e historial." },
      { tag: "02 / Mejorar", title: "Más de las máquinas que funcionan", text: "Una máquina con un controlador simple lo conserva; el sistema añade lo que le falta - un horario por precios o por el tiempo, control remoto, alarmas, contabilidad de energía." },
      { tag: "03 / Adaptar", title: "La que no encaja", text: "Otra interfaz, un protocolo cerrado, una señal rara - un nodo adaptador la traduce, o la máquina recibe su propio control en nuestro nodo." },
      { tag: "04 / Unir", title: "Un sistema sobre muchos", text: "Controladores, apps y sistemas separados - reunidos en un solo lugar, donde comparten datos y actúan juntos." },
      { tag: "05 / Construir", title: "Un sitio integrado desde cero", text: "Un taller, invernadero, granja o sitio energético nuevo, diseñado como un solo sistema desde el primer plano." },
    ],
  },
  choice: {
    eyebrow: "La elección",
    title: "Comprar nuevo - o dar al viejo un control nuevo",
    lead: "Una máquina que funciona suele estar sana mecánicamente; lo que le falta es control. Y esa es la parte más barata de sustituir.",
    head: { what: "", buy: "Equipo nuevo", ours: "Modernización con Nexus Edge" },
    rows: [
      { what: "Inversión", buy: "La máquina entera", ours: "Sensores, nodos y el trabajo - normalmente una fracción" },
      { what: "Plazo", buy: "Semanas o meses de entrega", ours: "Días o semanas, piezas en stock" },
      { what: "Parada", buy: "Desmontaje, instalación, puesta en marcha", ours: "Horas por máquina; el sistema se prueba antes en un gemelo digital" },
      { what: "Lo que queda", buy: "Nada - la vieja va a la chatarra", ours: "La máquina, su cimentación, la experiencia de los operadores" },
      { what: "Lo que obtiene", buy: "Una máquina nueva con su controlador cerrado", ours: "Sus máquinas en un solo sistema: horarios, protecciones, historial, la IA" },
    ],
  },
  example: {
    eyebrow: "Un cálculo de ejemplo",
    title: "Un compresor de tornillo de 15 kW",
    lead: "Una ilustración, no un caso de cliente: las piezas para dar a un compresor viejo control completo - presión, temperatura, corriente, vibración, horas de marcha, un horario y protecciones.",
    head: { part: "Pieza", price: "Precio aprox." },
    rows: [
      { part: "Transductor de presión 0-16 bar, 4-20 mA", price: "40-80 €" },
      { part: "Dos sensores de temperatura (aceite, aire)", price: "20-40 €" },
      { part: "Transformador de corriente del motor", price: "25-50 €" },
      { part: "Sensor de vibración", price: "30-120 €" },
      { part: "Nodo STM32 con CAN, salidas de relé", price: "30-60 €" },
      { part: "Caja, cableado, bornes", price: "60-120 €" },
      { part: "Servidor tipo Raspberry Pi (uno para todo el sitio)", price: "120-200 €" },
    ],
    total: { part: "Piezas", price: "≈ 325-670 €" },
    compare: "Un compresor de tornillo nuevo de 15 kW: unos 8 000-15 000 €.",
    note: "Precios aproximados, 2026, sin el trabajo ni el electricista; lo que importa es el orden de magnitud.",
  },
  machines: {
    eyebrow: "Lo que se puede modernizar",
    title: "Equipos que valen más que su controlador",
    chips: ["Prensas", "Compresores", "Máquinas herramienta", "Secaderos", "Estaciones de bombeo", "Salas de calderas", "Bombas de calor", "Ventilación", "Invernaderos", "Maquinaria agrícola", "Acuarios y acuicultura", "Solar y almacenamiento"],
  },
  how: {
    eyebrow: "Cómo funciona",
    title: "Del sensor en la máquina a un solo sistema",
    lead: "La máquina se queda como está. Alrededor - lo que el sistema necesita para verla y actuar sobre ella.",
    chain: [
      { title: "Sensores y actuadores", text: "Temperatura, presión, corriente, vibración, nivel; accionamientos, relés, válvulas." },
      { title: "Un nodo", text: "Un nodo STM32 o ESP32 barato con nuestro firmware - o la propia interfaz de la máquina, como Modbus." },
      { title: "Un solo sistema", text: "Nexus Edge en el sitio: el modelo de cada máquina, sus procesos, su pantalla." },
    ],
    gets: [
      { status: "live", text: "Horarios y lazos de control - por hora, por precios, por el tiempo, por el estado de otra máquina." },
      { status: "live", text: "Protecciones: un estado prohibido se rechaza antes de llegar a la máquina." },
      { status: "live", text: "Historial, alarmas por nivel y grupo, cada orden con su autor." },
      { status: "live", text: "Energía y dinero: lo que consumió cada máquina y lo que costó." },
      { status: "live", text: "El asistente de IA - lee las máquinas y propone cambios dentro de los permisos que usted le dio." },
      { status: "possible", text: "Contadores de horas de marcha y mantenimiento según el estado de la máquina - tendencias de vibración, temperatura y corriente." },
    ],
  },
  project: {
    eyebrow: "Cómo va un proyecto",
    title: "Cuatro pasos, el primero antes de cualquier hardware",
    steps: [
      { title: "Auditoría", text: "El equipo, los procesos, lo que se mide y lo que no, lo que debe cambiar." },
      { title: "Simulación", text: "El sitio se construye como gemelo digital - cada máquina simulada - y el control se prueba antes de cablear nada." },
      { title: "Instalación", text: "Los nodos y sensores se montan máquina a máquina, y cada una pasa de simulada a real en vivo." },
      { title: "Servicio y crecimiento", text: "El sistema se mantiene y se amplía: una máquina nueva, un proceso nuevo, un informe nuevo - como paquetes." },
    ],
    power: "Los trabajos con tensión de red en equipos de 230 / 400 V se hacen junto con un electricista local autorizado; nosotros aportamos el sistema, los nodos y el control.",
  },
  proof: {
    eyebrow: "Ya funciona",
    title: "El mismo núcleo, en la demo en vivo",
    cards: [
      { title: "Energía", text: "Sol, viento, baterías y la red por precios - un mes que costó la mitad.", to: "/solutions/energy-costs/" },
      { title: "Calefacción", text: "Bombas de calor y acumulación para una casa y una oficina, por el tiempo y las tarifas.", to: "/docs/modules/heating/" },
      { title: "Acuarios", text: "Luz por Wh al día, CO2 por pH, dosificación - un acuario que funciona durante meses.", to: "/solutions/aquarium/" },
      { title: "Procesos lentos", text: "Colmenas, granjas verticales, líneas de pintura - donde el resultado se ve semanas después.", to: "/solutions/slow-processes/" },
    ],
  },
  cta: { title: "Cuéntenos sobre su equipo", lead: "Qué funciona, qué falta, qué debe cambiar - la primera conversación no cuesta nada.", contact: "Escribir un correo", linkedin: "LinkedIn", author: "Sobre el autor" },
  alt: "Una prensa vieja con sensores nuevos y un pequeño nodo al lado, un rayo tenue de él a un armario de Nexus Edge",
};
