// The protocols' hub (/protocols/), its practical part (2026-12-29, the user: the page was too poor): one value in every
// protocol's own bytes, the comparison, what to choose, what protects a bus. The bytes - data/protocol-example.ts.
import type { Locale } from "../config";

interface Titled {
  title: string;
  text: string;
}
export interface HubExtra {
  heroAlt: string;
  toc: { example: string; compare: string; choose: string; list: string; secure: string };
  example: {
    eyebrow: string;
    title: string;
    lead: string;
    alt: string;
    /** By the example's order: Modbus RTU, CANopen, MQTT, OPC UA - how to read the bytes. */
    notes: [string, string, string, string];
    result: string;
    resultText: string;
  };
  compare: {
    eyebrow: string;
    title: string;
    lead: string;
    question: string;
    /** Each row: the question, then Modbus RTU, Modbus TCP, CAN / CANopen, MQTT, OPC UA. */
    rows: [string, string, string, string, string, string][];
    note: string;
  };
  choose: { eyebrow: string; title: string; lead: string; more: string; items: (Titled & { take: string })[] };
  secure: { eyebrow: string; title: string; lead: string; items: Titled[]; more: string };
}

const uk: HubExtra = {
  heroAlt: "Шафа Rasbora посередині столу, до неї сходяться всі шини: синя пара RS-485 від лічильника й частотного перетворювача з двигуном, помаранчева шина CAN із двома вузлами й термінаторами на кінцях, зелений Ethernet від PLC та екрана SCADA, хвилі Wi-Fi від вузла з антеною",
  toc: { example: "Одне значення в байтах", compare: "Порівняння", choose: "Що вибрати", list: "Що працює", secure: "Захист" },
  example: {
    eyebrow: "На прикладі",
    title: "21,5 °C чотирма мовами",
    lead: "У кімнаті 21,5 градуса. Ось як про це скаже датчик на кожному з протоколів. Саме значення підсвічено.",
    alt: "Чотири потоки повідомлень різної форми й кольору - сині куби, помаранчеві капсули, зелені кристали, червоні шайби - входять у велике кільце, що світиться; з нього виходить одна лінія однакових бірюзових кульок і розходиться до графіка, екрана й телефона",
    notes: [
      "Відповідь пристрою 17 на функцію 04: два байти даних, 00D7h = 215. Що це температура й що ділити треба на 10, у кадрі не сказано: це є лише в карті регістрів.",
      "Відповідь вузла 17 через SDO: об'єкт 2100h, субіндекс 1, молодший байт іде першим. Назву, тип і доступ описує файл EDS, а одиницю з множником дає документація пристрою.",
      "Повідомлення в топіку. Прочитає і людина, але назви й формат кожен вигадує сам. Щоб усі розуміли однаково, поверх MQTT беруть Sparkplug B.",
      "Змінна сервера: 0B означає тип Double, далі вісім байтів числа. Назву, тип і опис клієнт знаходить на самому сервері, без паперової карти.",
    ],
    result: "Температура: 21,5 °C",
    resultText: "У Rasbora всі чотири стають одним і тим самим пристроєм «Температура». Графік, тривога, процес і ШІ не знають, якою шиною прийшло число. Замінили датчик Modbus на вузол CAN - змінюється адреса в налаштуваннях, а решта працює далі.",
  },
  compare: {
    eyebrow: "Поруч",
    title: "П'ять протоколів в одній таблиці",
    lead: "Те, про що питають до того, як тягнути кабель.",
    question: "Питання",
    rows: [
      ["По чому йде", "RS-485: вита пара й спільний нуль", "Ethernet або Wi-Fi", "Вита пара, 120 Ом на кожному кінці", "Будь-яка мережа TCP/IP", "Ethernet (opc.tcp)"],
      ["Хто починає розмову", "Клієнт питає, пристрій відповідає", "Клієнт питає, пристрій відповідає", "Будь-який вузол; найменший ідентифікатор іде першим", "Хто має новину: публікує, а брокер розносить", "Клієнт: читає або підписується на зміни"],
      ["Скільки пристроїв", "До 32 без повторювача, адреси 1-247", "Скільки витримає мережа", "Близько 30 на лінії, адреси CANopen 1-127", "Скільки витримає брокер", "Скільки сеансів дозволяє сервер"],
      ["Як далеко", "До 1000 м на 9600 біт/с", "Як у вашої мережі", "40 м на 1 Мбіт/с; повільніше - далі", "Як у вашої мережі", "Як у вашої мережі"],
      ["Звідки відомо, що це за число", "З карти регістрів виробника", "З карти регістрів виробника", "Зі словника об'єктів, файл EDS", "З домовленості або зі Sparkplug B", "Із самого сервера"],
      ["Захист у самому протоколі", "Немає", "На порту 502 немає; Modbus Security додає TLS", "Немає", "TLS, ім'я й пароль", "Підпис, шифрування, сертифікати"],
      ["Порт", "-", "502 (з TLS - 802)", "-", "1883 (з TLS - 8883)", "4840"],
    ],
    note: "Довжина й кількість вузлів - зі специфікацій. На об'єкті їх зменшують довгі відгалуження, завади й дешевий кабель. Таблиця описує самі протоколи; що з цього вже вміє Rasbora, сказано нижче.",
  },
  choose: {
    eyebrow: "На практиці",
    title: "Що вибрати",
    lead: "Найчастіше за вас уже вибрав виробник обладнання. Коли вибір є, починайте звідси.",
    more: "Докладніше",
    items: [
      { title: "Лічильник, інвертор, теплова помпа", take: "Modbus", text: "Він є майже в кожному такому пристрої. Два-три прилади поруч - RS-485, у різних кінцях будівлі - Modbus TCP через наявну мережу." },
      { title: "Свої плати, приводи, рухома техніка", take: "CAN / CANopen", text: "Важливе повідомлення не чекає в черзі, а вузол сам каже про зміну. Лінія коротша, зате спокійно живе поруч із двигунами." },
      { title: "Датчик або камера без кабелю", take: "MQTT", text: "Пристрій на Wi-Fi сам виходить на зв'язок, а коли зникає, брокер повідомляє про це всіх. Для контурів, де важлива кожна секунда, краще кабель." },
      { title: "На об'єкті вже є PLC", take: "Modbus TCP", text: "Не чіпайте його програму. PLC і далі тримає контур, а Rasbora читає його стан, записує задані значення й додає історію, план і ШІ." },
      { title: "Дані потрібні вашій SCADA чи MES", take: "OPC UA", text: "Клієнт переглядає об'єкт деревом і сам знаходить потрібні змінні. Якщо SCADA старша й знає лише Modbus, Rasbora відповість їй регістрами." },
      { title: "Багато об'єктів в одному місці", take: "Sparkplug B", text: "Кожен об'єкт сам оголошує, що в нього є, і надсилає лише зміни. Коли зв'язок обривається, це видно одразу." },
    ],
  },
  secure: {
    eyebrow: "Захист",
    title: "Шина не питає пароля",
    lead: "Modbus і CAN створювали для дротів у замкненій шафі. Хто дістався лінії, може писати що завгодно. Тому захист стоїть довкола шини.",
    items: [
      { title: "Окрема мережа для обладнання", text: "Modbus TCP і OPC UA без шифрування не виходять за межі довіреної мережі. Наш сервер OPC UA поки що працює саме так, шифрування каналу в планах." },
      { title: "Запис ззовні вимкнено, доки не дозволите", text: "Сервери Modbus, OPC UA, CANopen і Sparkplug спершу лише віддають значення. Запис вмикають окремо, для вибраних точок." },
      { title: "Чужа команда - як команда людини", text: "Її перевіряють права й блокування, вона лишається в журналі. SCADA не може зробити того, чого не може людина, від імені якої вона працює." },
    ],
    more: "Мережа, доступ і безпека",
  },
};

const en: HubExtra = {
  heroAlt: "The Rasbora cabinet in the middle of a table with every bus coming to it: a blue RS-485 pair from a meter and a drive with its motor, an amber CAN bus with two nodes and a terminator at each end, green Ethernet from a PLC and a SCADA screen, Wi-Fi waves from a node with an antenna",
  toc: { example: "One value in bytes", compare: "Side by side", choose: "What to choose", list: "What works", secure: "Protection" },
  example: {
    eyebrow: "By example",
    title: "21.5 °C in four languages",
    lead: "It is 21.5 degrees in the room. This is how a sensor says so in each protocol. The value itself is highlighted.",
    alt: "Four streams of messages, each of its own shape and colour - blue cubes, amber capsules, green crystals, red pucks - run into a large glowing ring; out of it comes one line of equal teal balls that branches to a chart, a screen and a phone",
    notes: [
      "Device 17 answers function 04: two bytes of data, 00D7h = 215. The frame does not say that it is a temperature or that it has to be divided by 10: only the register map does.",
      "Node 17 answers over SDO: object 2100h, subindex 1, the low byte first. The EDS file gives the name, the type and the access; the unit and the scale are in the device's manual.",
      "A message in a topic. A person can read it too, but everyone makes up their own names and format. Sparkplug B on top of MQTT is what makes them the same for all.",
      "A server's variable: 0B stands for the type Double, then the number's eight bytes. The client finds the name, the type and the description on the server itself, with no paper map.",
    ],
    result: "Temperature: 21.5 °C",
    resultText: "In Rasbora all four become the same device, \"Temperature\". The chart, the alarm, the process and the AI do not know which bus the number came by. Replace the Modbus sensor with a CAN node and the address in the settings changes; the rest keeps working.",
  },
  compare: {
    eyebrow: "Side by side",
    title: "Five protocols in one table",
    lead: "What people ask before they pull the cable.",
    question: "Question",
    rows: [
      ["What it runs on", "RS-485: a twisted pair and a common zero", "Ethernet or Wi-Fi", "A twisted pair, 120 Ω at each end", "Any TCP/IP network", "Ethernet (opc.tcp)"],
      ["Who speaks first", "The client asks, the device answers", "The client asks, the device answers", "Any node; the lowest identifier goes first", "Whoever has news publishes it, the broker delivers", "The client: it reads or subscribes to changes"],
      ["How many devices", "Up to 32 without a repeater, addresses 1-247", "As many as the network takes", "About 30 on a line, CANopen addresses 1-127", "As many as the broker takes", "As many sessions as the server allows"],
      ["How far", "Up to 1000 m at 9600 bit/s", "As far as your network", "40 m at 1 Mbit/s; slower reaches further", "As far as your network", "As far as your network"],
      ["What tells you what the number is", "The maker's register map", "The maker's register map", "The object dictionary, an EDS file", "An agreement, or Sparkplug B", "The server itself"],
      ["Protection in the protocol", "None", "None on port 502; Modbus Security adds TLS", "None", "TLS, a name and a password", "Signing, encryption, certificates"],
      ["Port", "-", "502 (with TLS - 802)", "-", "1883 (with TLS - 8883)", "4840"],
    ],
    note: "The lengths and the node counts are the specifications'. On site, long stubs, noise and cheap cable make them smaller. The table describes the protocols themselves; what Rasbora already does of it is said below.",
  },
  choose: {
    eyebrow: "In practice",
    title: "What to choose",
    lead: "Most often the equipment's maker has already chosen for you. When the choice is yours, start here.",
    more: "Read more",
    items: [
      { title: "A meter, an inverter, a heat pump", take: "Modbus", text: "Nearly every such device has it. Two or three of them side by side - RS-485; at different ends of a building - Modbus TCP over the network you have." },
      { title: "Your own boards, drives, moving machines", take: "CAN / CANopen", text: "An important message does not wait in a queue, and a node speaks up when something changes. The line is shorter, but it lives happily next to motors." },
      { title: "A sensor or a camera with no cable", take: "MQTT", text: "A Wi-Fi device connects by itself, and when it disappears the broker tells everyone. For a loop where every second counts, a cable is better." },
      { title: "The site already has a PLC", take: "Modbus TCP", text: "Leave its program alone. The PLC keeps holding the loop; Rasbora reads its state, writes set points and adds the history, the plan and the AI." },
      { title: "Your SCADA or MES needs the data", take: "OPC UA", text: "The client browses the site as a tree and finds the variables it needs. If the SCADA is older and knows only Modbus, Rasbora answers it with registers." },
      { title: "Many sites in one place", take: "Sparkplug B", text: "Each site announces what it has and sends only the changes. When a link breaks, it shows at once." },
    ],
  },
  secure: {
    eyebrow: "Protection",
    title: "A bus asks for no password",
    lead: "Modbus and CAN were made for wires in a locked cabinet. Whoever reaches the line can write anything. So the protection stands around the bus.",
    items: [
      { title: "A network of its own for the equipment", text: "Modbus TCP and OPC UA without encryption stay inside a trusted network. Our OPC UA server works just this way today; an encrypted channel is planned." },
      { title: "Writes from outside are off until you allow them", text: "The Modbus, OPC UA, CANopen and Sparkplug servers only give values at first. Writing is switched on separately, for chosen points." },
      { title: "A command from outside is a person's command", text: "Rights and interlocks check it, and it stays in the log. A SCADA cannot do what the person it acts for cannot do." },
    ],
    more: "Network, access and security",
  },
};

const de: HubExtra = {
  heroAlt: "Der Rasbora-Schaltschrank in der Mitte eines Tisches, bei ihm laufen alle Busse zusammen: ein blaues RS-485-Paar von einem Zähler und einem Frequenzumrichter mit Motor, ein orangefarbener CAN-Bus mit zwei Knoten und einem Abschluss an jedem Ende, grünes Ethernet von einer SPS und einem SCADA-Bildschirm, WLAN-Wellen von einem Knoten mit Antenne",
  toc: { example: "Ein Wert in Bytes", compare: "Vergleich", choose: "Was wählen", list: "Was läuft", secure: "Schutz" },
  example: {
    eyebrow: "Am Beispiel",
    title: "21,5 °C in vier Sprachen",
    lead: "Im Raum sind es 21,5 Grad. So sagt es ein Sensor in jedem der Protokolle. Der Wert selbst ist hervorgehoben.",
    alt: "Vier Ströme von Nachrichten, jeder mit eigener Form und Farbe - blaue Würfel, orangefarbene Kapseln, grüne Kristalle, rote Scheiben - laufen in einen großen leuchtenden Ring; heraus kommt eine Linie gleicher türkiser Kugeln, die sich zu Diagramm, Bildschirm und Telefon verzweigt",
    notes: [
      "Gerät 17 antwortet auf Funktion 04: zwei Datenbytes, 00D7h = 215. Dass es eine Temperatur ist und man durch 10 teilen muss, steht nicht im Telegramm, sondern nur in der Registertabelle.",
      "Knoten 17 antwortet per SDO: Objekt 2100h, Subindex 1, das niederwertige Byte zuerst. Name, Typ und Zugriff beschreibt die EDS-Datei, Einheit und Faktor stehen im Handbuch des Geräts.",
      "Eine Nachricht in einem Topic. Auch ein Mensch kann sie lesen, aber Namen und Format denkt sich jeder selbst aus. Damit alle dasselbe verstehen, setzt man Sparkplug B auf MQTT.",
      "Eine Variable des Servers: 0B steht für den Typ Double, danach folgen die acht Bytes der Zahl. Name, Typ und Beschreibung findet der Client auf dem Server selbst, ganz ohne Papierliste.",
    ],
    result: "Temperatur: 21,5 °C",
    resultText: "In Rasbora werden alle vier zu ein und demselben Gerät \"Temperatur\". Diagramm, Alarm, Prozess und KI wissen nicht, über welchen Bus die Zahl kam. Ersetzen Sie den Modbus-Sensor durch einen CAN-Knoten, ändert sich nur die Adresse in den Einstellungen, alles andere läuft weiter.",
  },
  compare: {
    eyebrow: "Nebeneinander",
    title: "Fünf Protokolle in einer Tabelle",
    lead: "Was man wissen will, bevor man das Kabel zieht.",
    question: "Frage",
    rows: [
      ["Worüber es läuft", "RS-485: verdrilltes Paar und gemeinsame Masse", "Ethernet oder WLAN", "Verdrilltes Paar, 120 Ω an jedem Ende", "Jedes TCP/IP-Netz", "Ethernet (opc.tcp)"],
      ["Wer zuerst spricht", "Der Client fragt, das Gerät antwortet", "Der Client fragt, das Gerät antwortet", "Jeder Knoten; der kleinste Identifier hat Vorrang", "Wer etwas Neues hat, veröffentlicht es, der Broker verteilt", "Der Client: Er liest oder abonniert Änderungen"],
      ["Wie viele Geräte", "Bis 32 ohne Repeater, Adressen 1-247", "So viele, wie das Netz trägt", "Rund 30 an einer Leitung, CANopen-Adressen 1-127", "So viele, wie der Broker trägt", "So viele Sitzungen, wie der Server zulässt"],
      ["Wie weit", "Bis 1000 m bei 9600 bit/s", "So weit wie Ihr Netz", "40 m bei 1 Mbit/s; langsamer reicht weiter", "So weit wie Ihr Netz", "So weit wie Ihr Netz"],
      ["Woher man weiß, was die Zahl bedeutet", "Aus der Registertabelle des Herstellers", "Aus der Registertabelle des Herstellers", "Aus dem Objektverzeichnis, EDS-Datei", "Aus einer Absprache oder aus Sparkplug B", "Vom Server selbst"],
      ["Schutz im Protokoll", "Keiner", "Auf Port 502 keiner; Modbus Security ergänzt TLS", "Keiner", "TLS, Name und Passwort", "Signatur, Verschlüsselung, Zertifikate"],
      ["Port", "-", "502 (mit TLS - 802)", "-", "1883 (mit TLS - 8883)", "4840"],
    ],
    note: "Längen und Knotenzahlen stammen aus den Spezifikationen. Vor Ort verkleinern lange Stichleitungen, Störungen und billiges Kabel diese Werte. Die Tabelle beschreibt die Protokolle selbst; was Rasbora davon schon kann, steht weiter unten.",
  },
  choose: {
    eyebrow: "In der Praxis",
    title: "Was wählen",
    lead: "Meist hat der Hersteller schon für Sie entschieden. Haben Sie die Wahl, fangen Sie hier an.",
    more: "Mehr dazu",
    items: [
      { title: "Zähler, Wechselrichter, Wärmepumpe", take: "Modbus", text: "Fast jedes dieser Geräte spricht es. Zwei oder drei nebeneinander: RS-485. An verschiedenen Enden des Gebäudes: Modbus TCP über das vorhandene Netz." },
      { title: "Eigene Platinen, Antriebe, mobile Maschinen", take: "CAN / CANopen", text: "Eine wichtige Nachricht wartet nicht in der Schlange, und ein Knoten meldet sich, wenn sich etwas ändert. Die Leitung ist kürzer, verträgt sich dafür gut mit Motoren." },
      { title: "Sensor oder Kamera ohne Kabel", take: "MQTT", text: "Ein WLAN-Gerät meldet sich selbst an, und wenn es verschwindet, sagt der Broker allen Bescheid. Wo jede Sekunde zählt, ist ein Kabel besser." },
      { title: "Vor Ort läuft schon eine SPS", take: "Modbus TCP", text: "Lassen Sie ihr Programm in Ruhe. Die SPS hält weiter den Regelkreis, Rasbora liest ihren Zustand, schreibt Sollwerte und bringt Verlauf, Plan und KI dazu." },
      { title: "Ihr SCADA oder MES braucht die Daten", take: "OPC UA", text: "Der Client durchsucht die Anlage als Baum und findet die nötigen Variablen selbst. Kennt ein älteres SCADA nur Modbus, antwortet Rasbora ihm mit Registern." },
      { title: "Viele Standorte an einem Ort", take: "Sparkplug B", text: "Jeder Standort meldet selbst, was er hat, und sendet nur Änderungen. Reißt die Verbindung ab, sieht man es sofort." },
    ],
  },
  secure: {
    eyebrow: "Schutz",
    title: "Ein Bus fragt nicht nach dem Passwort",
    lead: "Modbus und CAN wurden für Drähte im verschlossenen Schaltschrank gemacht. Wer an die Leitung kommt, kann alles schreiben. Deshalb steht der Schutz rund um den Bus.",
    items: [
      { title: "Ein eigenes Netz für die Anlage", text: "Modbus TCP und OPC UA ohne Verschlüsselung bleiben im vertrauenswürdigen Netz. Genau so arbeitet unser OPC-UA-Server heute; ein verschlüsselter Kanal ist geplant." },
      { title: "Schreiben von außen ist aus, bis Sie es erlauben", text: "Die Server für Modbus, OPC UA, CANopen und Sparkplug geben zunächst nur Werte heraus. Das Schreiben schaltet man getrennt frei, für ausgewählte Punkte." },
      { title: "Ein Befehl von außen gilt wie der eines Menschen", text: "Rechte und Verriegelungen prüfen ihn, und er bleibt im Protokoll. Ein SCADA kann nichts, was der Mensch, für den es handelt, nicht auch darf." },
    ],
    more: "Netzwerk, Zugriff und Sicherheit",
  },
};

const es: HubExtra = {
  heroAlt: "El armario de Rasbora en el centro de una mesa y todos los buses que llegan a él: un par azul RS-485 desde un contador y un variador con su motor, un bus CAN naranja con dos nodos y una terminación en cada extremo, Ethernet verde desde un PLC y una pantalla SCADA, ondas Wi-Fi desde un nodo con antena",
  toc: { example: "Un valor en bytes", compare: "Comparación", choose: "Qué elegir", list: "Qué funciona", secure: "Protección" },
  example: {
    eyebrow: "Con un ejemplo",
    title: "21,5 °C en cuatro idiomas",
    lead: "En la sala hay 21,5 grados. Así lo dice un sensor en cada protocolo. El valor en sí está resaltado.",
    alt: "Cuatro corrientes de mensajes, cada una con su forma y su color - cubos azules, cápsulas naranjas, cristales verdes, discos rojos - entran en un gran anillo luminoso; de él sale una sola línea de bolas turquesa iguales que se reparte entre un gráfico, una pantalla y un teléfono",
    notes: [
      "El equipo 17 responde a la función 04: dos bytes de datos, 00D7h = 215. Que es una temperatura y que hay que dividir entre 10 no lo dice la trama, solo el mapa de registros.",
      "El nodo 17 responde por SDO: objeto 2100h, subíndice 1, primero el byte bajo. El archivo EDS da el nombre, el tipo y el acceso; la unidad y la escala están en el manual del equipo.",
      "Un mensaje en un topic. También lo lee una persona, pero cada cual inventa sus nombres y su formato. Para que todos entiendan lo mismo, encima de MQTT se pone Sparkplug B.",
      "Una variable del servidor: 0B indica el tipo Double y detrás van los ocho bytes del número. El cliente encuentra el nombre, el tipo y la descripción en el propio servidor, sin mapa en papel.",
    ],
    result: "Temperatura: 21,5 °C",
    resultText: "En Rasbora los cuatro se convierten en el mismo dispositivo, \"Temperatura\". El gráfico, la alarma, el proceso y la IA no saben por qué bus llegó el número. Si cambia el sensor Modbus por un nodo CAN, cambia la dirección en los ajustes y lo demás sigue funcionando.",
  },
  compare: {
    eyebrow: "Uno al lado del otro",
    title: "Cinco protocolos en una tabla",
    lead: "Lo que se pregunta antes de tirar el cable.",
    question: "Pregunta",
    rows: [
      ["Por dónde va", "RS-485: par trenzado y cero común", "Ethernet o Wi-Fi", "Par trenzado, 120 Ω en cada extremo", "Cualquier red TCP/IP", "Ethernet (opc.tcp)"],
      ["Quién habla primero", "El cliente pregunta, el equipo responde", "El cliente pregunta, el equipo responde", "Cualquier nodo; pasa antes el identificador más bajo", "Quien tiene una novedad la publica y el broker la reparte", "El cliente: lee o se suscribe a los cambios"],
      ["Cuántos equipos", "Hasta 32 sin repetidor, direcciones 1-247", "Los que admita la red", "Unos 30 por línea, direcciones CANopen 1-127", "Los que admita el broker", "Las sesiones que permita el servidor"],
      ["Hasta dónde", "Hasta 1000 m a 9600 bit/s", "Hasta donde llegue su red", "40 m a 1 Mbit/s; más lento llega más lejos", "Hasta donde llegue su red", "Hasta donde llegue su red"],
      ["Cómo se sabe qué es el número", "Por el mapa de registros del fabricante", "Por el mapa de registros del fabricante", "Por el diccionario de objetos, archivo EDS", "Por un acuerdo o por Sparkplug B", "Lo dice el propio servidor"],
      ["Protección en el protocolo", "Ninguna", "Ninguna en el puerto 502; Modbus Security añade TLS", "Ninguna", "TLS, usuario y contraseña", "Firma, cifrado, certificados"],
      ["Puerto", "-", "502 (con TLS - 802)", "-", "1883 (con TLS - 8883)", "4840"],
    ],
    note: "Las longitudes y el número de nodos son los de las especificaciones. En la instalación los reducen las derivaciones largas, el ruido y el cable barato. La tabla describe los protocolos en sí; qué parte hace ya Rasbora se dice más abajo.",
  },
  choose: {
    eyebrow: "En la práctica",
    title: "Qué elegir",
    lead: "Casi siempre ya eligió por usted el fabricante del equipo. Cuando la elección es suya, empiece por aquí.",
    more: "Más detalles",
    items: [
      { title: "Contador, inversor, bomba de calor", take: "Modbus", text: "Lo tiene casi cualquiera de estos equipos. Dos o tres juntos: RS-485. En extremos distintos del edificio: Modbus TCP por la red que ya hay." },
      { title: "Placas propias, accionamientos, máquinas móviles", take: "CAN / CANopen", text: "Un mensaje importante no hace cola, y el nodo avisa por sí mismo cuando algo cambia. La línea es más corta, pero convive bien con los motores." },
      { title: "Sensor o cámara sin cable", take: "MQTT", text: "Un equipo Wi-Fi se conecta solo y, cuando desaparece, el broker avisa a todos. En un lazo donde cuenta cada segundo es mejor un cable." },
      { title: "Ya hay un PLC", take: "Modbus TCP", text: "No toque su programa. El PLC sigue llevando el lazo; Rasbora lee su estado, escribe consignas y añade el historial, el plan y la IA." },
      { title: "Su SCADA o MES necesita los datos", take: "OPC UA", text: "El cliente recorre la instalación como un árbol y encuentra las variables que necesita. Si el SCADA es antiguo y solo conoce Modbus, Rasbora le responde con registros." },
      { title: "Muchas instalaciones en un solo lugar", take: "Sparkplug B", text: "Cada instalación anuncia lo que tiene y envía solo los cambios. Si se corta el enlace, se ve al momento." },
    ],
  },
  secure: {
    eyebrow: "Protección",
    title: "Un bus no pide contraseña",
    lead: "Modbus y CAN se hicieron para cables dentro de un armario cerrado. Quien llega a la línea puede escribir cualquier cosa. Por eso la protección está alrededor del bus.",
    items: [
      { title: "Una red propia para los equipos", text: "Modbus TCP y OPC UA sin cifrar no salen de una red de confianza. Así funciona hoy nuestro servidor OPC UA; el canal cifrado está previsto." },
      { title: "Escribir desde fuera está desactivado hasta que lo permita", text: "Los servidores Modbus, OPC UA, CANopen y Sparkplug al principio solo entregan valores. La escritura se activa aparte, para los puntos elegidos." },
      { title: "Una orden externa es como la de una persona", text: "La comprueban los permisos y los enclavamientos, y queda en el registro. Un SCADA no puede hacer lo que no puede la persona en cuyo nombre actúa." },
    ],
    more: "Red, acceso y seguridad",
  },
};

const BY_LOCALE: Record<Locale, HubExtra> = { uk, en, de, es };
export const hubExtra = (locale: Locale): HubExtra => BY_LOCALE[locale] ?? en;
