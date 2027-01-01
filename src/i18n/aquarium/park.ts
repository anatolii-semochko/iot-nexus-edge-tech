// The aquarium park (2026-12-31) - every aquarium a person looks after on one screen: the block on the aquariums' page
// (#park), and with the makers' words (`makers`) on the equipment makers' page and in its PDF. English is the source.
import type { Locale } from "../config";

interface ParkText {
  eyebrow: string;
  title: string;
  lead: string;
  cards: { title: string; text: string }[];
}
export interface ParkContent extends ParkText {
  makers: ParkText;
  alt: string;
  picAlt: string;
  caption: string;
  demo: string;
  guide: string;
  link: string;
}

const en: ParkContent = {
  eyebrow: "More than one aquarium",
  title: "All your aquariums on one screen",
  lead: "At home, at school, in a shop, at your customers' - near and far. You see at once which one needs you and what to do there first.",
  cards: [
    { title: "What to do first", text: "One list for all of them, the most urgent at the top: a filter to clean, a bottle to refill, a value moving away from its target." },
    { title: "Open and set up", text: "One click takes you from the list to an aquarium's own dashboard, settings and history. A remote one opens in the same forms." },
    { title: "Works without the link", text: "Each aquarium runs on its own. If the internet is gone, you see its last state, and your change waits and is made when it answers." },
    { title: "Everyone sees their own", text: "An owner sees their aquarium, a technician the ones they look after. Whoever takes a problem is shown to the others." },
  ],
  makers: {
    eyebrow: "For your service and your customers",
    title: "Every installation you look after, on one screen",
    lead: "A maker, a shop or a service firm sees the customers' aquariums in one place and knows before the visit what to take along.",
    cards: [
      { title: "Service before the call", text: "Bottles, cylinders, cartridges and probes show the days they have left. You plan the trip instead of reacting to a complaint." },
      { title: "Remote setup", text: "A setting is changed from your office in the same form as on site. If someone there has changed it meanwhile, theirs is kept." },
      { title: "No open ports", text: "The aquarium's system calls yours over HTTPS with its own key. Nothing has to be opened in the customer's network." },
      { title: "Your controller too", text: "A controller of any make can report its values, works and problems: the format is open and documented." },
    ],
  },
  alt: "The aquarium park: the aquariums with their pictures and values, grouped by state, and a list of what to do first",
  picAlt: "Three aquariums in different places, each with its own cabinet; all report to one big screen beside the person who looks after them",
  caption: "The park in the demo. The places are from old books, the values are simulated.",
  demo: "Open the park in the demo",
  guide: "How the park works",
  link: "The report's format",
};

const uk: ParkContent = {
  eyebrow: "Коли акваріум не один",
  title: "Усі ваші акваріуми на одному екрані",
  lead: "Удома, у школі, у магазині, у клієнтів - поруч і далеко. Ви одразу бачите, який потребує вас і що там зробити насамперед.",
  cards: [
    { title: "Що зробити насамперед", text: "Один список для всіх, найтерміновіше вгорі: почистити фільтр, долити добриво, глянути на показник, що відходить від цілі." },
    { title: "Відкрити й налаштувати", text: "Один клік - і зі списку ви в самому акваріумі: його панель, налаштування, історія. Віддалений відкривається в тих самих формах." },
    { title: "Працює і без зв'язку", text: "Кожен акваріум керує собою сам. Зник інтернет - ви бачите останній стан, а ваша зміна почекає і виконається, щойно він відповість." },
    { title: "Кожен бачить своє", text: "Власник - свій акваріум, технік - ті, які доглядає. Хто взявся за проблему, видно всім іншим." },
  ],
  makers: {
    eyebrow: "Для вашого сервісу й ваших клієнтів",
    title: "Усі встановлення, які ви обслуговуєте, на одному екрані",
    lead: "Виробник, магазин чи сервісна фірма бачать акваріуми клієнтів в одному місці й ще до виїзду знають, що взяти з собою.",
    cards: [
      { title: "Сервіс раніше за дзвінок", text: "Добрива, балони, картриджі й датчики показують, на скільки днів їх ще вистачить. Ви плануєте виїзд, а не реагуєте на скаргу." },
      { title: "Налаштування здалеку", text: "Параметр змінюють з вашого офісу в тій самій формі, що й на місці. Якщо тим часом його змінили там, лишається їхня зміна." },
      { title: "Без відкритих портів", text: "Система акваріума сама звертається до вашої через HTTPS зі своїм ключем. У мережі клієнта нічого відкривати не треба." },
      { title: "І ваш контролер теж", text: "Контролер будь-якої марки може передавати свої показники, роботи й проблеми: формат відкритий і описаний." },
    ],
  },
  alt: "Парк акваріумів: акваріуми з картинками й показниками, згруповані за станом, і список того, що зробити насамперед",
  picAlt: "Три акваріуми в різних місцях, кожен зі своєю шафою; усі надсилають дані на один великий екран біля людини, яка їх доглядає",
  caption: "Парк у демо. Місця - зі старих книжок, показники симульовані.",
  demo: "Відкрити парк у демо",
  guide: "Як працює парк",
  link: "Формат звіту",
};

const de: ParkContent = {
  eyebrow: "Mehr als ein Aquarium",
  title: "Alle Ihre Aquarien auf einem Bildschirm",
  lead: "Zu Hause, in der Schule, im Laden, bei Ihren Kunden - nah und fern. Sie sehen sofort, welches Sie braucht und was dort zuerst zu tun ist.",
  cards: [
    { title: "Was zuerst zu tun ist", text: "Eine Liste für alle, das Dringendste oben: einen Filter reinigen, eine Flasche nachfüllen, nach einem Wert sehen, der sich vom Ziel entfernt." },
    { title: "Öffnen und einstellen", text: "Ein Klick führt aus der Liste zum Aquarium selbst: Dashboard, Einstellungen, Verlauf. Ein entferntes öffnet sich in denselben Formularen." },
    { title: "Läuft auch ohne Verbindung", text: "Jedes Aquarium steuert sich selbst. Fällt das Internet aus, sehen Sie den letzten Zustand; Ihre Änderung wartet und wird ausgeführt, sobald es antwortet." },
    { title: "Jeder sieht seins", text: "Der Besitzer sein Aquarium, die Technikerin die, um die sie sich kümmert. Wer eine Störung übernommen hat, sehen alle anderen." },
  ],
  makers: {
    eyebrow: "Für Ihren Service und Ihre Kunden",
    title: "Alle Anlagen, die Sie betreuen, auf einem Bildschirm",
    lead: "Hersteller, Händler oder Servicebetrieb sehen die Aquarien der Kunden an einem Ort und wissen schon vor der Fahrt, was sie mitnehmen müssen.",
    cards: [
      { title: "Service vor dem Anruf", text: "Flaschen, CO2-Zylinder, Kartuschen und Sonden zeigen, wie viele Tage sie noch reichen. Sie planen die Fahrt, statt auf eine Beschwerde zu reagieren." },
      { title: "Einstellen aus der Ferne", text: "Eine Einstellung ändern Sie vom Büro aus im selben Formular wie vor Ort. Hat dort inzwischen jemand etwas geändert, bleibt dessen Änderung." },
      { title: "Keine offenen Ports", text: "Das System des Aquariums ruft Ihres über HTTPS mit eigenem Schlüssel. Im Netz des Kunden muss nichts geöffnet werden." },
      { title: "Auch Ihr Controller", text: "Ein Controller jeder Marke kann Werte, Arbeiten und Störungen melden: Das Format ist offen und beschrieben." },
    ],
  },
  alt: "Der Aquarienpark: Aquarien mit Bildern und Werten, nach Zustand gruppiert, und eine Liste dessen, was zuerst zu tun ist",
  picAlt: "Drei Aquarien an verschiedenen Orten, jedes mit eigenem Schaltschrank; alle melden an einen großen Bildschirm neben der Person, die sie betreut",
  caption: "Der Park in der Demo. Die Orte stammen aus alten Büchern, die Werte sind simuliert.",
  demo: "Den Park in der Demo öffnen",
  guide: "So funktioniert der Park",
  link: "Das Format der Meldung",
};

const es: ParkContent = {
  eyebrow: "Más de un acuario",
  title: "Todos sus acuarios en una pantalla",
  lead: "En casa, en la escuela, en la tienda, en casa de sus clientes: cerca y lejos. Usted ve al momento cuál le necesita y qué hacer allí primero.",
  cards: [
    { title: "Qué hacer primero", text: "Una lista para todos, con lo más urgente arriba: limpiar un filtro, rellenar una botella, mirar un valor que se aleja de su objetivo." },
    { title: "Abrir y ajustar", text: "Un clic lleva de la lista al propio acuario: su panel, sus ajustes, su historial. Uno remoto se abre en los mismos formularios." },
    { title: "Funciona sin conexión", text: "Cada acuario se controla solo. Si se va internet, usted ve su último estado, y su cambio espera y se hace en cuanto responda." },
    { title: "Cada uno ve lo suyo", text: "El dueño, su acuario; el técnico, los que cuida. Quien asume un problema queda a la vista de los demás." },
  ],
  makers: {
    eyebrow: "Para su servicio y sus clientes",
    title: "Todas las instalaciones que atiende, en una pantalla",
    lead: "Un fabricante, una tienda o una empresa de servicio ven los acuarios de sus clientes en un solo lugar y saben antes de la visita qué llevar.",
    cards: [
      { title: "Servicio antes de la llamada", text: "Botellas, bombonas, cartuchos y sondas muestran los días que les quedan. Usted planifica el viaje en vez de responder a una queja." },
      { title: "Ajustes a distancia", text: "Un ajuste se cambia desde su oficina en el mismo formulario que en el lugar. Si entretanto alguien lo cambió allí, se conserva el suyo." },
      { title: "Sin puertos abiertos", text: "El sistema del acuario llama al suyo por HTTPS con su propia clave. No hay que abrir nada en la red del cliente." },
      { title: "También su controlador", text: "Un controlador de cualquier marca puede enviar sus valores, trabajos y problemas: el formato es abierto y está documentado." },
    ],
  },
  alt: "El parque de acuarios: acuarios con sus imágenes y valores, agrupados por estado, y una lista de qué hacer primero",
  picAlt: "Tres acuarios en lugares distintos, cada uno con su armario; todos envían sus datos a una pantalla grande junto a la persona que los cuida",
  caption: "El parque en la demo. Los lugares salen de libros antiguos y los valores son simulados.",
  demo: "Abrir el parque en la demo",
  guide: "Cómo funciona el parque",
  link: "El formato del informe",
};

const ALL: Record<Locale, ParkContent> = { en, uk, de, es };
export const parkText = (locale: Locale): ParkContent => ALL[locale];
