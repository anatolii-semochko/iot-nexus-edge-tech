import type { HardwareContent } from "./types";

export const en: HardwareContent = {
  eyebrow: "Hardware",
  others: "Other hardware",
  library: "Every package in the Library",
  pages: {
    stm32: {
      title: "STM32 nodes",
      description:
        "STM32 microcontrollers in Rasbora: the price, the family, the interfaces, the memory in the chip, the Blue Pill and the Black Pill boards, the specifications and the datasheets - the nodes on the CAN bus.",
      lead: "STM32 is STMicroelectronics' family of 32-bit Arm Cortex-M microcontrollers: over a thousand parts, from a chip for about a euro to one at 550 MHz with megabytes of memory - industrial grade, made for years. In Rasbora they are the nodes on the CAN bus.",
      hero: [
        { key: "blue-pill", alt: "A Blue Pill board - an STM32F103C8 with its crystals, USB and pin headers", caption: "Blue Pill - STM32F103C8" },
        { key: "black-pill", alt: "A Black Pill board - an STM32F411 with USB-C, top and bottom", caption: "Black Pill - STM32F411 / F401" },
      ],
      what: {
        title: "What it is",
        paragraphs: [
          "A microcontroller is a whole small computer on one chip - a processor, the memory and the inputs and outputs for sensors, relays and drives. It runs one program, starts in milliseconds and works for years, with no operating system to update or crash.",
          "The STM32 is one of the most used microcontroller families in the world: in machines and drives, cars and meters, medical devices and home appliances. One toolchain, one hardware library and one debugger for all of them - a node moves to a bigger chip without being rewritten.",
        ],
      },
      specs: {
        title: "The two boards side by side",
        columns: ["STM32F103C8 (Blue Pill)", "STM32F411CE (Black Pill)"],
        rows: [
          { label: "Core", values: ["Arm Cortex-M3", "Arm Cortex-M4 with FPU and DSP instructions"] },
          { label: "Clock", values: ["72 MHz", "100 MHz"] },
          { label: "Flash", values: ["64 KB", "512 KB"] },
          { label: "SRAM", values: ["20 KB", "128 KB"] },
          { label: "I/O pins (48-pin package)", values: ["37", "36"] },
          { label: "ADC", values: ["2 × 12-bit, 1 µs", "1 × 12-bit, 2.4 MSPS"] },
          { label: "Timers", values: ["7, incl. motor-control PWM", "up to 11, incl. motor-control PWM"] },
          { label: "Communication", values: ["3 USART, 2 SPI, 2 I2C, CAN, USB FS", "3 USART, 5 SPI / I2S, 3 I2C, SDIO, USB OTG FS"] },
          { label: "Supply", values: ["2.0 - 3.6 V", "1.7 - 3.6 V"] },
          { label: "Operating temperature", values: ["-40 ... +85 °C", "-40 ... +85 °C"] },
        ],
        note: "The Black Pill also comes with an STM32F401CC: 84 MHz, 256 KB flash, 64 KB SRAM.",
      },
      stages: {
        "title": "How a node is made",
        "text": "From a chip the size of a fingernail to a box that runs a machine: the chip goes onto a board with its crystal, regulator and connectors; the board goes into a case with terminals for the wires; the case goes onto the wall by the lathe - and from then on it simply works, shift after shift.",
        "image": {
          "key": "stages-stm32",
          "alt": "The stages of an STM32 node: the chip, the board with its connectors, the board in an open case, the case on the wall by a lathe"
        }
      },
      sections: [
        {
          "title": "Billions of chips since 2007",
          "paragraphs": [
            "ST released the first STM32 in 2007 - one of the first microcontrollers built on Arm's then brand-new Cortex-M3 core. Eight years later the billionth one left the factory; by now the count is well past ten billion.",
            "That scale is exactly why we chose it. A part that sits in millions of products is documented to the last register, tested in every climate, stocked by every distributor - and whatever problem you hit, someone has hit it before you and written down the fix."
          ]
        },
        {
          title: "The price",
          paragraphs: [
            "The chip costs from about one to a few euros; a Blue Pill board with everything on it - a few euros, a Black Pill a little more. A node's whole electronics costs less than a single industrial sensor - which is why one node per machine, per tank or per room is affordable, not a luxury.",
          ],
        },
        {
          title: "One family for every job",
          wide: true,
          below: [{ key: "stm32-family", alt: "The STM32 series: F, L, G, C, H, U, W and their features", caption: "The STM32 series" }],
          points: [
            "C0, F0, G0 - the entry level: the cheapest chips for simple nodes.",
            "F1 - the classic mainstream line (the Blue Pill).",
            "F4 - high performance with a floating-point unit and DSP instructions (the Black Pill).",
            "G4 - mixed signal: fast analog, math accelerators, motor control.",
            "H7 - up to 550 MHz, megabytes of memory, Ethernet, graphics.",
            "L0, L4, U5 - low power: years on a battery.",
            "WB, WL - the radio in the chip: Bluetooth LE, Thread, Zigbee, LoRa.",
          ],
        },
        {
          title: "Interfaces for every bus and signal",
          chips: ["GPIO", "12-bit ADC", "DAC", "PWM / timers", "motor control", "UART / USART", "SPI", "I2C", "CAN / CAN FD", "USB device / OTG", "I2S audio", "SDIO", "Ethernet MAC", "RTC", "DMA"],
          paragraphs: [
            "A sensor on an analog input, a relay on a pin, a pump on a PWM channel, a meter on a UART, a display on SPI - and the CAN bus to the platform, all from one chip. CAN FD in the newer series (G4, H7); Ethernet in the F4 / F7 / H7 parts that have it.",
          ],
        },
        {
          title: "The memory is in the chip",
          points: [
            "Flash - the program and its settings, up to 2 MB.",
            "SRAM - the working memory, up to over 1 MB in the H7.",
            "Backup registers and backup SRAM - kept by a battery when the power is off, with the real-time clock.",
            "One-time-programmable area - a node's serial number or keys.",
            "Data EEPROM (the L series) and core-coupled RAM (F4, G4) - for frequent writes and fast loops.",
          ],
          paragraphs: ["A node needs no external memory chips - fewer parts, fewer faults."],
        },
        {
          id: "blue-pill",
          title: "Blue Pill - the whole infrastructure on a board",
          images: [{ key: "blue-pill-both-sides", alt: "A Blue Pill board, the top and the bottom", caption: "Both sides" }],
          below: [{ key: "blue-pill-gpio", alt: "The Blue Pill's pins and their functions", caption: "The pins and their functions" }],
          paragraphs: [
            "An STM32F103C8 on a board the size of a finger, with everything it needs to run: a 3.3 V regulator, an 8 MHz crystal for the clock and a 32.768 kHz one for the real-time clock, USB, a reset button, the BOOT jumpers and the SWD header for programming and debugging. Every pin on a 2.54 mm header - onto a breadboard for a test, onto a carrier board in a node.",
          ],
        },
        {
          id: "black-pill",
          title: "Black Pill - more power on the same footprint",
          images: [{ key: "black-pill", alt: "A Black Pill board - an STM32F411 with USB-C, top and bottom" }],
          below: [{ key: "black-pill-pinout", alt: "The Black Pill's pins and their functions", caption: "The pins and their functions" }],
          paragraphs: [
            "An STM32F411 (or F401) with USB-C and a user button: a Cortex-M4 with hardware floating point and DSP instructions, eight times the flash and six times the memory of the Blue Pill. For a node that filters signals, drives a display, counts energy or serves many channels at once.",
          ],
        },
        {
          title: "Where it is used",
          points: [
            "Industrial automation - PLC modules, sensors, actuators, data loggers.",
            "Motor drives and power converters - inverters, chargers, power supplies.",
            "Vehicles - body electronics, battery management, telematics.",
            "Buildings - heating and ventilation controllers, meters, access control.",
            "Medical and laboratory devices, drones and robots, home appliances.",
          ],
        },
        {
          "title": "Fast enough for the real world",
          "paragraphs": [
            "A microcontroller answers a signal in well under a microsecond - there is no operating system deciding when it gets its turn. Timers make the PWM for a pump or a light in hardware, DMA moves the readings into memory while the processor rests.",
            "That is what makes it safe: if a float switch says the tank is full, the node stops the pump itself, right away - it doesn't wait for a message to travel to a server and back."
          ]
        },
        {
          "title": "CAN - the bus that cars taught the world",
          "paragraphs": [
            "Bosch made CAN for cars in the 1980s, and today every car has several CAN buses. Two twisted wires, a differential signal that shrugs off electrical noise, built-in error checking and priorities - the most important message always gets through first.",
            "The STM32 has a CAN controller in the chip, so a node needs only a tiny transceiver to join the bus. One pair of wires runs through a whole building, and a lost Wi-Fi never stops a dosing pump."
          ]
        },
        {
          "title": "Getting started costs a few euros",
          "points": [
            "A Blue Pill or a Black Pill, an ST-Link programmer and a USB cable - that's the whole kit.",
            "The tools are free: ST's STM32CubeIDE and CubeMX, or PlatformIO, Arduino, Zephyr, FreeRTOS.",
            "Rasbora's firmware is built with PlatformIO - the same project for a test board and for a node on a machine."
          ]
        },
        {
          "title": "A word of caution about cheap boards",
          "paragraphs": [
            "The Blue Pill is so popular that some boards carry a clone or a relabelled chip - CS32, APM32, GD32. Most of them are close to the original, but not identical: a different flash timing, a missing peripheral. Buy from sellers you trust, and in a real installation use a proper carrier board - a node on a machine has to run for years, not for an evening."
          ]
        },
        {
          "title": "When to choose STM32",
          "paragraphs": [
            "An STM32 node is the right choice when most of these are true:"
          ],
          "points": [
            "The node is wired: a CAN or RS-485 bus runs past it, or it sits in a cabinet next to the computer.",
            "It drives something that must react at once and stop safely by itself - a pump, a valve, a heater, a motor.",
            "It will live for years in a cabinet, a plant room or beside a machine: electrical noise, heat and cold (-40 to +85 °C, some parts to +105 °C).",
            "There will be many identical nodes, and a few euros per node add up.",
            "Where there are no wires, an ESP32 is the better node - and most sites use both: STM32 at the machines, ESP32 around them."
          ]
        },
      ],
      datasheets: {
        title: "Datasheets",
        links: [
          { label: "STM32F103C8 - datasheet (st.com)", href: "https://www.st.com/resource/en/datasheet/stm32f103c8.pdf" },
          { label: "STM32F411CE - datasheet (st.com)", href: "https://www.st.com/resource/en/datasheet/stm32f411ce.pdf" },
          { label: "STM32F401CC - datasheet (st.com)", href: "https://www.st.com/resource/en/datasheet/stm32f401cc.pdf" },
          { label: "The Black Pill board - schematics and examples (WeAct Studio, GitHub)", href: "https://github.com/WeActStudio/WeActStudio.MiniSTM32F4x1" },
        ],
      },
      role: {
        title: "In Rasbora",
        points: [
          "Our own firmware (PlatformIO): the node reports its devices to the platform, takes its commands - and keeps doing its job when the platform is away.",
          "The CAN bus: wired and robust, hundreds of metres, many nodes on one pair of wires.",
          "One node serves many simple devices: a sensor, a relay or a pump needs no controller of its own.",
          "The real-time work at the machine (a pump's dose, a light's ramp, a safety cut-off) is the node's - the platform plans and watches.",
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
      description:
        "ESP32 microcontrollers in Rasbora: Wi-Fi and Bluetooth in the chip, the interfaces, battery and mobile use, the boards and cameras, the specifications and the datasheets - the wireless nodes on MQTT.",
      lead: "ESP32 is Espressif's microcontroller with Wi-Fi and Bluetooth in the chip: a dual-core processor, hundreds of kilobytes of memory and a radio for a few euros. In Rasbora it makes the network nodes on MQTT - where a cable can't reach or makes no sense.",
      hero: [
        { key: "esp32-devkit", alt: "An ESP32 development board with the ESP32-WROOM module", caption: "ESP32 DevKit" },
        { key: "esp32-s3-cam", alt: "An ESP32-S3 board with a camera", caption: "ESP32-S3 with a camera" },
      ],
      what: {
        title: "What it is",
        paragraphs: [
          "Like the STM32, a whole computer on one chip - plus a radio: it joins the site's Wi-Fi, talks to a phone over Bluetooth or to another ESP32 directly, with no router in between.",
          "Espressif's chips are in hundreds of millions of devices - smart plugs and lamps, sensors, cameras, appliances. The boards come in every size: from a thumbnail with a USB-C port to a board with a camera, a display or a battery charger.",
        ],
      },
      specs: {
        title: "ESP32 and ESP32-S3 side by side",
        columns: ["ESP32", "ESP32-S3"],
        rows: [
          { label: "Processor", values: ["2 × Xtensa LX6, up to 240 MHz", "2 × Xtensa LX7, up to 240 MHz, vector instructions for AI and signal processing"] },
          { label: "SRAM", values: ["520 KB", "512 KB, plus up to 8 MB PSRAM on the modules (N8R8 - 8 MB flash, 8 MB PSRAM)"] },
          { label: "Flash", values: ["external, typically 4 - 16 MB", "external, up to 16 MB and more"] },
          { label: "Wi-Fi", values: ["802.11 b/g/n, 2.4 GHz", "802.11 b/g/n, 2.4 GHz"] },
          { label: "Bluetooth", values: ["4.2 Classic and LE", "5 (LE), Mesh"] },
          { label: "GPIO", values: ["34", "45"] },
          { label: "ADC", values: ["12-bit, 18 channels", "12-bit, 20 channels"] },
          { label: "Touch inputs", values: ["10", "14"] },
          { label: "USB", values: ["- (a USB-serial chip on the board)", "USB OTG full-speed and USB serial / JTAG"] },
          { label: "Also", values: ["Ethernet MAC, CAN (TWAI), 2 DACs, SD / SDIO", "CAN (TWAI), camera and LCD interfaces, SD / MMC"] },
          { label: "Deep sleep", values: ["about 10 µA", "about 8 µA"] },
          { label: "Supply", values: ["3.0 - 3.6 V", "3.0 - 3.6 V"] },
        ],
        note: "The newer chips add more radios: the ESP32-C6 - Wi-Fi 6 and Thread / Zigbee; the ESP32-H2 - Thread / Zigbee and Bluetooth LE; the ESP32-C3 - a low-cost RISC-V core.",
      },
      stages: {
        "title": "How a node is made",
        "text": "The chip goes into its module with the radio and the antenna, the module onto a board with the connectors, the board into a light weatherproof case - and the case flies: on a crop drone over the field, sending its readings home over the air.",
        "image": {
          "key": "stages-esp32",
          "alt": "The stages of an ESP32 node: the chip, the board with its module and connectors, the board in the drone's body with its camera, a red crop drone spraying a field"
        }
      },
      sections: [
        {
          "title": "From a two-dollar Wi-Fi chip to a billion",
          "paragraphs": [
            "In 2014 Espressif's ESP8266 did something nobody expected: it put Wi-Fi on a module that cost about two dollars. Hobbyists jumped on it, then the industry did. In 2016 the ESP32 followed - two cores, Bluetooth, many more inputs and outputs - and by 2023 Espressif had shipped over a billion chips.",
            "The community around it is huge: Arduino, Espressif's own ESP-IDF, MicroPython, ESPHome. Whatever sensor or display you want to connect, someone has already written the library."
          ]
        },
        {
          title: "Wireless first",
          chips: ["Wi-Fi", "Bluetooth Classic", "Bluetooth LE", "ESP-NOW", "Wi-Fi 6 (C6)", "Thread / Zigbee (C6, H2)", "Matter"],
          points: [
            "Wi-Fi - straight into the site's network and onto the platform's MQTT broker.",
            "Bluetooth LE - phones, beacons, battery sensors and tags nearby.",
            "ESP-NOW - node to node without a router, with low latency and a longer reach.",
            "Thread and Zigbee on the newer chips - the smart-home meshes and the Matter standard.",
          ],
        },
        {
          title: "Where wires can't go",
          paragraphs: [
            "A sensor in the far corner of a field, on a rotating or moving machine, outdoors, in a rented building where walls can't be opened, a temporary installation - a wireless node is put up in minutes and moved when needed.",
            "On a battery: in deep sleep the ESP32 draws microamps, and its ultra-low-power co-processor reads a sensor while the main cores sleep. A node that reports every few minutes runs for months on a battery, longer with a small solar panel.",
          ],
        },
        {
          title: "On mobile devices",
          paragraphs: [
            "On a vehicle, a cart, a portable instrument or a wearable: the node joins any known Wi-Fi it meets, or talks to a phone over Bluetooth and sends its data on through it.",
          ],
        },
        {
          title: "Interfaces",
          chips: ["GPIO", "12-bit ADC", "DAC", "capacitive touch", "UART", "SPI", "I2C", "I2S audio", "CAN (TWAI)", "LED / motor PWM", "pulse counter", "IR remote (RMT)", "SD / SDIO", "Ethernet MAC", "camera (S3)", "LCD (S3)", "USB OTG (S3)"],
          below: [{ key: "esp32-devkit-pinout", alt: "The ESP32 DevKit's pins and their functions", caption: "The ESP32 DevKit's pins" }],
        },
        {
          title: "Boards for every size",
          cards: [
            { title: "DevKit", text: "The classic development board: the module, USB, the buttons, every pin on a header - the first prototype.", image: { key: "esp32-devkit", alt: "An ESP32 DevKit board" } },
            { title: "ESP32-S3 Tiny", text: "A small board with castellated edges to solder onto a carrier: 8 MB flash and 8 MB PSRAM (N8R8).", image: { key: "esp32-s3-tiny", alt: "An ESP32-S3 Tiny board" } },
            { title: "ESP32-S3 Zero", text: "Thumb-sized with USB-C - for a sensor or a button in a small case.", image: { key: "esp32-s3-zero", alt: "An ESP32-S3 Zero board" } },
            { title: "Cameras", text: "ESP32-CAM and ESP32-S3 camera boards, with a wide or a long lens - a frame on a button or a schedule, for the AI to look at.", image: { key: "esp32-cam-ov", alt: "An ESP32-CAM board with a camera lens" } },
          ],
          images: [{ key: "esp32-cam-lens", alt: "An ESP32-CAM with a large camera lens", caption: "An ESP32-CAM with a large lens - machine vision" }],
        },
        {
          title: "Security",
          points: [
            "Secure boot - only the signed firmware runs.",
            "Flash encryption - the firmware and the keys can't be read out of the chip.",
            "Hardware AES, SHA and RSA - TLS to the broker without slowing the node down.",
          ],
        },
        {
          title: "Where it is used",
          points: [
            "Smart homes - plugs, switches, lamps, thermostats, Matter devices.",
            "Wireless sensors and data loggers - temperature, humidity, level, energy.",
            "Cameras and image recognition, voice control (the S3's AI instructions).",
            "Gateways - Bluetooth or radio sensors on to Wi-Fi and the network.",
            "Asset tracking, vehicles, portable instruments.",
          ],
        },
        {
          "title": "How long does a battery last?",
          "paragraphs": [
            "Let's count. Two AA lithium cells hold about 3000 mAh. Asleep, the ESP32 draws about 10 µA. Every ten minutes it wakes, joins the Wi-Fi, sends its reading and goes back to sleep - about two seconds at roughly 120 mA. On average that's about 0.4 mA, which is some 7000 hours - close to ten months.",
            "Real life takes some of that away - the cells' self-discharge, the regulator, a weak signal that makes the radio work longer. Six months to a year is a fair expectation; with Bluetooth LE or ESP-NOW instead of a Wi-Fi connection the wake-up is shorter, and the battery lasts longer still."
          ]
        },
        {
          "title": "The range in practice",
          "paragraphs": [
            "2.4 GHz goes through a wall or two of brick; concrete and metal stop it faster. A board with a connector for an external antenna (the modules marked -U) reaches much further - out to a barn, along a greenhouse. Where one hop is not enough, nodes pass the data on to each other: ESP-NOW, a mesh, or a Thread network on the newer chips."
          ]
        },
        {
          "title": "Updates over the air",
          "paragraphs": [
            "The firmware is updated over Wi-Fi: the new version is written next to the old one, and if it fails to start, the node rolls back by itself. Nobody has to climb onto a roof or out into a field with a laptop."
          ]
        },
        {
          "title": "A camera for a few euros",
          "paragraphs": [
            "The ESP32-CAM pairs the chip with a 2 MP OV2640 or a 3 MP OV3660 camera, which gives JPEG pictures straight away. The ESP32-S3 with its extra PSRAM handles bigger frames and even simple recognition on the chip. In Rasbora the camera takes a picture - by a button or on a schedule - and the AI Analyzer looks at it and answers."
          ]
        },
        {
          "title": "When to choose ESP32",
          "paragraphs": [
            "An ESP32 node is the right choice when most of these are true:"
          ],
          "points": [
            "There are no wires to the spot, and running a cable would cost more than the node: a greenhouse, a field, a barn, a rented flat.",
            "It runs on a battery or a small solar panel and sleeps between readings.",
            "It moves - a drone, a cart, a machine on wheels.",
            "It needs a camera, a small screen, or Bluetooth for a phone nearby.",
            "Where a pump must stop at once even with the Wi-Fi down, put a wired STM32 node beside it - the ESP32 is the eyes and ears around it."
          ]
        },
      ],
      datasheets: {
        title: "Datasheets",
        links: [
          { label: "ESP32 - datasheet (espressif.com)", href: "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf" },
          { label: "ESP32-S3 - datasheet (espressif.com)", href: "https://www.espressif.com/sites/default/files/documentation/esp32-s3_datasheet_en.pdf" },
        ],
      },
      role: {
        title: "In Rasbora",
        points: [
          "Our own firmware: the node connects to the platform's MQTT broker, and its devices are found by their roles.",
          "Wireless - no bus to lay; the same model of nodes and devices as on CAN.",
          "The same rules: every value and command in the log, the node simulated when the hardware isn't there yet.",
          "Where a wire is easy - an STM32 node on CAN; where it isn't - an ESP32; both in one system.",
        ],
      },
      examples: {
        title: "Running on ESP32",
        items: [{ name: "AI camera", text: "An experimental Wi-Fi camera: a button sends a frame, the AI Analyzer's short answer comes back to its display.", slug: "node-ai-camera" }],
      },
    },
    "raspberry-pi": {
      title: "Raspberry Pi or an industrial server",
      description:
        "The computer Rasbora runs on: from a Raspberry Pi board to a DIN-rail controller, an industrial PC and a server - the variants, what a Raspberry Pi can do, its specifications and datasheets.",
      lead: "The platform itself - the gateway, the processes, the database, the interface, the AI assistant - runs on one computer on site: from a Raspberry Pi for a few dozen euros to an industrial server. The same Rasbora on all of them.",
      hero: [{ key: "rpi4-board", alt: "A Raspberry Pi 4 Model B board", caption: "Raspberry Pi 4 Model B" }],
      what: {
        title: "A Raspberry Pi",
        paragraphs: [
          "A Raspberry Pi is a single-board computer the size of a card: Linux on a quad-core Arm processor, memory, network and USB on one board. It is not a microcontroller - it runs a whole operating system, and Rasbora on it.",
          "Enough for a house, an aquarium room or a workshop: dozens of nodes on the bus, months of history, the interface on any phone in the local network. When the site grows, the platform moves to larger hardware unchanged.",
        ],
      },
      specs: {
        title: "Raspberry Pi 4 and Raspberry Pi 5",
        columns: ["Raspberry Pi 4 Model B", "Raspberry Pi 5"],
        rows: [
          { label: "Processor", values: ["Broadcom BCM2711, 4 × Cortex-A72, 1.5 - 1.8 GHz", "Broadcom BCM2712, 4 × Cortex-A76, 2.4 GHz"] },
          { label: "Graphics", values: ["VideoCore VI", "VideoCore VII"] },
          { label: "Memory", values: ["1, 2, 4 or 8 GB LPDDR4", "1 - 16 GB LPDDR4X"] },
          { label: "Storage", values: ["microSD; an SSD over USB 3.0", "microSD (SDR104); an NVMe SSD over PCIe"] },
          { label: "Network", values: ["Gigabit Ethernet (PoE with a HAT), Wi-Fi 5 dual-band, Bluetooth 5.0", "Gigabit Ethernet (PoE+ with a HAT), Wi-Fi 5 dual-band, Bluetooth 5.0"] },
          { label: "USB", values: ["2 × USB 3.0, 2 × USB 2.0", "2 × USB 3.0, 2 × USB 2.0"] },
          { label: "Video", values: ["2 × micro-HDMI, up to 4K60", "2 × micro-HDMI, two 4K60 displays"] },
          { label: "Expansion", values: ["40-pin GPIO, camera (CSI), display (DSI)", "40-pin GPIO, 2 × MIPI camera / display, PCIe 2.0 ×1"] },
          { label: "Also", values: ["-", "real-time clock, power button"] },
          { label: "Power", values: ["5 V / 3 A, USB-C", "5 V / 5 A, USB-C PD"] },
          { label: "Operating temperature", values: ["0 - 50 °C", "0 - 50 °C"] },
        ],
        note: "For a device of your own - the Compute Module (CM4, CM5): the same computer as a module with eMMC, for a carrier board; industrial temperature variants exist.",
      },
      stages: {
        "title": "How a controller is made",
        "text": "The processor goes onto the Raspberry Pi board, the board into an industrial case with terminals and a power supply, the case into the main cabinet in the middle of the wall - the heart of the installation, with the smaller panels, the display and the buttons around it.",
        "image": {
          "key": "stages-raspberry-pi",
          "alt": "The stages of a Raspberry Pi controller: the chip, the board, the board in an open case, a big cabinet in the middle of a wall among smaller panels"
        }
      },
      sections: [
        {
          "title": "From a classroom computer to the factory",
          "paragraphs": [
            "The Raspberry Pi appeared in 2012 for one reason: to give children a computer for $35 they could learn programming on. It worked better than anyone hoped - over 75 million have been sold.",
            "And then something unexpected happened: engineers took it to work. Today about 70 % of Raspberry Pi sales go to industrial and embedded customers - inside machines, kiosks, test benches and control cabinets."
          ]
        },
        {
          id: "variants",
          title: "From a budget board to a server",
          cards: [
            { title: "A bare board", text: "A Raspberry Pi 4 or 5, a power supply, an SD card or an SSD - a few dozen to about a hundred euros. A house, a workshop, a lab, a pilot.", image: { key: "rpi4-board", alt: "A Raspberry Pi 4 board" } },
            { title: "In a DIN-rail case", text: "The same Pi in an enclosure for the electrical cabinet, with a 12 - 24 V supply, protected inputs and outputs and relays. A building, a greenhouse, a pump station.", image: { key: "rpi-din-case", alt: "A Raspberry Pi based controller in a DIN-rail enclosure" } },
            { title: "An industrial controller", text: "A PLC built on the Raspberry Pi Compute Module: 24 V inputs and outputs, RS-485, CAN, a real-time clock, a wide temperature range, certification. A production line.", image: { key: "rpi-industrial-plc", alt: "An industrial PLC built on the Raspberry Pi, DIN-rail mounted" } },
            { title: "An industrial PC", text: "A fanless metal box with an SSD and more memory - close to the machines, in dust and vibration.", image: { key: "rpi-industrial-box", alt: "A Raspberry Pi in a fanless metal enclosure" } },
            { title: "A server", text: "A rack or tower server, or a virtual machine - many buildings, hundreds of nodes, years of history, many people at once.", image: { key: "servers", alt: "Rack and tower servers" } },
          ],
        },
        {
          title: "What a Raspberry Pi can do",
          chips: ["40-pin GPIO", "I2C", "SPI", "UART", "PWM", "camera (CSI)", "display (DSI)", "USB 3.0", "Gigabit Ethernet", "PoE", "Wi-Fi", "Bluetooth", "PCIe (Pi 5)", "NVMe SSD", "AI accelerator"],
          wide: true,
          below: [{ key: "rpi-gpio-pinout", alt: "The Raspberry Pi's 40-pin GPIO header and its functions", caption: "The 40-pin GPIO header" }],
          points: [
            "The 40-pin header - I2C, SPI, UART and PWM at 3.3 V: a sensor or a bus adapter (CAN, RS-485) right on the computer.",
            "PCIe on the Pi 5 - an NVMe SSD instead of the SD card, or an AI accelerator (the Raspberry Pi AI HAT+: 13 or 26 TOPS) for image recognition on site.",
            "Power over Ethernet with a HAT - one cable for the network and the power.",
          ],
        },
        {
          title: "Why not a Raspberry Pi alone",
          paragraphs: [
            "Linux is not a real-time system, an SD card wears out under constant writes, a computer restarts for updates. So in Rasbora the computer runs the platform - the plan, the history, the interface, the AI - and the nodes do the real-time work at the machines and keep doing it while the computer restarts. An SSD instead of the SD card, and a watchdog node beside it.",
          ],
        },
        {
          "title": "Which one to choose",
          "points": [
            "A house or a small workshop - a Raspberry Pi 4 or 5 with 4 GB is enough for Rasbora with a few dozen nodes. We tested a Raspberry Pi 4 with the whole demo: 750 devices, 154 nodes, 39 processes, most of them simulated.",
            "A bigger site with long histories and the AI tools - a Raspberry Pi 5 with 8 GB and an NVMe SSD: faster, more room, no SD card to wear out.",
            "Many buildings, hundreds of nodes, many people at once - an industrial PC or a server; the same Rasbora, unchanged.",
            "The nodes do the real-time work, so the computer is chosen by the size of the site and its history, not by the speed of the machines.",
            "Where the power may drop, add a UPS or a power-backup HAT, so the database closes cleanly."
          ]
        },
        {
          "title": "Look after the storage and the power",
          "paragraphs": [
            "The weak spot of a Raspberry Pi is not the processor - it's the SD card. Constant writes wear it out, and a sudden power cut can corrupt it. An SSD fixes the first; a small UPS - a HAT with a battery or a DC UPS in the cabinet - fixes the second, giving the computer time to shut down cleanly. And even if it does go down, the nodes keep the machines running until it is back."
          ]
        },
        {
          "title": "Keep it cool",
          "paragraphs": [
            "Under load the Raspberry Pi 5 needs its active cooler, and a Pi in a closed cabinet needs a way to lose its heat - a metal case that works as a heatsink, a vent, some space around it. Above about 80 °C the processor slows itself down to protect itself; nothing breaks, but it gets slower."
          ]
        },
        {
          "title": "Safe on site",
          "points": [
            "No ports open to the internet by default - the installation is reached from the local network or over a VPN.",
            "The system and Docker images updated like on any server.",
            "In Rasbora - roles and rights for every person, and every command in the log with its author."
          ]
        },
      ],
      datasheets: {
        title: "Datasheets",
        links: [
          { label: "Raspberry Pi 4 Model B - product brief (raspberrypi.com)", href: "https://datasheets.raspberrypi.com/rpi4/raspberry-pi-4-product-brief.pdf" },
          { label: "Raspberry Pi 5 - product brief (raspberrypi.com)", href: "https://datasheets.raspberrypi.com/rpi5/raspberry-pi-5-product-brief.pdf" },
          { label: "Compute Module 5 - datasheet (raspberrypi.com)", href: "https://datasheets.raspberrypi.com/cm5/cm5-datasheet.pdf" },
        ],
      },
      role: {
        title: "In Rasbora",
        points: [
          "The whole stack in Docker containers - the same images on a Raspberry Pi and on a server.",
          "It works without the internet: the control stays on site, the outside services (weather, prices, the AI) are added on top.",
          "Watched by a node of its own: the control node on the CAN bus resets a frozen computer.",
        ],
      },
      extra: {
        id: "server",
        title: "Or an industrial server",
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
