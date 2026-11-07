import type { HardwareContent } from "./types";

export const en: HardwareContent = {
  eyebrow: "Hardware",
  others: "Other hardware",
  library: "Every package in the Library",
  pages: {
    stm32: {
      title: "STM32 nodes",
      description: "STM32 microcontrollers in Nexus Edge: cheap industrial-grade nodes on the CAN bus that serve sensors, relays and pumps.",
      lead: "STM32 is a family of 32-bit ARM Cortex-M microcontrollers by STMicroelectronics: cheap, industrial grade, running for years without an operating system. In Nexus Edge they are the nodes on the CAN bus.",
      what: {
        title: "What it is",
        paragraphs: [
          "A microcontroller is a whole small computer on one chip - a processor, memory and the inputs and outputs for sensors, relays and drives. It runs one program, starts in milliseconds and works for years.",
          "STM32 boards cost from a few euros; the chips come in industrial temperature grades and run machines, vehicles and appliances around the world.",
        ],
      },
      role: {
        title: "In Nexus Edge",
        points: [
          "Our own firmware (PlatformIO): the node reports its devices to the platform, takes its commands - and keeps doing its job when the platform is away.",
          "The CAN bus: wired and robust, hundreds of metres, many nodes on one pair of wires.",
          "One node serves many simple devices: a sensor, a relay or a pump needs no controller of its own.",
        ],
      },
      examples: {
        title: "Running on STM32",
        items: [
          { name: "Weather node", text: "Temperature, humidity, pressure, light, wind and rain on its own CAN segment.", slug: "node-weather-node" },
          { name: "Control node", text: "Watches the Raspberry Pi and its enclosure: LEDs, a buzzer, a reset of a frozen computer, the temperature inside.", slug: "node-control-node" },
          { name: "Aquarium light control", text: "Eight light channels with the measured watts and four PWM channels on the aquarium's CAN bus - in the aquarium project." },
        ],
      },
    },
    esp32: {
      title: "ESP32 nodes",
      description: "ESP32 microcontrollers in Nexus Edge: wireless network nodes on MQTT, from a sensor in a far corner to an AI camera.",
      lead: "ESP32 is Espressif's microcontroller with Wi-Fi and Bluetooth built in. In Nexus Edge it makes the network nodes on MQTT - where laying a cable makes no sense.",
      what: {
        title: "What it is",
        paragraphs: [
          "Like the STM32, a whole computer on one chip - plus a radio: it joins the site's Wi-Fi and talks to the platform over the network.",
          "There are variants with a camera (ESP32-CAM), with a display, on a battery - for a sensor in the far corner of a site, a button, a small screen.",
        ],
      },
      role: {
        title: "In Nexus Edge",
        points: [
          "Our own firmware: the node connects to the platform's MQTT broker, and its devices are found by their roles.",
          "Wireless - no bus to lay; the same model of nodes and devices as on CAN.",
          "The same rules: every value and command in the log, the node simulated when the hardware isn't there yet.",
        ],
      },
      examples: {
        title: "Running on ESP32",
        items: [{ name: "AI camera", text: "An experimental Wi-Fi camera: a button sends a frame, the AI Analyzer's short answer comes back to its display.", slug: "node-ai-camera" }],
      },
    },
    "raspberry-pi": {
      title: "Raspberry Pi or a server",
      description: "The computer Nexus Edge runs on: from a Raspberry Pi single-board computer to an industrial server - the same platform on both.",
      lead: "The platform itself - the gateway, the processes, the database, the interface, the AI assistant - runs on one computer on site: from a Raspberry Pi to an industrial server.",
      what: {
        title: "A Raspberry Pi",
        paragraphs: [
          "A Raspberry Pi is a single-board computer the size of a card: Linux on an ARM processor, for a few dozen euros. It is not a microcontroller - it runs a whole operating system, and Nexus Edge on it.",
          "Enough for a house, an aquarium room or a small workshop: a few nodes on the bus, months of history, the interface on any phone in the local network.",
        ],
      },
      role: {
        title: "In Nexus Edge",
        points: [
          "The whole stack in Docker containers - the same images on a Raspberry Pi and on a server.",
          "It works without the internet: the control stays on site, the outside services (weather, prices, the AI) are added on top.",
          "Watched by a node of its own: the control node on the CAN bus resets a frozen computer.",
        ],
      },
      extra: {
        id: "server",
        title: "Or a server",
        paragraphs: [
          "For a factory floor, a farm or many buildings - an industrial PC or a server: more nodes, more processes, years of history, many people at once.",
          "Nothing changes in the platform: the same code and the same packages, only the hardware under them is larger.",
        ],
      },
      examples: {
        title: "Next to it",
        items: [{ name: "Control node", text: "An STM32 node on the enclosure's CAN bus: the computer's watchdog and the enclosure's climate.", slug: "node-control-node" }],
      },
    },
  },
};
