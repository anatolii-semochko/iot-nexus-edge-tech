import type { HardwareContent } from "./types";

export const es: HardwareContent = {
  eyebrow: "Hardware",
  others: "Otro hardware",
  library: "Todos los paquetes en la Biblioteca",
  pages: {
    stm32: {
      title: "Nodos STM32",
      description:
        "Microcontroladores STM32 en Rasbora: el precio, la familia, las interfaces, la memoria en el chip, las placas Blue Pill y Black Pill, las especificaciones y las hojas de datos - los nodos del bus CAN.",
      lead: "STM32 es la familia de microcontroladores Arm Cortex-M de 32 bits de STMicroelectronics: más de mil modelos, desde un chip de alrededor de un euro hasta uno de 550 MHz con megabytes de memoria - de grado industrial, fabricados durante años. En Rasbora son los nodos del bus CAN.",
      hero: [
        { key: "blue-pill", alt: "Una placa Blue Pill - un STM32F103C8 con sus cristales, USB y tiras de pines", caption: "Blue Pill - STM32F103C8" },
        { key: "black-pill", alt: "Una placa Black Pill - un STM32F411 con USB-C, por arriba y por abajo", caption: "Black Pill - STM32F411 / F401" },
      ],
      what: {
        title: "Qué es",
        paragraphs: [
          "Un microcontrolador es un pequeño ordenador completo en un chip: el procesador, la memoria y las entradas y salidas para sensores, relés y accionamientos. Ejecuta un programa, arranca en milisegundos y funciona durante años, sin un sistema operativo que actualizar o que se cuelgue.",
          "El STM32 es una de las familias de microcontroladores más usadas del mundo: en máquinas y accionamientos, coches y contadores, equipos médicos y electrodomésticos. Una sola cadena de herramientas, una biblioteca de hardware y un depurador para todos - un nodo pasa a un chip mayor sin reescribirse.",
        ],
      },
      specs: {
        title: "Las dos placas lado a lado",
        columns: ["STM32F103C8 (Blue Pill)", "STM32F411CE (Black Pill)"],
        rows: [
          { label: "Núcleo", values: ["Arm Cortex-M3", "Arm Cortex-M4 con FPU e instrucciones DSP"] },
          { label: "Reloj", values: ["72 MHz", "100 MHz"] },
          { label: "Flash", values: ["64 KB", "512 KB"] },
          { label: "SRAM", values: ["20 KB", "128 KB"] },
          { label: "Pines de E/S (encapsulado de 48 pines)", values: ["37", "36"] },
          { label: "ADC", values: ["2 × 12 bits, 1 µs", "1 × 12 bits, 2,4 MSPS"] },
          { label: "Temporizadores", values: ["7, incl. PWM para motores", "hasta 11, incl. PWM para motores"] },
          { label: "Comunicación", values: ["3 USART, 2 SPI, 2 I2C, CAN, USB FS", "3 USART, 5 SPI / I2S, 3 I2C, SDIO, USB OTG FS"] },
          { label: "Alimentación", values: ["2,0 - 3,6 V", "1,7 - 3,6 V"] },
          { label: "Temperatura de funcionamiento", values: ["-40 ... +85 °C", "-40 ... +85 °C"] },
        ],
        note: "La Black Pill también existe con STM32F401CC: 84 MHz, 256 KB de flash, 64 KB de SRAM.",
      },
      stages: {
        "title": "Cómo nace un nodo",
        "text": "De un chip del tamaño de una uña a una caja que gobierna una máquina: el chip va a una placa con su cristal, su regulador y sus conectores; la placa, a una caja con bornes para los cables; la caja, a la pared junto al torno - y desde entonces simplemente funciona, turno tras turno.",
        "image": {
          "key": "stages-stm32",
          "alt": "Las etapas de un nodo STM32: el chip, la placa con conectores, la placa en una caja abierta, la caja en la pared junto a un torno"
        }
      },
      sections: [
        {
          "title": "Miles de millones de chips desde 2007",
          "paragraphs": [
            "ST lanzó el primer STM32 en 2007 - uno de los primeros microcontroladores con el entonces nuevísimo núcleo Arm Cortex-M3. Ocho años después salió de fábrica el número mil millones; hoy la cuenta supera de lejos los diez mil millones.",
            "Esa escala es justo la razón por la que lo elegimos. Una pieza que está en millones de productos está documentada hasta el último registro, probada en todos los climas, en el almacén de cada distribuidor - y cualquier problema que encuentre, alguien lo encontró antes y dejó escrita la solución."
          ]
        },
        {
          title: "El precio",
          paragraphs: [
            "El chip cuesta desde alrededor de un euro hasta unos pocos; una placa Blue Pill con todo lo necesario, unos pocos euros, una Black Pill algo más. Toda la electrónica de un nodo cuesta menos que un solo sensor industrial - por eso un nodo por máquina, por depósito o por sala es asequible, no un lujo.",
          ],
        },
        {
          title: "Una familia para cada tarea",
          wide: true,
          below: [{ key: "stm32-family", alt: "Las series STM32: F, L, G, C, H, U, W y sus características", caption: "Las series STM32" }],
          points: [
            "C0, F0, G0 - el nivel de entrada: los chips más baratos para nodos simples.",
            "F1 - la línea clásica principal (la Blue Pill).",
            "F4 - alto rendimiento con unidad de coma flotante e instrucciones DSP (la Black Pill).",
            "G4 - señal mixta: analógica rápida, aceleradores matemáticos, control de motores.",
            "H7 - hasta 550 MHz, megabytes de memoria, Ethernet, gráficos.",
            "L0, L4, U5 - bajo consumo: años con una pila.",
            "WB, WL - la radio en el chip: Bluetooth LE, Thread, Zigbee, LoRa.",
          ],
        },
        {
          title: "Interfaces para cada bus y señal",
          chips: ["GPIO", "ADC de 12 bits", "DAC", "PWM / temporizadores", "control de motores", "UART / USART", "SPI", "I2C", "CAN / CAN FD", "USB device / OTG", "audio I2S", "SDIO", "MAC Ethernet", "RTC", "DMA"],
          paragraphs: [
            "Un sensor en una entrada analógica, un relé en un pin, una bomba en un canal PWM, un contador en una UART, una pantalla en SPI - y el bus CAN hacia la plataforma, todo desde un chip. CAN FD en las series más nuevas (G4, H7); Ethernet en los F4 / F7 / H7 que lo tienen.",
          ],
        },
        {
          title: "La memoria está en el chip",
          points: [
            "Flash - el programa y su configuración, hasta 2 MB.",
            "SRAM - la memoria de trabajo, más de 1 MB en el H7.",
            "Registros y SRAM de respaldo - mantenidos por una pila cuando falta la alimentación, junto con el reloj de tiempo real.",
            "Área programable una sola vez - el número de serie o las claves de un nodo.",
            "EEPROM de datos (serie L) y RAM acoplada al núcleo (F4, G4) - para escrituras frecuentes y bucles rápidos.",
          ],
          paragraphs: ["Un nodo no necesita chips de memoria externos - menos piezas, menos fallos."],
        },
        {
          id: "blue-pill",
          title: "Blue Pill - toda la infraestructura en una placa",
          images: [{ key: "blue-pill-both-sides", alt: "Una placa Blue Pill por arriba y por abajo", caption: "Las dos caras" }],
          below: [{ key: "blue-pill-gpio", alt: "Los pines de la Blue Pill y sus funciones", caption: "Los pines y sus funciones" }],
          paragraphs: [
            "Un STM32F103C8 en una placa del tamaño de un dedo con todo lo que necesita para funcionar: un regulador de 3,3 V, un cristal de 8 MHz para el reloj y otro de 32,768 kHz para el reloj de tiempo real, USB, un botón de reset, los puentes BOOT y el conector SWD para programar y depurar. Cada pin en una tira de 2,54 mm - a una protoboard para una prueba, a una placa base en un nodo.",
          ],
        },
        {
          id: "black-pill",
          title: "Black Pill - más potencia en el mismo espacio",
          images: [{ key: "black-pill", alt: "Una placa Black Pill - un STM32F411 con USB-C, por arriba y por abajo" }],
          below: [{ key: "black-pill-pinout", alt: "Los pines de la Black Pill y sus funciones", caption: "Los pines y sus funciones" }],
          paragraphs: [
            "Un STM32F411 (o F401) con USB-C y un botón de usuario: un Cortex-M4 con coma flotante por hardware e instrucciones DSP, ocho veces la flash y seis veces la memoria de la Blue Pill. Para un nodo que filtra señales, maneja una pantalla, cuenta energía o atiende muchos canales a la vez.",
          ],
        },
        {
          title: "Dónde se usa",
          points: [
            "Automatización industrial - módulos PLC, sensores, actuadores, registradores de datos.",
            "Accionamientos y convertidores de potencia - inversores, cargadores, fuentes de alimentación.",
            "Vehículos - electrónica de carrocería, gestión de baterías, telemática.",
            "Edificios - controladores de calefacción y ventilación, contadores, control de accesos.",
            "Equipos médicos y de laboratorio, drones y robots, electrodomésticos.",
          ],
        },
        {
          "title": "Lo bastante rápido para el mundo real",
          "paragraphs": [
            "Un microcontrolador responde a una señal en bastante menos de un microsegundo - no hay un sistema operativo que decida cuándo le toca. Los temporizadores generan el PWM de una bomba o una luz por hardware, el DMA lleva las lecturas a la memoria mientras el procesador descansa.",
            "Eso lo hace seguro: si un interruptor de flotador dice que el depósito está lleno, el nodo para la bomba él mismo, al instante - no espera a que un mensaje viaje a un servidor y vuelva."
          ]
        },
        {
          "title": "CAN - el bus que los coches enseñaron al mundo",
          "paragraphs": [
            "Bosch creó CAN para los coches en los años 80, y hoy cada coche tiene varios buses CAN. Dos hilos trenzados, una señal diferencial que ignora el ruido eléctrico, comprobación de errores y prioridades integradas - el mensaje más importante siempre pasa primero.",
            "El STM32 tiene el controlador CAN en el chip, así que un nodo solo necesita un pequeño transceptor para unirse al bus. Un par de hilos recorre todo un edificio, y un Wi-Fi caído nunca detiene una bomba dosificadora."
          ]
        },
        {
          "title": "Empezar cuesta unos pocos euros",
          "points": [
            "Una Blue Pill o una Black Pill, un programador ST-Link y un cable USB - ese es todo el kit.",
            "Las herramientas son gratuitas: STM32CubeIDE y CubeMX de ST, o PlatformIO, Arduino, Zephyr, FreeRTOS.",
            "El firmware de Rasbora se compila con PlatformIO - el mismo proyecto para una placa de pruebas y para un nodo en una máquina."
          ]
        },
        {
          "title": "Una advertencia sobre las placas baratas",
          "paragraphs": [
            "La Blue Pill es tan popular que algunas placas llevan un clon o un chip re-etiquetado - CS32, APM32, GD32. La mayoría se parecen al original, pero no son iguales: otra temporización de la flash, un periférico que falta. Compre a vendedores de confianza y, en una instalación real, use una placa base adecuada - un nodo en una máquina tiene que funcionar años, no una tarde."
          ]
        },
        {
          "title": "Cuándo elegir STM32",
          "paragraphs": [
            "Un nodo STM32 es la elección correcta cuando se cumple casi todo esto:"
          ],
          "points": [
            "El nodo va cableado: pasa a su lado un bus CAN o RS-485, o está en un armario junto al ordenador.",
            "Controla algo que debe reaccionar al instante y detenerse con seguridad por sí solo - una bomba, una válvula, un calentador, un motor.",
            "Vivirá años en un armario, una sala técnica o junto a una máquina: ruido eléctrico, calor y frío (de -40 a +85 °C, algunos chips hasta +105 °C).",
            "Habrá muchos nodos iguales, y unos euros por nodo se notan.",
            "Donde no hay cables, el mejor nodo es un ESP32 - y la mayoría de las instalaciones usan ambos: STM32 en las máquinas, ESP32 a su alrededor."
          ]
        },
      ],
      datasheets: {
        title: "Hojas de datos",
        links: [
          { label: "STM32F103C8 - hoja de datos (st.com)", href: "https://www.st.com/resource/en/datasheet/stm32f103c8.pdf" },
          { label: "STM32F411CE - hoja de datos (st.com)", href: "https://www.st.com/resource/en/datasheet/stm32f411ce.pdf" },
          { label: "STM32F401CC - hoja de datos (st.com)", href: "https://www.st.com/resource/en/datasheet/stm32f401cc.pdf" },
          { label: "La placa Black Pill - esquemas y ejemplos (WeAct Studio, GitHub)", href: "https://github.com/WeActStudio/WeActStudio.MiniSTM32F4x1" },
        ],
      },
      role: {
        title: "En Rasbora",
        points: [
          "Firmware propio (PlatformIO): el nodo informa a la plataforma de sus dispositivos, ejecuta sus órdenes - y sigue con su trabajo cuando la plataforma no está.",
          "El bus CAN: cableado y robusto, cientos de metros, muchos nodos en un par de hilos.",
          "Un nodo atiende muchos dispositivos simples: un sensor, un relé o una bomba no necesitan un controlador propio.",
          "El trabajo en tiempo real junto a la máquina (la dosis de una bomba, la rampa de una luz, un corte de seguridad) es del nodo - la plataforma planifica y vigila.",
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
      description:
        "Microcontroladores ESP32 en Rasbora: Wi-Fi y Bluetooth en el chip, las interfaces, el uso con batería y en dispositivos móviles, las placas y cámaras, las especificaciones y las hojas de datos - los nodos inalámbricos por MQTT.",
      lead: "ESP32 es el microcontrolador de Espressif con Wi-Fi y Bluetooth en el chip: un procesador de doble núcleo, cientos de kilobytes de memoria y una radio por unos pocos euros. En Rasbora forma los nodos de red por MQTT - donde un cable no llega o no tiene sentido.",
      hero: [
        { key: "esp32-devkit", alt: "Una placa de desarrollo ESP32 con el módulo ESP32-WROOM", caption: "ESP32 DevKit" },
        { key: "esp32-s3-cam", alt: "Una placa ESP32-S3 con cámara", caption: "ESP32-S3 con cámara" },
      ],
      what: {
        title: "Qué es",
        paragraphs: [
          "Como el STM32, un ordenador completo en un chip - más una radio: se une al Wi-Fi del sitio, habla con un móvil por Bluetooth o directamente con otro ESP32, sin router de por medio.",
          "Los chips de Espressif están en cientos de millones de dispositivos - enchufes y lámparas inteligentes, sensores, cámaras, electrodomésticos. Las placas vienen en todos los tamaños: desde una uña con un puerto USB-C hasta una placa con cámara, pantalla o cargador de batería.",
        ],
      },
      specs: {
        title: "ESP32 y ESP32-S3 lado a lado",
        columns: ["ESP32", "ESP32-S3"],
        rows: [
          { label: "Procesador", values: ["2 × Xtensa LX6, hasta 240 MHz", "2 × Xtensa LX7, hasta 240 MHz, instrucciones vectoriales para IA y procesamiento de señales"] },
          { label: "SRAM", values: ["520 KB", "512 KB, más hasta 8 MB de PSRAM en los módulos (N8R8 - 8 MB de flash, 8 MB de PSRAM)"] },
          { label: "Flash", values: ["externa, normalmente 4 - 16 MB", "externa, hasta 16 MB y más"] },
          { label: "Wi-Fi", values: ["802.11 b/g/n, 2,4 GHz", "802.11 b/g/n, 2,4 GHz"] },
          { label: "Bluetooth", values: ["4.2 Classic y LE", "5 (LE), Mesh"] },
          { label: "GPIO", values: ["34", "45"] },
          { label: "ADC", values: ["12 bits, 18 canales", "12 bits, 20 canales"] },
          { label: "Entradas táctiles", values: ["10", "14"] },
          { label: "USB", values: ["- (un chip USB-serie en la placa)", "USB OTG full-speed y USB serie / JTAG"] },
          { label: "Además", values: ["MAC Ethernet, CAN (TWAI), 2 DAC, SD / SDIO", "CAN (TWAI), interfaces de cámara y LCD, SD / MMC"] },
          { label: "Sueño profundo", values: ["unos 10 µA", "unos 8 µA"] },
          { label: "Alimentación", values: ["3,0 - 3,6 V", "3,0 - 3,6 V"] },
        ],
        note: "Los chips más nuevos añaden radios: el ESP32-C6 - Wi-Fi 6 y Thread / Zigbee; el ESP32-H2 - Thread / Zigbee y Bluetooth LE; el ESP32-C3 - un núcleo RISC-V de bajo coste.",
      },
      stages: {
        "title": "Cómo nace un nodo",
        "text": "El chip va a su módulo con la radio y la antena, el módulo a una placa con conectores, la placa a una caja ligera y estanca - y la caja vuela: en un dron agrícola sobre el campo, enviando sus lecturas a casa por el aire.",
        "image": {
          "key": "stages-esp32",
          "alt": "Las etapas de un nodo ESP32: el chip, la placa con módulo y conectores, la placa en el cuerpo del dron con su cámara, un dron agrícola rojo sobre un campo"
        }
      },
      sections: [
        {
          "title": "De un chip Wi-Fi de dos dólares a mil millones",
          "paragraphs": [
            "En 2014 el ESP8266 de Espressif hizo algo que nadie esperaba: puso Wi-Fi en un módulo de unos dos dólares. Primero se lanzaron los aficionados, luego la industria. En 2016 llegó el ESP32 - dos núcleos, Bluetooth, muchas más entradas y salidas - y en 2023 Espressif ya había enviado más de mil millones de chips.",
            "La comunidad a su alrededor es enorme: Arduino, el ESP-IDF del propio Espressif, MicroPython, ESPHome. Sea cual sea el sensor o la pantalla que quiera conectar, alguien ya escribió la biblioteca."
          ]
        },
        {
          title: "Inalámbrico ante todo",
          chips: ["Wi-Fi", "Bluetooth Classic", "Bluetooth LE", "ESP-NOW", "Wi-Fi 6 (C6)", "Thread / Zigbee (C6, H2)", "Matter"],
          points: [
            "Wi-Fi - directo a la red del sitio y al broker MQTT de la plataforma.",
            "Bluetooth LE - móviles, balizas, sensores con pila y etiquetas cercanas.",
            "ESP-NOW - de nodo a nodo sin router, con baja latencia y mayor alcance.",
            "Thread y Zigbee en los chips más nuevos - las redes mesh del hogar inteligente y el estándar Matter.",
          ],
        },
        {
          title: "Donde los cables no llegan",
          paragraphs: [
            "Un sensor en el rincón más lejano de un campo, en una máquina que gira o se mueve, al aire libre, en un edificio alquilado cuyas paredes no se pueden abrir, una instalación temporal - un nodo inalámbrico se instala en minutos y se mueve cuando hace falta.",
            "Con batería: en sueño profundo el ESP32 consume microamperios, y su coprocesador de ultra bajo consumo lee un sensor mientras los núcleos principales duermen. Un nodo que informa cada pocos minutos funciona meses con una batería, más aún con un pequeño panel solar.",
          ],
        },
        {
          title: "En dispositivos móviles",
          paragraphs: [
            "En un vehículo, un carro, un instrumento portátil o un dispositivo vestible: el nodo se conecta a cualquier Wi-Fi conocida que encuentre, o habla con un móvil por Bluetooth y envía sus datos a través de él.",
          ],
        },
        {
          title: "Interfaces",
          chips: ["GPIO", "ADC de 12 bits", "DAC", "táctil capacitivo", "UART", "SPI", "I2C", "audio I2S", "CAN (TWAI)", "PWM de LED / motores", "contador de pulsos", "mando IR (RMT)", "SD / SDIO", "MAC Ethernet", "cámara (S3)", "LCD (S3)", "USB OTG (S3)"],
          below: [{ key: "esp32-devkit-pinout", alt: "Los pines del ESP32 DevKit y sus funciones", caption: "Los pines del ESP32 DevKit" }],
        },
        {
          title: "Placas para cada tamaño",
          cards: [
            { title: "DevKit", text: "La placa de desarrollo clásica: el módulo, USB, los botones, cada pin en una tira - para el primer prototipo.", image: { key: "esp32-devkit", alt: "Una placa ESP32 DevKit" } },
            { title: "ESP32-S3 Tiny", text: "Una placa pequeña con bordes para soldar sobre una placa base: 8 MB de flash y 8 MB de PSRAM (N8R8).", image: { key: "esp32-s3-tiny", alt: "Una placa ESP32-S3 Tiny" } },
            { title: "ESP32-S3 Zero", text: "Del tamaño de un pulgar con USB-C - para un sensor o un botón en una caja pequeña.", image: { key: "esp32-s3-zero", alt: "Una placa ESP32-S3 Zero" } },
            { title: "Cámaras", text: "Placas ESP32-CAM y ESP32-S3 con cámara, con objetivo gran angular o teleobjetivo - una imagen con un botón o según un horario, para que la mire la IA.", image: { key: "esp32-cam-ov", alt: "Una placa ESP32-CAM con objetivo de cámara" } },
          ],
          images: [{ key: "esp32-cam-lens", alt: "Una ESP32-CAM con un objetivo grande", caption: "Una ESP32-CAM con objetivo grande - visión artificial" }],
        },
        {
          title: "Seguridad",
          points: [
            "Arranque seguro - solo funciona el firmware firmado.",
            "Cifrado de la flash - el firmware y las claves no se pueden leer del chip.",
            "AES, SHA y RSA por hardware - TLS hacia el broker sin ralentizar el nodo.",
          ],
        },
        {
          title: "Dónde se usa",
          points: [
            "Hogar inteligente - enchufes, interruptores, lámparas, termostatos, dispositivos Matter.",
            "Sensores inalámbricos y registradores - temperatura, humedad, nivel, energía.",
            "Cámaras y reconocimiento de imágenes, control por voz (las instrucciones de IA del S3).",
            "Pasarelas - sensores Bluetooth o de radio hacia el Wi-Fi y la red.",
            "Seguimiento de activos, vehículos, instrumentos portátiles.",
          ],
        },
        {
          "title": "¿Cuánto dura una batería?",
          "paragraphs": [
            "Hagamos cuentas. Dos pilas AA de litio tienen unos 3000 mAh. Dormido, el ESP32 consume unos 10 µA. Cada diez minutos despierta, se conecta al Wi-Fi, envía su lectura y vuelve a dormir - unos dos segundos a unos 120 mA. De media son unos 0,4 mA, unas 7000 horas - casi diez meses.",
            "La vida real se lleva algo: la autodescarga, el regulador, una señal débil que hace trabajar más a la radio. De medio año a un año es una expectativa justa; con Bluetooth LE o ESP-NOW en lugar de una conexión Wi-Fi el despertar es más corto y la batería dura aún más."
          ]
        },
        {
          "title": "El alcance en la práctica",
          "paragraphs": [
            "Los 2,4 GHz atraviesan una o dos paredes de ladrillo; el hormigón y el metal los frenan antes. Una placa con conector para antena externa (los módulos con -U) llega mucho más lejos - hasta el granero, a lo largo de un invernadero. Donde un salto no basta, los nodos se pasan los datos: ESP-NOW, una malla o una red Thread en los chips más nuevos."
          ]
        },
        {
          "title": "Actualizaciones por el aire",
          "paragraphs": [
            "El firmware se actualiza por Wi-Fi: la versión nueva se escribe junto a la antigua y, si no arranca, el nodo vuelve atrás solo. Nadie tiene que subir a un tejado ni ir al campo con un portátil."
          ]
        },
        {
          "title": "Una cámara por unos pocos euros",
          "paragraphs": [
            "La ESP32-CAM une el chip con una cámara OV2640 de 2 MP o una OV3660 de 3 MP, que entrega JPEG directamente. El ESP32-S3 con su PSRAM extra maneja imágenes mayores e incluso un reconocimiento sencillo en el propio chip. En Rasbora la cámara toma una foto - con un botón o según un horario - y el analizador de IA la mira y responde."
          ]
        },
        {
          "title": "Cuándo elegir ESP32",
          "paragraphs": [
            "Un nodo ESP32 es la elección correcta cuando se cumple casi todo esto:"
          ],
          "points": [
            "No llegan cables al lugar, y tender uno costaría más que el nodo: un invernadero, un campo, un establo, un piso de alquiler.",
            "Funciona con una batería o un pequeño panel solar y duerme entre lecturas.",
            "Se mueve - un dron, un carro, una máquina sobre ruedas.",
            "Necesita una cámara, una pequeña pantalla o Bluetooth para un teléfono cercano.",
            "Donde una bomba debe parar al instante incluso sin Wi-Fi, ponga a su lado un nodo STM32 cableado - el ESP32 es los ojos y oídos a su alrededor."
          ]
        },
      ],
      datasheets: {
        title: "Hojas de datos",
        links: [
          { label: "ESP32 - hoja de datos (espressif.com)", href: "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf" },
          { label: "ESP32-S3 - hoja de datos (espressif.com)", href: "https://www.espressif.com/sites/default/files/documentation/esp32-s3_datasheet_en.pdf" },
        ],
      },
      role: {
        title: "En Rasbora",
        points: [
          "Firmware propio: el nodo se conecta al broker MQTT de la plataforma y sus dispositivos se encuentran por su función.",
          "Inalámbrico - sin bus que tender; el mismo modelo de nodos y dispositivos que en CAN.",
          "Las mismas reglas: cada valor y cada orden en el registro, el nodo simulado mientras no hay hardware.",
          "Donde un cable es fácil - un nodo STM32 en CAN; donde no - un ESP32; los dos en un sistema.",
        ],
      },
      examples: {
        title: "Funciona con ESP32",
        items: [{ name: "Cámara con IA", text: "Una cámara Wi-Fi experimental: un botón envía una imagen y la respuesta breve del analizador de IA vuelve a su pantalla.", slug: "node-ai-camera" }],
      },
    },
    "raspberry-pi": {
      title: "Raspberry Pi o un servidor industrial",
      description:
        "El ordenador en el que funciona Rasbora: desde una placa Raspberry Pi hasta un controlador en carril DIN, un PC industrial y un servidor - las variantes, lo que puede hacer una Raspberry Pi, sus especificaciones y hojas de datos.",
      lead: "La plataforma misma - la pasarela, los procesos, la base de datos, la interfaz, el asistente de IA - funciona en un ordenador en el sitio: desde una Raspberry Pi de unas decenas de euros hasta un servidor industrial. El mismo Rasbora en todos.",
      hero: [{ key: "rpi4-board", alt: "Una placa Raspberry Pi 4 Model B", caption: "Raspberry Pi 4 Model B" }],
      what: {
        title: "Una Raspberry Pi",
        paragraphs: [
          "Una Raspberry Pi es un ordenador de placa única del tamaño de una tarjeta: Linux en un procesador Arm de cuatro núcleos, memoria, red y USB en una placa. No es un microcontrolador - ejecuta un sistema operativo completo y, sobre él, Rasbora.",
          "Basta para una casa, una sala de acuarios o un taller: decenas de nodos en el bus, meses de historial, la interfaz en cualquier móvil de la red local. Cuando el sitio crece, la plataforma pasa sin cambios a un hardware mayor.",
        ],
      },
      specs: {
        title: "Raspberry Pi 4 y Raspberry Pi 5",
        columns: ["Raspberry Pi 4 Model B", "Raspberry Pi 5"],
        rows: [
          { label: "Procesador", values: ["Broadcom BCM2711, 4 × Cortex-A72, 1,5 - 1,8 GHz", "Broadcom BCM2712, 4 × Cortex-A76, 2,4 GHz"] },
          { label: "Gráficos", values: ["VideoCore VI", "VideoCore VII"] },
          { label: "Memoria", values: ["1, 2, 4 u 8 GB LPDDR4", "1 - 16 GB LPDDR4X"] },
          { label: "Almacenamiento", values: ["microSD; un SSD por USB 3.0", "microSD (SDR104); un SSD NVMe por PCIe"] },
          { label: "Red", values: ["Gigabit Ethernet (PoE con un HAT), Wi-Fi 5 de doble banda, Bluetooth 5.0", "Gigabit Ethernet (PoE+ con un HAT), Wi-Fi 5 de doble banda, Bluetooth 5.0"] },
          { label: "USB", values: ["2 × USB 3.0, 2 × USB 2.0", "2 × USB 3.0, 2 × USB 2.0"] },
          { label: "Vídeo", values: ["2 × micro-HDMI, hasta 4K60", "2 × micro-HDMI, dos pantallas 4K60"] },
          { label: "Ampliación", values: ["GPIO de 40 pines, cámara (CSI), pantalla (DSI)", "GPIO de 40 pines, 2 × MIPI cámara / pantalla, PCIe 2.0 ×1"] },
          { label: "Además", values: ["-", "reloj de tiempo real, botón de encendido"] },
          { label: "Alimentación", values: ["5 V / 3 A, USB-C", "5 V / 5 A, USB-C PD"] },
          { label: "Temperatura de funcionamiento", values: ["0 - 50 °C", "0 - 50 °C"] },
        ],
        note: "Para un dispositivo propio - el Compute Module (CM4, CM5): el mismo ordenador como módulo con eMMC para una placa base; existen variantes para temperatura industrial.",
      },
      stages: {
        "title": "Cómo nace un controlador",
        "text": "El procesador va a la placa Raspberry Pi, la placa a una caja industrial con bornes y fuente de alimentación, la caja al armario principal en el centro de la pared - el corazón de la instalación, con los cuadros más pequeños, la pantalla y los botones alrededor.",
        "image": {
          "key": "stages-raspberry-pi",
          "alt": "Las etapas de un controlador Raspberry Pi: el chip, la placa, la placa en una caja abierta, un armario grande en el centro de una pared entre cuadros más pequeños"
        }
      },
      sections: [
        {
          "title": "Del ordenador del aula a la fábrica",
          "paragraphs": [
            "La Raspberry Pi nació en 2012 por una razón: dar a los niños un ordenador de 35 dólares con el que aprender a programar. Funcionó mejor de lo que nadie esperaba - se han vendido más de 75 millones.",
            "Y entonces pasó lo inesperado: los ingenieros se la llevaron al trabajo. Hoy cerca del 70 % de las ventas de Raspberry Pi va a clientes industriales y de sistemas embebidos - dentro de máquinas, quioscos, bancos de pruebas y armarios de control."
          ]
        },
        {
          id: "variants",
          title: "De una placa económica a un servidor",
          cards: [
            { title: "Una placa sola", text: "Una Raspberry Pi 4 o 5, una fuente de alimentación, una tarjeta SD o un SSD - de unas decenas a unos cien euros. Una casa, un taller, un laboratorio, un piloto.", image: { key: "rpi4-board", alt: "Una placa Raspberry Pi 4" } },
            { title: "En una caja para carril DIN", text: "La misma Pi en una caja para el cuadro eléctrico, con alimentación de 12 - 24 V, entradas y salidas protegidas y relés. Un edificio, un invernadero, una estación de bombeo.", image: { key: "rpi-din-case", alt: "Un controlador basado en Raspberry Pi en una caja para carril DIN" } },
            { title: "Un controlador industrial", text: "Un PLC basado en el Raspberry Pi Compute Module: entradas y salidas de 24 V, RS-485, CAN, reloj de tiempo real, amplio rango de temperatura, certificación. Una línea de producción.", image: { key: "rpi-industrial-plc", alt: "Un PLC industrial basado en Raspberry Pi en carril DIN" } },
            { title: "Un PC industrial", text: "Una caja metálica sin ventilador con SSD y más memoria - cerca de las máquinas, con polvo y vibración.", image: { key: "rpi-industrial-box", alt: "Una Raspberry Pi en una caja metálica sin ventilador" } },
            { title: "Un servidor", text: "Un servidor en rack o torre, o una máquina virtual - muchos edificios, cientos de nodos, años de historial, muchas personas a la vez.", image: { key: "servers", alt: "Servidores en rack y torre" } },
          ],
        },
        {
          title: "Lo que puede hacer una Raspberry Pi",
          chips: ["GPIO de 40 pines", "I2C", "SPI", "UART", "PWM", "cámara (CSI)", "pantalla (DSI)", "USB 3.0", "Gigabit Ethernet", "PoE", "Wi-Fi", "Bluetooth", "PCIe (Pi 5)", "SSD NVMe", "acelerador de IA"],
          wide: true,
          below: [{ key: "rpi-gpio-pinout", alt: "El conector GPIO de 40 pines de la Raspberry Pi y sus funciones", caption: "El conector GPIO de 40 pines" }],
          points: [
            "El conector de 40 pines - I2C, SPI, UART y PWM a 3,3 V: un sensor o un adaptador de bus (CAN, RS-485) directamente en el ordenador.",
            "PCIe en la Pi 5 - un SSD NVMe en lugar de la tarjeta SD, o un acelerador de IA (Raspberry Pi AI HAT+: 13 o 26 TOPS) para reconocer imágenes en el sitio.",
            "Alimentación por Ethernet con un HAT - un solo cable para la red y la alimentación.",
          ],
        },
        {
          title: "Por qué no solo una Raspberry Pi",
          paragraphs: [
            "Linux no es un sistema de tiempo real, una tarjeta SD se desgasta con escrituras constantes, un ordenador se reinicia para actualizarse. Por eso en Rasbora el ordenador ejecuta la plataforma - el plan, el historial, la interfaz, la IA - y los nodos hacen el trabajo en tiempo real junto a las máquinas y lo siguen haciendo mientras el ordenador se reinicia. Un SSD en lugar de la tarjeta SD y un nodo vigilante a su lado.",
          ],
        },
        {
          "title": "Cuál elegir",
          "points": [
            "Una casa o un taller pequeño - una Raspberry Pi 4 o 5 con 4 GB basta para Rasbora con unas decenas de nodos. Probamos una Raspberry Pi 4 con toda la demo: 750 dispositivos, 154 nodos y 39 procesos, la mayoría simulados.",
            "Un sitio mayor con historiales largos y las herramientas de IA - una Raspberry Pi 5 con 8 GB y un SSD NVMe: más rápida, más espacio, sin tarjeta SD que se desgaste.",
            "Muchos edificios, cientos de nodos, muchas personas a la vez - un PC industrial o un servidor; el mismo Rasbora, sin cambios.",
            "El trabajo en tiempo real lo hacen los nodos, así que el ordenador se elige por el tamaño de la instalación y su historial, no por la velocidad de las máquinas.",
            "Donde la alimentación puede caer, un SAI o un HAT de respaldo, para que la base de datos se cierre limpiamente."
          ]
        },
        {
          "title": "Cuide el almacenamiento y la alimentación",
          "paragraphs": [
            "El punto débil de una Raspberry Pi no es el procesador - es la tarjeta SD. Las escrituras constantes la desgastan y un corte de luz repentino puede dañarla. Un SSD resuelve lo primero; un pequeño SAI - un HAT con batería o un SAI de continua en el armario - lo segundo, dando tiempo al ordenador para apagarse bien. Y aunque caiga, los nodos mantienen las máquinas en marcha hasta que vuelva."
          ]
        },
        {
          "title": "Manténgala fresca",
          "paragraphs": [
            "Con carga, la Raspberry Pi 5 necesita su refrigerador activo, y una Pi en un armario cerrado necesita una forma de perder calor - una caja metálica que haga de disipador, una ventilación, algo de espacio. Por encima de unos 80 °C el procesador se frena solo para protegerse; nada se rompe, pero va más lento."
          ]
        },
        {
          "title": "Segura en el sitio",
          "points": [
            "Por defecto ningún puerto abierto a internet - a la instalación se llega desde la red local o por una VPN.",
            "El sistema y las imágenes Docker se actualizan como en cualquier servidor.",
            "En Rasbora - roles y permisos para cada persona, y cada orden en el registro con su autor."
          ]
        },
      ],
      datasheets: {
        title: "Hojas de datos",
        links: [
          { label: "Raspberry Pi 4 Model B - resumen del producto (raspberrypi.com)", href: "https://datasheets.raspberrypi.com/rpi4/raspberry-pi-4-product-brief.pdf" },
          { label: "Raspberry Pi 5 - resumen del producto (raspberrypi.com)", href: "https://datasheets.raspberrypi.com/rpi5/raspberry-pi-5-product-brief.pdf" },
          { label: "Compute Module 5 - hoja de datos (raspberrypi.com)", href: "https://datasheets.raspberrypi.com/cm5/cm5-datasheet.pdf" },
        ],
      },
      role: {
        title: "En Rasbora",
        points: [
          "Toda la pila en contenedores Docker - las mismas imágenes en una Raspberry Pi y en un servidor.",
          "Funciona sin internet: el control se queda en el sitio; los servicios externos (el tiempo, los precios, la IA) se suman encima.",
          "Vigilada por un nodo propio: el nodo de control en el bus CAN reinicia un ordenador bloqueado.",
        ],
      },
      extra: {
        id: "server",
        title: "O un servidor industrial",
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
