// The protocol pages' 3D pictures (2027-01-02), one place for the four languages: "hero" - beside the title, a section's
// id - beside its text, "rasbora" - across the "In Rasbora" block. The files - src/assets/pictures/protocols/<pic>.webp,
// the scenes - images/dashboard/PICTURES.md (`proto-<page>-*`).
import type { ProtocolPageKey } from "./types";

type Alt = Record<"en" | "uk" | "de" | "es", string>;

export const PROTOCOL_PICS: Record<ProtocolPageKey, Record<string, { pic: string; alt: Alt }>> = {
  modbus: {
    hero: { pic: "proto-modbus-hero", alt: {
      en: "The Rasbora cabinet asks a meter and gets its answer; a drive and one more meter wait on the same line",
      uk: "Шафа Rasbora питає лічильник і отримує відповідь; на тій самій лінії чекають частотник і ще один лічильник",
      de: "Der Rasbora-Schrank fragt einen Zähler und bekommt die Antwort; an derselben Leitung warten ein Frequenzumrichter und ein weiterer Zähler",
      es: "El armario de Rasbora pregunta a un contador y recibe la respuesta; en la misma línea esperan un variador y otro contador" } },
    model: { pic: "proto-modbus-tables", alt: {
      en: "Four boxes: two with single bits, two with numbers; a pencil marks those you may write to, a lock - those you only read",
      uk: "Чотири скриньки: дві з окремими бітами, дві з числами; олівець - можна писати, замок - лише читати",
      de: "Vier Kästen: zwei mit einzelnen Bits, zwei mit Zahlen; der Stift heißt schreiben erlaubt, das Schloss nur lesen",
      es: "Cuatro cajas: dos con bits sueltos y dos con números; el lápiz indica que se puede escribir y el candado, solo leer" } },
    rs485: { pic: "proto-modbus-line", alt: {
      en: "On the left the devices are wired as a star - wrong; on the right as one line with a terminator at each end - right",
      uk: "Ліворуч пристрої з'єднано зіркою - так не можна; праворуч однією лінією з термінатором на кожному кінці - правильно",
      de: "Links sind die Geräte als Stern verdrahtet, das ist falsch; rechts als eine Linie mit Abschluss an jedem Ende, das ist richtig",
      es: "A la izquierda, los equipos en estrella: mal; a la derecha, en una línea con un terminador en cada extremo: bien" } },
    mistakes: { pic: "proto-modbus-swap", alt: {
      en: "The same two halves of a number: swapped, they send the gauge off its scale; in the right order the gauge shows the true power",
      uk: "Ті самі дві половинки числа: переставлені зашкалюють прилад, у правильному порядку показують справжню потужність",
      de: "Dieselben zwei Hälften einer Zahl: vertauscht treiben sie die Anzeige in den Anschlag, richtig geordnet zeigt sie die wahre Leistung",
      es: "Las mismas dos mitades de un número: cambiadas, disparan el indicador; en su orden, muestra la potencia real" } },
  },
  mqtt: {
    hero: { pic: "proto-mqtt-hero", alt: {
      en: "A sensor sends one message to the broker, and the broker hands it to a screen, a phone and a cabinet",
      uk: "Датчик надсилає одне повідомлення брокеру, а той передає його екрану, телефону й шафі",
      de: "Ein Sensor schickt eine Nachricht an den Broker, und der gibt sie an Bildschirm, Telefon und Schrank weiter",
      es: "Un sensor envía un mensaje al broker y este lo entrega a una pantalla, un teléfono y un armario" } },
    model: { pic: "proto-mqtt-will", alt: {
      en: "A device's cable is cut; the broker sends out the letter it left, and the screen shows an alarm",
      uk: "Кабель пристрою обірвано; брокер надсилає лист, який той лишив, і на екрані з'являється тривога",
      de: "Das Kabel eines Geräts ist gerissen; der Broker verschickt den hinterlegten Brief, und der Bildschirm meldet Alarm",
      es: "El cable de un equipo está cortado; el broker envía la carta que dejó y la pantalla muestra una alarma" } },
    sparkplug: { pic: "proto-mqtt-birth", alt: {
      en: "A node sends a card with the list of its values, and the SCADA builds its screen from it",
      uk: "Вузол надсилає картку з переліком своїх значень, і SCADA сама будує за нею екран",
      de: "Ein Knoten schickt eine Karte mit der Liste seiner Werte, und SCADA baut daraus den Bildschirm",
      es: "Un nodo envía una ficha con la lista de sus valores y el SCADA crea con ella su pantalla" } },
    practice: { pic: "proto-mqtt-retain", alt: {
      en: "A calendar with the days crossed off: an old letter kept by the broker reaches the pump and starts it",
      uk: "Календар із закресленими днями: старий лист, який зберіг брокер, доходить до помпи й вмикає її",
      de: "Ein Kalender mit durchgestrichenen Tagen: Ein alter Brief, den der Broker aufbewahrt hat, erreicht die Pumpe und startet sie",
      es: "Un calendario con días tachados: una carta antigua guardada por el broker llega a la bomba y la pone en marcha" } },
  },
  opcua: {
    hero: { pic: "proto-opcua-hero", alt: {
      en: "An oven and a meter appear as a tree of folders and values, and a screen leafs through it",
      uk: "Піч і лічильник показано деревом папок і значень, яке гортає екран",
      de: "Ofen und Zähler erscheinen als Baum aus Ordnern und Werten, den ein Bildschirm durchblättert",
      es: "Un horno y un contador aparecen como un árbol de carpetas y valores que una pantalla va hojeando" } },
    services: { pic: "proto-opcua-subscribe", alt: {
      en: "On the left the screen asks over and over; on the right one message comes - when the value has changed",
      uk: "Ліворуч екран питає раз за разом; праворуч приходить одне повідомлення - коли значення змінилося",
      de: "Links fragt der Bildschirm immer wieder; rechts kommt eine Nachricht - wenn sich der Wert geändert hat",
      es: "A la izquierda, la pantalla pregunta una y otra vez; a la derecha llega un solo mensaje, cuando el valor ha cambiado" } },
    security: { pic: "proto-opcua-secure", alt: {
      en: "An open letter, a letter with a seal, and a locked safe",
      uk: "Відкритий лист, лист із печаткою і замкнений сейф",
      de: "Ein offener Brief, ein Brief mit Siegel und ein verschlossener Tresor",
      es: "Una carta abierta, una carta con sello y una caja fuerte cerrada" } },
    plc: { pic: "proto-opcua-plc", alt: {
      en: "The cable to the upper screen is cut and the screen is dark, but the PLC keeps the oven running",
      uk: "Кабель до верхнього екрана обірвано, екран темний, а PLC далі тримає піч",
      de: "Das Kabel zum oberen Bildschirm ist gerissen, er ist dunkel, doch die SPS fährt den Ofen weiter",
      es: "El cable hacia la pantalla superior está cortado y esta, a oscuras, pero el PLC sigue llevando el horno" } },
  },
  can: {
    hero: { pic: "proto-can-hero", alt: {
      en: "A cabinet, a node, a drive and a PLC on one pair of wires; the large red message goes first, the small ones wait behind it",
      uk: "Шафа, вузол, привод і PLC на одній парі дротів; велике червоне повідомлення йде першим, малі чекають позаду",
      de: "Ein Schrank, ein Knoten, ein Antrieb und eine SPS an einem Adernpaar; die große rote Nachricht geht voran, die kleinen warten dahinter",
      es: "Un armario, un nodo, un accionamiento y un PLC en un par de hilos; el mensaje rojo grande va primero y los pequeños esperan detrás" } },
    frame: { pic: "proto-can-arb", alt: {
      en: "Two messages meet at a junction: number 05 goes on, number 42 waits",
      uk: "Два повідомлення зустрілися на розвилці: номер 05 їде далі, номер 42 чекає",
      de: "Zwei Nachrichten treffen sich an der Einmündung: Nummer 05 fährt weiter, Nummer 42 wartet",
      es: "Dos mensajes se encuentran en un cruce: el número 05 sigue y el 42 espera" } },
    wiring: { pic: "proto-can-ohm", alt: {
      en: "A multimeter between the two wires shows 60 ohm; a terminator stands at each end of the cable",
      uk: "Мультиметр між двома дротами показує 60 Ом; на кожному кінці кабелю стоїть термінатор",
      de: "Ein Multimeter zwischen den zwei Drähten zeigt 60 Ohm; an jedem Kabelende sitzt ein Abschlusswiderstand",
      es: "Un multímetro entre los dos hilos marca 60 ohmios; en cada extremo del cable hay un terminador" } },
    canopen: { pic: "proto-can-dict", alt: {
      en: "A cabinet of drawers stands for a drive's dictionary; one drawer is open, and its value glows in it",
      uk: "Шафа з шухлядами - словник привода; одну висунуто, і в ній світиться значення",
      de: "Ein Schrank mit Schubladen ist das Verzeichnis eines Antriebs; eine ist offen, und darin leuchtet ihr Wert",
      es: "Un mueble de cajones es el diccionario de un accionamiento; uno está abierto y dentro brilla su valor" } },
    practice: { pic: "proto-can-speed", alt: {
      en: "Four nodes on one bus; the clock of one runs differently, and errors flash along the whole line",
      uk: "Чотири вузли на одній шині; годинник одного йде інакше, і помилки спалахують уздовж усієї лінії",
      de: "Vier Knoten an einem Bus; die Uhr des einen geht anders, und entlang der ganzen Leitung blitzen Fehler",
      es: "Cuatro nodos en un bus; el reloj de uno va distinto y los errores saltan por toda la línea" } },
    rasbora: { pic: "proto-can-rasbora", alt: {
      en: "The Rasbora cabinet in the middle: its own nodes on the left, a compressor and a PLC on the right",
      uk: "Посередині шафа Rasbora: ліворуч її власні вузли, праворуч компресор і PLC",
      de: "In der Mitte der Rasbora-Schrank: links seine eigenen Knoten, rechts ein Kompressor und eine SPS",
      es: "En el centro, el armario de Rasbora: a la izquierda, sus propios nodos; a la derecha, un compresor y un PLC" } },
  },
};
