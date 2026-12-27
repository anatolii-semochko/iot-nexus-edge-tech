// The way on from the article "Wh a day: the light as a dose" (/solutions/aquarium/light-dose/, 2026-12-27, the user:
// it described the problem and led nowhere) - how the system does it, in the software and in the hardware, and where
// to start. Written in Ukrainian first.
// The links stand in components/LightDoseWays.astro, by position.
import type { Locale } from "../config";

interface Way {
  title: string;
  text: string;
  more: string;
}
export interface DoseContent {
  jump: string;
  demo: string;
  title: string;
  lead: string;
  softTitle: string;
  soft: Way[];
  hardTitle: string;
  hardLead: string;
  hard: Way[];
  startTitle: string;
  start: Way[];
}

const uk: DoseContent = {
  jump: "Як це реалізовано",
  demo: "Подивитися в демо",
  title: "Як це реалізовано в Nexus Edge",
  lead: "Власник задає одне число - Wh на добу. Програма розкладає його на потужність кожного каналу в кожну хвилину, а вузол світла тримає цю потужність на світлодіодах.",
  softTitle: "У програмі",
  soft: [
    { title: "Одне число на добу", text: "Дозу задають один раз. Змініть криву, спектр чи сезон - доза лишиться тією самою.", more: "Ціль: Wh на добу" },
    { title: "Спектр", text: "Частка кожного каналу у світлі. Для кожного спектра видно, скільки енергії він здатен дати за добу.", more: "Профілі спектра" },
    { title: "Форма дня", text: "Плавний схід, полудень, вечір. Скільки світла забирають схили, система рахує сама й повертає його в добу.", more: "Криві доби" },
    { title: "Сезони", text: "Довгий літній день, короткий зимовий. Змінюється форма дня, а не доза.", more: "Тиждень, місяць, рік" },
    { title: "Сієста", text: "Перерва посеред дня проти водоростей. Добова доза зберігається.", more: "День із перервою" },
    { title: "Добрива разом зі світлом", text: "Більше світла - рослини швидше забирають живлення. Дози добрив задають так само: числом на добу.", more: "Добрива" },
  ],
  hardTitle: "У залізі",
  hardLead: "Число в програмі нічого не варте, якщо світлодіоди дають іншу потужність. Тому вузол вимірює кожен канал.",
  hard: [
    { title: "Вузол світла", text: "Вісім каналів, у кожного свій драйвер і свій датчик потужності. Вузол тримає задані вати, хоч якими були б світлодіоди. Зібрано прототип.", more: "Обладнання і підключення" },
    { title: "Перевірка кожного каналу", text: "Виміряні вати порівнюються із заданими. Якщо лінійка світлодіодів вийшла з ладу, система повідомить.", more: "Захист" },
    { title: "Який світильник підійде", text: "Будь-який LED із незалежними каналами й запасом потужності. Калібрувати канали не треба, досить знати максимум кожного.", more: "Світильник і його канали" },
  ],
  startTitle: "З чого почати",
  start: [
    { title: "Маєте акваріум", text: "Покроковий посібник: від каналів світильника до Wh на добу.", more: "Налаштувати світло" },
    { title: "Випускаєте світильники", text: "Та сама функція у вашому продукті: добова доза замість відсотків.", more: "Рішення для виробників" },
    { title: "Хочете спершу подивитися", text: "Акваріум у живому демо: скільки світла він отримує за добу і яка потужність зараз. Без реєстрації.", more: "Відкрити демо" },
  ],
};

const en: DoseContent = {
  jump: "How it is done",
  demo: "See it in the demo",
  title: "How Nexus Edge does it",
  lead: "The owner sets one number: Wh per day. The software spreads it over every channel and every minute, and the light node holds that power on the LEDs.",
  softTitle: "In the software",
  soft: [
    { title: "One number a day", text: "The dose is set once. Change the curve, the spectrum or the season, and the dose stays the same.", more: "The target: Wh per day" },
    { title: "The spectrum", text: "Each channel's share of the light. For every spectrum you see how much energy it can give in a day.", more: "Spectrum profiles" },
    { title: "The shape of the day", text: "A smooth sunrise, noon, evening. The system works out how much light the slopes take away and returns it to the day.", more: "Day curves" },
    { title: "The seasons", text: "A long summer day, a short winter one. The shape of the day changes, the dose does not.", more: "A week, a month, a year" },
    { title: "The siesta", text: "A midday break against algae. The daily dose is kept.", more: "A day with a break" },
    { title: "Fertilizers along with the light", text: "With more light, plants take up nutrients faster. Fertilizer doses are set the same way: a number per day.", more: "Fertilizers" },
  ],
  hardTitle: "In the hardware",
  hardLead: "A number in the software is worth nothing if the LEDs give a different power. So the node measures every channel.",
  hard: [
    { title: "The light node", text: "Eight channels, each with its own driver and its own power sensor. The node holds the set watts whatever the LEDs are. A prototype is built.", more: "Equipment and connection" },
    { title: "A check of every channel", text: "The measured watts are compared with the set ones. If an LED string fails, the system says so.", more: "Protection" },
    { title: "Which fixture fits", text: "Any LED fixture with independent channels and power to spare. The channels need no calibration, it is enough to know the maximum of each.", more: "The fixture and its channels" },
  ],
  startTitle: "Where to start",
  start: [
    { title: "You have an aquarium", text: "A step-by-step guide: from the fixture's channels to Wh per day.", more: "Set up the light" },
    { title: "You make light fixtures", text: "The same feature in your product: a daily dose instead of percent.", more: "Solutions for makers" },
    { title: "You want to look first", text: "An aquarium in the live demo: how much light it gets in a day and what the power is now. No sign-up.", more: "Open the demo" },
  ],
};

const de: DoseContent = {
  jump: "So ist es umgesetzt",
  demo: "In der Demo ansehen",
  title: "So setzt Nexus Edge es um",
  lead: "Der Besitzer gibt eine Zahl vor: Wh pro Tag. Die Software verteilt sie auf jeden Kanal und jede Minute, und der Lichtknoten hält diese Leistung an den LEDs.",
  softTitle: "In der Software",
  soft: [
    { title: "Eine Zahl pro Tag", text: "Die Dosis stellt man einmal ein. Ändern Sie Kurve, Spektrum oder Jahreszeit - die Dosis bleibt gleich.", more: "Das Ziel: Wh pro Tag" },
    { title: "Das Spektrum", text: "Der Anteil jedes Kanals am Licht. Für jedes Spektrum sieht man, wie viel Energie es am Tag liefern kann.", more: "Spektrumprofile" },
    { title: "Die Form des Tages", text: "Sanfter Sonnenaufgang, Mittag, Abend. Wie viel Licht die Flanken kosten, rechnet das System selbst aus und gibt es dem Tag zurück.", more: "Tageskurven" },
    { title: "Die Jahreszeiten", text: "Ein langer Sommertag, ein kurzer Wintertag. Es ändert sich die Form des Tages, nicht die Dosis.", more: "Woche, Monat, Jahr" },
    { title: "Die Siesta", text: "Eine Pause am Mittag gegen Algen. Die Tagesdosis bleibt erhalten.", more: "Ein Tag mit Pause" },
    { title: "Dünger passend zum Licht", text: "Bei mehr Licht nehmen Pflanzen Nährstoffe schneller auf. Düngergaben stellt man genauso ein: als Zahl pro Tag.", more: "Dünger" },
  ],
  hardTitle: "In der Hardware",
  hardLead: "Eine Zahl in der Software ist nichts wert, wenn die LEDs eine andere Leistung liefern. Deshalb misst der Knoten jeden Kanal.",
  hard: [
    { title: "Der Lichtknoten", text: "Acht Kanäle, jeder mit eigenem Treiber und eigenem Leistungssensor. Der Knoten hält die vorgegebenen Watt, egal welche LEDs daran hängen. Ein Prototyp ist gebaut.", more: "Geräte und Anschluss" },
    { title: "Jeder Kanal wird geprüft", text: "Die gemessenen Watt werden mit den vorgegebenen verglichen. Fällt ein LED-Strang aus, meldet es das System.", more: "Schutz" },
    { title: "Welche Leuchte passt", text: "Jede LED-Leuchte mit unabhängigen Kanälen und Leistungsreserve. Kalibrieren muss man die Kanäle nicht, es genügt, das Maximum von jedem zu kennen.", more: "Die Leuchte und ihre Kanäle" },
  ],
  startTitle: "Womit anfangen",
  start: [
    { title: "Sie haben ein Aquarium", text: "Eine Anleitung Schritt für Schritt: von den Kanälen der Leuchte bis zu Wh pro Tag.", more: "Licht einstellen" },
    { title: "Sie bauen Leuchten", text: "Dieselbe Funktion in Ihrem Produkt: eine Tagesdosis statt Prozent.", more: "Lösungen für Hersteller" },
    { title: "Sie möchten erst schauen", text: "Ein Aquarium in der Live-Demo: wie viel Licht es am Tag bekommt und wie hoch die Leistung gerade ist. Ohne Anmeldung.", more: "Demo öffnen" },
  ],
};

const es: DoseContent = {
  jump: "Cómo se hace",
  demo: "Verlo en la demo",
  title: "Cómo lo hace Nexus Edge",
  lead: "El dueño fija un solo número: Wh al día. El software lo reparte entre todos los canales y todos los minutos, y el nodo de luz mantiene esa potencia en los LED.",
  softTitle: "En el software",
  soft: [
    { title: "Un número al día", text: "La dosis se fija una vez. Cambie la curva, el espectro o la estación: la dosis sigue igual.", more: "El objetivo: Wh al día" },
    { title: "El espectro", text: "La parte de cada canal en la luz. De cada espectro se ve cuánta energía puede dar en un día.", more: "Perfiles de espectro" },
    { title: "La forma del día", text: "Amanecer suave, mediodía, tarde. El sistema calcula cuánta luz quitan las rampas y se la devuelve al día.", more: "Curvas del día" },
    { title: "Las estaciones", text: "Un día largo de verano, uno corto de invierno. Cambia la forma del día, no la dosis.", more: "Semana, mes, año" },
    { title: "La siesta", text: "Una pausa a mediodía contra las algas. La dosis diaria se conserva.", more: "Un día con pausa" },
    { title: "Los abonos, al ritmo de la luz", text: "Con más luz, las plantas consumen antes los nutrientes. Las dosis de abono se fijan igual: con un número al día.", more: "Abonos" },
  ],
  hardTitle: "En el hardware",
  hardLead: "Un número en el software no vale nada si los LED dan otra potencia. Por eso el nodo mide cada canal.",
  hard: [
    { title: "El nodo de luz", text: "Ocho canales, cada uno con su driver y su sensor de potencia. El nodo mantiene los vatios fijados con cualquier LED. Hay un prototipo montado.", more: "Equipo y conexión" },
    { title: "Cada canal, comprobado", text: "Los vatios medidos se comparan con los fijados. Si falla una tira de LED, el sistema avisa.", more: "Protección" },
    { title: "Qué luminaria sirve", text: "Cualquier LED con canales independientes y potencia de sobra. No hay que calibrar los canales; basta con saber el máximo de cada uno.", more: "La luminaria y sus canales" },
  ],
  startTitle: "Por dónde empezar",
  start: [
    { title: "Tiene un acuario", text: "Una guía paso a paso: de los canales de la luminaria a los Wh al día.", more: "Ajustar la luz" },
    { title: "Fabrica luminarias", text: "La misma función en su producto: una dosis diaria en lugar de porcentajes.", more: "Soluciones para fabricantes" },
    { title: "Prefiere mirar primero", text: "Un acuario en la demo en vivo: cuánta luz recibe al día y qué potencia tiene ahora. Sin registro.", more: "Abrir la demo" },
  ],
};

const PAGES: Record<Locale, DoseContent> = { en, uk, de, es };
export const lightDose = (locale: Locale): DoseContent => PAGES[locale];
