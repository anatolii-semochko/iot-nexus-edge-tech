// The page titles for the search (2026-12-30): the pages whose own name is a word or two ("Platform", "OPC UA") say here what is on
// them. The name itself stays in the menu, the breadcrumbs and the headings. The order of the languages - uk, en, de, es.
import type { Locale } from "./config";

const ORDER: Locale[] = ["uk", "en", "de", "es"];
const TITLES: Record<string, [uk: string, en: string, de: string, es: string]> = {
  "/platform/": ["Платформа: шість шарів від датчика до рішення", "The platform: six layers from sensor to decision", "Plattform: vom Sensor bis zur Entscheidung", "Plataforma: seis capas, del sensor a la decisión"],
  "/capabilities/": ["Можливості: шини, надійність, пакети, масштаб", "Capabilities: buses, reliability, packages, scale", "Funktionen: Busse, Zuverlässigkeit, Pakete", "Capacidades: buses, fiabilidad, paquetes, escala"],
  "/integrations/": ["Інтеграції та ШІ: погода, ціни, SCADA, MCP", "Integrations and AI: weather, prices, SCADA, MCP", "Integrationen und KI: Wetter, Preise, SCADA, MCP", "Integraciones e IA: tiempo, precios, SCADA, MCP"],
  "/why/": ["Чому Rasbora: історія, вимоги й рішення", "Why Rasbora: the story, the needs, the decisions", "Warum Rasbora: Geschichte, Anforderungen, Lösungen", "Por qué Rasbora: historia, requisitos y decisiones"],
  "/demo/": ["Живе демо: енергетика, цех, акваріуми, опалення", "Live demo: energy, a metal shop, aquariums, heating", "Live-Demo: Energie, Werkstatt, Aquarien, Heizung", "Demo en vivo: energía, taller, acuarios, calefacción"],
  "/library/": ["Бібліотека: пакети пристроїв, вузлів і процесів", "Library: packages of devices, nodes and processes", "Bibliothek: Pakete für Geräte, Knoten, Prozesse", "Biblioteca: paquetes de equipos, nodos y procesos"],
  "/architectures/": ["Архітектури: автономний об'єкт, SCADA, PLC, шлюз", "Architectures: standalone site, SCADA, PLC, gateway", "Architekturen: autarke Anlage, SCADA, SPS, Gateway", "Arquitecturas: autónoma, SCADA, PLC y pasarela"],
  "/architectures/standalone/": ["Автономний об'єкт: автоматизація без інтернету", "A standalone site: automation without the internet", "Autarke Anlage: Automatisierung ohne Internet", "Instalación autónoma: automatización sin internet"],
  "/architectures/controller/": ["Центр керування: усі шини й PLC в одній системі", "Control centre: every bus and PLC in one system", "Leitzentrale: alle Busse und SPS in einem System", "Centro de control: buses y PLC en un solo sistema"],
  "/architectures/supervised/": ["Під SCADA чи MES: OPC UA, Modbus TCP, Sparkplug B", "Under SCADA or MES: OPC UA, Modbus TCP, Sparkplug B", "Unter SCADA oder MES: OPC UA, Modbus TCP, Sparkplug", "Bajo SCADA o MES: OPC UA, Modbus TCP, Sparkplug B"],
  "/architectures/gateway/": ["Шлюз протоколів: з Modbus і CAN в OPC UA та MQTT", "Protocol gateway: from Modbus and CAN to OPC UA, MQTT", "Protokoll-Gateway: von Modbus und CAN zu OPC UA, MQTT", "Pasarela de protocolos: de Modbus y CAN a OPC UA"],
  "/architectures/multisite/": ["Кілька об'єктів: спільний брокер і одна SCADA", "Several sites: a shared broker and one SCADA", "Mehrere Anlagen: ein Broker und ein SCADA", "Varias instalaciones: un broker y un SCADA"],
  "/architectures/reliability/": ["Надійність: що працює, коли сервер зупинився", "Reliability: what works when the server stops", "Zuverlässigkeit: was läuft, wenn der Server steht", "Fiabilidad: qué funciona si el servidor se para"],
  "/architectures/network-security/": ["Мережа і безпека: зони, порти, права, доступ", "Network and security: zones, ports, rights, access", "Netzwerk und Sicherheit: Zonen, Ports, Rechte", "Red y seguridad: zonas, puertos, permisos, acceso"],
  "/protocols/": ["Шини й протоколи: Modbus, CAN, MQTT, OPC UA", "Buses and protocols: Modbus, CAN, MQTT, OPC UA", "Busse und Protokolle: Modbus, CAN, MQTT, OPC UA", "Buses y protocolos: Modbus, CAN, MQTT, OPC UA"],
  "/protocols/modbus/": ["Modbus RTU і TCP: регістри, RS-485, помилки", "Modbus RTU and TCP: registers, RS-485, mistakes", "Modbus RTU und TCP: Register, RS-485, Fehler", "Modbus RTU y TCP: registros, RS-485 y errores"],
  "/protocols/can/": ["CAN і CANopen: кадр, підключення, обладнання", "CAN and CANopen: frame, wiring, equipment", "CAN und CANopen: Frame, Verdrahtung, Geräte", "CAN y CANopen: trama, cableado y equipos"],
  "/protocols/mqtt/": ["MQTT і Sparkplug B: топіки, QoS, обладнання", "MQTT and Sparkplug B: topics, QoS, equipment", "MQTT und Sparkplug B: Topics, QoS, Geräte", "MQTT y Sparkplug B: topics, QoS y equipos"],
  "/protocols/opcua/": ["OPC UA: адресний простір, безпека, PLC і SCADA", "OPC UA: address space, security, PLC and SCADA", "OPC UA: Adressraum, Sicherheit, SPS und SCADA", "OPC UA: espacio de direcciones, seguridad y PLC"],
  "/hardware/": ["Обладнання: STM32, ESP32 і Raspberry Pi", "Hardware: STM32, ESP32 and Raspberry Pi", "Hardware: STM32, ESP32 und Raspberry Pi", "Hardware: STM32, ESP32 y Raspberry Pi"],
  "/hardware/stm32/": ["Вузли STM32: датчики й керування по CAN", "STM32 nodes: sensors and control over CAN", "STM32-Knoten: Sensoren und Steuerung über CAN", "Nodos STM32: sensores y control por CAN"],
  "/hardware/esp32/": ["Вузли ESP32: датчики й керування по Wi-Fi", "ESP32 nodes: sensors and control over Wi-Fi", "ESP32-Knoten: Sensoren und Steuerung über WLAN", "Nodos ESP32: sensores y control por Wi-Fi"],
  "/solutions/aquarium/co2/": ["CO2 в акваріумі: керування за pH і захист риб", "CO2 in the aquarium: pH control and safe fish", "CO2 im Aquarium: Steuerung nach pH und Fischschutz", "CO2 en el acuario: control por pH y protección"],
  "/solutions/aquarium/light/": ["Світло акваріума: Wh на добу, спектр, канали", "Aquarium light: Wh per day, spectrum, channels", "Aquariumlicht: Wh pro Tag, Spektrum, Kanäle", "Luz del acuario: Wh al día, espectro, canales"],
  "/solutions/aquarium/heating/": ["Нагрів акваріума: термостат і захист", "Aquarium heating: the thermostat and protection", "Aquarienheizung: Thermostat und Schutz", "Calefacción del acuario: termostato y protección"],
  "/solutions/aquarium/fertilizers/": ["Добрива для акваріума: автоматичне дозування", "Aquarium fertilizers: automatic dosing", "Aquariendünger: automatische Dosierung", "Abonos del acuario: dosificación automática"],
  "/solutions/aquarium/circulation/": ["Циркуляція в акваріумі: помпа, потік, захист", "Aquarium circulation: pump, flow, protection", "Umwälzung im Aquarium: Pumpe, Durchfluss, Schutz", "Circulación del acuario: bomba, caudal, protección"],
  "/solutions/aquarium/filtration/": ["Фільтрація акваріума: фільтри й засмічення", "Aquarium filtration: filters and clogging", "Aquarienfilterung: Filter und Verstopfung", "Filtración del acuario: filtros y obstrucción"],
  "/solutions/aquarium/water-change/": ["Підміна води в акваріумі: щодня й автоматично", "Aquarium water change: daily and automatic", "Wasserwechsel im Aquarium: täglich und automatisch", "Cambio de agua del acuario: diario y automático"],
};

export const seoTitle = (locale: Locale, path: string): string | undefined => TITLES[path]?.[ORDER.indexOf(locale)];
/** All of them in a language - for scripts/check-lang.mjs. */
export const seoTitles = (locale: Locale) => Object.values(TITLES).map((x) => x[ORDER.indexOf(locale)]);
