---
title: "Simulación y servicio"
description: "Cómo funciona la demo sin hardware (los nodos y la física simulados) y las visitas del técnico de servicio que interpreta."
---

![El Simulador](screen:simulator)

**Para qué sirve.** Un sistema se construye y se comprueba antes de comprar el
primer sensor; una instalación pasa al hardware real nodo a nodo; una demo
funciona para cualquiera sin nada cableado. Todo eso es la misma simulación.

## Cómo está hecho

- **Nodos y dispositivos simulados.** Cada nodo de la demo es **virtual**: sus
  dispositivos se leen y se escriben como los reales (los mismos perfiles de
  EdgeX, los mismos comandos, las mismas reglas de seguridad); solo que responde
  una simulación. El interruptor **físico / simulado** de la página Nodos pasaría
  un nodo al hardware real en marcha.
- **Los procesos de simulación** interpretan la física lenta: un depósito que se
  calienta y se enfría, una batería que se carga, el calor de una bomba de calor,
  la fotovoltaica según la radiación, un aerogenerador según el viento, el agua de
  un acuario que cambia; cada uno es un proceso de su paquete (p. ej. Planted
  Aquascape Simulation) y va al mismo ritmo que el control.
- **El tiempo sigue la previsión**, así que el día es el día real en el centro de Alemania.
- **Historia.** El pasado de la demo (meses de series, los días del Ledger) se
  generó una vez con los mismos modelos, de modo que los gráficos y la IA tienen
  historia desde la primera visita.
- **Las marcas.** Quien puede ver la simulación (el ingeniero, el administrador)
  ve el tono azul de las filas simuladas y el distintivo Simulación de la
  cabecera; el propietario, los operadores y el técnico de servicio ven las
  unidades como reales.

![La simulación del Planted Aquascape desplegada: los valores del modelo, los fallos que se pueden activar, las acciones de una persona](screen:simulator-tank)

## Las visitas de servicio

Un proceso propio de la demo, **Service visits** (`demo-maintenance`),
interpreta al técnico de servicio: los lunes y los jueves desde las 09:00 visita
cada acuario (las pruebas de agua pendientes, la calibración de las sondas, la
lámpara UV, los cartuchos, la bombona de CO2 y las botellas que se acabarían
antes de la próxima visita). **Actúa como** el técnico (Procesos -> sus ajustes
-> Actúa como): con sus permisos y su nombre en cada prueba y cada comando que
registra, igual que una persona que hace ese trabajo. Algunas visitas llegan un
día tarde y algunas tareas esperan a la siguiente, como en la vida.

**[Abrir la demo como ingeniero - el Simulador](demo:?account=engineer#/simulator)**

![Lo que toca hacer en un acuario: la lista del técnico](screen:aq-maintenance-list)
