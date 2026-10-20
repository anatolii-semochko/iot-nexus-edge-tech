// The product pages' copy per language - a draft from the platform's real
// features (AGENTS.md section 6); the final content comes with stage E.
// One shape for every language: a missing key is a type error.
import type { Locale } from "./config";

const en = {
  meta: {
    tagline: "Open edge automation platform",
    description:
      "Nexus Edge - an open, edge-first automation platform: devices on real buses, orchestrated processes, live dashboards, simulation and an AI assistant with an MCP server.",
  },
  nav: { platform: "Platform", solutions: "Solutions", library: "Library", docs: "Docs", demo: "Live demo", language: "Language" },
  cta: { demo: "Open the live demo", docs: "Read the docs", library: "Browse the library", more: "Learn more" },
  home: {
    eyebrow: "Devices / nodes / processes / AI",
    title: "The open platform for systems you can touch",
    lead: "From one sensor to a building: real buses, control logic, history and an assistant that understands the whole installation.",
    flowEyebrow: "How it fits together",
    flowTitle: "From the wire to the decision",
    flow: [
      { tag: "01 / Device", title: "One value, one contract", text: "A sensor or an actuator - physical on a bus or virtual in a simulation." },
      { tag: "02 / Node", title: "A controller on the bus", text: "STM32 or ESP32 boards on CAN or MQTT, their devices found by role." },
      { tag: "03 / Process", title: "Control logic that ticks", text: "Schedules, safety rules, warnings and commands - with an audit of every change." },
      { tag: "04 / People and AI", title: "Dashboards and an assistant", text: "Live panels for the operator; an agent that analyses and proposes, MCP for your own agents." },
    ],
    aiEyebrow: "AI assistant",
    aiTitle: "An engineer that has read everything",
    aiLead:
      "It knows the states, the warnings, months of history and the documentation of every package. It proposes; you accept or reject. Scheduled checks raise a warning with the report attached.",
    aiPoints: ["OpenAI, Anthropic or a local model; keys encrypted", "Off / confirm / auto per kind of change", "The same tools as an MCP server"],
    libraryEyebrow: "Library",
    libraryTitle: "Packages you can start from",
    demoTitle: "See a real installation running",
    demoLead: "Aquariums today; green energy and heating demos next. Read-only, reset every night.",
  },
  platform: {
    title: "Platform",
    lead: "One runtime from the sensor to the decision.",
    items: [
      { title: "Real buses through EdgeX", text: "CAN and MQTT nodes; devices registered while the system runs." },
      { title: "Simulation first", text: "Every device can run virtual; a node switches between simulated and physical without a restart." },
      { title: "DNP packages", text: "Devices, nodes and processes as packages with firmware, profiles, docs and control logic." },
      { title: "History and WEM", text: "Time series with hourly and daily aggregates; warnings, errors and messages with their full trail." },
      { title: "AI assistant and MCP", text: "An agent per installation with access levels; the same tools for any MCP client." },
      { title: "Edge-first", text: "One docker compose stack on a server or a Raspberry Pi; no cloud account required." },
    ],
  },
  solutions: {
    title: "Solutions",
    lead: "Systems built on Nexus Edge.",
    live: "Live",
    next: "Demo in progress",
    aquarium: { title: "Aquarium automation", text: "Multi-channel daylight programs, CO2 by pH, dosing, water quality, maintenance - from a bare tank to a full planted setup." },
    energy: { title: "Green energy", text: "Solar, wind and storage with a daily strategy that follows tariffs and the weather forecast." },
    heating: { title: "Heat pump heating", text: "A heat pump with a buffer tank, room schedules, hot water and cheap-hour storage of heat and cold." },
  },
  library: {
    title: "Library",
    lead: "The public catalog of Nexus Edge packages - device, node and process types with their documentation.",
    kinds: { all: "All", node: "Nodes", device: "Devices", process: "Processes" },
    supports: "Works with",
    roles: "Devices by role",
    back: "All packages",
    source: "Source",
  },
  demo: {
    title: "Live demo",
    lead: "A real Nexus Edge with simulated hardware. Look around freely: it is read-only and reset every night.",
    points: ["No sign-up: you are signed in as a demo viewer", "Every panel, chart and log is live", "Changes are not saved"],
  },
  footer: { tagline: "Open edge automation. Made in Ukraine.", product: "Product", developers: "Developers" },
};

export type UiStrings = typeof en;

const es: UiStrings = {
  meta: {
    tagline: "Plataforma abierta de automatización en el edge",
    description:
      "Nexus Edge - una plataforma de automatización abierta y edge-first: dispositivos en buses reales, procesos orquestados, paneles en vivo, simulación y un asistente de IA con servidor MCP.",
  },
  nav: { platform: "Plataforma", solutions: "Soluciones", library: "Biblioteca", docs: "Documentación", demo: "Demo en vivo", language: "Idioma" },
  cta: { demo: "Abrir la demo en vivo", docs: "Leer la documentación", library: "Explorar la biblioteca", more: "Más información" },
  home: {
    eyebrow: "Dispositivos / nodos / procesos / IA",
    title: "La plataforma abierta para sistemas que se pueden tocar",
    lead: "De un sensor a un edificio: buses reales, lógica de control, historial y un asistente que entiende toda la instalación.",
    flowEyebrow: "Cómo encaja todo",
    flowTitle: "Del cable a la decisión",
    flow: [
      { tag: "01 / Dispositivo", title: "Un valor, un contrato", text: "Un sensor o un actuador: físico en un bus o virtual en una simulación." },
      { tag: "02 / Nodo", title: "Un controlador en el bus", text: "Placas STM32 o ESP32 en CAN o MQTT, con sus dispositivos encontrados por rol." },
      { tag: "03 / Proceso", title: "Lógica de control que late", text: "Horarios, reglas de seguridad, avisos y comandos, con auditoría de cada cambio." },
      { tag: "04 / Personas e IA", title: "Paneles y un asistente", text: "Paneles en vivo para el operador; un agente que analiza y propone, MCP para tus propios agentes." },
    ],
    aiEyebrow: "Asistente de IA",
    aiTitle: "Un ingeniero que lo ha leído todo",
    aiLead:
      "Conoce los estados, los avisos, meses de historial y la documentación de cada paquete. Propone; tú aceptas o rechazas. Las revisiones programadas generan un aviso con el informe adjunto.",
    aiPoints: ["OpenAI, Anthropic o un modelo local; claves cifradas", "Desactivado / confirmar / automático por tipo de cambio", "Las mismas herramientas como servidor MCP"],
    libraryEyebrow: "Biblioteca",
    libraryTitle: "Paquetes para empezar",
    demoTitle: "Mira una instalación real en marcha",
    demoLead: "Acuarios hoy; demos de energía verde y calefacción a continuación. Solo lectura, se restablece cada noche.",
  },
  platform: {
    title: "Plataforma",
    lead: "Un solo runtime del sensor a la decisión.",
    items: [
      { title: "Buses reales a través de EdgeX", text: "Nodos CAN y MQTT; dispositivos registrados con el sistema en marcha." },
      { title: "Simulación primero", text: "Cada dispositivo puede funcionar virtual; un nodo cambia entre simulado y físico sin reiniciar." },
      { title: "Paquetes DNP", text: "Dispositivos, nodos y procesos como paquetes con firmware, perfiles, documentación y lógica de control." },
      { title: "Historial y WEM", text: "Series temporales con agregados por hora y por día; avisos, errores y mensajes con todo su rastro." },
      { title: "Asistente de IA y MCP", text: "Un agente por instalación con niveles de acceso; las mismas herramientas para cualquier cliente MCP." },
      { title: "Edge-first", text: "Una pila docker compose en un servidor o una Raspberry Pi; sin cuenta en la nube." },
    ],
  },
  solutions: {
    title: "Soluciones",
    lead: "Sistemas construidos sobre Nexus Edge.",
    live: "En vivo",
    next: "Demo en preparación",
    aquarium: { title: "Automatización de acuarios", text: "Programas de luz multicanal, CO2 según pH, dosificación, calidad del agua, mantenimiento: de un tanque vacío a un plantado completo." },
    energy: { title: "Energía verde", text: "Solar, eólica y almacenamiento con una estrategia diaria que sigue las tarifas y el pronóstico del tiempo." },
    heating: { title: "Calefacción con bomba de calor", text: "Una bomba de calor con depósito de inercia, horarios por estancia, agua caliente y almacenamiento en horas baratas." },
  },
  library: {
    title: "Biblioteca",
    lead: "El catálogo público de paquetes de Nexus Edge: tipos de dispositivo, nodo y proceso con su documentación.",
    kinds: { all: "Todo", node: "Nodos", device: "Dispositivos", process: "Procesos" },
    supports: "Funciona con",
    roles: "Dispositivos por rol",
    back: "Todos los paquetes",
    source: "Código",
  },
  demo: {
    title: "Demo en vivo",
    lead: "Un Nexus Edge real con hardware simulado. Explora libremente: es de solo lectura y se restablece cada noche.",
    points: ["Sin registro: entras como espectador de la demo", "Cada panel, gráfico y registro está en vivo", "Los cambios no se guardan"],
  },
  footer: { tagline: "Automatización abierta en el edge. Hecho en Ucrania.", product: "Producto", developers: "Desarrolladores" },
};

const de: UiStrings = {
  meta: {
    tagline: "Offene Edge-Automatisierungsplattform",
    description:
      "Nexus Edge - eine offene, Edge-first Automatisierungsplattform: Geräte an echten Bussen, orchestrierte Prozesse, Live-Dashboards, Simulation und ein KI-Assistent mit MCP-Server.",
  },
  nav: { platform: "Plattform", solutions: "Lösungen", library: "Bibliothek", docs: "Dokumentation", demo: "Live-Demo", language: "Sprache" },
  cta: { demo: "Live-Demo öffnen", docs: "Dokumentation lesen", library: "Bibliothek ansehen", more: "Mehr erfahren" },
  home: {
    eyebrow: "Geräte / Knoten / Prozesse / KI",
    title: "Die offene Plattform für Systeme zum Anfassen",
    lead: "Vom einzelnen Sensor bis zum Gebäude: echte Busse, Steuerlogik, Historie und ein Assistent, der die ganze Anlage versteht.",
    flowEyebrow: "Wie alles zusammenpasst",
    flowTitle: "Vom Kabel zur Entscheidung",
    flow: [
      { tag: "01 / Gerät", title: "Ein Wert, ein Vertrag", text: "Ein Sensor oder Aktor - physisch an einem Bus oder virtuell in einer Simulation." },
      { tag: "02 / Knoten", title: "Ein Controller am Bus", text: "STM32- oder ESP32-Boards an CAN oder MQTT, ihre Geräte nach Rolle gefunden." },
      { tag: "03 / Prozess", title: "Steuerlogik im Takt", text: "Zeitpläne, Sicherheitsregeln, Warnungen und Befehle - jede Änderung protokolliert." },
      { tag: "04 / Menschen und KI", title: "Dashboards und ein Assistent", text: "Live-Panels für den Betreiber; ein Agent, der analysiert und vorschlägt, MCP für eigene Agenten." },
    ],
    aiEyebrow: "KI-Assistent",
    aiTitle: "Ein Ingenieur, der alles gelesen hat",
    aiLead:
      "Er kennt Zustände, Warnungen, Monate an Historie und die Dokumentation jedes Pakets. Er schlägt vor; Sie nehmen an oder lehnen ab. Geplante Prüfungen melden eine Warnung mit dem Bericht im Anhang.",
    aiPoints: ["OpenAI, Anthropic oder ein lokales Modell; Schlüssel verschlüsselt", "Aus / bestätigen / automatisch je Änderungsart", "Dieselben Werkzeuge als MCP-Server"],
    libraryEyebrow: "Bibliothek",
    libraryTitle: "Pakete für den Start",
    demoTitle: "Eine echte Anlage im Betrieb erleben",
    demoLead: "Heute Aquarien; als Nächstes Demos für grüne Energie und Heizung. Nur lesend, jede Nacht zurückgesetzt.",
  },
  platform: {
    title: "Plattform",
    lead: "Eine Laufzeit vom Sensor bis zur Entscheidung.",
    items: [
      { title: "Echte Busse über EdgeX", text: "CAN- und MQTT-Knoten; Geräte werden im laufenden Betrieb registriert." },
      { title: "Simulation zuerst", text: "Jedes Gerät kann virtuell laufen; ein Knoten wechselt ohne Neustart zwischen simuliert und physisch." },
      { title: "DNP-Pakete", text: "Geräte, Knoten und Prozesse als Pakete mit Firmware, Profilen, Dokumentation und Steuerlogik." },
      { title: "Historie und WEM", text: "Zeitreihen mit stündlichen und täglichen Aggregaten; Warnungen, Fehler und Meldungen mit voller Spur." },
      { title: "KI-Assistent und MCP", text: "Ein Agent pro Anlage mit Zugriffsstufen; dieselben Werkzeuge für jeden MCP-Client." },
      { title: "Edge-first", text: "Ein docker-compose-Stack auf einem Server oder Raspberry Pi; kein Cloud-Konto nötig." },
    ],
  },
  solutions: {
    title: "Lösungen",
    lead: "Systeme auf Basis von Nexus Edge.",
    live: "Live",
    next: "Demo in Arbeit",
    aquarium: { title: "Aquarium-Automatisierung", text: "Mehrkanalige Lichtprogramme, CO2 nach pH, Dosierung, Wasserqualität, Wartung - vom leeren Becken bis zum voll bepflanzten Aquarium." },
    energy: { title: "Grüne Energie", text: "Solar, Wind und Speicher mit einer Tagesstrategie, die Tarifen und der Wettervorhersage folgt." },
    heating: { title: "Wärmepumpenheizung", text: "Eine Wärmepumpe mit Pufferspeicher, Raumzeitplänen, Warmwasser und Speicherung in günstigen Stunden." },
  },
  library: {
    title: "Bibliothek",
    lead: "Der öffentliche Katalog der Nexus-Edge-Pakete - Geräte-, Knoten- und Prozesstypen mit ihrer Dokumentation.",
    kinds: { all: "Alle", node: "Knoten", device: "Geräte", process: "Prozesse" },
    supports: "Funktioniert mit",
    roles: "Geräte nach Rolle",
    back: "Alle Pakete",
    source: "Quellcode",
  },
  demo: {
    title: "Live-Demo",
    lead: "Ein echtes Nexus Edge mit simulierter Hardware. Schauen Sie sich frei um: nur lesend und jede Nacht zurückgesetzt.",
    points: ["Ohne Registrierung: Sie sind als Demo-Betrachter angemeldet", "Jedes Panel, Diagramm und Protokoll ist live", "Änderungen werden nicht gespeichert"],
  },
  footer: { tagline: "Offene Edge-Automatisierung. Made in Ukraine.", product: "Produkt", developers: "Entwickler" },
};

const uk: UiStrings = {
  meta: {
    tagline: "Відкрита платформа автоматизації на edge",
    description:
      "Nexus Edge - відкрита edge-first платформа автоматизації: пристрої на реальних шинах, оркестровані процеси, живі панелі, симуляція та ШІ-асистент із MCP-сервером.",
  },
  nav: { platform: "Платформа", solutions: "Рішення", library: "Бібліотека", docs: "Документація", demo: "Живе демо", language: "Мова" },
  cta: { demo: "Відкрити живе демо", docs: "Читати документацію", library: "Переглянути бібліотеку", more: "Детальніше" },
  home: {
    eyebrow: "Пристрої / ноди / процеси / ШІ",
    title: "Відкрита платформа для систем, які можна торкнутися",
    lead: "Від одного датчика до будівлі: реальні шини, логіка керування, історія та асистент, що розуміє всю інсталяцію.",
    flowEyebrow: "Як це поєднується",
    flowTitle: "Від дроту до рішення",
    flow: [
      { tag: "01 / Пристрій", title: "Одне значення, один контракт", text: "Датчик або виконавчий пристрій - фізичний на шині чи віртуальний у симуляції." },
      { tag: "02 / Нода", title: "Контролер на шині", text: "Плати STM32 або ESP32 на CAN чи MQTT, їхні пристрої - за ролями." },
      { tag: "03 / Процес", title: "Логіка керування, що працює щотіку", text: "Розклади, правила безпеки, попередження й команди - з аудитом кожної зміни." },
      { tag: "04 / Люди і ШІ", title: "Панелі й асистент", text: "Живі панелі для оператора; агент, що аналізує й пропонує, MCP для ваших агентів." },
    ],
    aiEyebrow: "ШІ-асистент",
    aiTitle: "Інженер, який прочитав усе",
    aiLead:
      "Він знає стани, попередження, місяці історії та документацію кожного пакета. Він пропонує - ви приймаєте чи відхиляєте. Заплановані перевірки створюють попередження з прикріпленим звітом.",
    aiPoints: ["OpenAI, Anthropic або локальна модель; ключі зашифровані", "Вимкнено / підтвердження / авто для кожного виду змін", "Ті самі інструменти як MCP-сервер"],
    libraryEyebrow: "Бібліотека",
    libraryTitle: "Пакети, з яких можна почати",
    demoTitle: "Подивіться на реальну інсталяцію в роботі",
    demoLead: "Сьогодні - акваріуми; далі - демо зеленої енергетики й опалення. Лише перегляд, скидання щоночі.",
  },
  platform: {
    title: "Платформа",
    lead: "Одне середовище виконання - від датчика до рішення.",
    items: [
      { title: "Реальні шини через EdgeX", text: "Ноди на CAN і MQTT; пристрої реєструються під час роботи системи." },
      { title: "Спершу симуляція", text: "Будь-який пристрій може працювати віртуально; нода перемикається між симуляцією та залізом без перезапуску." },
      { title: "Пакети DNP", text: "Пристрої, ноди й процеси як пакети з прошивкою, профілями, документацією та логікою керування." },
      { title: "Історія і WEM", text: "Часові ряди з погодинними й добовими агрегатами; попередження, помилки й повідомлення з повним слідом." },
      { title: "ШІ-асистент і MCP", text: "Агент для кожної інсталяції з рівнями доступу; ті самі інструменти для будь-якого MCP-клієнта." },
      { title: "Edge-first", text: "Один стек docker compose на сервері чи Raspberry Pi; хмарний акаунт не потрібен." },
    ],
  },
  solutions: {
    title: "Рішення",
    lead: "Системи на базі Nexus Edge.",
    live: "Наживо",
    next: "Демо готується",
    aquarium: { title: "Автоматизація акваріума", text: "Багатоканальні світлові програми, CO2 за pH, дозування, якість води, обслуговування - від порожнього акваріума до повного травника." },
    energy: { title: "Зелена енергетика", text: "Сонце, вітер і накопичення зі стратегією на добу за тарифами та прогнозом погоди." },
    heating: { title: "Опалення тепловою помпою", text: "Теплова помпа з баком-акумулятором, розклади приміщень, гаряча вода й накопичення тепла в дешеві години." },
  },
  library: {
    title: "Бібліотека",
    lead: "Публічний каталог пакетів Nexus Edge - типи пристроїв, нод і процесів з документацією.",
    kinds: { all: "Усе", node: "Ноди", device: "Пристрої", process: "Процеси" },
    supports: "Працює з",
    roles: "Пристрої за ролями",
    back: "Усі пакети",
    source: "Код",
  },
  demo: {
    title: "Живе демо",
    lead: "Справжній Nexus Edge із симульованим обладнанням. Дивіться вільно: лише перегляд, скидання щоночі.",
    points: ["Без реєстрації: ви увійшли як глядач демо", "Кожна панель, графік і журнал - наживо", "Зміни не зберігаються"],
  },
  footer: { tagline: "Відкрита edge-автоматизація. Зроблено в Україні.", product: "Продукт", developers: "Розробникам" },
};

const STRINGS: Record<Locale, UiStrings> = { en, es, de, uk };

export const t = (locale: Locale): UiStrings => STRINGS[locale];
