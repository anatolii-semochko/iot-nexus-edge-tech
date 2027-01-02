import type { ControlUnitText } from "./types";

export const en: ControlUnitText = {
  eyebrow: "Hardware - the control unit",
  title: "Industrial reliability without the industrial price",
  description:
    "A Raspberry Pi, a 24 V supply with a battery and a small board that watches over them both: a control unit you can leave in charge of a process - through nights and weekends, power cuts and software hangs - for 140-325 euros.",
  lead:
    "A Raspberry Pi, a 24 V supply with a battery and a small board that watches over both. Put them in one enclosure and you get a control unit you can leave in charge: through the night and the weekend, a power cut and a frozen program, on a site nobody visits for weeks. At a fraction of an industrial controller's price.",
  heroImage: { key: "rcb-iso", alt: "The Raspberry Control Board with the Raspberry Pi 4 and the control node", caption: "The Raspberry Control Board, rev 0.4 - the design" },

  traits: {
    title: "What sets a professional system apart",
    intro: "A budget system and an industrial one may run the same program. The difference is in what happens around it - when something goes wrong.",
    cards: [
      { title: "Reliability", text: "Every part that can fail eventually will. The fewer such parts - moving ones, worn ones, cheap ones in critical places - the fewer failures." },
      { title: "Continuity", text: "The system runs on its own as far as it can and depends on the outside world as little as possible: on the mains, on the internet, on a person nearby." },
      { title: "Supervision", text: "Any system will one day crash or hang - in software or in hardware. A restart usually helps, but someone has to do it. Professional systems have a watchdog for that." },
      { title: "Endurance", text: "Industrial hardware works where it is hot, cold, damp or dusty, next to motors and their interference." },
    ],
  },

  cost: {
    title: "What a stop costs when nobody is there",
    paragraphs: [
      "A small control system looks simple and undemanding - until it stops. At midnight, on a Sunday, during the holidays, in a pump house two hours' drive away: the computer has frozen, and there is nobody to restart it. By the time someone notices, the loss can be out of all proportion to the price of the system:",
    ],
    examples: [
      "a winery loses a tank of wine whose fermentation was no longer cooled;",
      "fish die in an aquarium or on a fish farm when the aeration or the heating stops;",
      "a greenhouse loses its crop - the pumps stopped, or the opposite: a fertilizer valve stayed open all night;",
      "a cold store warms up, a boiler room freezes - the list goes on.",
    ],
    gap: "Expensive industrial controllers don't always offer the set of options a particular case needs either - least of all an automatic restart of the computer itself when the software hangs.",
  },

  recipe: {
    title: "How to make it reliable without making it expensive",
    steps: [
      {
        title: "1. A box for the conditions",
        text: "Protect the electronics from the outside world, by the place it will work in. Choose the enclosure:",
        chips: ["sealed", "sealed, with a breather valve", "naturally ventilated", "with forced ventilation", "shielded"],
      },
      { title: "2. Power that doesn't stop", text: "Give the unit more than one source of power. The minimum is the mains plus a battery that takes over without a break." },
      { title: "3. A watchdog", text: "Add an independent guard that notices when the system runs wrong and restarts it without a person." },
      { title: "4. A proven computer", text: "Build on a mass-produced microcomputer with a long production life, not on a rare board that disappears in two years." },
    ],
  },

  pi: {
    title: "Why a Raspberry Pi",
    paragraphs: [
      "For the great majority of control systems today a Raspberry Pi is more than enough. A four-core processor and up to 8 GB of memory handle a server's whole software stack with ease: Linux and Docker, a database, the processes, a web interface, the AI assistant. And the computer draws only a few watts, so a small battery keeps it going for hours.",
      "It is no longer a hobby board. About three quarters of the Raspberry Pi computers and modules sold go to industrial and embedded customers. The manufacturer promises to make the Raspberry Pi 4 until at least January 2034, so the unit you build today can be repaired with the same part in eight years. And when a project grows, the same software moves unchanged to a Compute Module in a DIN-rail case, an industrial PC or a server.",
    ],
    facts: [
      { title: "Until 2034", text: "The Raspberry Pi 4 stays in production until at least January 2034." },
      { title: "About 75 %", text: "Of the Raspberry Pi boards and modules sold go to industry and embedded products (2025)." },
      { title: "A few watts", text: "The whole computer - less than a light bulb; a battery holds it for hours." },
      { title: "One stack", text: "Linux and Docker - the same images on a Pi and on a server." },
    ],
  },

  power: {
    title: "Uninterruptible 24 V",
    paragraphs: [
      "Industrial control has several supply standards for its devices - 12 to 48 volts - and the most common of them is 24 V DC: it is the voltage of PLCs, sensors and valves in every cabinet. So the unit is built on 24 V too: one supply feeds the computer and, through the same connector, every node on the CAN bus.",
      "The simplest uninterruptible supply is a switching power supply with a charge function. While the mains is on, it powers the unit and keeps the battery charged; when the mains is gone, the battery takes over. The board turns the 24 V into the 5 V the Raspberry Pi needs and measures both.",
    ],
    points: [
      "A 24 V supply with a UPS / charge function, 35 W for the unit itself - more if the nodes on the bus take their power from it too.",
      "Two 12 V lead-acid batteries in series - 24 V. Two 5 Ah batteries hold the unit alone for roughly 7-12 hours.",
      "Check the switchover before installing: some supplies dip for a moment when the mains is lost - the board's input capacitors and its wide-range converter (9-36 V) ride through a short dip, but not through a full drop to zero.",
    ],
    images: [
      { key: "ups-supply", alt: "Switching power supplies with a UPS / charge function", caption: "A switching supply with the charge function" },
      { key: "battery", alt: "A 12 V sealed lead-acid battery", caption: "A 12 V lead-acid battery - two in series give 24 V" },
    ],
    prices: [
      { item: "Power supply with the UPS function, 24 V 35 W", price: "20.50 €" },
      { item: "Lead-acid battery 12 V 5 Ah, two of them", price: "2 × 14.00 €" },
    ],
    note: "Prices: AliExpress, November 2026.",
  },

  watchdog: {
    title: "A watchdog that also watches itself",
    questions: [
      {
        title: "How do you know the system runs wrong?",
        text: "After a failure a system may stay active and still not work right. Linux is up, the Rasbora core answers, but the processes don't do their job. An ordinary watchdog checks that the computer is alive - and doesn't see this kind of failure.",
      },
      {
        title: "Who watches the watchdog?",
        text: "The supervisor can fail too. A clever supervising process inside the system stops together with the system - and then reports nothing and restarts nothing.",
      },
    ],
    answerTitle: "The answer: cross supervision",
    answer: [
      "The board carries a node of its own - an STM32 microcontroller with its own firmware, independent of the Raspberry Pi. The node watches Rasbora, and Rasbora watches the node. Each side notices when the other goes quiet.",
    ],
    sides: [
      {
        title: "The node watches Rasbora",
        points: [
          "A Rasbora process sends the node a pulse every second over the CAN bus.",
          "The pulse is lost - the node lights the LEDs, then sounds the buzzer, then restarts the Raspberry Pi.",
          "It all happens in the node's firmware - the node needs nothing from the computer.",
        ],
      },
      {
        title: "Rasbora watches the node",
        points: [
          "The node sends a heartbeat of its own - a counter that grows every second.",
          "The counter stops - Rasbora raises a warning, then an error, like for any silent node on the bus.",
          "So a dead watchdog doesn't go unnoticed either.",
        ],
      },
    ],
    arrows: ["pulse, 1 s →", "← heartbeat, 1 s"],
    chainTitle: "One pulse proves the whole chain works",
    chain: ["Linux", "Docker and the containers", "the Rasbora core", "the processes' scheduler", "the gateway and its CAN driver", "the CAN bus itself"],
    escalationTitle: "When the pulse is lost",
    escalation: [
      { when: "2 s", what: "the yellow and red LEDs blink in turn" },
      { when: "1, 2, 3 min", what: "the buzzer: short beeps, then long ones, then a continuous two-tone alarm; Mute silences it for this outage" },
      { when: "5, 15, 30 min", what: "a restart of the Raspberry Pi - three attempts" },
      { when: "after that", what: "the node gives up: a hardware fault, a person is needed" },
    ],
  },

  board: {
    title: "What the control board does",
    intro: "The Raspberry Control Board carries the whole unit: the Raspberry Pi, its CAN interface, the 24 V power and the control node. Every module sits in a socket and every one is optional - the firmware and Rasbora show a missing sensor as missing, not as a zero, so the same board builds a full unit or a trimmed one.",
    features: [
      { title: "Power and consumption", text: "Two INA226 meters: the 24 V input that also feeds the bus, and the Raspberry Pi's 5 V - voltage, current and power of each." },
      { title: "The climate in the box", text: "An AHT20 sensor measures the temperature and the humidity inside the enclosure; Rasbora warns when either leaves its range." },
      { title: "The Rasbora core", text: "The node checks the core's pulse on the physical bus - and with it Linux, the core and the CAN driver and bus." },
      { title: "Cross supervision", text: "Rasbora's device service watches the node's heartbeat frame (as CANopen's heartbeat consumer does), the node watches the pulse - the control system and its watchdog check each other." },
      { title: "Light and sound", text: "Green, yellow and red LEDs and a buzzer show the state of the system and the core's pulse; a Mute button; switches to turn the buzzer and the automatic restart off." },
      { title: "Active cooling", text: "A Rasbora process drives the Raspberry Pi's fan by its temperature curve (configurable). When the control is lost, the node spins the fan up to its maximum speed." },
    ],
    screen: { title: "What you see in Rasbora", text: "The resource monitor shows the board beside the computer itself: how warm and humid the cabinet is, whether the supply holds its 5 V, how fast the fan turns. The ring around each gauge shows where a warning begins and where an error does. You set these limits yourself.", alt: "Four gauges with the day's charts: the cabinet's temperature, its humidity, the 5 V supply and the fan", caption: "The control board's readings in the demo; there the board is simulated." },
    images: [
      { key: "rcb-bare-top", alt: "The bare control board, top side", caption: "Top, bare" },
      { key: "rcb-bare-bottom", alt: "The bare control board, bottom side", caption: "Bottom, bare" },
      { key: "rcb-top", alt: "The control board with the Raspberry Pi and the modules", caption: "Assembled" },
    ],
    pricesTitle: "The board's parts",
    prices: [
      { item: "Blue Pill (STM32F103C8T6)", price: "2.00 €" },
      { item: "WCMCU-230 CAN transceiver (SN65HVD230), two of them", price: "2 × 1.02 €" },
      { item: "AHT20 temperature and humidity sensor", price: "0.33 €" },
      { item: "INA226 power monitor, two of them", price: "2 × 0.46 €" },
      { item: "MCP2515 CAN controller, DIP-18", price: "0.71 €" },
      { item: "XY-3606 step-down module, 9-36 V to 5 V 5 A", price: "3.00 €" },
      { item: "Small parts: connectors, fuses, LEDs, buzzer, switches", price: "about 5 €" },
    ],
    pricesTotal: { item: "Control board, without the PCB itself", price: "about 15 €" },
    pricesNote: "Prices: AliExpress, November 2026. The Raspberry Pi 4 (2 GB) - about 90 €.",
  },

  prototype: {
    title: "No PCB at hand? Build it on a perfboard",
    paragraphs: [
      "The control unit can be built on a perfboard without losing any function or reliability: the same modules in the same sockets, only the connections are wires instead of copper tracks. The first unit was made this way - the Raspberry Pi with its heatsink and fan, the Blue Pill, the CAN modules, the sensors and the indicators on one board.",
      "It does everything the printed board does: the green LED blinks with the core's pulse once a second, and the same pulse shows in the Rasbora interface.",
    ],
    images: [
      { key: "prototype-top", alt: "The control unit's prototype on a perfboard, top view" },
      { key: "prototype-iso", alt: "The control unit's prototype on a perfboard, from the side" },
    ],
    video: {
      caption: "The prototype at work: the green LED blinks with the Rasbora pulse, once a second.",
      alt: "The prototype board next to a laptop with the Rasbora interface; the green LED blinks",
    },
  },

  total: {
    title: "What the whole unit costs",
    rows: [
      { item: "Raspberry Pi (by the model)", price: "80-160 €" },
      { item: "Raspberry Control Board", price: "about 15 €" },
      { item: "Power supply with a battery (by the power and capacity)", price: "35-70 €" },
      { item: "Enclosure (by the conditions)", price: "10-80 €" },
    ],
    sum: { item: "Total", price: "140-325 €" },
    paragraphs: [
      "For that money you get a control system you can rely on, one that runs without anyone watching over it: it keeps running without the mains, restarts itself after a hang, watches its own climate and power and cools itself - for the price of a single budget industrial module.",
    ],
  },

  files: {
    title: "Documentation and files",
    intro: "Everything needed to build the unit is open, under the Apache 2.0 license - in the Library, next to the node's package.",
    links: [
      { label: "Documentation", text: "The board, its control systems, the CAN map, the Rasbora devices.", href: "/library/node-control-node/" },
      { label: "Schematic (PDF)", text: "The carrier board's circuit, every module and connector.", href: "/library-files/node-control-node/docs/images/rcb-schematic.pdf" },
      { label: "Wiring", text: "The modules to the Blue Pill and the Raspberry Pi, pin by pin.", href: "/library/node-control-node/#doc-wiring" },
      { label: "Firmware", text: "The node's firmware: build and flash with PlatformIO.", href: "/library/node-control-node/#doc-firmware" },
      { label: "PCB design", text: "The KiCad projects of the board and the GPIO bridge, the BOM.", href: "/library/node-control-node/#doc-pcb" },
      { label: "Gerbers", text: "The board's fabrication files, ready to upload to a PCB fab.", href: "/library-files/node-control-node/pcb/fabrication/rcb-gerbers.zip" },
    ],
  },

  more: {
    title: "Read further",
    links: [
      { label: "Raspberry Pi", text: "The computer the platform runs on - and when to choose a server instead.", href: "/hardware/raspberry-pi/" },
      { label: "STM32", text: "The microcontroller of the control node and of the wired nodes on the CAN bus.", href: "/hardware/stm32/" },
    ],
  },
  sourcesTitle: "Sources",
  card: {
    title: "The control unit",
    text: "A Raspberry Pi, a 24 V supply with a battery and a board that watches them - industrial reliability for 140-325 €.",
  },
};
