// The large pictures' descriptions (alt) on the site's pages (2026-12-13: Bing flagged them as missing alt - they
// carry content, unlike the thumbnails in cards with a title beside them, which keep alt=""). uk / de / es written
// as originals. Keys: the picture's file name (the islands, the cost and slow-process scenes) or "zone-<key>" for
// the metal shop's zones.
import type { Locale } from "./config";

type Alts = Record<string, string>;

const EN: Alts = {
  heating: "A 3D island half in winter, half in summer: a heat pump and a hot-water tank beside a house",
  flows: "A 3D island: a power line, a wind turbine, a solar panel, batteries and a tank round a house, the energy flowing between them",
  "factory-island": "A 3D island with a metal shop: chemical drums, crates, a forklift and a compressor at the workshop",
  aquariums: "A 3D island with a planted tank, its filters, CO2 cylinders and a camera on a stand",
  bus: "A 3D island with three aquariums and their nodes joined by one bus to a controller",
  autonomy: "A 3D island with a planted tank and its supplies for a year: filters, fertilizer bottles, CO2",
  "zone-line": "The anodizing line in 3D: a row of baths under the hoist on its gantry, the drying oven at its end, control panels at both sides",
  "zone-chem": "The chemistry and wastewater zone in 3D: chemical containers, treatment tanks, a filter press and a sludge bin",
  "zone-machining": "The machining zone in 3D: two CNC machines with status lamps and a workbench with tools and parts in front of them",
  "zone-ovenQc": "Quality control and packing in 3D: a rack of racks from the oven, the inspection desk, an operator and boxes of finished parts",
  "zone-utilities": "The shop utilities in 3D: a compressor, a chiller, the water treatment columns and a control panel",
  before: "A 3D business park: an office building and a workshop, the owner looking at a large electricity bill",
  after: "The same business park with solar panels, wind turbines and batteries, the owner smiling",
  controls: "The business park in 3D with its consumers and batteries highlighted, an engineer beside them",
  doubt: "A businessman in 3D, thinking, his hand at his chin",
  hub: "The business park in 3D with the owner and an engineer, its units joined into one system",
  week: "A week in 3D: seven columns of stored energy with suns and clouds above them",
  drone: "A 3D farm: a drone over the field and a greenhouse beside it",
  farm: "A 3D farm: a farmer scratching his head between the field and the greenhouse",
  tank: "An aquarium in 3D and its owner, puzzled",
  timeline: "A plant growing pot by pot, watched by a camera on a tripod",
};

const UK: Alts = {
  heating: "3D-острів наполовину взимку, наполовину влітку: тепловий насос і бак гарячої води біля будинку",
  flows: "3D-острів: лінія електропередачі, вітряк, сонячна панель, батареї й бак довкола будинку, енергія тече між ними",
  "factory-island": "3D-острів із металообробним цехом: бочки з хімією, ящики, навантажувач і компресор",
  aquariums: "3D-острів із травником, його фільтрами, балонами CO2 і камерою на штативі",
  bus: "3D-острів із трьома акваріумами, чиї вузли з'єднані однією шиною з контролером",
  autonomy: "3D-острів із травником і його запасами на рік: фільтри, пляшки добрив, CO2",
  "zone-line": "Лінія анодування в 3D: ряд ванн під підйомником на порталі, сушильна піч наприкінці лінії, панелі керування з обох боків",
  "zone-chem": "Зона хімії та стоків у 3D: контейнери з хімією, баки очищення, фільтр-прес і контейнер для шламу",
  "zone-machining": "Зона механообробки в 3D: два верстати ЧПК із сигнальними лампами і верстак з інструментом і деталями перед ними",
  "zone-ovenQc": "Контроль і пакування в 3D: стелаж підвісок із печі, стіл контролю, оператор і ящики готових деталей",
  "zone-utilities": "Інженерні системи цеху в 3D: компресор, чилер, колони водопідготовки й панель керування",
  before: "3D-бізнес-парк: офісна будівля й цех, власник дивиться на великий рахунок за електрику",
  after: "Той самий бізнес-парк із сонячними панелями, вітряками й батареями, власник усміхається",
  controls: "Бізнес-парк у 3D з підсвіченими споживачами й батареями, поруч інженер",
  doubt: "Бізнесмен у 3D розмірковує, рука біля підборіддя",
  hub: "Бізнес-парк у 3D із власником та інженером, його установки з'єднані в одну систему",
  week: "Тиждень у 3D: сім стовпчиків накопиченої енергії, над ними сонце й хмари",
  drone: "3D-ферма: дрон над полем, поруч теплиця",
  farm: "3D-ферма: фермер чухає потилицю між полем і теплицею",
  tank: "Акваріум у 3D і його власник, що не розуміє, що сталося",
  timeline: "Рослина росте від горщика до горщика, за нею стежить камера на штативі",
};

const DE: Alts = {
  heating: "Eine 3D-Insel halb im Winter, halb im Sommer: eine Wärmepumpe und ein Warmwasserspeicher neben einem Haus",
  flows: "Eine 3D-Insel: eine Stromleitung, ein Windrad, ein Solarmodul, Batterien und ein Speicher rund um ein Haus, die Energie fließt zwischen ihnen",
  "factory-island": "Eine 3D-Insel mit einer Metallwerkstatt: Chemiefässer, Kisten, ein Gabelstapler und ein Kompressor",
  aquariums: "Eine 3D-Insel mit einem Pflanzenaquarium, seinen Filtern, CO2-Flaschen und einer Kamera auf einem Stativ",
  bus: "Eine 3D-Insel mit drei Aquarien, deren Knoten über einen Bus mit einer Steuerung verbunden sind",
  autonomy: "Eine 3D-Insel mit einem Pflanzenaquarium und seinen Vorräten für ein Jahr: Filter, Düngerflaschen, CO2",
  "zone-line": "Die Eloxallinie in 3D: eine Reihe Bäder unter dem Hubwerk auf seinem Portal, der Trockenofen am Ende der Linie, Bedienfelder an beiden Seiten",
  "zone-chem": "Der Bereich Chemie und Abwasser in 3D: Chemiebehälter, Behandlungstanks, eine Filterpresse und ein Schlammbehälter",
  "zone-machining": "Der Bereich Zerspanung in 3D: zwei CNC-Maschinen mit Signalleuchten und davor eine Werkbank mit Werkzeug und Teilen",
  "zone-ovenQc": "Prüfung und Verpackung in 3D: ein Regal mit Gestellen aus dem Ofen, der Prüftisch, ein Bediener und Kisten mit fertigen Teilen",
  "zone-utilities": "Die Haustechnik der Werkstatt in 3D: ein Kompressor, ein Kühler, die Wasseraufbereitung und ein Bedienfeld",
  before: "Ein Gewerbepark in 3D: ein Bürogebäude und eine Werkstatt, der Eigentümer blickt auf eine hohe Stromrechnung",
  after: "Derselbe Gewerbepark mit Solarmodulen, Windrädern und Batterien, der Eigentümer lächelt",
  controls: "Der Gewerbepark in 3D mit hervorgehobenen Verbrauchern und Batterien, daneben ein Techniker",
  doubt: "Ein Geschäftsmann in 3D denkt nach, die Hand am Kinn",
  hub: "Der Gewerbepark in 3D mit Eigentümer und Techniker, seine Anlagen zu einem System verbunden",
  week: "Eine Woche in 3D: sieben Säulen gespeicherter Energie, darüber Sonne und Wolken",
  drone: "Ein Bauernhof in 3D: eine Drohne über dem Feld, daneben ein Gewächshaus",
  farm: "Ein Bauernhof in 3D: ein Landwirt kratzt sich am Kopf zwischen Feld und Gewächshaus",
  tank: "Ein Aquarium in 3D und sein ratloser Besitzer",
  timeline: "Eine Pflanze wächst von Topf zu Topf, eine Kamera auf einem Stativ beobachtet sie",
};

const ES: Alts = {
  heating: "Una isla en 3D mitad en invierno y mitad en verano: una bomba de calor y un depósito de agua caliente junto a una casa",
  flows: "Una isla en 3D: una línea eléctrica, un aerogenerador, un panel solar, baterías y un depósito alrededor de una casa, con la energía fluyendo entre ellos",
  "factory-island": "Una isla en 3D con un taller metalúrgico: bidones de química, cajas, una carretilla elevadora y un compresor",
  aquariums: "Una isla en 3D con un acuario plantado, sus filtros, botellas de CO2 y una cámara sobre un soporte",
  bus: "Una isla en 3D con tres acuarios cuyos nodos se unen por un solo bus a un controlador",
  autonomy: "Una isla en 3D con un acuario plantado y sus reservas para un año: filtros, botellas de abono, CO2",
  "zone-line": "La línea de anodizado en 3D: una fila de baños bajo el polipasto en su pórtico, el horno de secado al final de la línea, paneles de control a ambos lados",
  "zone-chem": "La zona de química y aguas residuales en 3D: contenedores de química, tanques de tratamiento, un filtro prensa y un contenedor de lodos",
  "zone-machining": "La zona de mecanizado en 3D: dos máquinas CNC con balizas de estado y, delante, un banco de trabajo con herramientas y piezas",
  "zone-ovenQc": "Control de calidad y embalaje en 3D: una estantería de bastidores del horno, la mesa de inspección, un operario y cajas de piezas terminadas",
  "zone-utilities": "Los servicios del taller en 3D: un compresor, una enfriadora, las columnas de tratamiento de agua y un panel de control",
  before: "Un parque empresarial en 3D: un edificio de oficinas y un taller, el propietario mira una factura eléctrica elevada",
  after: "El mismo parque empresarial con paneles solares, aerogeneradores y baterías, el propietario sonríe",
  controls: "El parque empresarial en 3D con sus consumos y baterías resaltados, un técnico al lado",
  doubt: "Un empresario en 3D pensativo, con la mano en la barbilla",
  hub: "El parque empresarial en 3D con el propietario y un técnico, sus equipos unidos en un solo sistema",
  week: "Una semana en 3D: siete columnas de energía almacenada con soles y nubes encima",
  drone: "Una granja en 3D: un dron sobre el campo y un invernadero al lado",
  farm: "Una granja en 3D: un agricultor se rasca la cabeza entre el campo y el invernadero",
  tank: "Un acuario en 3D y su dueño, desconcertado",
  timeline: "Una planta crece de maceta en maceta, vigilada por una cámara sobre un trípode",
};

const BY_LOCALE: Partial<Record<Locale, Alts>> = { en: EN, uk: UK, de: DE, es: ES };
/** The picture's description in this language (English when missing; "" for an unknown key - decorative). */
export const picAlt = (locale: Locale, key: string | undefined): string =>
  key ? (BY_LOCALE[locale]?.[key] ?? EN[key] ?? "") : "";
