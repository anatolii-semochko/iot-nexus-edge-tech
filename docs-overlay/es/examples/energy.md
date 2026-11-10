---
title: "Energía"
description: "La energía de la demo: 336 kWp de fotovoltaica, nueve aerogeneradores, 268 kWh de baterías y la red según los precios del día siguiente, con el Ledger contándolo en dinero."
---

![El campo de energía](screen:dashboard-energy)

**Para qué sirve.** Una instalación con generación propia paga menos cuando usa
ella misma su sol y su viento, carga las baterías cuando la energía es barata y
vende cuando es cara, cada cuarto de hora y con precios que cambian cada hora. A
mano no se hace; con un temporizador, la mitad de los días se hace mal.

## Cómo está hecho

Cuatro procesos, cada uno un paquete de la plataforma (Biblioteca -> Procesos),
enlazados en sus ajustes:

- **Grid Connection** (`energy-grid`) - el contador de la red (potencia, tensión
  de las tres fases, frecuencia, los contadores de compra y venta); los
  **precios**: el mercado del día siguiente de la zona DE-LU, leído cada hora, más
  un recargo a la compra (17,5 ct/kWh) y un descuento a la venta; los límites de
  la conexión (compra 250 kW, venta 450 kW).
- **Energy Field** (`energy-field`) - las unidades por **grupos**: Field 1 (14
  bloques fotovoltaicos, 168 kWp, tres aerogeneradores de 95 kW), Field 2 (8
  bloques, 96 kWp, un aerogenerador), Workshop roof (6 bloques, 72 kWp) y Small
  wind (cinco aerogeneradores de 3,7 kW); en total, 28 bloques y 336 kWp; cuatro
  armarios de baterías de 67 kWh. Cada unidad tiene su propio **factor de
  rendimiento** (la suciedad o la sombra de un bloque, el sitio de un
  aerogenerador), de modo que no hay dos que produzcan igual. El campo decide en
  cada ciclo qué hacen las baterías, qué va a la red y qué se recorta, según su
  **estrategia** (la reserva para un corte, 20 %; la ventana de carga, 10-95 %;
  venta y carga desde la red permitidas) y el plan.
- **Energy Ledger** (`energy-ledger`) - el dinero: lo que habría costado la
  energía sin el sistema y lo que costó de verdad, por días y por cuentas (los
  edificios, los doce inquilinos); el **plan del día** (los cuartos de hora del
  día siguiente según los precios y la previsión del tiempo), el calendario (los
  festivos de Hesse: un festivo cuenta como fin de semana), el límite de pico
  (170 kW).
- **Weather Node** - la radiación, el viento y la temperatura con los que
  trabajan el campo y el plan.

Las calefacciones también participan: sus bombas de calor son las cargas más
grandes y su planificador lleva el calor a las horas baratas (Calefacción).

## Qué muestra

- **Energy -> Energy** - el campo: cada grupo y cada unidad en vivo, la carga de
  las baterías, el flujo de la red, la decisión en palabras.
- **Energy -> Energy Ledger** - los días en dinero, el plan, los días parecidos
  por los que se eligió, las anomalías, las facturas de los inquilinos.
- **Energy -> Overview** - toda la energía en una pantalla.

## Qué cambiar

La estrategia, en el panel del campo (Auto / Manual / Isla, la reserva, la
venta); los grupos, los rangos de carga de las baterías y los estados críticos,
en los **ajustes** del campo (Procesos -> Energy Field -> el botón Ajustes del
proceso); un bloque o un aerogenerador nuevo y el factor de rendimiento de una
unidad, en la configuración del campo, p. ej. con una propuesta de configuración
de la IA; la zona de oferta, los recargos y los límites de la red, y las
cuentas, el calendario y el límite de pico del Ledger, en los ajustes de sus
procesos. El asistente de IA lo lee todo: pregúntele por qué las baterías
estuvieron paradas esta mañana.

Más sobre el módulo: [Energía](/es/docs/modules/energy/).

**[Abrir la demo como operador de energía](demo:?account=energy#/dashboard?at=Energy)**
