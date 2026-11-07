import type { HardwareContent } from "./types";

export const de: HardwareContent = {
  eyebrow: "Hardware",
  others: "Weitere Hardware",
  library: "Alle Pakete in der Bibliothek",
  pages: {
    stm32: {
      title: "STM32-Knoten",
      description: "STM32-Mikrocontroller in Nexus Edge: günstige Knoten in Industriequalität am CAN-Bus, die Sensoren, Relais und Pumpen bedienen.",
      lead: "STM32 ist eine Familie von 32-Bit-ARM-Cortex-M-Mikrocontrollern von STMicroelectronics: günstig, in Industriequalität, jahrelang ohne Betriebssystem im Einsatz. In Nexus Edge sind sie die Knoten am CAN-Bus.",
      what: {
        title: "Was es ist",
        paragraphs: [
          "Ein Mikrocontroller ist ein ganzer kleiner Computer auf einem Chip - Prozessor, Speicher und die Ein- und Ausgänge für Sensoren, Relais und Antriebe. Er führt ein Programm aus, startet in Millisekunden und läuft jahrelang.",
          "STM32-Boards kosten ab wenigen Euro; die Chips gibt es für den industriellen Temperaturbereich, sie steuern weltweit Maschinen, Fahrzeuge und Haushaltsgeräte.",
        ],
      },
      role: {
        title: "In Nexus Edge",
        points: [
          "Eigene Firmware (PlatformIO): der Knoten meldet der Plattform seine Geräte, führt ihre Befehle aus - und erledigt seine Aufgabe weiter, wenn die Plattform nicht da ist.",
          "Der CAN-Bus: kabelgebunden und robust, Hunderte Meter, viele Knoten an einem Adernpaar.",
          "Ein Knoten bedient viele einfache Geräte: ein Sensor, ein Relais oder eine Pumpe braucht keinen eigenen Controller.",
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
      description: "ESP32-Mikrocontroller in Nexus Edge: drahtlose Netzwerkknoten über MQTT - vom Sensor in der hintersten Ecke bis zur KI-Kamera.",
      lead: "ESP32 ist der Mikrocontroller von Espressif mit eingebautem WLAN und Bluetooth. In Nexus Edge bildet er die Netzwerkknoten über MQTT - dort, wo sich ein Kabel nicht lohnt.",
      what: {
        title: "Was es ist",
        paragraphs: [
          "Wie der STM32 ein ganzer Computer auf einem Chip - plus Funk: er verbindet sich mit dem WLAN der Anlage und spricht über das Netzwerk mit der Plattform.",
          "Es gibt Varianten mit Kamera (ESP32-CAM), mit Display, mit Akku - für einen Sensor in der hintersten Ecke, einen Taster, einen kleinen Bildschirm.",
        ],
      },
      role: {
        title: "In Nexus Edge",
        points: [
          "Eigene Firmware: der Knoten verbindet sich mit dem MQTT-Broker der Plattform, seine Geräte werden über ihre Rollen gefunden.",
          "Drahtlos - kein Bus zu verlegen; dasselbe Modell von Knoten und Geräten wie am CAN.",
          "Dieselben Regeln: jeder Wert und jeder Befehl im Protokoll, der Knoten simuliert, solange die Hardware fehlt.",
        ],
      },
      examples: {
        title: "Läuft auf ESP32",
        items: [{ name: "KI-Kamera", text: "Eine experimentelle WLAN-Kamera: ein Taster sendet ein Bild, die kurze Antwort des KI-Analysators kommt auf ihr Display zurück.", slug: "node-ai-camera" }],
      },
    },
    "raspberry-pi": {
      title: "Raspberry Pi oder ein Server",
      description: "Der Rechner, auf dem Nexus Edge läuft: vom Einplatinencomputer Raspberry Pi bis zum Industrieserver - dieselbe Plattform auf beiden.",
      lead: "Die Plattform selbst - das Gateway, die Prozesse, die Datenbank, die Oberfläche, der KI-Assistent - läuft auf einem Rechner vor Ort: vom Raspberry Pi bis zum Industrieserver.",
      what: {
        title: "Ein Raspberry Pi",
        paragraphs: [
          "Ein Raspberry Pi ist ein Einplatinencomputer im Kartenformat: Linux auf einem ARM-Prozessor, für einige Dutzend Euro. Er ist kein Mikrocontroller - auf ihm läuft ein vollständiges Betriebssystem und darauf Nexus Edge.",
          "Genug für ein Haus, einen Aquarienraum oder eine kleine Werkstatt: einige Knoten am Bus, Monate an Verlauf, die Oberfläche auf jedem Handy im lokalen Netz.",
        ],
      },
      role: {
        title: "In Nexus Edge",
        points: [
          "Der ganze Stack in Docker-Containern - dieselben Images auf einem Raspberry Pi und auf einem Server.",
          "Er arbeitet ohne Internet: die Steuerung bleibt vor Ort, externe Dienste (Wetter, Preise, die KI) kommen obendrauf.",
          "Von einem eigenen Knoten überwacht: der Steuerknoten am CAN-Bus startet einen hängenden Rechner neu.",
        ],
      },
      extra: {
        id: "server",
        title: "Oder ein Server",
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
