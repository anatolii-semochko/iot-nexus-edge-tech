// The system article's stage 3 in Spanish - translated from the English with care for natural phrasing
// (build-en.ts is the structure: the same pages, sections, pictures and links).
import type { AqDirection, AqSection } from "./types";

export const buildEs: { pages: AqDirection[]; extra: Record<string, AqSection[]> } = {
  pages: [
    {
      slug: "water-path",
      group: "article",
      title: "El circuito del agua: toma, desagüe y tuberías",
      short: "Cómo sale el agua del acuario y cómo vuelve: dos aberturas, un nivel que se mantiene solo, un contralavado de 15 segundos y un circuito sin bolsas de aire.",
      lead: "De cómo sale el agua del acuario y cómo vuelve depende todo lo demás. Bastan unas pocas decisiones sencillas: el nivel se mantiene solo, el biofiltro se lava en 15 segundos y, tras el mantenimiento, no queda aire en las tuberías.",
      sections: [
        {
          title: "Toma y desagüe",
          figure: {
            pic: "water-release",
            alt: "Esquema de toma y desagüe: la toma de fondo, el skimmer de superficie, el filtro mecánico y las llaves de desagüe",
            caption: "La toma y el desagüe. Los números son los del esquema general del sistema",
            layout: "side",
            legend: [1, 4, 5, 6, 7, 8],
          },
          text: [
            "El agua sale del acuario por dos aberturas, y cada una tiene su trabajo.",
            "La toma de fondo 1 alimenta el circuito donde el agua se limpia y se calienta. Por su malla no caben ni sus peces ni sus gambas.",
            "El skimmer de superficie 7 es el rebosadero. Todo lo que sube por encima de su borde va al colector de desagüe 8 y de ahí a la red de saneamiento.",
            "Justo después de la toma está el filtro mecánico 4. Retiene la suciedad gruesa y media antes de que llegue a las sondas y a la bomba. Abajo tiene la llave 5. Ábrala unos segundos y el filtro se limpia solo. Déjela abierta y por ella se vacía el acuario entero, sin manguera ni cubo.",
          ],
        },
        {
          title: "Un nivel que se mantiene solo",
          text: [
            "El nivel del agua no lo regula nadie: lo marca el borde del rebosadero 7. Toda el agua nueva que entra sale por el borde en la misma cantidad, con la película de la superficie y los restos de comida. Por eso el cambio de agua siempre es exacto: basta contar los litros que entran.",
            "El rebosadero también se lleva agua recién tratada. Dosifique los abonos en otro momento; si no, parte de la dosis se irá por el desagüe antes de que la aprovechen las plantas.",
            "Dos sensores protegen de los accidentes:",
          ],
          points: [
            "El sensor de nivel 24 ve que el agua sube: el rebosadero o el desagüe está atascado. El sistema corta el agua nueva al momento.",
            "El sensor de fugas 25 está en el suelo, bajo el mueble. Detecta lo que no se ve en el acuario: una unión que gotea, un filtro agrietado, una manguera que se ha soltado.",
          ],
        },
        {
          title: "Tres formas de sacar el tubo del acuario",
          points: [
            "Por el fondo. El tubo no se ve y es lo más fiable. El cristal se taladra al fabricar el acuario.",
            "Por la pared lateral, a la altura del nivel. Igual de fiable, aunque el tubo se ve de lado.",
            "Por encima del borde, con un sifón: un tubo curvado y lleno de agua. No hay que taladrar, pero una sola burbuja de aire corta el flujo: el desagüe se para y el agua nueva sigue entrando. Sin el sensor de nivel 24 se inunda la habitación; con él, el sistema corta el agua y da la alarma. Use el sifón solo cuando el cristal no se pueda taladrar.",
          ],
        },
        {
          title: "Contralavado en quince segundos",
          text: ["En el biofiltro se acumula lodo y el agua pasa cada vez peor. Casi siempre basta con hacerla correr al revés un momento, sin abrir el filtro:"],
          steps: [
            "Pare la bomba 12.",
            "Cierre la llave de la toma 2.",
            "Abra la llave de contralavado 6 durante 10-15 segundos. El agua del acuario atraviesa el filtro en sentido contrario, levanta el lodo y se lo lleva al desagüe.",
            "Cierre la 6, abra la 2 y ponga en marcha la bomba.",
          ],
          points: [
            "Solo se pierden unos litros, y los devuelve el siguiente cambio de agua.",
            "La llave 6 está en el punto más bajo de la tubería, así que con el lodo sale también el sedimento que había allí.",
            "Si ha servido, lo dirá la gráfica de obstrucción: la misma que aconsejó lavar el filtro.",
          ],
        },
        {
          title: "Reglas para las tuberías",
          points: [
            "Las derivaciones entran en la tubería por arriba: las sondas 9, el agua nueva 23, los abonos 29. La suciedad pesa más que el agua y avanza por el fondo, así que no llega a las válvulas ni a los sensores. Solo el desagüe 6 entra por abajo.",
            "El agua llena el circuito de abajo arriba y empuja el aire hacia fuera: al acuario y por las purgas automáticas de los puntos altos (9, 30, 39). Aquí no hay bolsas de aire, esas que tanto complican arrancar un filtro externo después de limpiarlo.",
            "Para el mantenimiento, las llaves 2 y 41 separan el circuito del acuario y la purga 3 deja entrar aire para que el agua baje. Solo queda en los vasos de los filtros.",
            "Hay un racor a cada lado de cada equipo. Cualquiera se desmonta sin vaciar el acuario.",
            "Cada llave y cada codo se lleva un poco de caudal. El sistema no lo adivina: al calibrar mide su circuito real, por separado para cada camino a través de los filtros.",
          ],
          links: [
            { label: "Circulación: el caudal y su calibración", page: "circulation" },
            { label: "Cambio de agua: las dosis y sus protecciones", page: "water-change" },
            { label: "Seguridad y avisos", page: "safety" },
          ],
        },
        {
          title: "Qué grosor de tubo elegir",
          text: [
            "En un tubo demasiado fino el agua hace ruido y la bomba gasta su fuerza en el rozamiento. Uno demasiado grueso cuesta más, y el agua va tan despacio que la suciedad se deposita.",
            "El diámetro correcto depende del caudal que necesita el acuario y de la longitud del circuito. Ponga sus números:",
          ],
          calc: "pipe",
          links: [{ label: "Diseño y construcción de sistemas automatizados de mantenimiento del acuario: enfoques, problemas, soluciones", page: "system" }],
        },
      ],
    },
    {
      slug: "co2-system",
      group: "article",
      title: "CO2 para el acuario plantado: fuentes, dosificación, disolución",
      seoTitle: "CO2 para el acuario plantado: fuentes y dosis",
      short: "De dónde sale el CO2, cuánto necesita el acuario y cómo saberlo, cómo llega el gas al agua, y el sistema de CO2 de Rasbora, pensado para que nada se pierda y nada necesite manos.",
      lead: "Las plantas están hechas de carbono, y en un acuario densamente plantado los peces y el aire no aportan suficiente. El CO2 añadido marca la diferencia entre plantas que sobreviven y plantas que crecen, y es la parte del acuario que más atención pide. Aquí está toda la cadena, y cómo puede funcionar sin que nadie la vigile.",
      sections: [
        {
          title: "Por qué un acuario plantado necesita CO2",
          text: [
            "Cerca del 45 % de la masa seca de una planta es carbono. Una planta acuática lo toma del agua por las hojas - como CO2 disuelto y, peor y solo algunas especies, como bicarbonato -, no por las raíces. En el acuario, el CO2 procede de la respiración de peces y bacterias y, lentamente, del aire a través de la superficie. Para unas pocas plantas basta; para una plantación densa y de crecimiento rápido es el límite que todo lo demás espera: más luz y más abono sin carbono solo hacen crecer algas.",
            "Un sistema de CO2 tiene tres partes: la fuente, la dosificación y la disolución del gas en el agua. Cada una existe en varias formas.",
          ],
        },
        {
          title: "Fuentes",
          figure: {
            pic: "aq-co2-sources",
            alt: "Cinco fuentes de CO2 una junto a otra: pastillas, una minibombona, un generador de dos botellas, un generador de acero, una bombona de CO2 líquido",
            caption: "De izquierda a derecha: pastillas, una minibombona desechable, el generador de dos botellas, el generador de acero de presión media, la bombona de CO2 líquido",
            layout: "full",
          },
          points: [
            "Pastillas o carbono líquido: sin equipo, un inicio y una dosificación sencillos; pero los consumibles son caros, la dosificación es manual y solo sirven para acuarios muy pequeños. Las pastillas podrían automatizarse con una tolva, pero ese dinero rinde más en otra fuente.",
            "Minibombonas desechables: poco equipo, pero cada una contiene unas decenas de gramos; cambiarlas a menudo las encarece y tiene ocupada a una persona.",
            "Un generador de baja presión (1 - 3 bar): botellas de plástico con agua, bicarbonato y ácido cítrico; el CO2 más barato en casa, hecho con lo que se tiene a mano. La presión sube y baja con la reacción, y la dosificación con ella; una carga dura semanas como mucho y las botellas piden vigilancia.",
            "Un generador de presión media (20 - 30 bar): un cilindro de acero de 1 - 5 litros con una boca ancha para recargarlo; el mismo bicarbonato y el mismo ácido de cualquier supermercado, barato y duradero. La presión baja despacio y de forma regular, sin saltos, y la regulación es cómoda. Su límite es la cantidad: un litro de recipiente da unos 40 g de CO2.",
            "Una bombona de alta presión con CO2 líquido (1 - 15 litros): la referencia; unos 750 g de CO2 por litro de bombona a unos 57 bar constantes (a 20 °C), meses de autonomía, dosificación estable. Su condición es tener cerca un servicio de recarga, y no todo el mundo lo tiene.",
          ],
          text: [
            "La diferencia en números: para guardar como gas a 25 bar el CO2 de un litro de bombona líquida hace falta un recipiente de unos 15 litros, y un generador de unos 18 litros, porque los reactivos y su disolución ocupan su parte del espacio. La elección del autor tras años con bombona líquida y sin servicio de recarga cerca: el generador de presión media.",
          ],
        },
        {
          title: "Estación de generación de CO2",
          figure: { pic: "co2-station-scheme", alt: "El plano de la estación de generación de CO2", layout: "side" },
          text: [
            "¿Un acuario grande o varios? ¿Ningún servicio de recarga de CO2 líquido cerca? ¿Los generadores habituales hay que recargarlos demasiado a menudo? Hay una solución.",
          ],
          points: [
            "Los generadores solo producen el gas y las botellas de alta presión lo guardan: la reserva crece con cada botella, hasta un año o más.",
            "Los generadores se llenan casi hasta arriba y se recargan como grupo entero: pocas sesiones al año, cuando convenga.",
            "El suministro de CO2 no se detiene mientras se recargan los generadores.",
            "Un separador de humedad de tres etapas da gas seco: se cuidan las botellas, el regulador y la válvula.",
            "Las válvulas de seguridad y antirretorno protegen cada parte; la presión del almacenamiento es de 25 bar, menos de la mitad que en una botella de CO2 líquido.",
            "Un sensor de presión en lugar del manómetro, y Rasbora cuenta para cuántos días alcanza la reserva.",
            "Reactivos baratos que se venden en todas partes: bicarbonato y ácido cítrico.",
            "La calculadora del artículo dimensiona las botellas, las sesiones, los reactivos y su precio.",
          ],
          links: [{ label: "La estación de generación de CO2: gas para un año sin recargar botellas", page: "co2-generator-station" }],
        },
        {
          title: "Cuánto CO2",
          points: [
            "La necesidad depende del volumen de agua, de la superficie por la que escapa el gas, de las plantas - su cantidad y sus especies -, de los peces que aportan el suyo, de la temperatura y de la química del agua. No hay un número universal de burbujas; hay un nivel en el agua que mantener: unos 20 - 30 mg/L en un acuario plantado.",
            "Poco: crecimiento lento, hojas nuevas pequeñas y pálidas, tallos que se estiran y luego se deshacen, y algas - sobre todo el alga barba negra - ocupando el sitio de las plantas.",
            "Demasiado: peces boqueando en la superficie, gambas saliendo del agua y, por la mañana, peces muertos. El CO2 solo se dosifica mientras hay luz y las plantas lo consumen, nunca de noche.",
          ],
        },
        {
          title: "Cómo se conoce el nivel",
          figure: {
            pic: "aq-co2-checkers-es",
            alt: "Tres test permanentes de CO2: azul - poco CO2, verde - óptimo, amarillo - demasiado",
            caption: "Test permanentes: el color del líquido de referencia indica el CO2 del agua; verde son unos 30 mg/L",
            layout: "full",
          },
          points: [
            "Un contador de burbujas muestra el flujo de gas, no cuánto se ha disuelto.",
            "Un test permanente (drop checker): una solución de referencia de 4 °dKH cuyo color sigue al CO2 del agua; azul, poco; verde, unos 30 mg/L; amarillo, demasiado. Reacciona con una hora de retraso.",
            "pH y KH: el CO2 se calcula a partir de ellos con una tabla; una sonda da el pH cada segundo.",
            "La caída del pH, la forma más robusta: el pH del agua sin CO2 añadido (por la mañana, tras la noche) es la base; una caída de alrededor de 1,0 significa unos 30 mg/L, sea cual sea el KH. Así dosifica el sistema por defecto.",
          ],
          links: [{ label: "CO2: los modos de control", page: "co2" }],
        },
        {
          title: "Cómo se disuelve el gas",
          figure: {
            pic: "aq-co2-dissolving",
            alt: "Seis formas de disolver CO2: difusor cerámico, escalera de burbujas, campana, espiral de vidrio - en el acuario; atomizador en línea y reactor de contracorriente - en la línea",
            caption: "En el acuario: difusor cerámico, escalera de burbujas, campana, espiral de vidrio. En la línea: atomizador, reactor",
            layout: "full",
          },
          points: [
            "Un difusor cerámico en el acuario: barato y visible, una niebla de burbujas finas. Parte llega a la superficie y se escapa; con las semanas y los meses la cerámica se obstruye, las burbujas crecen y se pierde más gas; hay que limpiarlo o cambiarlo.",
            "Una espiral de vidrio, también en el acuario: el gas baja por un tubo lateral, sube por una espiral de vidrio dentro de un cuerpo de vidrio y sale por un disco cerámico en lo alto. La espiral muestra las burbujas como un contador integrado e impide que el agua vuelva a la línea; el disco da la niebla, y se obstruye como cualquier cerámica.",
            "Escalera de burbujas y campana: el gas sube en zigzag por el acuario o se acumula bajo una copa; sencillo, y lo más lento.",
            "Un atomizador en línea: un disco cerámico en la línea del filtro, y la niebla se disuelve camino del acuario; necesita más presión y se obstruye igual.",
            "Un reactor: un recipiente en la línea donde el agua baja y las burbujas suben contra ella hasta disolverse; prácticamente todo el gas pasa al agua, no hay nada que limpiar, pero se lleva algo de caudal.",
            "Un reactor ciclónico (de vórtice): el agua entra de forma tangencial y gira, manteniendo las burbujas más tiempo en la corriente; la forma más eficaz, y el gas no necesita ninguna difusión fina.",
          ],
          text: [
            "Las cifras que se publican para cada método - de «50 %» a «casi 100 %» - son estimaciones, no mediciones, y dependen más de la colocación y del caudal que del aparato. Un sistema que mide el pH ve el resultado real: cuánto ha bajado el pH con el gas dosificado.",
          ],
        },
        {
          title: "Los problemas habituales",
          points: [
            "La dosis deriva con la presión del gas: la presión de un generador baja, un regulador se desajusta.",
            "Hay que vigilar el contador de burbujas y reajustar la válvula de aguja una y otra vez.",
            "Hay que comprobar el pH a diario.",
            "La reserva se agota sin aviso, y las plantas pasan días sin CO2.",
            "Una sobredosis asfixia a los peces.",
            "El mantenimiento del filtro pierde el gas ya dosificado y aún no disuelto: el acuario recibe menos de lo previsto y los días siguientes más; un suministro inestable que paga el biotopo.",
          ],
        },
        {
          title: "El sistema de CO2 de Rasbora",
          figure: {
            pic: "co2-circulating-mode",
            alt: "El sistema de CO2 en funcionamiento: el separador de aire, la cámara de inyección, la línea de dosificación desde la reserva de CO2 y el reactor",
            caption: "En funcionamiento: el gas se disuelve en el reactor",
            layout: "side",
            legend: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
          },
          points: [
            "El separador de aire 30. El aire entra en el circuito en el primer llenado, tras el mantenimiento de los filtros o por una junta en el lado de aspiración de la bomba. En un reactor ocupa el sitio del agua donde se disuelve el CO2, y la disolución cae, hasta cero cuando el aire llena la cámara. El separador atrapa el aire por gravedad y su purga automática lo deja salir: el gas sube y se va, el agua sigue hacia el reactor.",
            "La cámara de inyección 31. El CO2 entra por abajo a través del antirretorno 38, y el agua lleva las burbujas al reactor. Opciones para disolver más rápido: una entrada tangencial en la base de su tubo, la entrada de CO2 justo después y deflectores que rompen las burbujas.",
            "La línea de dosificación 33 - 38: la reserva, el sensor de presión 34, la electroválvula 35, la válvula de aguja 36 y el contador óptico de burbujas 37. El contador es lo que le falta a la línea habitual: el sistema cuenta las burbujas y abre la válvula 35 justo para las que hacen falta en ese momento, así que la válvula de aguja y la presión de la reserva dejan de ser críticas; basta con que las burbujas suban.",
            "El reactor 32: el agua baja por la pared y las burbujas suben contra ella hasta desaparecer. Una entrada tangencial en el cabezal hace girar el agua y unos deflectores bajo el cabezal rompen las burbujas: la eficacia de un ciclón en un reactor de contracorriente.",
            "La purga del reactor 39 con su electroválvula 40. Con los días, los gases que no se disuelven - el nitrógeno y el oxígeno del propio agua, que pasan a las burbujas mientras el CO2 las abandona - se acumulan arriba y bajan el nivel de trabajo. El sistema abre la válvula 40 cada mañana antes de empezar con el CO2, cuando la noche ha disuelto el último CO2 del día anterior: solo sale lo que no debe estar ahí.",
          ],
        },
        {
          title: "Nada se pierde en el mantenimiento",
          figure: {
            pic: "co2-stopped-mode",
            alt: "El sistema de CO2 parado para el mantenimiento: el gas retenido bajo los cabezales de la cámara de inyección y del reactor",
            caption: "Parado para el mantenimiento: el gas se queda en las cámaras",
            layout: "side",
            legend: [30, 31, 32],
          },
          text: [
            "Para el mantenimiento se para la circulación, se aísla el circuito y se vacía. En un sistema habitual, el gas dosificado y aún no disuelto vuelve por la línea y se pierde: al acuario le falta su ración. Aquí las cámaras 31 y 32 funcionan como dos válvulas antirretorno de gas en sentidos opuestos: el CO2 dosificado se queda bajo sus cabezales hasta que vuelve la circulación, y el acuario recibe su dosis diaria completa.",
          ],
        },
        {
          title: "Lo que aporta",
          points: [
            "Se disuelve prácticamente todo el gas dosificado, y el aire y los gases ajenos se retiran solos: el reactor mantiene su eficacia durante meses.",
            "Ningún difusor que limpiar o cambiar, ningún consumible.",
            "Nada se pierde en el mantenimiento: la dosis diaria sigue siendo la dosis diaria.",
            "La dosis la marca lo que muestra el agua - la caída del pH - y las burbujas se cuentan; el ajuste de la válvula de aguja y la presión de la reserva importan mucho menos. No nada: el tamaño de una burbuja cambia con la presión, por eso la última palabra la tiene el pH, no el contador.",
            "La reserva está vigilada: su tendencia de presión da los días que quedan, y la persona lo sabe antes de que se acabe.",
            "Sirve cualquier fuente de gas: un generador, una bombona líquida, baja o alta presión.",
            "A la persona le queda un solo trabajo: reponer la reserva.",
          ],
          links: [
            { label: "CO2: el control y la protección", page: "co2" },
            { label: "Cómo está construido el sistema", page: "system" },
          ],
        },
      ],
    },
    {
      slug: "camera-and-nodes",
      group: "article",
      title: "La cámara con IA y los nodos: qué se conecta dónde",
      short: "La cámara vigila las plantas y los peces; los nodos manejan los equipos. Qué hace cada nodo y cómo elegir el conjunto para su acuario.",
      lead: "Las sondas miden el agua y la cámara ve cómo les va en ella a las plantas y a los peces. Todos los demás equipos se conectan a unas pocas placas pequeñas: los nodos. Puede empezar con uno y añadir el resto cuando haga falta.",
      sections: [
        {
          title: "La cámara con IA 48",
          text: [
            "La cámara fotografía el acuario según un horario y la IA examina las fotos. Ve si las plantas crecen, de qué color son las hojas, cómo se comportan los peces, dónde empiezan las algas y qué color tiene el test permanente de CO2.",
            "Es una comprobación independiente de todo lo demás. Si a las plantas les falta abono, CO2 o luz, las hojas lo muestran mucho antes que cualquier test.",
            "Las fotos van por MQTT al proceso AI Analyzer. Este las pasa al modelo y guarda la respuesta junto a la foto, en la galería del acuario y en el historial.",
          ],
        },
        {
          title: "Por qué el análisis es fiable",
          points: [
            "Primero, un examen. El modelo se prueba con fotos cuya respuesta ya se conoce, y solo después se le confía su acuario.",
            "Una comparación, no una sola foto. Las hojas de esta semana se ponen junto a las de la anterior.",
            "Hay una meta. Usted muestra cómo debe llegar a ser el acuario, y la IA dice no solo qué va mal, sino también cuánto falta.",
            "Un segundo testigo. El color del test permanente se compara con el CO2 calculado a partir de la sonda de pH.",
            "La última palabra es suya. Los informes Tank Health y Plant Growth salen según un horario; el asistente los explica y propone cambios. Por su cuenta solo cambia aquello para lo que usted le ha dado permiso.",
          ],
        },
        {
          title: "Los nodos",
          text: [
            "Un nodo es una pequeña placa STM32 que está junto a los equipos. Todos comparten un bus CAN: dos hilos y la alimentación a lo largo del mueble. La cámara se une por la red.",
            "Cada nodo es un paquete de la Biblioteca. Los procesos no buscan una placa, sino un papel: «bomba», «sensor de nivel». Por eso un nodo se puede cambiar o añadir sin rehacer lo demás. Los números son posiciones del esquema general.",
          ],
          partsGrid: "plain",
          parts: [
            { title: "Aquarium Control: la base", text: ["Uno por acuario. Temperaturas del agua y de la habitación, la bomba 12 con el sensor de caudal 13, el calentador 26, el UV 10, el compresor de aire 45, los sensores de nivel 24, el sensor de fugas 25, los filtros internos. Agua nueva: la válvula 20, el sensor de caudal 21, la presión."] },
            { title: "CO2 Control", text: ["La sonda de pH con su temperatura (en la cámara 9), la presión de la reserva 34, el contador de burbujas 37, la válvula de CO2 35."] },
            { title: "Water Quality", text: ["Oxígeno disuelto, conductividad, NO3 y NH4: todas las sondas en la cámara 9."] },
            { title: "Nutrient Dosing", text: ["Cinco bombas 28 con control de corriente y los sensores de nivel de cinco depósitos 27."] },
            { title: "Light Control", text: ["Ocho canales principales con su potencia medida y cuatro canales externos de regulación 47. Lo acompaña el panel de luz, con pantalla y botones."] },
            { title: "La cámara con IA 48", text: ["Un nodo aparte: envía las fotos por la red mediante MQTT."] },
          ],
          points: [
            "Cada nodo tiene un zumbador y tres de ellos, además, LED de estado: usted se entera de un problema sin mirar la pantalla.",
            "El sensor de fugas 25 tiene su propia entrada en el nodo base. La válvula de purga del reactor 40 y la lluvia 43 ocupan por ahora canales libres: tendrán su propio papel en las próximas versiones de las placas.",
          ],
        },
        {
          title: "Qué configuración conviene a su acuario",
          text: ["Empiece por el propio acuario: quién vive en él y de qué dependen esos animales y plantas. Después añada lo que pide su objetivo. Aquí tiene seis tipos comunes de acuario de agua dulce y una tabla con lo que necesita cada uno."],
          partsGrid: "plain",
          parts: [
            { title: "Acuario comunitario", text: ["Peces pacíficos y algunas plantas poco exigentes. Necesita una temperatura estable, un filtro que funcione y cambios de agua regulares, y de todo eso se ocupa el nodo básico. Empiece por él si aún no ha decidido cómo será el acuario."] },
            { title: "Plantas sin CO2", text: ["Crece despacio y perdona un cambio de agua olvidado. Bastan el nodo básico, una luz moderada con un día corto y una dosis pequeña de abono. No ponga luz fuerte sin CO2: alimenta a las algas, no a las plantas."] },
            { title: "Plantado con CO2", text: ["El crecimiento rápido se apoya a la vez en la luz, el CO2 y los abonos. Si refuerza solo uno, ganan las algas. Por eso conviene tomar los tres nodos juntos, un caudal que llegue a cada rincón y aireación de noche, cuando las propias plantas consumen oxígeno."] },
            { title: "Discos", text: ["Peces de agua cálida y muy limpia: 28-30 °C. Las guías aconsejan cambiar hasta la mitad del agua por semana; el sistema reparte esa cantidad en pequeñas porciones diarias y las calienta con el mismo calentador. El agua cálida retiene menos oxígeno, así que la aireación es imprescindible, y la tendencia del NO3 muestra si los cambios bastan."] },
            { title: "Cíclidos del Malaui", text: ["El acuario está muy poblado, así que lo primero es la filtración y el oxígeno: elija la bomba y el biofiltro con margen y no apague la aireación. El agua debe ser dura y alcalina. La arena de coral la mantiene así, y las sondas de pH y conductividad muestran que no cambia."] },
            { title: "Gambas", text: ["La estabilidad importa más que una cifra exacta. La sonda principal es la de conductividad: muestra cuántas sales hay en el agua. Añada el agua nueva en porciones pequeñas y, para las especies de agua blanda, use agua de ósmosis con minerales. Ponga una esponja en la toma para que no aspire a las crías y evite los medicamentos con cobre."] },
          ],
          matrix: {
            caption: "Qué necesita cada tipo de acuario",
            levels: ["no hace falta", "conviene", "necesario"],
            head: ["Comunitario", "Plantas sin CO2", "Plantas con CO2", "Discos", "Malaui", "Gambas"],
            rows: [
              { label: "Aquarium Control: la base", cells: [2, 2, 2, 2, 2, 2] },
              { label: "Sensor de fugas (25)", cells: [2, 2, 2, 2, 2, 2] },
              { label: "Light Control", cells: [0, 1, 2, 1, 0, 0] },
              { label: "CO2 Control", cells: [0, 0, 2, 0, 0, 0] },
              { label: "Nutrient Dosing", cells: [0, 1, 2, 0, 0, 0] },
              { label: "Water Quality", cells: [0, 0, 1, 1, 1, 2] },
              { label: "Aireación (45, 46)", cells: [0, 0, 1, 2, 2, 1] },
              { label: "Esterilizador UV (10)", cells: [0, 0, 1, 1, 1, 0] },
              { label: "Cámara con IA (48)", cells: [0, 1, 1, 1, 1, 1] },
            ],
            note: "El esquema es para agua dulce. Un acuario marino necesita además un skimmer, control de la salinidad y relleno automático.",
          },
        },
        {
          title: "Qué añadir según su objetivo",
          text: ["Quien viaja a menudo equipa el mismo acuario de otra manera que quien lo prepara para un concurso. Estos son seis objetivos frecuentes y lo que conviene añadir primero en cada uno."],
          partsGrid: "plain",
          parts: [
            { title: "Menos rutina", text: ["El cambio de agua automático (16-25) y el sensor de caudal (13), que avisa a tiempo de que el filtro se obstruye. Si hay plantas, también la dosificación de abonos."] },
            { title: "Viajes frecuentes", text: ["Reservas contadas en días, el sensor de fugas (25), avisos al teléfono y un pequeño SAI para el controlador."] },
            { title: "Crecimiento rápido y aquascaping", text: ["CO2, luz por Wh al día, abonos diarios y una cámara con IA con una imagen objetivo: cómo debe llegar a ser el acuario."] },
            { title: "Cría y especies delicadas", text: ["Water Quality, pequeños cambios de agua diarios y un segundo termostato en el calentador. La cámara ayuda a notar un cambio de comportamiento."] },
            { title: "Entender qué ocurre en el acuario", text: ["Las sondas y la cámara juntas: las sondas miden el agua y la cámara ve cómo actúa sobre los seres vivos. El historial muestra la relación y el asistente la explica."] },
            { title: "Presupuesto ajustado", text: ["Primero el nodo básico; el resto después, de uno en uno. Una lámpara existente con entrada de regulación puede quedarse."] },
          ],
          links: [{ label: "Un acuario que funciona solo durante un año", page: "autonomy" }],
        },
        {
          title: "En qué orden añadir los nodos",
          text: [
            "¿La placa aún no está lista? Ponga en marcha el nodo como virtual: el sistema lo simula junto con sus equipos. Usted ajusta el control, las reglas y los paneles, y después pasa a la placa real.",
          ],
          steps: [
            "Aquarium Control, siempre. Temperatura, caudal, calentador, nivel, cambio de agua. Si no hay circuito externo, la bomba y su sensor simplemente no se ponen.",
            "CO2 Control, si las plantas reciben CO2. Sin CO2, la sonda de pH se puede conectar a Water Quality.",
            "Nutrient Dosing, si abona todos los días. Un acuario plantado lo necesita.",
            "Water Quality, para seguir el oxígeno y los nutrientes. Cada sonda es opcional.",
            "Light Control, para contar la luz en Wh al día. Su lámpara también sirve si tiene entrada de regulación.",
            "La cámara con IA, el último paso y el más interesante: el sistema empieza a ver el resultado.",
          ],
          links: [
            { label: "Cómo está construido el sistema", page: "system" },
            { label: "Seguridad y avisos", page: "safety" },
          ],
        },
      ],
    },
  ],
  extra: {
    "water-quality": [
      {
        title: "La cámara de sondas",
        figure: {
          pic: "aq-probe-chamber",
          alt: "La cámara de sondas en la línea principal: sondas enroscadas desde arriba con sus cables, una purga de aire automática",
          caption: "La cámara de sondas 9: el agua entra y sale por la base, las sondas desde arriba, la purga de aire",
          layout: "side",
        },
        text: [
          "Las sondas no cuelgan en el acuario: están en la cámara de sondas 9 del circuito, un vaso ancho donde el caudal se frena, con tomas para sondas que se enroscan desde arriba y una purga automática que deja salir el aire y se cierra con el agua de dentro. Una sonda sale para limpiarla y calibrarla sin herramientas y sin tocar el acuario.",
          "Lo importante es dónde está la cámara: después del filtro mecánico, para que las sondas se mantengan limpias más tiempo, y antes de todo lo que cambia el agua - el UV, las bacterias del biofiltro, el calentador, los abonos, el CO2. Las sondas miden el agua del acuario, no la que el circuito acaba de tratar. La línea principal atraviesa la base de la cámara - el agua entra y sale por abajo - y la cámara es alta, así que las sondas terminan muy por encima: junto a los sensores el caudal se frena, y la suciedad pesada sigue por la línea en lugar de asentarse alrededor de las sondas.",
        ],
      },
      {
        title: "Qué sondas",
        points: [
          "pH, un electrodo de vidrio: la base del control de CO2. Envejece - la pendiente baja mes a mes -, así que se calibra con dos tampones (7,00 y 4,01) y se cambia al cabo de uno o dos años.",
          "Temperatura: para el calentador y para las lecturas de pH y CE, que dependen de ella.",
          "CE / TDS, dos electrodos de grafito o de acero: robusta y estable, muestra el total de sales disueltas, cómo mueven el agua los abonos y los cambios.",
          "Oxígeno disuelto, galvánica u óptica. Una sonda galvánica consume su ánodo y su electrolito incluso en reposo, necesita agua que pase junto a ella - la cámara se la da - y deriva; una óptica (luminiscente) cuesta más, apenas deriva, no necesita caudal y solo de vez en cuando una tapa nueva.",
          "NO3 y NH4, electrodos de ion selectivo: muestran bien la tendencia y peor el valor absoluto. Derivan más rápido que el pH, y otros iones interfieren: el potasio, que un acuario plantado recibe a diario, desplaza la lectura de amonio. Por eso se calibran más a menudo y se comparan con test de gotas.",
          "Lo que queda para los test: KH, GH, PO4, Fe. El KH es el más importante: con él, el control de CO2 convierte un objetivo en mg/L en un objetivo de pH.",
        ],
      },
      {
        title: "Sondas en una misma agua",
        text: [
          "El agua conduce, así que todas las sondas, bombas y calentadores que hay en ella comparten un mismo camino eléctrico. Una pequeña tensión de un vecino desplaza el pH unas décimas: el clásico «el pH salta cuando arranca la bomba». Dos medidas funcionan juntas: el circuito de cada sonda aislado galvánicamente en el nodo y las sondas sensibles separadas en cámaras distintas; por eso el esquema tiene dos cámaras 9.",
        ],
      },
      {
        title: "¿Mide bien la sonda?",
        points: [
          "Una calibración guiada con soluciones de referencia, en la que cada paso espera una lectura estable.",
          "Cada test manual se compara con su sonda: una diferencia mayor que la tolerancia pide una calibración.",
          "El test permanente en las fotos de la cámara con IA: una lectura independiente del CO2 junto a la de la sonda de pH.",
          "Para el valor del que más depende el control - el pH -, una segunda sonda en otra cámara es el seguro más barato: dos sondas que no coinciden son un aviso, no un acuario perdido.",
        ],
        links: [
          { label: "Calibrar las sondas", page: "calibration-probes" },
          { label: "Comprobaciones cruzadas con instrumentos externos", page: "calibration-cross-checks" },
        ],
      },
    ],
    filtration: [
      {
        title: "Los filtros en el esquema",
        figure: {
          pic: "filtration",
          alt: "El esquema de filtración: el esterilizador UV, el filtro biológico, la bomba, el sensor de caudal y el filtro ascendente con su bypass",
          caption: "La filtración: UV, el biofiltro, la bomba, el filtro ascendente en su bypass",
          layout: "full",
          legend: [10, 11, 12, 13, 14, 15],
        },
        text: [
          "El agua llega a los filtros ya sin suciedad gruesa (el filtro mecánico 4) y ya medida (la cámara de sondas 9). El UV 10 va antes del biofiltro 11, que absorbe lo que deja el UV; la bomba 12, después del biofiltro, que la mantiene limpia; el filtro ascendente 14 cuelga de un bypass tras la bomba y la válvula 15 lo conecta o lo aísla.",
        ],
      },
      {
        title: "El filtro biológico",
        text: [
          "El biofiltro es el riñón del acuario: las bacterias de su material convierten el amoníaco de los peces y de la descomposición en nitrato. Necesitan superficie, oxígeno con el caudal y tiempo; un filtro pequeño para su acuario se obstruye, frena el caudal y acaba parando todo el circuito. Bien dimensionado, se estabiliza al cabo de un tiempo y apenas necesita limpieza; si aun así baja el caudal, la llave de contralavado 6 lo recupera en segundos.",
          "El material, por capas: primero una esponja gruesa, luego cerámica porosa o vidrio sinterizado - la casa de las bacterias - y nada fino al final. El perlón pule el agua de maravilla, pero es la capa que primero se obstruye y corta el caudal; en un circuito que funciona durante meses es mejor prescindir de él: la suciedad fina es cosa del filtro mecánico y del ascendente.",
        ],
        calc: "bio",
      },
      {
        title: "El filtro ascendente: arena o lecho móvil",
        figure: {
          pic: "upflow-fills",
          alt: "Dos filtros ascendentes: uno con arena fluidizada, otro con un lecho móvil de soportes de plástico",
          caption: "A la izquierda, arena fluidizada; a la derecha, un lecho móvil",
          layout: "side",
          legend: [14, 15],
        },
        text: [
          "El filtro ascendente 14 es un vaso en el que el agua baja por un tubo central y sube a través del material. El caudal levanta el material y lo mantiene en movimiento: nada se compacta, nada se obstruye. Funcionan en él dos cargas, ambas biológicas:",
        ],
        points: [
          "Arena fluidizada. El agua mantiene en suspensión una arena fina que «hierve» en el vaso. La arena tiene la mayor superficie por litro de todos los materiales: un vaso pequeño hace el trabajo de un filtro externo grande. Su punto débil es una parada: sin caudal, la arena se asienta, se compacta y cuesta volver a arrancarla; el vaso necesita una bomba con fuerza suficiente y un biofiltro delante que nunca se obstruya.",
          "Un lecho móvil (soportes de plástico tipo K1). Los soportes flotan y giran en el agua que sube, y las bacterias crecen en sus superficies interiores protegidas. Menos superficie que la arena, pero nada que compactar: el lecho perdona una bomba parada y arranca al instante.",
        ],
      },
      {
        title: "Por qué suele estar apagado en un acuario plantado",
        text: [
          "Un filtro tan eficaz compite con las plantas: sus bacterias se llevan el amonio que las plantas tomarían. Por eso, en un acuario plantado está casi siempre tras el bypass 15 y se conecta con un fin: una explosión bacteriana, agua turbia, un acuario con pocas plantas, un acuario nuevo que necesita bacterias rápido. La válvula se gira a mano; el sistema sabe que el paquete está en línea y usa la curva de caudal de ese camino.",
        ],
      },
    ],
    heating: [
      {
        title: "En el esquema",
        text: [
          "El calentador en línea 26 está en el circuito después de la entrada del agua nueva 23: un solo calentador templa el agua del acuario y la nueva que la repone, así que el cambio diario nunca lleva agua fría al acuario. El sensor de caudal 13 es su bloqueo: sin caudal, el calentador está apagado.",
        ],
        links: [{ label: "Cómo está construido el sistema", page: "system" }],
      },
    ],
    fertilizers: [
      {
        title: "En el esquema",
        figure: {
          pic: "nutrients",
          alt: "El esquema de dosificación de abonos: cinco depósitos con sensores de nivel, cinco bombas dosificadoras, cinco entradas separadas",
          caption: "Cinco depósitos, cinco bombas, cinco entradas",
          layout: "side",
          legend: [27, 28, 29],
        },
        text: [
          "Cada abono tiene su depósito 27 con un sensor de nivel y un tubo hasta el fondo, su propia bomba 28 y su propia entrada 29 en la línea principal. Las entradas separadas importan: los abonos concentrados que se encuentran en un mismo tubo reaccionan entre sí antes de que el agua los diluya - el hierro con el fosfato es el caso clásico -. Cada uno entra solo en la corriente y se disuelve antes de encontrarse con los demás.",
          "Las entradas llegan a la línea por arriba y después del calentador. La hora de la dosis conviene ponerla lejos del cambio de agua; si no, parte de la dosis sale por el rebosadero antes de que las plantas la tomen.",
          "La dosificación es el único servicio cuyo fallo puede envenenar el acuario, así que se vigila de tres formas: un relé por bomba, la corriente de cada bomba - un relé pegado se ve al instante - y el nivel del depósito frente a los ml entregados.",
        ],
      },
      {
        title: "El sensor de nivel",
        figure: {
          pic: "aq-level-sensor",
          alt: "Un depósito de abono abierto: un sensor de nivel de flotador en una varilla de acero, el tubo de la bomba hasta el fondo",
          caption: "Un flotador en su varilla y el tubo de la bomba hasta el fondo",
          layout: "side",
        },
        text: [
          "Cada depósito lleva un sensor de flotador: un flotador con imán se desliza por una varilla de acero, y los contactos reed y las resistencias de la varilla convierten su altura en una resistencia, de unos 0 a 190 ohmios a lo largo de la varilla. Los escalones no son iguales y el depósito no es un cilindro, así que el sistema nunca se fía de una fórmula: una calibración añade un volumen conocido paso a paso y guarda la tabla propia del depósito, con la que después lee el nivel en ml.",
          "El tubo de la bomba llega al fondo junto a la varilla: el depósito se vacía por completo y el nivel se conoce hasta abajo del todo.",
        ],
        links: [{ label: "Calibrar los niveles de los depósitos", page: "calibration-bottles" }],
      },
    ],
    co2: [
      {
        title: "Toda la cadena del CO2",
        text: ["Las fuentes, cuánto CO2 necesita un acuario y cómo saberlo, las formas de disolverlo y el sistema de CO2 del esquema: el separador de aire, la cámara de inyección y un reactor que se purga solo y conserva el gas dosificado durante el mantenimiento."],
        links: [{ label: "CO2 para el acuario plantado: fuentes, dosificación, disolución", page: "co2-system" }],
      },
    ],
    light: [
      {
        title: "Qué hace distinta esta luz",
        points: [
          "La luz del día se fija como energía - Wh al día - y se mantiene exacta sea cual sea la plantilla, la curva, la estación o la lámpara. Ninguna otra iluminación de acuario que conozca el autor lo hace, y es lo que permite dosificar la luz como un abono, a mano o mediante la IA, sin ninguna calibración.",
          "Cualquier lámpara LED: el controlador mantiene con realimentación la potencia fijada de cada canal, sean cuales sean la potencia y la eficiencia de los LED. Solo dos condiciones: la tensión de los LED dentro de la alimentación del controlador y potencia suficiente en la lámpara para el acuario.",
          "Sin calibrar canales: de fábrica solo se introduce la potencia máxima de cada canal.",
          "Corriente constante en los LED: ningún parpadeo, ni para el ojo ni para una cámara.",
          "Canales para plantas con un espectro de crecimiento, una siesta - una pausa en el día contra las algas - y las estaciones: perfiles de día, semana, mes y año.",
          "Una tormenta: plantillas de relámpago con los colores de los destellos; la plantilla de luz da a una tormenta destellos aleatorios: Rasbora envía al nodo la duración y el brillo de un destello, y el firmware del nodo reproduce una secuencia tan cercana a un relámpago real como permiten los LED.",
          "Una interfaz clara para toda la configuración y acceso remoto a ella.",
        ],
        links: [
          { label: "Plantillas de luz: espectros, curvas, estaciones", page: "light-templates" },
          { label: "Siesta: un día de luz con pausa", page: "siesta" },
          { label: "Lluvia en lugar de bomba de aire, y relámpagos", page: "rain" },
          { label: "Wh al día: la luz como dosis", to: "/solutions/aquarium/light-dose/" },
          { label: "Para fabricantes de luminarias: lo mismo en su producto", to: "/solutions/aquarium/for-makers/" },
        ],
      },
    ],
    aeration: [
      {
        title: "Lluvia y aire en el esquema",
        points: [
          "La barra de lluvia 44 sobre el agua, alimentada desde el retorno por la válvula o bomba 43: las gotas rompen la superficie y aportan oxígeno, como una lluvia.",
          "Una válvula tiene una sola velocidad; una bomba de velocidad variable da llovizna o aguacero, pero en este esquema va después de la bomba de circulación, bajo presión, así que sin válvula dejaría pasar agua incluso parada.",
          "El compresor de aire 45 con el difusor de fondo 46, la reserva: cuando la lluvia no basta o el acuario no tiene lluvia.",
          "De día, el oxígeno lo dan las plantas y una aireación fuerte expulsaría el CO2 del agua; de noche el CO2 no hace falta y el oxígeno sí, así que el sitio de la aireación es la noche.",
        ],
        links: [{ label: "Lluvia en lugar de bomba de aire", page: "rain" }],
      },
    ],
  },
};
