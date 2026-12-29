import type { HardwareContent } from "./types";

export const de: HardwareContent = {
  eyebrow: "Hardware",
  others: "Weitere Hardware",
  library: "Alle Pakete in der Bibliothek",
  pages: {
    stm32: {
      title: "STM32-Knoten",
      description:
        "STM32-Mikrocontroller in Rasbora: Preis, Familie, Schnittstellen, Speicher im Chip, die Boards Blue Pill und Black Pill, technische Daten und Datenblätter - die Knoten am CAN-Bus.",
      lead: "STM32 ist die Familie der 32-Bit-Mikrocontroller Arm Cortex-M von STMicroelectronics: über tausend Typen, vom Chip für etwa einen Euro bis zu 550 MHz mit Megabytes an Speicher - in Industriequalität, über Jahre lieferbar. In Rasbora sind sie die Knoten am CAN-Bus.",
      hero: [
        { key: "blue-pill", alt: "Ein Blue-Pill-Board - ein STM32F103C8 mit Quarzen, USB und Stiftleisten", caption: "Blue Pill - STM32F103C8" },
        { key: "black-pill", alt: "Ein Black-Pill-Board - ein STM32F411 mit USB-C, Ober- und Unterseite", caption: "Black Pill - STM32F411 / F401" },
      ],
      what: {
        title: "Was es ist",
        paragraphs: [
          "Ein Mikrocontroller ist ein ganzer kleiner Computer auf einem Chip - Prozessor, Speicher und die Ein- und Ausgänge für Sensoren, Relais und Antriebe. Er führt ein Programm aus, startet in Millisekunden und läuft jahrelang - ohne Betriebssystem, das aktualisiert werden muss oder abstürzen kann.",
          "Der STM32 gehört zu den meistverwendeten Mikrocontroller-Familien der Welt: in Maschinen und Antrieben, Autos und Zählern, Medizingeräten und Haushaltsgeräten. Eine Toolchain, eine Hardware-Bibliothek und ein Debugger für alle - ein Knoten wechselt auf einen größeren Chip, ohne neu geschrieben zu werden.",
        ],
      },
      specs: {
        title: "Die beiden Boards im Vergleich",
        columns: ["STM32F103C8 (Blue Pill)", "STM32F411CE (Black Pill)"],
        rows: [
          { label: "Kern", values: ["Arm Cortex-M3", "Arm Cortex-M4 mit FPU und DSP-Befehlen"] },
          { label: "Takt", values: ["72 MHz", "100 MHz"] },
          { label: "Flash", values: ["64 KB", "512 KB"] },
          { label: "SRAM", values: ["20 KB", "128 KB"] },
          { label: "I/O-Pins (48-Pin-Gehäuse)", values: ["37", "36"] },
          { label: "ADC", values: ["2 × 12 Bit, 1 µs", "1 × 12 Bit, 2,4 MSPS"] },
          { label: "Timer", values: ["7, inkl. Motor-PWM", "bis 11, inkl. Motor-PWM"] },
          { label: "Kommunikation", values: ["3 USART, 2 SPI, 2 I2C, CAN, USB FS", "3 USART, 5 SPI / I2S, 3 I2C, SDIO, USB OTG FS"] },
          { label: "Versorgung", values: ["2,0 - 3,6 V", "1,7 - 3,6 V"] },
          { label: "Betriebstemperatur", values: ["-40 ... +85 °C", "-40 ... +85 °C"] },
        ],
        note: "Das Black Pill gibt es auch mit STM32F401CC: 84 MHz, 256 KB Flash, 64 KB SRAM.",
      },
      stages: {
        "title": "Wie ein Knoten entsteht",
        "text": "Vom Chip in Fingernagelgröße zur Box, die eine Maschine steuert: Der Chip kommt auf ein Board mit Quarz, Spannungsregler und Steckern; das Board in ein Gehäuse mit Klemmen für die Drähte; das Gehäuse an die Wand neben der Drehmaschine - und von da an läuft es einfach, Schicht für Schicht.",
        "image": {
          "key": "stages-stm32",
          "alt": "Die Stufen eines STM32-Knotens: der Chip, das Board mit Steckern, das Board im offenen Gehäuse, das Gehäuse an der Wand neben einer Drehmaschine"
        }
      },
      sections: [
        {
          "title": "Milliarden Chips seit 2007",
          "paragraphs": [
            "ST brachte den ersten STM32 2007 heraus - einer der ersten Mikrocontroller mit dem damals brandneuen Arm-Kern Cortex-M3. Acht Jahre später verließ der milliardste das Werk; inzwischen liegt die Zahl weit über zehn Milliarden.",
            "Genau wegen dieser Größenordnung haben wir ihn gewählt. Ein Bauteil, das in Millionen Produkten steckt, ist bis zum letzten Register dokumentiert, in jedem Klima erprobt, bei jedem Distributor auf Lager - und auf welches Problem Sie auch stoßen, jemand ist vor Ihnen darauf gestoßen und hat die Lösung aufgeschrieben."
          ]
        },
        {
          title: "Der Preis",
          paragraphs: [
            "Der Chip kostet etwa einen bis wenige Euro; ein Blue-Pill-Board mit allem darauf einige Euro, ein Black Pill etwas mehr. Die gesamte Elektronik eines Knotens kostet weniger als ein einziger Industriesensor - deshalb ist ein Knoten pro Maschine, Tank oder Raum erschwinglich und kein Luxus.",
          ],
        },
        {
          title: "Eine Familie für jede Aufgabe",
          wide: true,
          below: [{ key: "stm32-family", alt: "Die STM32-Serien: F, L, G, C, H, U, W und ihre Merkmale", caption: "Die STM32-Serien" }],
          points: [
            "C0, F0, G0 - Einstieg: die günstigsten Chips für einfache Knoten.",
            "F1 - die klassische Mainstream-Linie (Blue Pill).",
            "F4 - hohe Leistung mit Gleitkommaeinheit und DSP-Befehlen (Black Pill).",
            "G4 - Mixed Signal: schnelle Analogtechnik, Rechenbeschleuniger, Motorsteuerung.",
            "H7 - bis 550 MHz, Megabytes an Speicher, Ethernet, Grafik.",
            "L0, L4, U5 - geringer Verbrauch: Jahre mit einer Batterie.",
            "WB, WL - Funk im Chip: Bluetooth LE, Thread, Zigbee, LoRa.",
          ],
        },
        {
          title: "Schnittstellen für jeden Bus und jedes Signal",
          chips: ["GPIO", "12-Bit-ADC", "DAC", "PWM / Timer", "Motorsteuerung", "UART / USART", "SPI", "I2C", "CAN / CAN FD", "USB Device / OTG", "I2S-Audio", "SDIO", "Ethernet-MAC", "RTC", "DMA"],
          paragraphs: [
            "Ein Sensor am Analogeingang, ein Relais am Pin, eine Pumpe an einem PWM-Kanal, ein Zähler an UART, ein Display an SPI - und der CAN-Bus zur Plattform, alles aus einem Chip. CAN FD in den neueren Serien (G4, H7); Ethernet in den F4 / F7 / H7, die es haben.",
          ],
        },
        {
          title: "Der Speicher ist im Chip",
          points: [
            "Flash - das Programm und seine Einstellungen, bis 2 MB.",
            "SRAM - der Arbeitsspeicher, im H7 über 1 MB.",
            "Backup-Register und Backup-SRAM - von einer Batterie gehalten, wenn der Strom fehlt, zusammen mit der Echtzeituhr.",
            "Einmal programmierbarer Bereich - die Seriennummer oder die Schlüssel eines Knotens.",
            "Daten-EEPROM (L-Serie) und kerngekoppelter RAM (F4, G4) - für häufiges Schreiben und schnelle Schleifen.",
          ],
          paragraphs: ["Ein Knoten braucht keine externen Speicherchips - weniger Bauteile, weniger Fehler."],
        },
        {
          id: "blue-pill",
          title: "Blue Pill - die ganze Infrastruktur auf einem Board",
          images: [{ key: "blue-pill-both-sides", alt: "Ein Blue-Pill-Board, Ober- und Unterseite", caption: "Beide Seiten" }],
          below: [{ key: "blue-pill-gpio", alt: "Die Pins des Blue Pill und ihre Funktionen", caption: "Die Pins und ihre Funktionen" }],
          paragraphs: [
            "Ein STM32F103C8 auf einem fingergroßen Board mit allem, was er zum Laufen braucht: ein 3,3-V-Regler, ein 8-MHz-Quarz für den Takt und ein 32,768-kHz-Quarz für die Echtzeituhr, USB, eine Reset-Taste, die BOOT-Jumper und der SWD-Anschluss zum Programmieren und Debuggen. Jeder Pin auf einer 2,54-mm-Leiste - aufs Steckbrett für einen Test, aufs Trägerboard im Knoten.",
          ],
        },
        {
          id: "black-pill",
          title: "Black Pill - mehr Leistung auf derselben Fläche",
          images: [{ key: "black-pill", alt: "Ein Black-Pill-Board - ein STM32F411 mit USB-C, Ober- und Unterseite" }],
          below: [{ key: "black-pill-pinout", alt: "Die Pins des Black Pill und ihre Funktionen", caption: "Die Pins und ihre Funktionen" }],
          paragraphs: [
            "Ein STM32F411 (oder F401) mit USB-C und einer Anwendertaste: ein Cortex-M4 mit Hardware-Gleitkomma und DSP-Befehlen, achtmal so viel Flash und sechsmal so viel Speicher wie das Blue Pill. Für einen Knoten, der Signale filtert, ein Display ansteuert, Energie zählt oder viele Kanäle zugleich bedient.",
          ],
        },
        {
          title: "Wo er eingesetzt wird",
          points: [
            "Industrieautomation - SPS-Module, Sensoren, Aktoren, Datenlogger.",
            "Motorantriebe und Leistungswandler - Wechselrichter, Ladegeräte, Netzteile.",
            "Fahrzeuge - Karosserieelektronik, Batteriemanagement, Telematik.",
            "Gebäude - Heizungs- und Lüftungsregler, Zähler, Zutrittskontrolle.",
            "Medizin- und Laborgeräte, Drohnen und Roboter, Haushaltsgeräte.",
          ],
        },
        {
          "title": "Schnell genug für die echte Welt",
          "paragraphs": [
            "Ein Mikrocontroller antwortet auf ein Signal in deutlich unter einer Mikrosekunde - kein Betriebssystem entscheidet, wann er an der Reihe ist. Timer erzeugen die PWM für eine Pumpe oder ein Licht in Hardware, DMA schiebt die Messwerte in den Speicher, während der Prozessor ruht.",
            "Das macht ihn sicher: Meldet ein Schwimmerschalter, dass der Tank voll ist, stoppt der Knoten die Pumpe selbst, sofort - er wartet nicht, bis eine Nachricht zu einem Server und zurück gereist ist."
          ]
        },
        {
          "title": "CAN - der Bus, den Autos der Welt beigebracht haben",
          "paragraphs": [
            "Bosch entwickelte CAN in den 1980ern für Autos, und heute hat jedes Auto mehrere CAN-Busse. Zwei verdrillte Drähte, ein Differenzsignal, das elektrische Störungen wegsteckt, eingebaute Fehlerprüfung und Prioritäten - die wichtigste Nachricht kommt immer zuerst durch.",
            "Der STM32 hat den CAN-Controller im Chip, ein Knoten braucht nur einen winzigen Transceiver für den Bus. Ein Adernpaar läuft durch ein ganzes Gebäude, und ein ausgefallenes WLAN stoppt nie eine Dosierpumpe."
          ]
        },
        {
          "title": "Der Einstieg kostet ein paar Euro",
          "points": [
            "Ein Blue Pill oder Black Pill, ein ST-Link-Programmer und ein USB-Kabel - das ist schon alles.",
            "Die Werkzeuge sind kostenlos: STM32CubeIDE und CubeMX von ST oder PlatformIO, Arduino, Zephyr, FreeRTOS.",
            "Die Firmware von Rasbora wird mit PlatformIO gebaut - dasselbe Projekt für ein Testboard und für einen Knoten an der Maschine."
          ]
        },
        {
          "title": "Ein Wort der Vorsicht zu billigen Boards",
          "paragraphs": [
            "Das Blue Pill ist so beliebt, dass manche Boards einen Klon oder einen umgelabelten Chip tragen - CS32, APM32, GD32. Die meisten kommen dem Original nahe, sind aber nicht gleich: andere Flash-Timings, eine fehlende Peripherie. Kaufen Sie bei Händlern Ihres Vertrauens und verwenden Sie in einer echten Anlage ein richtiges Trägerboard - ein Knoten an einer Maschine muss jahrelang laufen, nicht einen Abend."
          ]
        },
        {
          "title": "Wann STM32",
          "paragraphs": [
            "Ein STM32-Knoten ist die richtige Wahl, wenn das meiste davon zutrifft:"
          ],
          "points": [
            "Der Knoten ist verkabelt: Ein CAN- oder RS-485-Bus führt an ihm vorbei, oder er sitzt im Schaltschrank neben dem Rechner.",
            "Er steuert etwas, das sofort reagieren und selbst sicher stoppen muss - eine Pumpe, ein Ventil, eine Heizung, einen Motor.",
            "Er arbeitet jahrelang im Schaltschrank, im Technikraum oder an einer Maschine: elektrische Störungen, Hitze und Kälte (-40 bis +85 °C, manche Chips bis +105 °C).",
            "Es wird viele gleiche Knoten geben, und ein paar Euro pro Knoten summieren sich.",
            "Wo keine Leitungen liegen, ist ein ESP32 der bessere Knoten - und die meisten Anlagen nutzen beide: STM32 an den Maschinen, ESP32 drumherum."
          ]
        },
      ],
      datasheets: {
        title: "Datenblätter",
        links: [
          { label: "STM32F103C8 - Datenblatt (st.com)", href: "https://www.st.com/resource/en/datasheet/stm32f103c8.pdf" },
          { label: "STM32F411CE - Datenblatt (st.com)", href: "https://www.st.com/resource/en/datasheet/stm32f411ce.pdf" },
          { label: "STM32F401CC - Datenblatt (st.com)", href: "https://www.st.com/resource/en/datasheet/stm32f401cc.pdf" },
          { label: "Das Black-Pill-Board - Schaltpläne und Beispiele (WeAct Studio, GitHub)", href: "https://github.com/WeActStudio/WeActStudio.MiniSTM32F4x1" },
        ],
      },
      role: {
        title: "In Rasbora",
        points: [
          "Eigene Firmware (PlatformIO): Der Knoten meldet der Plattform seine Geräte, führt ihre Befehle aus - und erledigt seine Aufgabe weiter, wenn die Plattform nicht da ist.",
          "Der CAN-Bus: kabelgebunden und robust, Hunderte Meter, viele Knoten an einem Adernpaar.",
          "Ein Knoten bedient viele einfache Geräte: Ein Sensor, ein Relais oder eine Pumpe braucht keinen eigenen Controller.",
          "Die Echtzeitarbeit an der Maschine (die Dosis einer Pumpe, die Rampe eines Lichts, eine Sicherheitsabschaltung) macht der Knoten - die Plattform plant und überwacht.",
        ],
      },
      examples: {
        title: "Läuft auf STM32",
        items: [
          { name: "Wetterknoten", text: "Temperatur, Feuchte, Luftdruck, Licht, Wind und Regen an einem eigenen CAN-Segment.", slug: "node-weather-node" },
          { name: "Steuerknoten", text: "Überwacht den Raspberry Pi und sein Gehäuse: LEDs, Summer, Neustart eines hängenden Rechners, die Temperatur im Gehäuse.", slug: "node-control-node" },
          { name: "Aquarienlichtsteuerung", text: "Acht Lichtkanäle mit gemessenen Watt und vier PWM-Kanäle am CAN-Bus des Aquariums - im Aquarienprojekt." },
        ],
      },
    },
    esp32: {
      title: "ESP32-Knoten",
      description:
        "ESP32-Mikrocontroller in Rasbora: WLAN und Bluetooth im Chip, die Schnittstellen, Batterie- und Mobilbetrieb, Boards und Kameras, technische Daten und Datenblätter - die drahtlosen Knoten über MQTT.",
      lead: "ESP32 ist der Mikrocontroller von Espressif mit WLAN und Bluetooth im Chip: ein Zweikernprozessor, Hunderte Kilobyte Speicher und Funk für wenige Euro. In Rasbora bildet er die Netzwerkknoten über MQTT - dort, wo kein Kabel hinkommt oder sich keines lohnt.",
      hero: [
        { key: "esp32-devkit", alt: "Ein ESP32-Entwicklungsboard mit dem Modul ESP32-WROOM", caption: "ESP32 DevKit" },
        { key: "esp32-s3-cam", alt: "Ein ESP32-S3-Board mit Kamera", caption: "ESP32-S3 mit Kamera" },
      ],
      what: {
        title: "Was es ist",
        paragraphs: [
          "Wie der STM32 ein ganzer Computer auf einem Chip - plus Funk: Er verbindet sich mit dem WLAN der Anlage, spricht über Bluetooth mit einem Handy oder direkt mit einem anderen ESP32, ohne Router dazwischen.",
          "Die Chips von Espressif stecken in Hunderten Millionen Geräten - smarten Steckdosen und Lampen, Sensoren, Kameras, Haushaltsgeräten. Die Boards gibt es in jeder Größe: vom Fingernagel mit USB-C bis zum Board mit Kamera, Display oder Akkulader.",
        ],
      },
      specs: {
        title: "ESP32 und ESP32-S3 im Vergleich",
        columns: ["ESP32", "ESP32-S3"],
        rows: [
          { label: "Prozessor", values: ["2 × Xtensa LX6, bis 240 MHz", "2 × Xtensa LX7, bis 240 MHz, Vektorbefehle für KI und Signalverarbeitung"] },
          { label: "SRAM", values: ["520 KB", "512 KB, plus bis 8 MB PSRAM auf den Modulen (N8R8 - 8 MB Flash, 8 MB PSRAM)"] },
          { label: "Flash", values: ["extern, meist 4 - 16 MB", "extern, bis 16 MB und mehr"] },
          { label: "WLAN", values: ["802.11 b/g/n, 2,4 GHz", "802.11 b/g/n, 2,4 GHz"] },
          { label: "Bluetooth", values: ["4.2 Classic und LE", "5 (LE), Mesh"] },
          { label: "GPIO", values: ["34", "45"] },
          { label: "ADC", values: ["12 Bit, 18 Kanäle", "12 Bit, 20 Kanäle"] },
          { label: "Touch-Eingänge", values: ["10", "14"] },
          { label: "USB", values: ["- (ein USB-Seriell-Chip auf dem Board)", "USB OTG Full-Speed und USB Serial / JTAG"] },
          { label: "Außerdem", values: ["Ethernet-MAC, CAN (TWAI), 2 DACs, SD / SDIO", "CAN (TWAI), Kamera- und LCD-Schnittstelle, SD / MMC"] },
          { label: "Tiefschlaf", values: ["etwa 10 µA", "etwa 8 µA"] },
          { label: "Versorgung", values: ["3,0 - 3,6 V", "3,0 - 3,6 V"] },
        ],
        note: "Die neueren Chips bringen mehr Funk: der ESP32-C6 - Wi-Fi 6 und Thread / Zigbee; der ESP32-H2 - Thread / Zigbee und Bluetooth LE; der ESP32-C3 - ein günstiger RISC-V-Kern.",
      },
      stages: {
        "title": "Wie ein Knoten entsteht",
        "text": "Der Chip kommt in sein Modul mit Funk und Antenne, das Modul auf ein Board mit Steckern, das Board in ein leichtes wetterfestes Gehäuse - und das Gehäuse fliegt: auf einer Agrardrohne über dem Feld, die ihre Messwerte per Funk nach Hause schickt.",
        "image": {
          "key": "stages-esp32",
          "alt": "Die Stufen eines ESP32-Knotens: der Chip, das Board mit Modul und Steckern, das Board im Rumpf der Drohne mit ihrer Kamera, eine rote Agrardrohne über einem Feld"
        }
      },
      sections: [
        {
          "title": "Vom WLAN-Chip für zwei Dollar zur Milliarde",
          "paragraphs": [
            "2014 tat der ESP8266 von Espressif, was niemand erwartet hatte: Er brachte WLAN auf ein Modul für etwa zwei Dollar. Erst stürzten sich die Bastler darauf, dann die Industrie. 2016 folgte der ESP32 - zwei Kerne, Bluetooth, viel mehr Ein- und Ausgänge - und bis 2023 hatte Espressif über eine Milliarde Chips ausgeliefert.",
            "Die Gemeinschaft darum ist riesig: Arduino, Espressifs eigenes ESP-IDF, MicroPython, ESPHome. Welchen Sensor oder welches Display Sie auch anschließen wollen, jemand hat die Bibliothek schon geschrieben."
          ]
        },
        {
          title: "Drahtlos zuerst",
          chips: ["WLAN", "Bluetooth Classic", "Bluetooth LE", "ESP-NOW", "Wi-Fi 6 (C6)", "Thread / Zigbee (C6, H2)", "Matter"],
          points: [
            "WLAN - direkt ins Netz der Anlage und auf den MQTT-Broker der Plattform.",
            "Bluetooth LE - Handys, Beacons, batteriebetriebene Sensoren und Tags in der Nähe.",
            "ESP-NOW - von Knoten zu Knoten ohne Router, mit geringer Latenz und größerer Reichweite.",
            "Thread und Zigbee auf den neueren Chips - die Mesh-Netze des Smart Home und der Matter-Standard.",
          ],
        },
        {
          title: "Wo keine Kabel hinkommen",
          paragraphs: [
            "Ein Sensor in der hintersten Ecke eines Feldes, an einer drehenden oder fahrenden Maschine, im Freien, in einem gemieteten Gebäude, dessen Wände nicht geöffnet werden dürfen, eine temporäre Installation - ein drahtloser Knoten ist in Minuten aufgestellt und bei Bedarf versetzt.",
            "Mit Batterie: Im Tiefschlaf braucht der ESP32 Mikroampere, und sein Ultra-Low-Power-Koprozessor liest einen Sensor, während die Hauptkerne schlafen. Ein Knoten, der alle paar Minuten meldet, läuft monatelang mit einer Batterie, mit einem kleinen Solarmodul noch länger.",
          ],
        },
        {
          title: "Auf mobilen Geräten",
          paragraphs: [
            "Auf einem Fahrzeug, einem Wagen, einem tragbaren Messgerät oder einem Wearable: Der Knoten verbindet sich mit jedem bekannten WLAN, das er trifft, oder spricht über Bluetooth mit einem Handy und schickt seine Daten darüber weiter.",
          ],
        },
        {
          title: "Schnittstellen",
          chips: ["GPIO", "12-Bit-ADC", "DAC", "kapazitive Touch-Eingänge", "UART", "SPI", "I2C", "I2S-Audio", "CAN (TWAI)", "LED- / Motor-PWM", "Impulszähler", "IR-Fernbedienung (RMT)", "SD / SDIO", "Ethernet-MAC", "Kamera (S3)", "LCD (S3)", "USB OTG (S3)"],
          below: [{ key: "esp32-devkit-pinout", alt: "Die Pins des ESP32 DevKit und ihre Funktionen", caption: "Die Pins des ESP32 DevKit" }],
        },
        {
          title: "Boards für jede Größe",
          cards: [
            { title: "DevKit", text: "Das klassische Entwicklungsboard: das Modul, USB, die Tasten, jeder Pin auf einer Leiste - für den ersten Prototyp.", image: { key: "esp32-devkit", alt: "Ein ESP32-DevKit-Board" } },
            { title: "ESP32-S3 Tiny", text: "Ein kleines Board mit Lötkanten zum Auflöten auf ein Trägerboard: 8 MB Flash und 8 MB PSRAM (N8R8).", image: { key: "esp32-s3-tiny", alt: "Ein ESP32-S3-Tiny-Board" } },
            { title: "ESP32-S3 Zero", text: "Daumengroß mit USB-C - für einen Sensor oder Taster in einem kleinen Gehäuse.", image: { key: "esp32-s3-zero", alt: "Ein ESP32-S3-Zero-Board" } },
            { title: "Kameras", text: "ESP32-CAM- und ESP32-S3-Kameraboards mit Weitwinkel- oder Teleobjektiv - ein Bild per Taste oder nach Zeitplan, für die KI zum Ansehen.", image: { key: "esp32-cam-ov", alt: "Ein ESP32-CAM-Board mit Kameraobjektiv" } },
          ],
          images: [{ key: "esp32-cam-lens", alt: "Eine ESP32-CAM mit großem Objektiv", caption: "Eine ESP32-CAM mit großem Objektiv - Bildverarbeitung" }],
        },
        {
          title: "Sicherheit",
          points: [
            "Secure Boot - nur die signierte Firmware läuft.",
            "Flash-Verschlüsselung - Firmware und Schlüssel lassen sich nicht aus dem Chip auslesen.",
            "AES, SHA und RSA in Hardware - TLS zum Broker, ohne den Knoten zu bremsen.",
          ],
        },
        {
          title: "Wo er eingesetzt wird",
          points: [
            "Smart Home - Steckdosen, Schalter, Lampen, Thermostate, Matter-Geräte.",
            "Drahtlose Sensoren und Datenlogger - Temperatur, Feuchte, Füllstand, Energie.",
            "Kameras und Bilderkennung, Sprachsteuerung (die KI-Befehle des S3).",
            "Gateways - Bluetooth- oder Funksensoren weiter ins WLAN und ins Netz.",
            "Asset-Tracking, Fahrzeuge, tragbare Messgeräte.",
          ],
        },
        {
          "title": "Wie lange hält eine Batterie?",
          "paragraphs": [
            "Rechnen wir. Zwei Lithium-AA-Zellen haben etwa 3000 mAh. Im Schlaf braucht der ESP32 etwa 10 µA. Alle zehn Minuten wacht er auf, verbindet sich mit dem WLAN, sendet seinen Messwert und schläft wieder - etwa zwei Sekunden bei rund 120 mA. Im Mittel sind das etwa 0,4 mA, also rund 7000 Stunden - fast zehn Monate.",
            "Das echte Leben nimmt etwas weg: die Selbstentladung, der Regler, ein schwaches Signal, bei dem der Funk länger arbeitet. Ein halbes bis ein ganzes Jahr ist eine faire Erwartung; mit Bluetooth LE oder ESP-NOW statt einer WLAN-Verbindung ist das Aufwachen kürzer und die Batterie hält noch länger."
          ]
        },
        {
          "title": "Die Reichweite in der Praxis",
          "paragraphs": [
            "2,4 GHz geht durch eine oder zwei Ziegelwände; Beton und Metall halten es schneller auf. Ein Board mit Anschluss für eine externe Antenne (die Module mit -U) reicht viel weiter - bis zur Scheune, entlang eines Gewächshauses. Wo ein Sprung nicht reicht, geben die Knoten die Daten weiter: ESP-NOW, ein Mesh oder ein Thread-Netz auf den neueren Chips."
          ]
        },
        {
          "title": "Updates über die Luft",
          "paragraphs": [
            "Die Firmware wird über WLAN aktualisiert: Die neue Version wird neben die alte geschrieben, und startet sie nicht, kehrt der Knoten von selbst zurück. Niemand muss mit dem Laptop aufs Dach oder aufs Feld."
          ]
        },
        {
          "title": "Eine Kamera für ein paar Euro",
          "paragraphs": [
            "Die ESP32-CAM verbindet den Chip mit einer OV2640-Kamera (2 MP) oder einer OV3660 (3 MP), die gleich JPEG liefert. Der ESP32-S3 mit zusätzlichem PSRAM schafft größere Bilder und sogar einfache Erkennung direkt auf dem Chip. In Rasbora macht die Kamera ein Bild - per Taste oder nach Zeitplan - und der KI-Analysator sieht es an und antwortet."
          ]
        },
        {
          "title": "Wann ESP32",
          "paragraphs": [
            "Ein ESP32-Knoten ist die richtige Wahl, wenn das meiste davon zutrifft:"
          ],
          "points": [
            "Zum Ort führen keine Leitungen, und ein Kabel zu verlegen kostete mehr als der Knoten: ein Gewächshaus, ein Feld, eine Scheune, eine Mietwohnung.",
            "Er läuft mit einer Batterie oder einem kleinen Solarmodul und schläft zwischen den Messungen.",
            "Er bewegt sich - eine Drohne, ein Wagen, eine Maschine auf Rädern.",
            "Er braucht eine Kamera, ein kleines Display oder Bluetooth für ein Telefon in der Nähe.",
            "Wo eine Pumpe auch ohne WLAN sofort stoppen muss, gehört ein verkabelter STM32-Knoten daneben - der ESP32 ist Augen und Ohren drumherum."
          ]
        },
      ],
      datasheets: {
        title: "Datenblätter",
        links: [
          { label: "ESP32 - Datenblatt (espressif.com)", href: "https://www.espressif.com/sites/default/files/documentation/esp32_datasheet_en.pdf" },
          { label: "ESP32-S3 - Datenblatt (espressif.com)", href: "https://www.espressif.com/sites/default/files/documentation/esp32-s3_datasheet_en.pdf" },
        ],
      },
      role: {
        title: "In Rasbora",
        points: [
          "Eigene Firmware: Der Knoten verbindet sich mit dem MQTT-Broker der Plattform, seine Geräte werden über ihre Rollen gefunden.",
          "Drahtlos - kein Bus zu verlegen; dasselbe Modell von Knoten und Geräten wie am CAN.",
          "Dieselben Regeln: jeder Wert und jeder Befehl im Protokoll, der Knoten simuliert, solange die Hardware fehlt.",
          "Wo ein Kabel einfach ist - ein STM32-Knoten am CAN; wo nicht - ein ESP32; beide in einem System.",
        ],
      },
      examples: {
        title: "Läuft auf ESP32",
        items: [{ name: "KI-Kamera", text: "Eine experimentelle WLAN-Kamera: Ein Taster sendet ein Bild, die kurze Antwort des KI-Analysators kommt auf ihr Display zurück.", slug: "node-ai-camera" }],
      },
    },
    "raspberry-pi": {
      title: "Raspberry Pi oder ein Industrieserver",
      description:
        "Der Rechner, auf dem Rasbora läuft: vom Raspberry-Pi-Board über den Hutschienen-Controller und den Industrie-PC bis zum Server - die Varianten, was ein Raspberry Pi kann, technische Daten und Datenblätter.",
      lead: "Die Plattform selbst - das Gateway, die Prozesse, die Datenbank, die Oberfläche, der KI-Assistent - läuft auf einem Rechner vor Ort: vom Raspberry Pi für einige Dutzend Euro bis zum Industrieserver. Dasselbe Rasbora auf allen.",
      hero: [{ key: "rpi4-board", alt: "Ein Raspberry Pi 4 Model B", caption: "Raspberry Pi 4 Model B" }],
      what: {
        title: "Ein Raspberry Pi",
        paragraphs: [
          "Ein Raspberry Pi ist ein Einplatinencomputer im Kartenformat: Linux auf einem Arm-Vierkernprozessor, Speicher, Netzwerk und USB auf einer Platine. Er ist kein Mikrocontroller - auf ihm läuft ein vollständiges Betriebssystem und darauf Rasbora.",
          "Genug für ein Haus, einen Aquarienraum oder eine Werkstatt: Dutzende Knoten am Bus, Monate an Verlauf, die Oberfläche auf jedem Handy im lokalen Netz. Wächst die Anlage, zieht die Plattform unverändert auf größere Hardware um.",
        ],
      },
      specs: {
        title: "Raspberry Pi 4 und Raspberry Pi 5",
        columns: ["Raspberry Pi 4 Model B", "Raspberry Pi 5"],
        rows: [
          { label: "Prozessor", values: ["Broadcom BCM2711, 4 × Cortex-A72, 1,5 - 1,8 GHz", "Broadcom BCM2712, 4 × Cortex-A76, 2,4 GHz"] },
          { label: "Grafik", values: ["VideoCore VI", "VideoCore VII"] },
          { label: "Arbeitsspeicher", values: ["1, 2, 4 oder 8 GB LPDDR4", "1 - 16 GB LPDDR4X"] },
          { label: "Speicher", values: ["microSD; eine SSD über USB 3.0", "microSD (SDR104); eine NVMe-SSD über PCIe"] },
          { label: "Netzwerk", values: ["Gigabit-Ethernet (PoE mit HAT), Wi-Fi 5 Dualband, Bluetooth 5.0", "Gigabit-Ethernet (PoE+ mit HAT), Wi-Fi 5 Dualband, Bluetooth 5.0"] },
          { label: "USB", values: ["2 × USB 3.0, 2 × USB 2.0", "2 × USB 3.0, 2 × USB 2.0"] },
          { label: "Video", values: ["2 × Micro-HDMI, bis 4K60", "2 × Micro-HDMI, zwei 4K60-Displays"] },
          { label: "Erweiterung", values: ["40-Pin-GPIO, Kamera (CSI), Display (DSI)", "40-Pin-GPIO, 2 × MIPI Kamera / Display, PCIe 2.0 ×1"] },
          { label: "Außerdem", values: ["-", "Echtzeituhr, Ein-/Aus-Taste"] },
          { label: "Versorgung", values: ["5 V / 3 A, USB-C", "5 V / 5 A, USB-C PD"] },
          { label: "Betriebstemperatur", values: ["0 - 50 °C", "0 - 50 °C"] },
        ],
        note: "Für ein eigenes Gerät - das Compute Module (CM4, CM5): derselbe Rechner als Modul mit eMMC für ein Trägerboard; es gibt Varianten für den industriellen Temperaturbereich.",
      },
      stages: {
        "title": "Wie ein Controller entsteht",
        "text": "Der Prozessor kommt auf das Raspberry-Pi-Board, das Board in ein Industriegehäuse mit Klemmen und Netzteil, das Gehäuse in den Hauptschrank in der Mitte der Wand - das Herz der Anlage, rundherum die kleineren Kästen, das Display und die Taster.",
        "image": {
          "key": "stages-raspberry-pi",
          "alt": "Die Stufen eines Raspberry-Pi-Controllers: der Chip, das Board, das Board im offenen Gehäuse, ein großer Schrank in der Mitte einer Wand zwischen kleineren Kästen"
        }
      },
      sections: [
        {
          "title": "Vom Klassenzimmer-Computer in die Fabrik",
          "paragraphs": [
            "Der Raspberry Pi kam 2012 aus einem Grund: Kindern einen Computer für 35 Dollar zu geben, an dem sie programmieren lernen. Es funktionierte besser, als irgendwer gehofft hatte - über 75 Millionen wurden verkauft.",
            "Und dann geschah das Unerwartete: Ingenieure nahmen ihn mit zur Arbeit. Heute gehen etwa 70 % der Raspberry-Pi-Verkäufe an Industrie- und Embedded-Kunden - in Maschinen, Kioske, Prüfstände und Schaltschränke."
          ]
        },
        {
          id: "variants",
          title: "Vom günstigen Board bis zum Server",
          cards: [
            { title: "Ein nacktes Board", text: "Ein Raspberry Pi 4 oder 5, ein Netzteil, eine SD-Karte oder SSD - einige Dutzend bis etwa hundert Euro. Ein Haus, eine Werkstatt, ein Labor, ein Pilot.", image: { key: "rpi4-board", alt: "Ein Raspberry-Pi-4-Board" } },
            { title: "Im Hutschienengehäuse", text: "Derselbe Pi in einem Gehäuse für den Schaltschrank, mit 12 - 24 V Versorgung, geschützten Ein- und Ausgängen und Relais. Ein Gebäude, ein Gewächshaus, eine Pumpstation.", image: { key: "rpi-din-case", alt: "Ein Controller auf Raspberry-Pi-Basis im Hutschienengehäuse" } },
            { title: "Ein Industriecontroller", text: "Eine SPS auf Basis des Raspberry Pi Compute Module: 24-V-Ein- und Ausgänge, RS-485, CAN, Echtzeituhr, weiter Temperaturbereich, Zertifizierung. Eine Fertigungslinie.", image: { key: "rpi-industrial-plc", alt: "Eine Industrie-SPS auf Raspberry-Pi-Basis auf der Hutschiene" } },
            { title: "Ein Industrie-PC", text: "Ein lüfterloses Metallgehäuse mit SSD und mehr Speicher - nah an den Maschinen, in Staub und Vibration.", image: { key: "rpi-industrial-box", alt: "Ein Raspberry Pi in einem lüfterlosen Metallgehäuse" } },
            { title: "Ein Server", text: "Ein Rack- oder Tower-Server oder eine virtuelle Maschine - viele Gebäude, Hunderte Knoten, Jahre an Verlauf, viele Menschen gleichzeitig.", image: { key: "servers", alt: "Rack- und Tower-Server" } },
          ],
        },
        {
          title: "Was ein Raspberry Pi kann",
          chips: ["40-Pin-GPIO", "I2C", "SPI", "UART", "PWM", "Kamera (CSI)", "Display (DSI)", "USB 3.0", "Gigabit-Ethernet", "PoE", "WLAN", "Bluetooth", "PCIe (Pi 5)", "NVMe-SSD", "KI-Beschleuniger"],
          wide: true,
          below: [{ key: "rpi-gpio-pinout", alt: "Die 40-polige GPIO-Leiste des Raspberry Pi und ihre Funktionen", caption: "Die 40-polige GPIO-Leiste" }],
          points: [
            "Die 40-polige Leiste - I2C, SPI, UART und PWM mit 3,3 V: ein Sensor oder ein Busadapter (CAN, RS-485) direkt am Rechner.",
            "PCIe am Pi 5 - eine NVMe-SSD statt der SD-Karte oder ein KI-Beschleuniger (Raspberry Pi AI HAT+: 13 oder 26 TOPS) für Bilderkennung vor Ort.",
            "Power over Ethernet mit einem HAT - ein Kabel für Netzwerk und Strom.",
          ],
        },
        {
          title: "Warum nicht nur ein Raspberry Pi",
          paragraphs: [
            "Linux ist kein Echtzeitsystem, eine SD-Karte verschleißt bei ständigem Schreiben, ein Rechner startet für Updates neu. Deshalb führt in Rasbora der Rechner die Plattform - den Plan, den Verlauf, die Oberfläche, die KI - und die Knoten erledigen die Echtzeitarbeit an den Maschinen und setzen sie fort, während der Rechner neu startet. Eine SSD statt der SD-Karte und ein Watchdog-Knoten daneben.",
          ],
        },
        {
          "title": "Welchen wählen",
          "points": [
            "Ein Haus oder eine kleine Werkstatt - ein Raspberry Pi 4 oder 5 mit 4 GB reicht für Rasbora mit einigen Dutzend Knoten. Einen Raspberry Pi 4 haben wir mit der ganzen Demo geprüft: 750 Geräte, 154 Knoten, 39 Prozesse, die meisten simuliert.",
            "Eine größere Anlage mit langen Verläufen und den KI-Werkzeugen - ein Raspberry Pi 5 mit 8 GB und NVMe-SSD: schneller, mehr Platz, keine SD-Karte, die verschleißt.",
            "Viele Gebäude, Hunderte Knoten, viele Menschen gleichzeitig - ein Industrie-PC oder ein Server; dasselbe Rasbora, unverändert.",
            "Die Echtzeitarbeit machen die Knoten, also wird der Rechner nach der Größe der Anlage und ihres Verlaufs gewählt, nicht nach dem Takt der Maschinen.",
            "Wo der Strom ausfallen kann - eine USV oder ein Backup-HAT, damit die Datenbank sauber schließt."
          ]
        },
        {
          "title": "Speicher und Strom pflegen",
          "paragraphs": [
            "Die Schwachstelle eines Raspberry Pi ist nicht der Prozessor, sondern die SD-Karte. Ständiges Schreiben verschleißt sie, ein plötzlicher Stromausfall kann sie beschädigen. Eine SSD löst das Erste; eine kleine USV - ein HAT mit Akku oder eine DC-USV im Schrank - das Zweite, sie gibt dem Rechner Zeit, sauber herunterzufahren. Und fällt er doch aus, halten die Knoten die Maschinen am Laufen, bis er zurück ist."
          ]
        },
        {
          "title": "Kühl halten",
          "paragraphs": [
            "Unter Last braucht der Raspberry Pi 5 seinen aktiven Kühler, und ein Pi im geschlossenen Schrank braucht einen Weg, seine Wärme loszuwerden - ein Metallgehäuse als Kühlkörper, eine Belüftung, etwas Platz. Über etwa 80 °C bremst sich der Prozessor selbst, um sich zu schützen; nichts geht kaputt, aber er wird langsamer."
          ]
        },
        {
          "title": "Sicher vor Ort",
          "points": [
            "Standardmäßig kein Port zum Internet offen - die Anlage wird aus dem lokalen Netz oder über ein VPN erreicht.",
            "System und Docker-Images werden aktualisiert wie auf jedem Server.",
            "In Rasbora - Rollen und Rechte für jede Person, und jeder Befehl im Protokoll mit seinem Urheber."
          ]
        },
      ],
      datasheets: {
        title: "Datenblätter",
        links: [
          { label: "Raspberry Pi 4 Model B - Produktbeschreibung (raspberrypi.com)", href: "https://datasheets.raspberrypi.com/rpi4/raspberry-pi-4-product-brief.pdf" },
          { label: "Raspberry Pi 5 - Produktbeschreibung (raspberrypi.com)", href: "https://datasheets.raspberrypi.com/rpi5/raspberry-pi-5-product-brief.pdf" },
          { label: "Compute Module 5 - Datenblatt (raspberrypi.com)", href: "https://datasheets.raspberrypi.com/cm5/cm5-datasheet.pdf" },
        ],
      },
      role: {
        title: "In Rasbora",
        points: [
          "Der ganze Stack in Docker-Containern - dieselben Images auf einem Raspberry Pi und auf einem Server.",
          "Er arbeitet ohne Internet: Die Steuerung bleibt vor Ort, externe Dienste (Wetter, Preise, die KI) kommen obendrauf.",
          "Von einem eigenen Knoten überwacht: Der Steuerknoten am CAN-Bus startet einen hängenden Rechner neu.",
        ],
      },
      extra: {
        id: "server",
        title: "Oder ein Industrieserver",
        paragraphs: [
          "Für eine Werkshalle, einen Hof oder mehrere Gebäude - ein Industrie-PC oder ein Server: mehr Knoten, mehr Prozesse, Jahre an Verlauf, viele Menschen gleichzeitig.",
          "An der Plattform ändert sich nichts: derselbe Code und dieselben Pakete, nur die Hardware darunter ist größer.",
        ],
      },
      examples: {
        title: "Daneben",
        items: [{ name: "Steuerknoten", text: "Ein STM32-Knoten am CAN-Bus des Gehäuses: der Watchdog des Rechners und das Klima im Gehäuse.", slug: "node-control-node" }],
      },
    },
  },
};
