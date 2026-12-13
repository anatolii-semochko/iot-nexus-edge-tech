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

![Toda la energía en una pantalla: la red, la generación, las baterías, el consumo y el dinero del día](screen:energy-overview)

**Energy -> Overview** reúne toda la energía en una pantalla: la generación
(el sol y el viento de ahora), la red con el precio de compra y de venta de
este cuarto de hora, la carga de las baterías y lo que hacen, el consumo del
sitio. En el centro, el modo (Auto, Manual, Island), el plan en palabras
(«mantiene las baterías») y los precios de las 24 horas siguientes como barras
coloreadas según lo que el plan hace en ellas (barato - cargar, caro -
vender); debajo, el día hasta ahora: comprado, vendido, el balance en dinero,
generado y consumido, la reserva para un apagón.

![La generación del campo de energía: cada bloque FV y cada aerogenerador de los cuatro grupos, en vivo](screen:hero-energy)

**Energy -> Energy** es el campo mismo: los cuatro grupos con cada bloque FV y
cada aerogenerador, cada uno con su propio rendimiento (la suciedad, la sombra
y el emplazamiento hacen distintos dos bloques iguales), los armarios de
baterías con su carga, el flujo de la red y los consumidores. Un equipo, un
grupo o la red abren su ventana.

![La ventana de la conexión a la red: la potencia, las fases, la frecuencia, los precios y el gráfico del día con los límites de la conexión](screen:common-unit-popup)

La ventana de la **conexión a la red** muestra lo que ve el contador - la
potencia, las tres fases, la frecuencia - con el precio de compra y de venta
de este cuarto de hora y el gráfico del día frente a los límites de la
conexión (importación, exportación, el límite de pico bajo el que el Ledger se
mantiene).

## El dinero

![El Energy Ledger: la cuenta del día, el plan por delante, la estrategia y lo que ahorra](screen:energy-ledger)

**Energy -> Energy Ledger** lo cuenta todo en dinero, como la factura. Su
**Journal** lleva un día, un mes o un año paso a paso de lo que la energía
habría costado sin el sistema - el desplazamiento de las bombas de calor, el
almacenamiento, la generación propia, las ventas - a lo que de verdad se pagó.
La pestaña **Tenants** da a los doce inquilinos de la oficina y a los
edificios sus propias cuentas con sus propios contadores, así que la factura
de un inquilino es un informe, no una hoja de cálculo. Encima, el asistente de
IA describe en pocas frases la operación del día: la estrategia, por qué, el
tiempo y los precios.

El **plan del día** se hace por adelantado en cuartos de hora con los precios
del día siguiente y la previsión del tiempo, con una de las estrategias (menor
coste, autosuficiencia, reserva, recorte de picos, ventas), fija o tomada cada
mañana de los días registrados más parecidos (el tiempo, los precios, el tipo
de día, la estación). Cuando los precios nuevos abaratan otra estrategia, el
Ledger la propone: aplicada al momento o a la espera de que una persona pulse
Accept. La pestaña **Plan** muestra los cuartos de hora por delante.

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
