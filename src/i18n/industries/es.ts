// The industries block in Spanish (the Ukrainian one - uk.ts - is the original).
import type { IndustriesContent } from "./types";

export const es: IndustriesContent = {
  problem: "La tarea",
  does: "Lo que hace Rasbora",
  items: [
    {
      title: "Cadena de frío y alimentación",
      problem: "Una cámara frigorífica que se calentó sin que nadie lo notara por la noche significa mercancía perdida y problemas en la auditoría. Los registros de temperatura para APPCC todavía se llevan a menudo a mano.",
      does: [
        "La temperatura de cada cámara sin interrupción, una alarma en cuanto sale de sus límites",
        "El registro para la auditoría se forma solo: cada valor y cada acción con su hora y su autor",
        "Los compresores de frío según la tarifa, con reserva de frío antes de las horas caras",
        "La IA detecta una cámara que empieza a mantener peor el frío, antes de la avería",
      ],
      links: [
        { label: "La vida de una alarma", to: "/engineers/data-flow/#alarm" },
        { label: "Funciona sin internet", to: "/architectures/standalone/#internet" },
      ],
      image: "Un almacén frigorífico: cuatro cámaras con escarcha en las puertas, una puerta iluminada en ámbar, dos unidades condensadoras, un gráfico de temperaturas en un panel; un operario.",
    },
    {
      title: "Logística y almacenes",
      problem: "Los grandes almacenes y las flotas de vehículos suponen zonas climáticas, cargadores, puertas e iluminación controlados por sistemas separados que no saben nada unos de otros.",
      does: [
        "Clima y luz de las zonas según horario y ocupación",
        "Carga de los vehículos en las horas baratas, sin superar nunca la potencia contratada",
        "Puertas, sensores y alarmas en una sola imagen",
        "Muchas instalaciones: una interfaz con permisos para cada una",
      ],
      links: [
        { label: "Todos los buses en un modelo", to: "/architectures/controller/#star" },
        { label: "Varias instalaciones juntas", to: "/architectures/multisite/" },
      ],
      image: "Un almacén: estanterías con palés, una carretilla cargando, una lámpara brillante y otra tenue, paneles solares en la pared del fondo sobre una puerta enrollable, rayos al armario Rasbora.",
    },
    {
      title: "Agua y estaciones de bombeo",
      problem: "Una bomba que funciona en seco o contra una válvula cerrada muere en minutos, y una estación a menudo solo se nota cuando el agua deja de llegar.",
      does: [
        "Niveles, presión y corriente de las bombas sin interrupción: la marcha en seco y los atascos se ven al momento",
        "Protección en el nodo: la bomba se para sola, incluso sin conexión",
        "Bombas que se turnan, desgaste uniforme",
        "Energía según la tarifa: los depósitos se llenan en las horas baratas",
      ],
      links: [
        { label: "El nodo y su firmware", to: "/hardware/#node" },
        { label: "Qué queda en el nodo y el PLC", to: "/architectures/controller/#levels" },
      ],
      image: "Una estación de bombeo: un depósito con indicador de nivel, dos bombas con tuberías, manómetros en las salidas, rayos al armario Rasbora.",
    },
    {
      title: "Laboratorios, farmacia y enología",
      problem: "Aquí cuentan la precisión y la prueba: la temperatura de fermentación, el tiempo, el orden de los pasos, y la respuesta a «¿quién cambió qué y cuándo?».",
      does: [
        "Control preciso de temperaturas y procesos con un registro de cada acción",
        "Todo el sistema simulado antes del hardware: una receta comprobada sin riesgo para un lote",
        "Roles y permisos: el operador ve lo suyo, el tecnólogo lo suyo",
        "La IA vigila las curvas y explica una desviación",
      ],
      links: [
        { label: "El camino de una orden, paso a paso", to: "/engineers/data-flow/#command" },
        { label: "Permisos de personas y programas", to: "/architectures/network-security/#rights" },
      ],
      image: "Tres depósitos de fermentación de acero inoxidable, una mesa de laboratorio con matraces y una pantalla con curvas, un operario; rayos al armario Rasbora.",
    },
  ],
  sourcesTitle: "Fuentes",
};
