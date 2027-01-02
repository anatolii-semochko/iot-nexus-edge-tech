// The 3D pictures of the aquarium articles (2027-01-02), one place for the four languages; the files -
// src/assets/pictures/aquarium/<pic>.webp, the scenes - images/dashboard/PICTURES.md (`rn-*`, `wp-*`, `cn-*`; the calibrations - `cl-*`; the services -
// `cr-*`, `wc-*`, `sf-*`, `uv-*`).
type Alt = Record<"en" | "uk" | "de" | "es", string>;

/** A page's picture beside its title, by slug. */
export const HERO_PICS: Record<string, { pic: string; alt: Alt }> = {
  rain: { pic: "rn-hero", alt: {
    en: "Rain over an aquarium: drops fall from a spray bar under the clouds and break the water's surface",
    uk: "Дощ над акваріумом: краплі падають із трубки під хмарами й розбивають поверхню води",
    de: "Regen über einem Aquarium: Unter Wolken fallen Tropfen aus einem Regenrohr und brechen die Wasseroberfläche",
    es: "Lluvia sobre un acuario: bajo las nubes, las gotas caen de un tubo y rompen la superficie del agua" } },
  "water-path": { pic: "wp-hero", alt: {
    en: "The water's ring: from the tank through the filters to the pump and back over the tank",
    uk: "Коло води: з акваріума крізь фільтри до помпи й назад в акваріум",
    de: "Der Kreis des Wassers: aus dem Becken durch die Filter zur Pumpe und zurück ins Becken",
    es: "El recorrido del agua: del acuario a los filtros, a la bomba y de vuelta al acuario" } },
  "camera-and-nodes": { pic: "cn-hero", alt: {
    en: "A camera watches a planted tank and sends its photos to the AI; four nodes stand on one bus under the tank",
    uk: "Камера дивиться на акваріум і надсилає знімки ШІ; під акваріумом на одній шині стоять чотири вузли",
    de: "Eine Kamera beobachtet ein Pflanzenaquarium und schickt ihre Fotos an die KI; unter dem Becken stehen vier Knoten an einem Bus",
    es: "Una cámara observa un acuario plantado y envía sus fotos a la IA; bajo el acuario, cuatro nodos en un mismo bus" } },
  calibration: { pic: "cl-hero", alt: {
    en: "A calibration bench: a probe in its solution, a fertilizer bottle and a dosing pump; the screen ticks off what is done",
    uk: "Стіл для калібрування: зонд у розчині, пляшка добрива і помпа-дозатор; на екрані позначено, що вже зроблено",
    de: "Ein Kalibriertisch: eine Sonde in ihrer Lösung, eine Düngerflasche und eine Dosierpumpe; der Bildschirm hakt ab, was erledigt ist",
    es: "Una mesa de calibración: una sonda en su solución, una botella de abono y una bomba dosificadora; la pantalla marca lo que ya está hecho" } },
  "calibration-probes": { pic: "cl-probes", alt: {
    en: "A probe goes from the yellow buffer to the red one: two solutions whose values are known",
    uk: "Зонд переходить із жовтого буфера в червоний: два розчини, значення яких відоме",
    de: "Eine Sonde wandert vom gelben Puffer in den roten: zwei Lösungen, deren Werte bekannt sind",
    es: "Una sonda pasa del tampón amarillo al rojo: dos soluciones cuyo valor se conoce" } },
  "calibration-flow": { pic: "cl-flow", alt: {
    en: "The pump drives water through the flow meter, and a curve of the flow grows on the screen point by point",
    uk: "Помпа жене воду крізь витратомір, а на екрані точка за точкою росте крива потоку",
    de: "Die Pumpe treibt Wasser durch den Durchflussmesser, und auf dem Bildschirm wächst Punkt für Punkt die Kurve",
    es: "La bomba empuja el agua por el caudalímetro y en la pantalla crece la curva punto a punto" } },
  "calibration-bottles": { pic: "cl-bottles", alt: {
    en: "A measured portion is poured into a bottle with a level sensor, and the screen gets one more column",
    uk: "Відміряну порцію доливають у пляшку з датчиком рівня, і на екрані з'являється ще один стовпчик",
    de: "Eine abgemessene Portion kommt in eine Flasche mit Füllstandssensor, und der Bildschirm bekommt eine weitere Säule",
    es: "Una porción medida entra en una botella con sensor de nivel y en la pantalla aparece una columna más" } },
  "calibration-pumps": { pic: "cl-pumps", alt: {
    en: "A dosing pump empties a bottle of water into the aquarium while a stopwatch counts",
    uk: "Помпа-дозатор викачує пляшку води в акваріум, а секундомір рахує час",
    de: "Eine Dosierpumpe leert eine Flasche Wasser ins Aquarium, die Stoppuhr läuft",
    es: "Una bomba dosificadora vacía una botella de agua en el acuario mientras corre el cronómetro" } },
  "calibration-cross-checks": { pic: "cl-cross", alt: {
    en: "A manometer and a sensor on the same pipe: their readings are compared",
    uk: "Манометр і датчик на одній трубі: їхні показання порівнюють",
    de: "Ein Manometer und ein Sensor am selben Rohr: Ihre Werte werden verglichen",
    es: "Un manómetro y un sensor en la misma tubería: se comparan sus lecturas" } },
  circulation: { pic: "cr-hero", alt: {
    en: "The pump drives the tank's water through the filter and the heater and back; the gauge holds its needle in the green",
    uk: "Помпа жене воду з акваріума крізь фільтр і нагрівач назад; стрілка приладу стоїть у зеленій зоні",
    de: "Die Pumpe treibt das Beckenwasser durch Filter und Heizer und zurück; der Zeiger steht im grünen Bereich",
    es: "La bomba lleva el agua del acuario por el filtro y el calentador y la devuelve; la aguja se mantiene en la zona verde" } },
  "water-change": { pic: "wc-hero", alt: {
    en: "Fresh water goes through three cartridges and a meter into the tank, by the clock",
    uk: "Свіжа вода йде крізь три картриджі й лічильник в акваріум, за годинником",
    de: "Frischwasser läuft nach der Uhr durch drei Kartuschen und einen Zähler ins Becken",
    es: "El agua nueva pasa por tres cartuchos y un contador hasta el acuario, según el reloj" } },
  safety: { pic: "sf-hero", alt: {
    en: "A thermometer and an oxygen gauge report to a shield in front of the tank",
    uk: "Термометр і прилад кисню передають дані щитові перед акваріумом",
    de: "Ein Thermometer und eine Sauerstoffanzeige melden an einen Schild vor dem Becken",
    es: "Un termómetro y un medidor de oxígeno informan a un escudo delante del acuario" } },
  uv: { pic: "uv-hero", alt: {
    en: "A UV sterilizer stands beside a planted tank: the water goes along its violet lamp and comes back",
    uk: "УФ-стерилізатор стоїть поруч з акваріумом: вода проходить уздовж фіолетової лампи й повертається",
    de: "Ein UV-Klärer steht neben einem Pflanzenbecken: Das Wasser strömt an der violetten Lampe entlang und kommt zurück",
    es: "Un esterilizador UV junto a un acuario plantado: el agua pasa por la lámpara violeta y vuelve" } },
};

/** A section's picture by "<page>#<English anchor>": "beside" - next to the text, the sides in turn; "full" - across. */
export const SECTION_PICS: Record<string, { pic: string; layout: "beside" | "full"; legend?: number[]; alt: Alt }> = {
  "rain#why-the-surface-must-move": { pic: "rn-surface", layout: "beside", alt: {
    en: "On the left a still surface under a film, the fish stay right under it; on the right the surface moves, oxygen goes in and carbon dioxide comes out",
    uk: "Ліворуч нерухома вода під плівкою, риби тримаються біля самої поверхні; праворуч поверхня рухається: кисень заходить, вуглекислота виходить",
    de: "Links eine stille Oberfläche unter einer Kahmhaut, die Fische stehen dicht darunter; rechts bewegt sie sich: Sauerstoff geht hinein, Kohlendioxid hinaus",
    es: "A la izquierda, una superficie quieta bajo una película y los peces pegados a ella; a la derecha, la superficie se mueve: entra oxígeno y sale dióxido de carbono" } },
  "rain#how-rain-works": { pic: "rn-bar", layout: "full", alt: {
    en: "The same spray bar at three heights: high over the water - rain and much oxygen; just over it - a ripple and less oxygen; under water - only a current",
    uk: "Та сама трубка на трьох висотах: високо над водою - дощ і багато кисню; над самою поверхнею - брижі й менше кисню; під водою - лише течія",
    de: "Dasselbe Regenrohr in drei Höhen: hoch über dem Wasser Regen und viel Sauerstoff; knapp darüber Kräuseln und weniger Sauerstoff; unter Wasser nur Strömung",
    es: "El mismo tubo a tres alturas: muy por encima del agua, lluvia y mucho oxígeno; justo encima, ondas y menos oxígeno; bajo el agua, solo corriente" } },
  "rain#night-is-the-time-for-rain": { pic: "rn-night", layout: "beside", alt: {
    en: "By day CO2 is fed and only a few drops fall; at night CO2 is off and a heavy rain brings oxygen in",
    uk: "Удень подають CO2 і падає лише кілька крапель; уночі CO2 вимкнено, і сильний дощ насичує воду киснем",
    de: "Am Tag wird CO2 zugeführt und es fallen nur wenige Tropfen; nachts ist CO2 aus, und kräftiger Regen bringt Sauerstoff",
    es: "De día se aporta CO2 y caen solo unas gotas; de noche el CO2 está cerrado y una lluvia intensa trae oxígeno" } },
  "rain#the-rainy-season-honestly": { pic: "rn-season", layout: "beside", alt: {
    en: "First the dry season: low water under the sun; then the rains: a full tank, cooler water and a pair of fish",
    uk: "Спершу сухий сезон: мало води під сонцем; потім дощі: повний акваріум, прохолодніша вода і пара риб",
    de: "Zuerst die Trockenzeit: wenig Wasser unter der Sonne; dann der Regen: ein volles Becken, kühleres Wasser und ein Fischpaar",
    es: "Primero la estación seca: poca agua bajo el sol; después las lluvias: el acuario lleno, agua más fresca y una pareja de peces" } },
  "rain#rain-in-rasbora": { pic: "rn-outside", layout: "beside", alt: {
    en: "It rains on the weather mast outside; the cabinet gets the signal and starts the rain over the tank",
    uk: "Надворі дощ падає на метеощоглу; шафа керування отримує сигнал і вмикає дощ над акваріумом",
    de: "Draußen regnet es auf den Wettermast; der Schaltschrank bekommt das Signal und startet den Regen über dem Becken",
    es: "Fuera llueve sobre el mástil meteorológico; el armario recibe la señal y pone en marcha la lluvia del acuario" } },
  "rain#lightning-two-ways": { pic: "rn-lightning", layout: "beside", alt: {
    en: "A storm over an aquarium: dark clouds, rain and two lightning bolts over dim water",
    uk: "Гроза над акваріумом: темні хмари, дощ і дві блискавки над притемненою водою",
    de: "Gewitter über einem Aquarium: dunkle Wolken, Regen und zwei Blitze über abgedunkeltem Wasser",
    es: "Tormenta sobre un acuario: nubes oscuras, lluvia y dos relámpagos sobre el agua en penumbra" } },
  "rain#the-air-pump-stays-as-a-reserve": { pic: "rn-reserve", layout: "beside", alt: {
    en: "The rain's pump has stopped; the blue air pump bubbles in its place, and an alert has come to the phone",
    uk: "Помпа дощу зупинилася; замість неї бульбашки дає синій компресор, а на телефон прийшло сповіщення",
    de: "Die Regenpumpe steht; an ihrer Stelle sprudelt die blaue Luftpumpe, und auf dem Telefon ist eine Meldung eingegangen",
    es: "La bomba de la lluvia se ha parado; en su lugar burbujea la bomba de aire azul y al teléfono ha llegado un aviso" } },
  "water-path#a-level-that-cannot-drift": { pic: "wp-level", layout: "beside", alt: {
    en: "Fresh water runs in on the left, the same amount leaves over the edge of the pipe on the right; a float watches the level, a leak sensor lies on the floor",
    uk: "Ліворуч доливається свіжа вода, праворуч стільки ж стікає через край труби; поплавець стежить за рівнем, на підлозі лежить датчик протікання",
    de: "Links läuft Frischwasser zu, rechts fließt ebenso viel über die Rohrkante ab; ein Schwimmer überwacht den Wasserstand, am Boden liegt ein Lecksensor",
    es: "A la izquierda entra agua nueva y a la derecha sale la misma por el borde del tubo; un flotador vigila el nivel y en el suelo hay un sensor de fugas" } },
  "water-path#three-ways-through-the-glass": { pic: "wp-three", layout: "full", alt: {
    en: "Three tanks: the drain through the bottom, through the side wall, and over the rim by a siphon with an air bubble in it",
    uk: "Три акваріуми: злив крізь дно, крізь бічну стінку і через край - сифоном, у якому застрягла бульбашка повітря",
    de: "Drei Becken: der Ablauf durch den Boden, durch die Seitenwand und über den Rand mit einem Heber, in dem eine Luftblase steckt",
    es: "Tres acuarios: el desagüe por el fondo, por la pared lateral y por encima del borde con un sifón que tiene una burbuja de aire" } },
  "water-path#backwash-in-fifteen-seconds": { pic: "wp-backwash", layout: "beside", alt: {
    en: "The tank's water runs through the biofilter and carries the brown sludge out through the open red valve to the drain",
    uk: "Вода з акваріума йде крізь біофільтр і виносить бурий мул через відкритий червоний кран у злив",
    de: "Das Beckenwasser läuft durch den Biofilter und trägt den braunen Mulm durch den offenen roten Hahn in den Ablass",
    es: "El agua del acuario atraviesa el biofiltro y arrastra el lodo marrón por la llave roja abierta hacia el desagüe" } },
  "water-path#plumbing-rules": { pic: "wp-top", layout: "beside", alt: {
    en: "The main line seen through: the dirt moves along its bottom, the branches and the probe enter from above, the air leaves through the vent at the top",
    uk: "Прозора магістраль: бруд рухається по дну, відгалуження і зонд входять зверху, повітря виходить крізь клапан угорі",
    de: "Die Hauptleitung durchsichtig: Schmutz wandert am Boden entlang, Abzweige und Sonde sitzen oben, die Luft entweicht durch den Entlüfter",
    es: "La línea principal transparente: la suciedad avanza por el fondo, las derivaciones y la sonda entran por arriba y el aire sale por la purga" } },
  "water-path#pipe-size": { pic: "wp-sizes", layout: "beside", alt: {
    en: "Three pipes for the same flow: a thin one where the water rushes and roars, a right one, and a thick one with dirt settled at the bottom",
    uk: "Три труби для того самого потоку: тонка, де вода мчить і шумить, правильна і товста, де на дні осів бруд",
    de: "Drei Rohre für denselben Durchfluss: ein dünnes, in dem das Wasser rauscht, ein passendes und ein dickes mit Schmutz am Boden",
    es: "Tres tuberías para el mismo caudal: una fina donde el agua corre y suena, una correcta y una gruesa con suciedad en el fondo" } },
  "camera-and-nodes#how-the-analysis-stays-trustworthy": { pic: "cn-trust", layout: "beside", alt: {
    en: "Last week's photo of the plants, this week's, and the target in a gold frame; the AI compares them",
    uk: "Знімок рослин минулого тижня, цього тижня і ціль у золотій рамці; ШІ порівнює їх",
    de: "Das Foto der Pflanzen von letzter Woche, das von dieser Woche und das Ziel im goldenen Rahmen; die KI vergleicht sie",
    es: "La foto de las plantas de la semana pasada, la de esta y la meta en un marco dorado; la IA las compara" } },
  "camera-and-nodes#the-nodes": { pic: "cn-nodes", layout: "full", alt: {
    en: "Five nodes on one bus, each with its devices: the pump, the CO2 cylinder, the probes, the fertilizer bottles, the light; the camera joins over the network",
    uk: "П'ять вузлів на одній шині, біля кожного його пристрої: помпа, балон CO2, зонди, пляшки добрив, світло; камера підключена через мережу",
    de: "Fünf Knoten an einem Bus, jeder mit seinen Geräten: Pumpe, CO2-Flasche, Sonden, Düngerflaschen, Licht; die Kamera kommt über das Netzwerk dazu",
    es: "Cinco nodos en un bus, cada uno con sus equipos: la bomba, la botella de CO2, las sondas, los abonos, la luz; la cámara se une por la red" } },
  "camera-and-nodes#what-to-add-for-your-goal": { pic: "cn-away", layout: "beside", alt: {
    en: "The owner leaves with a suitcase, and the phone shows that the aquarium is fine",
    uk: "Власник їде з валізою, а телефон показує, що з акваріумом усе гаразд",
    de: "Der Besitzer verreist mit dem Koffer, und das Telefon zeigt, dass im Aquarium alles in Ordnung ist",
    es: "El propietario se va con la maleta y el teléfono muestra que el acuario está bien" } },
  "camera-and-nodes#in-what-order-to-add-the-nodes": { pic: "cn-virtual", layout: "beside", alt: {
    en: "First a virtual node with a pump, as if made of glass; then the real board and the real pump take its place",
    uk: "Спершу віртуальний вузол із помпою, наче зі скла; потім його місце займають справжні плата й помпа",
    de: "Zuerst ein virtueller Knoten mit Pumpe, wie aus Glas; dann treten die echte Platine und die echte Pumpe an seine Stelle",
    es: "Primero un nodo virtual con su bomba, como de cristal; después ocupan su lugar la placa y la bomba reales" } },
  "calibration#how-the-system-keeps-them-current": { pic: "cl-remind", layout: "beside", alt: {
    en: "A calendar with the days crossed off and a phone with a reminder",
    uk: "Календар із закресленими днями і телефон із нагадуванням",
    de: "Ein Kalender mit durchgestrichenen Tagen und ein Telefon mit einer Erinnerung",
    es: "Un calendario con los días tachados y un teléfono con un recordatorio" } },
  "calibration-probes#why-two-points": { pic: "cl-slope", layout: "beside", alt: {
    en: "On the screen the probe's red line is shifted and tilted against the true green one; two points bring them together",
    uk: "На екрані червона лінія зонда зсунута й нахилена відносно правдивої зеленої; дві точки зводять їх докупи",
    de: "Auf dem Bildschirm ist die rote Linie der Sonde gegen die wahre grüne verschoben und geneigt; zwei Punkte bringen sie zusammen",
    es: "En la pantalla, la línea roja de la sonda está desplazada e inclinada respecto a la verdadera, verde; dos puntos las hacen coincidir" } },
  "calibration-probes#meanwhile-in-the-system": { pic: "cl-closed", layout: "beside", alt: {
    en: "The probe stands in its buffer, the CO2 cylinder is locked, and the aquarium is calm",
    uk: "Зонд стоїть у буфері, балон CO2 на замку, в акваріумі спокійно",
    de: "Die Sonde steht im Puffer, die CO2-Flasche ist verriegelt, im Aquarium ist es ruhig",
    es: "La sonda está en su tampón, la botella de CO2 con candado y el acuario tranquilo" } },
  "calibration-probes#manual-tests-as-a-check": { pic: "cl-droptest", layout: "beside", alt: {
    en: "Three test tubes of a drop test and the probe's gauge with a \"not equal\" sign between them",
    uk: "Три пробірки крапельного тесту і прилад зонда, між ними знак «не дорівнює»",
    de: "Drei Röhrchen eines Tropfentests und die Anzeige der Sonde, dazwischen ein Ungleichzeichen",
    es: "Tres tubos de un test de gotas y el indicador de la sonda, con un signo de «distinto» entre ellos" } },
  "calibration-flow#what-it-gives": { pic: "aq-filter-clogging", layout: "full", alt: {
    en: "At the same 60 % of power a clean filter lets through 1400 L/h and a dirty one 980; the curve shows minus 30 %",
    uk: "На тих самих 60 % потужності чистий фільтр пропускає 1400 л/год, а брудний 980; крива показує мінус 30 %",
    de: "Bei denselben 60 % Leistung lässt ein sauberer Filter 1400 l/h durch, ein schmutziger 980; die Kurve zeigt minus 30 %",
    es: "Con el mismo 60 % de potencia, un filtro limpio deja pasar 1400 L/h y uno sucio 980; la curva muestra un 30 % menos" } },
  "calibration-bottles#why-the-height-is-not-enough": { pic: "cl-shape", layout: "beside", alt: {
    en: "The same portion raises the level more and more as the bottle narrows",
    uk: "Та сама порція підіймає рівень дедалі вище там, де пляшка вужча",
    de: "Dieselbe Portion hebt den Stand immer höher, je enger die Flasche wird",
    es: "La misma porción sube cada vez más el nivel a medida que la botella se estrecha" } },
  "calibration-pumps#why-measure-every-pump": { pic: "cl-tubes", layout: "beside", alt: {
    en: "Two identical pumps over the same time: with a new tube the cylinder is nearly full, with a worn one only half",
    uk: "Дві однакові помпи за той самий час: з новим шлангом циліндр майже повний, зі зношеним - наполовину",
    de: "Zwei gleiche Pumpen in derselben Zeit: Mit neuem Schlauch ist der Zylinder fast voll, mit abgenutztem nur halb",
    es: "Dos bombas iguales en el mismo tiempo: con un tubo nuevo la probeta está casi llena; con uno gastado, a la mitad" } },
  "calibration-cross-checks#the-procedure": { pic: "cl-vessel", layout: "beside", alt: {
    en: "Water runs through the meter into a vessel of a known volume",
    uk: "Вода тече крізь лічильник у ємність відомого об'єму",
    de: "Wasser läuft durch den Zähler in ein Gefäß mit bekanntem Volumen",
    es: "El agua pasa por el contador a un recipiente de volumen conocido" } },
  "circulation#it-holds-the-flow-not-the-power": { pic: "cr-hold", layout: "beside", alt: {
    en: "A clean filter and a dirty one: the flow is the same, but with the dirty one the pump spends twice the power",
    uk: "Чистий фільтр і брудний: потік однаковий, але з брудним фільтром помпа витрачає вдвічі більше сили",
    de: "Ein sauberer und ein schmutziger Filter: Der Durchfluss ist gleich, doch beim schmutzigen braucht die Pumpe doppelt so viel Kraft",
    es: "Un filtro limpio y otro sucio: el caudal es el mismo, pero con el sucio la bomba gasta el doble de fuerza" } },
  "circulation#dirt-a-tap-or-a-fault-the-flow-tells": { pic: "cr-signs", layout: "beside", alt: {
    en: "Three graphs of the flow: a dirty filter - it falls slowly, a turned tap - it steps down, a jammed pump - it drops to zero",
    uk: "Три графіки потоку: брудний фільтр - повільно падає, повернутий кран - сходинка вниз, заклинена помпа - падіння до нуля",
    de: "Drei Kurven des Durchflusses: schmutziger Filter - er sinkt langsam, gedrehter Hahn - eine Stufe nach unten, klemmende Pumpe - er fällt auf null",
    es: "Tres gráficas del caudal: filtro sucio, baja despacio; llave girada, un escalón; bomba atascada, cae a cero" } },
  "circulation#no-flow-the-heater-and-the-co2-stop": { pic: "cr-noflow", layout: "beside", alt: {
    en: "The pump stands still; the heater is cold and the CO2 bottle is shut - both are locked",
    uk: "Помпа стоїть; нагрівач холодний, балон CO2 закрито - обидва під замком",
    de: "Die Pumpe steht; der Heizer ist kalt, die CO2-Flasche zu - beide sind gesperrt",
    es: "La bomba está parada; el calentador, frío, y la botella de CO2, cerrada: ambos bajo candado" } },
  "circulation#calibration-in-three-minutes": { pic: "cl-flow", layout: "beside", alt: {
    en: "The pump drives water through the flow meter, and a curve of the flow grows on the screen point by point",
    uk: "Помпа жене воду крізь витратомір, а на екрані точка за точкою росте крива потоку",
    de: "Die Pumpe treibt Wasser durch den Durchflussmesser, und auf dem Bildschirm wächst Punkt für Punkt die Kurve",
    es: "La bomba empuja el agua por el caudalímetro y en la pantalla crece la curva punto a punto" } },
  "circulation#which-flow-sensor-to-take": { pic: "cr-sensors", layout: "beside", alt: {
    en: "Two flow sensors: a paddle wheel with dirt on it and an ultrasonic one whose signal crosses an empty pipe",
    uk: "Два датчики потоку: крильчатка, обліплена брудом, і ультразвуковий, сигнал якого йде крізь порожню трубу",
    de: "Zwei Durchflusssensoren: ein Flügelrad mit Schmutz daran und ein Ultraschallsensor, dessen Signal durch ein leeres Rohr läuft",
    es: "Dos sensores de caudal: una rueda de paletas con suciedad y uno de ultrasonidos cuya señal cruza un tubo vacío" } },
  "water-change#a-little-every-day-not-a-lot-once-a-week": { pic: "wc-daily", layout: "beside", alt: {
    en: "A bucket once a week - the line on the screen jumps; small glasses every day - it is almost flat",
    uk: "Відро раз на тиждень - лінія на екрані стрибає; маленькі склянки щодня - вона майже рівна",
    de: "Einmal pro Woche ein Eimer - die Linie springt; jeden Tag kleine Gläser - sie bleibt fast gerade",
    es: "Un cubo por semana: la línea da saltos; vasos pequeños cada día: queda casi recta" } },
  "water-change#the-meter-measures-every-dose": { pic: "wc-dose", layout: "beside", alt: {
    en: "An open valve and a meter on one pipe: the meter tells the valve when the measuring glass has its dose",
    uk: "Відкритий клапан і лічильник на одній трубі: лічильник підказує клапану, коли в мірній склянці вже досить",
    de: "Offenes Ventil und Zähler an einem Rohr: Der Zähler sagt dem Ventil, wann die Portion im Messbecher ist",
    es: "Una válvula abierta y un contador en el mismo tubo: el contador dice a la válvula cuándo está servida la dosis" } },
  "water-change#what-stops-the-water": { pic: "wc-stop", layout: "beside", alt: {
    en: "The water has reached the tank's rim, the sensor is red, and the valve on the fresh water is shut",
    uk: "Вода дійшла до краю акваріума, датчик світиться червоним, клапан свіжої води закрито",
    de: "Das Wasser steht am Beckenrand, der Sensor leuchtet rot, das Frischwasserventil ist zu",
    es: "El agua ha llegado al borde, el sensor está en rojo y la válvula del agua nueva, cerrada" } },
  "water-change#where-the-fresh-water-comes-from": { pic: "wc-sources", layout: "beside", alt: {
    en: "Three sources of fresh water: a tap, a reverse osmosis unit and a barrel",
    uk: "Три джерела свіжої води: кран, установка зворотного осмосу і бочка",
    de: "Drei Quellen für Frischwasser: ein Hahn, eine Umkehrosmoseanlage und ein Fass",
    es: "Tres fuentes de agua nueva: un grifo, un equipo de ósmosis inversa y un bidón" } },
  "water-change#three-cartridges-each-with-its-own-liters": { pic: "wc-cartridges", layout: "beside", alt: {
    en: "Three filter cartridges, each with a bar of what is left; the third one is almost used up",
    uk: "Три картриджі, біля кожного шкала залишку; третій майже вичерпано",
    de: "Drei Filterkartuschen, jede mit einer Anzeige für den Rest; die dritte ist fast verbraucht",
    es: "Tres cartuchos, cada uno con una barra de lo que queda; el tercero está casi agotado" } },
  "water-change#chloramine-ordinary-carbon-is-not-enough": { pic: "wc-conditioner", layout: "beside", alt: {
    en: "The idea: the meter on the pipe tells the dosing pump how much conditioner to add",
    uk: "Задум: лічильник на трубі підказує помпі-дозатору, скільки кондиціонера додати",
    de: "Die Idee: Der Zähler am Rohr sagt der Dosierpumpe, wie viel Wasseraufbereiter sie zugeben soll",
    es: "La idea: el contador del tubo indica a la bomba dosificadora cuánto acondicionador añadir" } },
  "safety#a-service-waits-for-the-one-it-depends-on": { pic: "sf-parents", layout: "beside", alt: {
    en: "The pump stands still; the heater, the UV lamp and the fertilizer, chained to it, are on pause",
    uk: "Помпа стоїть; нагрівач, УФ-лампа і добриво, зв'язані з нею ланцюгом, - на паузі",
    de: "Die Pumpe steht; Heizer, UV-Lampe und Dünger hängen an ihrer Kette und machen Pause",
    es: "La bomba está parada; el calentador, la lámpara UV y el abono, encadenados a ella, están en pausa" } },
  "safety#water-where-it-does-not-belong": { pic: "sf-water", layout: "beside", legend: [24, 25], alt: {
    en: "Two sensors show red: one at the tank's rim, the other in a puddle on the floor",
    uk: "Два датчики світяться червоним: один біля краю акваріума, другий у калюжі на підлозі",
    de: "Zwei Sensoren leuchten rot: einer am Beckenrand, der andere in einer Pfütze am Boden",
    es: "Dos sensores en rojo: uno en el borde del acuario y otro en un charco del suelo" } },
  "safety#water-and-the-socket-never-meet": { pic: "sf-loop", layout: "beside", alt: {
    en: "A cable hangs in a loop below the socket, and the drops fall off at its lowest point",
    uk: "Кабель провисає петлею нижче за розетку, і краплі падають із найнижчої точки",
    de: "Ein Kabel hängt in einer Schlaufe tiefer als die Steckdose, die Tropfen fallen am tiefsten Punkt ab",
    es: "Un cable cuelga en bucle por debajo del enchufe y las gotas caen desde el punto más bajo" } },
  "safety#the-power-goes-the-valves-close-by-themselves": { pic: "sf-power", layout: "beside", alt: {
    en: "The plug is out of the socket: the valve is locked shut, and a small battery feeds the cabinet",
    uk: "Вилка не в розетці: клапан закрито, а шафу живить невелика батарея",
    de: "Der Stecker ist gezogen: Das Ventil ist zu, und eine kleine Batterie versorgt den Schaltschrank",
    es: "El enchufe está desconectado: la válvula está cerrada y una batería pequeña alimenta el armario" } },
  "safety#who-hears-about-it-and-how": { pic: "sf-signal", layout: "beside", alt: {
    en: "A node with a red light, a buzzer and a phone with a new message; the moon stands for the quiet hours",
    uk: "Вузол із червоним вогником, зумер і телефон із новим повідомленням; місяць нагадує про тихі години",
    de: "Ein Knoten mit rotem Licht, ein Summer und ein Telefon mit neuer Meldung; der Mond steht für die Ruhezeiten",
    es: "Un nodo con luz roja, un zumbador y un teléfono con un mensaje nuevo; la luna indica las horas de silencio" } },
  "uv#the-lamp-clears-the-water-that-flows-past-it": { pic: "uv-pass", layout: "beside", alt: {
    en: "Green water goes in along a violet lamp, and clear water comes out",
    uk: "Зелена вода заходить, тече вздовж фіолетової лампи й виходить чистою",
    de: "Grünes Wasser strömt an einer violetten Lampe entlang und kommt klar heraus",
    es: "Entra agua verde, pasa junto a una lámpara violeta y sale limpia" } },
  "uv#in-a-planted-tank-it-is-mostly-off": { pic: "uv-iron", layout: "beside", alt: {
    en: "With the lamp on, the iron lies on the bottom and the plants are small; with the lamp off it stays in the water and they grow tall",
    uk: "Лампа світить - залізо лежить на дні, рослини малі; лампу вимкнено - воно лишається у воді, і рослини високі",
    de: "Lampe an: Das Eisen liegt am Boden, die Pflanzen bleiben klein. Lampe aus: Es bleibt im Wasser, und sie wachsen hoch",
    es: "Con la lámpara encendida, el hierro queda en el fondo y las plantas son pequeñas; apagada, sigue en el agua y crecen altas" } },
  "uv#the-lamp-s-hours-are-counted": { pic: "uv-hours", layout: "beside", alt: {
    en: "Two lamps shine alike, but one has almost no hours left",
    uk: "Дві лампи світять однаково, але в однієї години майже вичерпано",
    de: "Zwei Lampen leuchten gleich, aber bei einer sind die Stunden fast aufgebraucht",
    es: "Dos lámparas brillan igual, pero a una casi no le quedan horas" } },
};

/** Pictures of a section's parts, in their order (the part's title names what is drawn - no alt of their own). */
export const PART_PICS: Record<string, string[]> = {
  "camera-and-nodes#choosing-the-set-for-a-tank": ["cn-community", "cn-plants", "cn-co2", "cn-discus", "cn-malawi", "cn-shrimp"],
};
