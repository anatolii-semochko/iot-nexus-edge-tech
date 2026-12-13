// The aquarium articles' calculators' labels (lib/aqCalcs.ts - the pipe size, the biofilter, the pump; the user,
// 2026-12-12). uk / de / es written as originals.
import type { Locale } from "../config";

export interface PipeLabels {
  flow: string; intake: string; discharge: string; length: string; elbows: string; bends: string; valves: string; devices: string;
  level: string; npshr: string; tableTitle: string; pipe: string; inner: string; vel: string; loss: string; npsha: string;
  resultTitle: string; dischargeRow: string; intakeRow: string; loopRow: string; upNote: string;
  whereTitle: string; partPipe: string; partElbows: string; partBends: string; partValves: string; partInlet: string; partOutlet: string; partDevices: string;
  note: string;
}
export interface BioLabels {
  volume: string; stocking: string; light: string; medium: string; heavy: string; feeding: string; protein: string; temp: string;
  resultTitle: string; fish: string; feed: string; tan: string; surface: string; mediaTitle: string;
  sponge: string; bioballs: string; ring: string; glass: string; k1: string; flow: string; note: string;
  filterFrom: string; from: string; filterRow: string;
}
export interface PumpLabels {
  volume: string; turnover: string; refHead: string; refFlow: string; qmax: string; hmax: string;
  resultTitle: string; need: string; needHead: string; point: string; share: string; spare: string; short: string;
  chartFlow: string; chartHead: string; chartPump: string; chartLoop: string; chartPoint: string; chartNeed: string; note: string;
}
export interface CalcLabels { pipe: PipeLabels; bio: BioLabels; pump: PumpLabels; units: { ms: string; lh: string; m: string; mm: string; g: string; l: string; m2: string } }

const EN: CalcLabels = {
  units: { ms: "m/s", lh: "l/h", m: "m", mm: "mm", g: "g", l: "l", m2: "m²" },
  pipe: {
    flow: "Flow, l/h", intake: "Intake side - before the pump", discharge: "Discharge side - after the pump", length: "Pipe length, m",
    elbows: "Tight 90° elbows", bends: "Wide-radius bends", valves: "Ball valves", devices: "Devices on this side, m of head",
    level: "Water level above the pump's inlet, m", npshr: "The pump's NPSH required, m",
    tableTitle: "Every size at this flow", pipe: "Pipe", inner: "Inner Ø", vel: "Velocity in / out, m/s", loss: "Loss in / out, m", npsha: "NPSH available, m",
    resultTitle: "Result", dischargeRow: "Discharge side", intakeRow: "Intake side", loopRow: "The loop's head at this flow",
    upNote: "one size up from the discharge side",
    whereTitle: "Where the head goes", partPipe: "pipe", partElbows: "elbows", partBends: "bends", partValves: "valves",
    partInlet: "intake strainer", partOutlet: "outlet", partDevices: "devices",
    note: "PVC-U pipe PN16, water at 25 °C, the friction by Darcy-Weisbach (Swamee-Jain), typical fittings' coefficients. Discharge side up to 1.5 m/s; intake side up to 1.0 m/s with an NPSH margin of 0.5 m. The devices' loss - from their makers' charts at this flow. A design estimate: the flow calibration measures the real loop.",
  },
  bio: {
    volume: "Tank volume, l", stocking: "Stocking", light: "light", medium: "medium", heavy: "heavy", feeding: "Daily feed, % of the fish's mass",
    protein: "Protein in the feed, %", temp: "Water temperature, °C",
    resultTitle: "Result", fish: "Fish", feed: "Feed a day", tan: "Ammonia (TAN) a day", surface: "Surface the bacteria need",
    mediaTitle: "Media and the filter by kind", filterFrom: "filter from", from: "from", filterRow: "The filter's working volume to choose by", sponge: "Coarse sponge", bioballs: "Bio-balls", ring: "Porous ceramic rings", glass: "Sintered glass", k1: "Moving-bed media (K1)",
    flow: "Flow through the filter",
    note: "The ammonia from the feed's protein, the nitrification a biofilm keeps up at an aquarium's low ammonia (0.25 g TAN per m² a day at 25 °C) and a safety factor of 2; the media's effective surface is a conservative figure, not the maker's. The flow - three turnovers of the tank an hour, never below what the bacteria's oxygen needs. The filter's working volume: the media doubled for the months between cleanings, a coarse prefilter stage, the baskets filled to 75 % (a moving bed - to half). Plants take up part of the ammonia - a planted tank has a margin on top.",
  },
  pump: {
    volume: "Tank volume, l", turnover: "Turnovers an hour", refHead: "The loop's head, m", refFlow: "at the flow, l/h",
    qmax: "The pump's free flow, l/h", hmax: "The pump's head at no flow, m",
    resultTitle: "Result", need: "Flow needed", needHead: "The loop's head at that flow", point: "Working point", share: "Of the flow needed",
    spare: "The pump's spare head at the flow needed", short: "it does not reach the flow needed",
    chartFlow: "flow, l/h", chartHead: "head, m", chartPump: "pump", chartLoop: "loop", chartPoint: "working point", chartNeed: "flow needed",
    note: "The pump's curve from its box (free flow and head at no flow, a parabola between), the loop's head from the pipe calculator (it grows with the square of the flow). A DC pump runs below its curve with PWM - spare head is what lets the system hold the flow as the filters clog.",
  },
};

const UK: CalcLabels = {
  units: { ms: "м/с", lh: "л/год", m: "м", mm: "мм", g: "г", l: "л", m2: "м²" },
  pipe: {
    flow: "Потік, л/год", intake: "Сторона всмоктування - до помпи", discharge: "Напірна сторона - після помпи", length: "Довжина труби, м",
    elbows: "Різкі коліна 90°", bends: "Плавні відводи", valves: "Кульові крани", devices: "Прилади на цій стороні, м напору",
    level: "Рівень води над входом помпи, м", npshr: "NPSH, потрібний помпі, м",
    tableTitle: "Усі розміри за цього потоку", pipe: "Труба", inner: "Внутр. Ø", vel: "Швидкість до / після, м/с", loss: "Втрати до / після, м", npsha: "NPSH наявний, м",
    resultTitle: "Результат", dischargeRow: "Напірна сторона", intakeRow: "Сторона всмоктування", loopRow: "Напір контуру за цього потоку",
    upNote: "на розмір більша за напірну",
    whereTitle: "Куди йде напір", partPipe: "труба", partElbows: "коліна", partBends: "відводи", partValves: "крани",
    partInlet: "сітка забору", partOutlet: "вихід в акваріум", partDevices: "прилади",
    note: "Труба ПВХ-U PN16, вода 25 °C, тертя за Дарсі-Вейсбахом (Swamee-Jain), типові коефіцієнти фітингів. Напірна сторона - до 1,5 м/с; сторона всмоктування - до 1,0 м/с із запасом NPSH 0,5 м. Втрати приладів - з графіків виробника за цього потоку. Це проєктна оцінка: справжній контур вимірює калібрування потоку.",
  },
  bio: {
    volume: "Об'єм акваріума, л", stocking: "Населеність", light: "мала", medium: "середня", heavy: "висока", feeding: "Корм за добу, % маси риб",
    protein: "Білок у кормі, %", temp: "Температура води, °C",
    resultTitle: "Результат", fish: "Риби", feed: "Корм за добу", tan: "Амоній (TAN) за добу", surface: "Площа для бактерій",
    mediaTitle: "Наповнювач і фільтр за видом", filterFrom: "фільтр від", from: "від", filterRow: "Робочий об'єм фільтра для вибору", sponge: "Груба губка", bioballs: "Біокульки", ring: "Пористі керамічні кільця", glass: "Спечене скло", k1: "Наповнювач рухомого шару (K1)",
    flow: "Потік через фільтр",
    note: "Амоній - з білка корму; нітрифікація, яку біоплівка тримає за низького амонію акваріума (0,25 г TAN на м² за добу при 25 °C), і коефіцієнт запасу 2; робоча площа наповнювача - обережна, не з реклами виробника. Потік - три обміни акваріума за годину, але не менше, ніж потрібно бактеріям кисню. Робочий об'єм фільтра: наповнювач подвоєно на місяці між чистками, плюс ступінь грубої механіки, кошики заповнені на 75 % (рухомий шар - наполовину). Рослини забирають частину амонію - травник має ще й цей запас.",
  },
  pump: {
    volume: "Об'єм акваріума, л", turnover: "Обмінів за годину", refHead: "Напір контуру, м", refFlow: "за потоку, л/год",
    qmax: "Вільний потік помпи, л/год", hmax: "Напір помпи без потоку, м",
    resultTitle: "Результат", need: "Потрібний потік", needHead: "Напір контуру за цього потоку", point: "Робоча точка", share: "Від потрібного потоку",
    spare: "Запас напору помпи за потрібного потоку", short: "до потрібного потоку не дотягує",
    chartFlow: "потік, л/год", chartHead: "напір, м", chartPump: "помпа", chartLoop: "контур", chartPoint: "робоча точка", chartNeed: "потрібний потік",
    note: "Крива помпи - з коробки (вільний потік і напір без потоку, між ними парабола), напір контуру - з калькулятора труб (росте з квадратом потоку). DC-помпа працює нижче своєї кривої через ШІМ - запас напору дає системі тримати потік, коли фільтри засмічуються.",
  },
};

const DE: CalcLabels = {
  units: { ms: "m/s", lh: "l/h", m: "m", mm: "mm", g: "g", l: "l", m2: "m²" },
  pipe: {
    flow: "Durchfluss, l/h", intake: "Saugseite - vor der Pumpe", discharge: "Druckseite - nach der Pumpe", length: "Rohrlänge, m",
    elbows: "Enge 90°-Winkel", bends: "Bögen mit großem Radius", valves: "Kugelhähne", devices: "Geräte auf dieser Seite, m Förderhöhe",
    level: "Wasserstand über dem Pumpeneinlass, m", npshr: "Erforderliche NPSH der Pumpe, m",
    tableTitle: "Alle Größen bei diesem Durchfluss", pipe: "Rohr", inner: "Innen-Ø", vel: "Geschwindigkeit vor / nach, m/s", loss: "Verlust vor / nach, m", npsha: "Verfügbare NPSH, m",
    resultTitle: "Ergebnis", dischargeRow: "Druckseite", intakeRow: "Saugseite", loopRow: "Förderhöhe des Kreislaufs bei diesem Durchfluss",
    upNote: "eine Größe über der Druckseite",
    whereTitle: "Wohin die Förderhöhe geht", partPipe: "Rohr", partElbows: "Winkel", partBends: "Bögen", partValves: "Hähne",
    partInlet: "Ansaugsieb", partOutlet: "Auslass", partDevices: "Geräte",
    note: "PVC-U-Rohr PN16, Wasser 25 °C, Reibung nach Darcy-Weisbach (Swamee-Jain), typische Beiwerte der Formteile. Druckseite bis 1,5 m/s; Saugseite bis 1,0 m/s mit 0,5 m NPSH-Reserve. Der Geräteverlust - aus den Kennlinien der Hersteller bei diesem Durchfluss. Eine Planungsschätzung: den echten Kreislauf misst die Durchflusskalibrierung.",
  },
  bio: {
    volume: "Beckenvolumen, l", stocking: "Besatz", light: "gering", medium: "mittel", heavy: "hoch", feeding: "Futter pro Tag, % der Fischmasse",
    protein: "Protein im Futter, %", temp: "Wassertemperatur, °C",
    resultTitle: "Ergebnis", fish: "Fische", feed: "Futter pro Tag", tan: "Ammonium (TAN) pro Tag", surface: "Fläche für die Bakterien",
    mediaTitle: "Filtermaterial und Filter nach Art", filterFrom: "Filter ab", from: "ab", filterRow: "Arbeitsvolumen des Filters zur Auswahl", sponge: "Grober Schwamm", bioballs: "Bio-Bälle", ring: "Poröse Keramikringe", glass: "Sinterglas", k1: "Fließbettmedium (K1)",
    flow: "Durchfluss durch den Filter",
    note: "Das Ammonium aus dem Protein des Futters, die Nitrifikation, die ein Biofilm bei der geringen Ammoniumkonzentration eines Aquariums schafft (0,25 g TAN pro m² und Tag bei 25 °C), und ein Sicherheitsfaktor von 2; die wirksame Fläche des Materials ist vorsichtig angesetzt, nicht die Herstellerangabe. Der Durchfluss - drei Umwälzungen des Beckens pro Stunde, nie unter dem, was die Bakterien an Sauerstoff brauchen. Das Arbeitsvolumen des Filters: das Material verdoppelt für die Monate zwischen zwei Reinigungen, dazu eine grobe Vorfilterstufe, die Körbe zu 75 % gefüllt (ein Fließbett nur zur Hälfte). Pflanzen nehmen einen Teil des Ammoniums auf - ein Pflanzenbecken hat obendrein Reserve.",
  },
  pump: {
    volume: "Beckenvolumen, l", turnover: "Umwälzungen pro Stunde", refHead: "Förderhöhe des Kreislaufs, m", refFlow: "bei Durchfluss, l/h",
    qmax: "Freier Durchfluss der Pumpe, l/h", hmax: "Förderhöhe der Pumpe ohne Durchfluss, m",
    resultTitle: "Ergebnis", need: "Benötigter Durchfluss", needHead: "Förderhöhe des Kreislaufs dabei", point: "Betriebspunkt", share: "Vom benötigten Durchfluss",
    spare: "Reserve der Pumpe beim benötigten Durchfluss", short: "erreicht den benötigten Durchfluss nicht",
    chartFlow: "Durchfluss, l/h", chartHead: "Förderhöhe, m", chartPump: "Pumpe", chartLoop: "Kreislauf", chartPoint: "Betriebspunkt", chartNeed: "benötigter Durchfluss",
    note: "Die Pumpenkennlinie aus der Verpackung (freier Durchfluss und Förderhöhe ohne Durchfluss, eine Parabel dazwischen), die Förderhöhe des Kreislaufs aus dem Rohrrechner (sie wächst mit dem Quadrat des Durchflusses). Eine DC-Pumpe läuft per PWM unter ihrer Kennlinie - die Reserve lässt das System den Durchfluss halten, wenn die Filter verschmutzen.",
  },
};

const ES: CalcLabels = {
  units: { ms: "m/s", lh: "l/h", m: "m", mm: "mm", g: "g", l: "l", m2: "m²" },
  pipe: {
    flow: "Caudal, l/h", intake: "Lado de aspiración - antes de la bomba", discharge: "Lado de impulsión - después de la bomba", length: "Longitud de tubo, m",
    elbows: "Codos cerrados de 90°", bends: "Curvas de radio amplio", valves: "Válvulas de bola", devices: "Equipos en este lado, m de altura",
    level: "Nivel del agua sobre la entrada de la bomba, m", npshr: "NPSH requerido por la bomba, m",
    tableTitle: "Todos los tamaños con este caudal", pipe: "Tubo", inner: "Ø interior", vel: "Velocidad antes / después, m/s", loss: "Pérdida antes / después, m", npsha: "NPSH disponible, m",
    resultTitle: "Resultado", dischargeRow: "Lado de impulsión", intakeRow: "Lado de aspiración", loopRow: "Altura del circuito con este caudal",
    upNote: "un tamaño más que la impulsión",
    whereTitle: "A dónde va la altura", partPipe: "tubo", partElbows: "codos", partBends: "curvas", partValves: "válvulas",
    partInlet: "rejilla de aspiración", partOutlet: "salida", partDevices: "equipos",
    note: "Tubo PVC-U PN16, agua a 25 °C, rozamiento por Darcy-Weisbach (Swamee-Jain), coeficientes típicos de los accesorios. Impulsión hasta 1,5 m/s; aspiración hasta 1,0 m/s con un margen de NPSH de 0,5 m. La pérdida de los equipos, de las curvas de sus fabricantes con este caudal. Es una estimación de diseño: el circuito real lo mide la calibración del caudal.",
  },
  bio: {
    volume: "Volumen del acuario, l", stocking: "Población", light: "baja", medium: "media", heavy: "alta", feeding: "Comida al día, % de la masa de los peces",
    protein: "Proteína en la comida, %", temp: "Temperatura del agua, °C",
    resultTitle: "Resultado", fish: "Peces", feed: "Comida al día", tan: "Amonio (TAN) al día", surface: "Superficie para las bacterias",
    mediaTitle: "Material y filtro por tipo", filterFrom: "filtro desde", from: "desde", filterRow: "Volumen útil del filtro para elegirlo", sponge: "Esponja gruesa", bioballs: "Bio-bolas", ring: "Anillos cerámicos porosos", glass: "Vidrio sinterizado", k1: "Material de lecho móvil (K1)",
    flow: "Caudal por el filtro",
    note: "El amonio de la proteína de la comida, la nitrificación que mantiene una biopelícula con el amonio bajo de un acuario (0,25 g TAN por m² al día a 25 °C) y un factor de seguridad de 2; la superficie eficaz del material es una cifra prudente, no la del fabricante. El caudal: tres renovaciones del acuario por hora, nunca por debajo del oxígeno que necesitan las bacterias. El volumen útil del filtro: el material duplicado para los meses entre limpiezas, una etapa de prefiltrado grueso y las cestas llenas al 75 % (el lecho móvil, a la mitad). Las plantas absorben parte del amonio: un acuario plantado tiene además ese margen.",
  },
  pump: {
    volume: "Volumen del acuario, l", turnover: "Renovaciones por hora", refHead: "Altura del circuito, m", refFlow: "con el caudal, l/h",
    qmax: "Caudal libre de la bomba, l/h", hmax: "Altura de la bomba sin caudal, m",
    resultTitle: "Resultado", need: "Caudal necesario", needHead: "Altura del circuito con ese caudal", point: "Punto de trabajo", share: "Del caudal necesario",
    spare: "Margen de altura de la bomba con el caudal necesario", short: "no llega al caudal necesario",
    chartFlow: "caudal, l/h", chartHead: "altura, m", chartPump: "bomba", chartLoop: "circuito", chartPoint: "punto de trabajo", chartNeed: "caudal necesario",
    note: "La curva de la bomba, de su caja (caudal libre y altura sin caudal, una parábola entre ambos); la altura del circuito, de la calculadora de tubos (crece con el cuadrado del caudal). Una bomba DC trabaja por debajo de su curva con PWM: el margen de altura es lo que permite mantener el caudal cuando se colmatan los filtros.",
  },
};

const BY_LOCALE: Partial<Record<Locale, CalcLabels>> = { en: EN, uk: UK, de: DE, es: ES };
export const calcLabels = (locale: Locale): CalcLabels => BY_LOCALE[locale] ?? EN;
