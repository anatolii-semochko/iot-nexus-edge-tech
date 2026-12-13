import type { SlowContent } from "./types";

export const es: SlowContent = {
  title: "Procesos lentos, bajo control",
  description: "Un cultivo en el campo, fresas en un invernadero, un acuario plantado: lo que se hace hoy se ve semanas después. Cómo Nexus Edge y la IA dirigen procesos cuyos resultados llegan despacio, con una cámara, las cifras y un plan.",
  eyebrow: "Soluciones / Procesos lentos",
  lead: "Un cultivo en el campo, fresas en un invernadero, un acuario plantado. Lo que se hace hoy se ve en tres semanas, cuando ya es tarde para corregirlo. Así dirigen Nexus Edge y la IA los procesos cuyos resultados llegan despacio.",
  toc: { story: "La historia", why: "Por qué sale mal", solution: "La solución", analysis: "El análisis", steering: "Dirigir", platform: "Nexus Edge", more: "Otros procesos lentos" },
  story: [
    {
      picture: "farm",
      side: "right",
      caption: "¿Y ahora qué?",
      title: "La granja",
      text: [
        "Un cultivo en el campo, fresas en el invernadero. El cultivo necesita abono y riego, y hay que vigilar las plagas. El invernadero tiene su automatización: el abono y el agua se dosifican solos, con programas de luz para cada fase del crecimiento.",
        "El gasto es alto y una mala decisión cuesta la cosecha. Solo que no se ve enseguida: se ve semanas después, cuando ya no hay nada que salvar.",
      ],
    },
    {
      picture: "tank",
      side: "left",
      caption: "¿Por qué? ¿Y ahora qué? Demasiado tarde...",
      title: "El acuario plantado",
      text: [
        "Una historia que se repite mil veces al día. Alguien monta un acuario plantado, lo planta y pone los peces. Las plantas empiezan a crecer, quizá no tanto como esperaba, pero crecen. Todos contentos.",
        "Unas semanas después el crecimiento se para. Las plantas palidecen y luego mueren. ¿Por qué? La luz, el abono, el CO2: uno de ellos se dosificó mal, y hace tiempo.",
      ],
    },
  ],
  sections: [
    {
      id: "why",
      eyebrow: "Por qué sale mal",
      title: "Lento, con inercia y difícil de ver",
      lead: "El problema no es la falta de cuidado. Está en la naturaleza del proceso.",
      cards: [
        { title: "La velocidad", text: "El crecimiento es tan lento que comparar el antes y el después cuesta: el cambio de un día es menor que la diferencia entre dos fotos." },
        { title: "La inercia", text: "Lo que hacemos ahora se ve después. Cuando el efecto se nota, ya se han tomado otras tres decisiones encima." },
        { title: "Muchas causas a la vez", text: "La luz, los nutrientes, el CO2, la temperatura, el agua: si se cambian dos a la vez, nadie puede decir cuál funcionó." },
        { title: "El ruido", text: "Una semana nublada, una racha de calor, una dosis olvidada: los vaivenes del día a día tapan la tendencia que importa." },
        { title: "El ojo humano", text: "Nadie ve un cambio del cinco por ciento en la superficie de las hojas, ni juzga con justicia un mes de sus propias decisiones. Las personas notan bien una crisis, no miden bien una tendencia." },
      ],
    },
    {
      id: "solution",
      eyebrow: "La solución",
      title: "Una cámara, la IA, el análisis y el resultado en cifras",
      lead: "Si el ojo no puede medirlo, se mide de otra manera: la misma imagen cada día, cifras sacadas de ella y una valoración en palabras.",
      picture: "drone",
      text: [
        "En el campo, un dron con cámara recorre la misma ruta y fumiga donde señala el análisis. En el invernadero, cámaras en un raíl a lo largo de la cumbrera, con la cinta y la dosificación ya automatizadas. En un acuario, una cámara en un trípode que mira las mismas plantas en el mismo momento del programa de luz.",
        "Cada imagen se convierte en un conjunto de cifras y un informe breve que una persona puede leer: qué cambió, si es avance o retroceso, qué hacer.",
      ],
    },
    {
      id: "analysis",
      eyebrow: "El análisis",
      title: "Cómo la imagen se convierte en cifras",
      lead: "Un modelo de IA con visión es bueno juzgando y explicando, y malo midiendo con exactitud. Por eso el análisis es híbrido: la visión artificial mide y la IA juzga.",
      picture: "timeline",
      steps: [
        { title: "La misma imagen, siempre", text: "La cámara se queda en un sitio y con un zoom; una referencia de escala (una regla, un marcador cuadrado) y una carta de color aparecen en cada imagen; la foto se toma en el mismo punto del programa de luz y los colores siguen siendo comparables." },
        { title: "Las cifras, por visión artificial", text: "La superficie foliar y la cobertura verde, la parte amarilla y marrón, la altura según el marcador, el número y el tamaño de los frutos: medidos, no adivinados." },
        { title: "La valoración, por la IA", text: "Manchas, agujeros, el color y la forma de las hojas, la fase de crecimiento: en una respuesta estructurada (un esquema fijo), comparada con la imagen objetivo y con la historia reciente." },
        { title: "La historia como cifras", text: "Los estados anteriores llegan al modelo como una serie de cifras, no como un montón de fotos: más barato y más exacto." },
        { title: "Una calibración que aguanta", text: "Se pasa con regularidad un juego de fotos de referencia con valores conocidos y se fija una versión del modelo. Si las referencias se desvían - un modelo nuevo, una luz nueva -, el resultado no vale hasta que vuelvan a coincidir." },
        { title: "La respuesta", text: "Las cifras actuales, un informe de avance o retroceso, recomendaciones para las dosis (u órdenes, si se permiten) y una previsión de cuándo se alcanzará el objetivo." },
      ],
    },
    {
      id: "steering",
      eyebrow: "Dirigir",
      title: "Dirigir un proceso que responde en semanas",
      lead: "Con una respuesta lenta, el método importa más que la rapidez de reacción.",
      points: [
        "Un cambio cada vez, en pasos pequeños, y luego esperar el tiempo de respuesta propio del proceso antes del siguiente.",
        "Una zona de control: parte de un bancal, un segundo acuario, un rincón del invernadero que se deja como estaba, para ver el efecto de un cambio en lugar de suponerlo.",
        "Un plan para semanas, no para un día: el objetivo, el camino hasta él, los puntos de control donde las cifras se comparan con el plan.",
        "Las dosis cambian dentro de límites de seguridad que fija una persona; en el modo seguro, cada cambio espera la confirmación de una persona.",
      ],
      quote: "El objetivo no es reaccionar más rápido de lo que crecen las plantas, sino que nunca nos sorprendan.",
    },
    {
      id: "platform",
      eyebrow: "Nexus Edge",
      title: "Las cámaras, las dosis y la IA en una plataforma",
      lead: "El análisis es solo la mitad. La otra mitad es actuar en consecuencia, y Nexus Edge lleva las dos.",
      cards: [
        { title: "La galería", text: "Cada imagen con su análisis: los recuadros en lo encontrado, las cifras, el informe; con búsqueda por fecha, por objeto y por resultado." },
        { title: "La historia", text: "Las cifras como series temporales junto a las dosis, la luz y la calidad del agua: la tendencia y sus causas en un gráfico." },
        { title: "Informes y recomendaciones", text: "Informes diarios y semanales en palabras sencillas; el cambio recomendado con su motivo, y la previsión hasta el objetivo." },
        { title: "Adaptación", text: "La IA ve la historia - las decisiones anteriores, sus resultados y los errores - y construye sobre ella la siguiente decisión." },
        { title: "Los procesos actúan", text: "Las bombas dosificadoras, las válvulas de riego y los programas de luz están en la misma plataforma: una recomendación confirmada se convierte en una dosis cambiada, registrada con su autor." },
        { title: "La IA, dentro de límites", text: "Off, Confirm o Auto, por área; las reglas de seguridad que ninguna orden puede romper, la envíe quien la envíe." },
      ],
    },
    {
      id: "more",
      eyebrow: "Otros procesos lentos",
      title: "El mismo enfoque, mucho más allá de granjas y acuarios",
      groups: [
        {
          title: "Plantas y animales",
          items: [
            { title: "Granjas verticales e hidroponía", text: "El crecimiento, el color y la quemadura de las puntas por cámara; la solución nutritiva y la luz dirigidas por las cifras." },
            { title: "Ganado y aves", text: "El peso estimado por cámara, el comportamiento y la actividad: un cambio en el rebaño visto días antes de que sea un problema." },
            { title: "Colmenas", text: "La actividad en la piquera a lo largo de la temporada: una colonia débil detectada a tiempo." },
          ],
        },
        {
          title: "Acuarios",
          items: [
            { title: "Las algas, pronto", text: "Los primeros signos de algas en el cristal y en las hojas, mucho antes de que se extiendan." },
            { title: "El test de CO2 permanente", text: "Su color leído por la cámara: una segunda comprobación, independiente, del CO2." },
            { title: "Los peces", text: "Manchas, aletas, la alimentación: un cambio en la salud visto por la tendencia, no por casualidad." },
          ],
        },
        {
          title: "Energía y edificios",
          items: [
            { title: "Suciedad y nieve en los paneles", text: "Detectadas por una cámara, y la previsión solar corregida: el plan de energía sigue siendo correcto." },
            { title: "La inercia térmica del edificio", text: "La calefacción planifica con las horas que las salas conservan el calor: aprovecha las horas más baratas y mantiene el confort." },
            { title: "Desgaste y obstrucción", text: "Un filtro que se obstruye, una bomba que se desgasta: la tendencia da la fecha del mantenimiento antes de la avería." },
          ],
        },
        {
          title: "Producción",
          items: [
            { title: "El curado del hormigón", text: "Las grietas y la superficie vigiladas mientras fragua el hormigón, con la temperatura y la humedad al lado." },
            { title: "La calidad de pintura y recubrimientos", text: "El acabado comprobado por cámara en la línea: una deriva del proceso detectada antes de que se estropee un lote." },
            { title: "La fermentación", text: "La espuma, el color, la temperatura: un proceso químico lento con su propio plan y sus puntos de control." },
          ],
        },
      ],
    },
  ],
  cta: {
    title: "Verlo en un acuario real",
    lead: "El acuario plantado de la demo funciona con su luz, su CO2, su dosificación y sus sondas, y las páginas para fabricantes de acuarios muestran cada uno en detalle.",
    aquarium: "El acuario en la demo",
    pages: "Sistemas de acuario",
  },
};
