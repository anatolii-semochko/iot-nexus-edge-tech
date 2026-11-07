import type { HardwareContent } from "./types";

export const es: HardwareContent = {
  eyebrow: "Hardware",
  others: "Otro hardware",
  library: "Todos los paquetes en la Biblioteca",
  pages: {
    stm32: {
      title: "Nodos STM32",
      description: "Microcontroladores STM32 en Nexus Edge: nodos baratos de grado industrial en el bus CAN que atienden sensores, relés y bombas.",
      lead: "STM32 es una familia de microcontroladores ARM Cortex-M de 32 bits de STMicroelectronics: baratos, de grado industrial, funcionan años sin sistema operativo. En Nexus Edge son los nodos del bus CAN.",
      what: {
        title: "Qué es",
        paragraphs: [
          "Un microcontrolador es un pequeño ordenador completo en un chip: procesador, memoria y las entradas y salidas para sensores, relés y accionamientos. Ejecuta un programa, arranca en milisegundos y funciona durante años.",
          "Las placas STM32 cuestan desde unos pocos euros; los chips se fabrican en grado de temperatura industrial y controlan máquinas, vehículos y electrodomésticos en todo el mundo.",
        ],
      },
      role: {
        title: "En Nexus Edge",
        points: [
          "Firmware propio (PlatformIO): el nodo informa a la plataforma de sus dispositivos, ejecuta sus órdenes - y sigue con su trabajo cuando la plataforma no está.",
          "El bus CAN: cableado y robusto, cientos de metros, muchos nodos en un par de hilos.",
          "Un nodo atiende muchos dispositivos simples: un sensor, un relé o una bomba no necesitan un controlador propio.",
        ],
      },
      examples: {
        title: "Funciona con STM32",
        items: [
          { name: "Nodo meteorológico", text: "Temperatura, humedad, presión, luz, viento y lluvia en su propio segmento CAN.", slug: "node-weather-node" },
          { name: "Nodo de control", text: "Vigila la Raspberry Pi y su caja: LED, zumbador, reinicio de un ordenador bloqueado, la temperatura interior.", slug: "node-control-node" },
          { name: "Control de luz del acuario", text: "Ocho canales de luz con los vatios medidos y cuatro canales PWM en el bus CAN del acuario - en el proyecto de acuarios." },
        ],
      },
    },
    esp32: {
      title: "Nodos ESP32",
      description: "Microcontroladores ESP32 en Nexus Edge: nodos de red inalámbricos por MQTT - desde un sensor en un rincón lejano hasta una cámara con IA.",
      lead: "ESP32 es el microcontrolador de Espressif con Wi-Fi y Bluetooth integrados. En Nexus Edge forma los nodos de red por MQTT - donde tender un cable no tiene sentido.",
      what: {
        title: "Qué es",
        paragraphs: [
          "Como el STM32, un ordenador completo en un chip - más una radio: se conecta al Wi-Fi del sitio y habla con la plataforma por la red.",
          "Hay variantes con cámara (ESP32-CAM), con pantalla, con batería - para un sensor en un rincón lejano, un botón, una pequeña pantalla.",
        ],
      },
      role: {
        title: "En Nexus Edge",
        points: [
          "Firmware propio: el nodo se conecta al broker MQTT de la plataforma y sus dispositivos se encuentran por su función.",
          "Inalámbrico - sin bus que tender; el mismo modelo de nodos y dispositivos que en CAN.",
          "Las mismas reglas: cada valor y cada orden en el registro, el nodo simulado mientras no hay hardware.",
        ],
      },
      examples: {
        title: "Funciona con ESP32",
        items: [{ name: "Cámara con IA", text: "Una cámara Wi-Fi experimental: un botón envía una imagen y la respuesta breve del analizador de IA vuelve a su pantalla.", slug: "node-ai-camera" }],
      },
    },
    "raspberry-pi": {
      title: "Raspberry Pi o un servidor",
      description: "El ordenador en el que funciona Nexus Edge: desde un ordenador de placa única Raspberry Pi hasta un servidor industrial - la misma plataforma en ambos.",
      lead: "La plataforma misma - la pasarela, los procesos, la base de datos, la interfaz, el asistente de IA - funciona en un ordenador en el sitio: desde una Raspberry Pi hasta un servidor industrial.",
      what: {
        title: "Una Raspberry Pi",
        paragraphs: [
          "Una Raspberry Pi es un ordenador de placa única del tamaño de una tarjeta: Linux en un procesador ARM, por unas decenas de euros. No es un microcontrolador - ejecuta un sistema operativo completo y, sobre él, Nexus Edge.",
          "Basta para una casa, una sala de acuarios o un pequeño taller: algunos nodos en el bus, meses de historial, la interfaz en cualquier móvil de la red local.",
        ],
      },
      role: {
        title: "En Nexus Edge",
        points: [
          "Toda la pila en contenedores Docker - las mismas imágenes en una Raspberry Pi y en un servidor.",
          "Funciona sin internet: el control se queda en el sitio; los servicios externos (el tiempo, los precios, la IA) se suman encima.",
          "Vigilada por un nodo propio: el nodo de control en el bus CAN reinicia un ordenador bloqueado.",
        ],
      },
      extra: {
        id: "server",
        title: "O un servidor",
        paragraphs: [
          "Para una nave industrial, una granja o varios edificios - un PC industrial o un servidor: más nodos, más procesos, años de historial, muchas personas a la vez.",
          "En la plataforma no cambia nada: el mismo código y los mismos paquetes, solo el hardware debajo es mayor.",
        ],
      },
      examples: {
        title: "A su lado",
        items: [{ name: "Nodo de control", text: "Un nodo STM32 en el bus CAN de la caja: el watchdog del ordenador y el clima dentro de la caja.", slug: "node-control-node" }],
      },
    },
  },
};
