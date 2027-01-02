import type { SizingContent } from "./types";

export const es: SizingContent = {
  seoTitle: "Calculadora: paneles, aerogeneradores y baterías",
  description: "Calcule su sistema de energía con un año real de precios, sol y viento: red, paneles, aerogeneradores, baterías y consumo. Vea hasta dónde compensa ampliar.",
  hero: {
    eyebrow: "Dimensionar la energía",
    title: "¿Cuánto sol, viento y almacenamiento necesita?",
    lead: "La primera batería trabaja todos los días. La décima espera su oportunidad. En algún punto entre las dos está el tamaño a partir del cual ya no compensa pagar más, y se puede calcular antes de comprar.",
    facts: ["8736 horas reales: un año de precios, sol y viento", "Red, paneles, aerogeneradores, baterías y consumo, juntos", "Calcula en su navegador; sus datos no salen de él"],
    go: "Ir a la calculadora",
    learn: "Cómo aprende el sistema",
    alt: "Una isla de noche: cinco baterías, cada una mayor que la anterior, y una persona que elige. Encima, dos líneas: el ahorro se curva y el precio sube recto. Donde más se separan, la batería está iluminada",
  },
  intro: {
    eyebrow: "Por dónde empieza todo",
    title: "El ahorro se decide ya en el proyecto",
    text: [
      "Un sistema de energía es la red, la generación, el almacenamiento y el consumo. Desde fuera, el tiempo y los precios influyen en él cada hora, y las previsiones le dicen qué esperar. Todo eso va directo a la factura.",
      "Una batería pequeña no guarda todo el sol del día, una demasiado grande se queda parada y una conexión débil no deja aprovechar una hora barata. Ningún control lo arregla después. Por eso conviene calcular los tamaños antes de comprar nada.",
    ],
    cards: [
      { title: "Red", text: "Da la energía que falta y se lleva la que sobra. La potencia de la conexión decide a qué ritmo se cargan las baterías en las horas baratas y cuánto sol se puede vender." },
      { title: "Generación", text: "Cada kilovatio de paneles o aerogeneradores reduce lo que se compra. La energía que más vale es la que usted mismo consume; vendida da mucho menos. Por eso cada kilovatio más rinde un poco menos que el anterior." },
      { title: "Almacenamiento", text: "Lleva la energía de una hora barata a una cara. La capacidad marca cuánta y la potencia, a qué ritmo. Mucha capacidad con poca potencia no llega a entregarlo todo en el pico de la noche." },
      { title: "Consumo", text: "Importa cuánto, pero también cuándo. Un taller que trabaja de día toma el sol directamente. Una casa despierta por la noche y necesita una batería." },
      { title: "Tiempo y precios de ahora", text: "El sol, el viento, la temperatura y el precio cambian cada hora. Cuanto mayores son los vaivenes, más puede ganar una batería." },
      { title: "Previsiones", text: "Para dejar sitio al sol de mañana hay que saber de él hoy. En la demo, los errores de previsión se llevaron cerca de una quinta parte de lo que las baterías podían haber ahorrado." },
    ],
    halves: {
      alt: "A la izquierda se elige sobre un plano una de tres baterías. A la derecha trabaja: el sol y las horas baratas la llenan según el reloj",
      title: "El resultado tiene dos mitades",
      cards: [
        { title: "La configuración", text: "Cuánto instalar de cada cosa. Se decide una vez, para años, y fija lo máximo que se podrá ahorrar." },
        { title: "El uso", text: "Cuándo cargar, cuándo entregar, qué cambiar de hora. Eso lo decide Rasbora cada hora, para acercarse todo lo posible a ese máximo." },
      ],
      note: "La calculadora de abajo cuenta las dos mitades juntas: para cada tamaño recorre un año entero hora a hora y planifica las baterías igual que lo hace el sistema.",
    },
  },
  calcSection: {
    title: "Calculadora de paneles, aerogeneradores y baterías",
    lead: "Parta del ejemplo que más se parezca a su instalación y ponga sus propias cifras. El taller es la instalación de nuestra demo.",
    note: "¿Ya tiene una parte? Póngale precio 0 y solo contará lo nuevo. Los precios de los equipos son orientativos, del mercado alemán de 2026. El mantenimiento suma cada año un 2 % del precio de los paneles y un 3 % del de los aerogeneradores.",
  },
  calc: {
    presetsLabel: "Ejemplo",
    presets: { workshop: "Taller", office: "Oficina", home: "Casa" },
    groups: { use: "Consumo", grid: "Red", pv: "Paneles", wind: "Aerogeneradores", battery: "Baterías" },
    fields: {
      profile: "Cuándo consume", dailyKwh: "Media diaria, kWh",
      tariff: "Tarifa", extraCt: "Suplemento sobre el precio de mercado, ct/kWh", buyCt: "Precio de compra, ct/kWh", sellCt: "Precio de venta, ct/kWh",
      importKw: "Máximo que puede tomar, kW", exportKw: "Máximo que puede verter, kW", demandEurKw: "Cargo por potencia máxima, € por kW al año",
      pvCount: "Número de paneles", pvW: "Potencia de cada uno, W", pvEurKwp: "Precio instalado, € por kW", pvYears: "Vida útil, años",
      windCount: "Número de aerogeneradores", windKw: "Potencia de cada uno, kW", windHubM: "Altura de la torre, m", windEurKw: "Precio instalado, € por kW", windYears: "Vida útil, años",
      batteryCount: "Número de baterías", batteryKwh: "Capacidad de cada una, kWh", batteryKw: "Potencia de cada una, kW", batteryEurKwh: "Precio instalado, € por kWh", batteryYears: "Vida útil, años",
    },
    profiles: { workshop: "Taller, de 7 a 19, menos el fin de semana", office: "Oficina, de 8 a 18 entre semana", shop: "Tienda, de 8 a 20 salvo domingos", constant: "Constante, día y noche", home: "Casa: mañana y noche" },
    tariffs: { market: "Mercado, por horas", fixed: "Precio fijo" },
    units: { pv: "kW", wind: "kW", battery: "kWh" },
    total: "Total",
    noLimit: "sin límite",
    never: "nunca",
    failed: "No se han podido cargar los datos del año. Vuelva a cargar la página.",
    tiles: { before: "Factura mensual solo con la red", after: "Factura mensual con el sistema", invest: "Coste de los equipos", payback: "Años para amortizarlo", own: "Consumo cubierto con lo propio" },
    over: "La conexión se queda corta: a la red le falta potencia {h} horas al año.",
    chart: {
      title: "¿Cuánto instalar?", axis: "Qué variar", saving: "Ahorra al mes", cost: "Cuesta al mes", net: "Diferencia",
      best: "lo mejor", now: "lo suyo", perMonth: "€ al mes", table: "Las mismas cifras en una tabla",
    },
    verdict: {
      best: "Lo mejor son unos {size} {unit}: dejan {net} € al mes por encima de su propio coste.",
      even: "Se queda a cero: el ahorro apenas cubre el coste. Más de unos {size} {unit} no tiene sentido.",
      more: "Compensa incluso con {size} {unit}. Aquí el límite lo ponen el tejado, el terreno o el presupuesto, no la rentabilidad.",
      none: "A este precio no compensa. Empezaría a compensar por debajo de {price} € por {unit}.",
    },
  },
  read: {
    title: "Cómo leer el gráfico",
    lead: "El gráfico cambia el tamaño de un solo elemento. Lo demás queda como usted lo ha puesto.",
    cards: [
      { title: "La curva turquesa es el ahorro", text: "Al principio sube deprisa y luego cada vez más despacio. Los primeros kilovatios hora de una batería trabajan casi a diario; los últimos, unas pocas veces al año." },
      { title: "La línea naranja es el coste", text: "El precio de compra repartido entre los años de vida útil, más el mantenimiento. El doble de equipos cuesta el doble." },
      { title: "Lo mejor está donde más se separan", text: "No donde se cruzan: ahí solo se queda a cero. Y si la línea naranja va siempre por encima, es mejor no comprar." },
    ],
  },
  decides: {
    eyebrow: "Qué decide",
    title: "Por qué a su vecino le sale otra cifra",
    lead: "Cuatro cosas cambian la respuesta más que ninguna otra. Puede probarlas todas en la calculadora.",
    cards: [
      { title: "El sol que sobra", text: "Una batería gana dinero cuando de día hay algo que guardar y por la noche alguien que lo use. Quite los paneles y los aerogeneradores del taller y sus baterías dejarán de compensar.", alt: "De día los paneles llenan la batería; por la noche alimenta la casa" },
      { title: "Los vaivenes del precio", text: "Con precio de mercado, la batería compra en las horas baratas y entrega en las caras. Con precio fijo vive solo de lo que a usted le sobra, y en el taller ya no compensa.", alt: "El precio salta y la batería gana. Con un precio fijo, no hace nada" },
      { title: "La altura de la torre", text: "En Kassel sopla poco viento y, a 37 metros, los aerogeneradores del taller no compensan. Pruebe con 100 metros: dan el doble de energía.", alt: "Un aerogenerador bajo entre árboles da un rayo; uno alto, por encima, da dos" },
      { title: "La conexión y el cargo por potencia", text: "Muchas empresas pagan también por su potencia más alta del año. Entonces la batería recorta ese pico y conviene una mayor. Su tarifa está en la lista de precios de la distribuidora.", alt: "Las barras más altas del consumo se cortan en una línea: la punta la pone la batería" },
    ],
  },
  own: {
    title: "Cómo afinar el cálculo",
    lead: "La calculadora marca la dirección. Para decidir una compra hacen falta sus propios datos.",
    steps: [
      { title: "Registre lo que ya tiene", text: "Empiece por un contador y un registro. Aun sin paneles ni baterías, Rasbora anota cada cuarto de hora el consumo y los precios." },
      { title: "Espere a ver más de una estación", text: "Según 55 días de invierno de la demo, las baterías tardarían 17 años en amortizarse. Según un año entero, nueve y medio. En invierno apenas hay nada que guardar." },
      { title: "Calcule con sus propios días", text: "Los mismos días se pasan por el plan con distintos tamaños. Compare eso, y no el mes anterior a la compra con el posterior." },
      { title: "Compruébelo una vez instalado", text: "El repaso diario muestra cuánto ha ahorrado de verdad el sistema y cuánto se han llevado los errores de previsión." },
    ],
  },
  honest: {
    eyebrow: "Con franqueza",
    title: "Lo que la calculadora no sabe",
    cards: [
      { title: "El tiempo que hace en su zona", text: "El sol y el viento son los de Kassel, en el centro de Alemania, con los paneles hacia el sur a 30°. Más al sur hay más sol y en la costa, más viento." },
      { title: "Los precios futuros", text: "Este es el año 2026. El próximo será distinto, y una batería dura quince." },
      { title: "Sus picos cortos", text: "Aquí el consumo es uniforme dentro de cada hora. Una máquina real salta en segundos, así que recortar picos puede dar más de lo que se ve aquí, o menos." },
      { title: "Impuestos, créditos y ayudas", text: "No están incluidos, ni tampoco el propio sistema de control. El ahorro de las baterías ya lleva descontada una quinta parte: es lo que se llevaron en la demo los errores de previsión." },
    ],
  },
  sources: "Fuentes",
};
