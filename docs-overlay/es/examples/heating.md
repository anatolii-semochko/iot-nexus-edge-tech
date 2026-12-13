---
title: "Calefacción"
description: "La calefacción de la demo: bombas de calor y depósitos de inercia en cuatro edificios, cada sala con su consigna, un planificador que lleva el calor a las horas baratas."
---

![La vista general de la calefacción](screen:heating-overview)

**Para qué sirve.** Las bombas de calor son las cargas más grandes de una
instalación. Dejadas "como las configuró el instalador", calientan en las horas
más caras y arrancan todas a la vez; manejadas según los precios, el tiempo y los
depósitos, cuestan una parte de eso, y las salas ni lo notan.

## Cómo está hecho

Un proceso **Heating control** (`heating-control`) por edificio, cada uno con los
mismos bloques, sus grupos:

| Edificio | Bombas de calor | Depósitos de inercia | Salas / emisores |
|---|---|---|---|
| Owner's house | 1 | 1 (lavadero) | 7 - planta baja y primera |
| Office building | 6 | 2 (sala técnica) | 16 - planta 1 y las doce unidades |
| Workshop | 5 | 3 (sala técnica) | 6 calefactores radiantes en la nave |
| Hangar | 3 | 2 (sala técnica) | 4 calefactores murales en la nave |

- **La planta** - las bombas de calor, que arrancan una a una, primero la que
  menos horas lleva;
- **el almacenamiento** - los depósitos con su temperatura mínima y máxima y su
  volumen: el calor con el que un edificio puede esperar;
- **los consumidores** - el fancoil o el emisor de cada sala, con su potencia
  nominal, su consigna y su horario; el contador propio de una unidad, para la
  factura del inquilino.

Cada uno se enlaza con **Grid Connection** (los precios), **Weather Node** (el
aire exterior: calentar, enfriar o automático según él), **Energy Ledger** (su
señal: caro, los depósitos sostienen las salas; barato o un excedente de sol,
almacenar más) y el **Heating Planner** (`heating-planner`), uno para los cuatro
edificios: el plan de las próximas horas paso a paso según su estrategia (menor
coste, suave, confort, el sol, o en cada plan la más barata de ellas).

## Un edificio, de la red a la sala

![La calefacción del edificio de oficinas: la electricidad de la red para las bombas de calor, el aire exterior, las seis bombas con su calor, su electricidad y su COP](screen:ex-heating-office)

La escena del edificio de oficinas se lee de arriba abajo, como va el calor.
La **fila de suministro**: la electricidad que las bombas de calor y los
ventiladores toman de la red - el último día y el plan por delante - y el aire
exterior del que sale el calor. Las **bombas de calor**: seis equipos
aire-agua de 12 kW, su calor, su electricidad y su COP juntos y los
indicadores propios de cada una - la temperatura de impulsión y la potencia;
el modo (auto, calefacción, refrigeración, apagado) y lo que hace la
instalación ahora: «calefacción - auto, según el plan, cargando los
depósitos». La línea de debajo suma el día: el calor entregado a las salas, su
coste y lo ahorrado frente a calentar sin el sistema.

Debajo, los dos **depósitos de inercia** de 800 l - su carga en kWh y en
porcentaje, las temperaturas de sus capas - y las **salas**: dieciséis
fancoils de 9 kW, cada uno con la temperatura y la humedad de su sala, su
ventilador y su válvula. Un bloque abre su ventana: sus valores, el gráfico
del día, el modelo y su sitio en el mapa.

## Una sala

![La tarjeta de calefacción de una sala: el fancoil encendido, la temperatura y la humedad, la consigna con sus botones, la potencia y el contador de calor del día](screen:ex-heating-room)

Cada sala es también una tarjeta propia en el árbol del edificio:
**Premises -> Office building -> Floor 1 -> Reception -> Heating**. Muestra el
fancoil (encendido o no), la temperatura y la humedad de la sala, su
**consigna** con los botones - / +, la potencia de ahora, el **contador de
calor del día** - la parte del inquilino - y el modo. Quien tiene derecho a
controlarla cambia aquí la consigna; los demás solo la ven.

![La sala Reception: su calefacción, el Cichlid Tank y la luz, uno al lado del otro](screen:ex-heating-reception)

La página de la sala reúne lo que hay en ella - aquí la calefacción, el
Cichlid Tank y la luz. La misma tarjeta sirve para cada sala de cada edificio,
así que el rol de un inquilino abre solo sus propias unidades.

Una sala más fría que su consigna se recupera primero: el planificador toma
las temperaturas medidas, cubre un déficit pequeño con el margen de confort de
las salas y planifica el resto como calor extra para las dos horas siguientes;
después vuelve a mantener la consigna al menor coste.

## El plan

![El plan de calefacción: el resumen de la IA sobre la estrategia de hoy, la electricidad del plan frente al control por banda, las cuatro estrategias en las mismas horas](screen:ex-heating-plan)

**Heating -> Plan** muestra el trabajo del planificador para los cuatro
edificios o para uno: la electricidad del plan para los dos días siguientes
frente al simple control por banda, el ahorro, el calor de ahora y el margen
de las salas que se usa. Las cuatro estrategias se calculan sobre las mismas
horas, una al lado de otra - su coste, su ahorro, los arranques de las bombas,
cuánto tiempo quedan las salas por debajo de la consigna, los kWh de sol
almacenados - y el gráfico de debajo muestra los precios, el calor del plan y
la carga de los depósitos paso a paso. Arriba, el asistente de IA explica en
pocas frases la elección del día: el tiempo, los precios, por qué esta
estrategia.

## Qué cambiar

![Los ajustes de un sistema de calefacción](screen:config-heating)

La consigna y el horario de una sala, la prioridad de una bomba de calor, la
banda de los depósitos, el modo, en los **ajustes** del proceso del edificio
(Procesos -> su calefacción -> el botón Ajustes del proceso); la estrategia, en
el planificador o con la elección Fixed / Cheapest / Balanced de la página
del plan. Una nota del día "sala cerrada" baja una sala durante ese día.
La IA puede hacer el plan de calefacción del día de forma programada (IA -> el
calendario).

Más sobre el módulo: [Calefacción](/es/docs/modules/heating/).

**[Abrir la demo como operador de calefacción](demo:?account=heating#/dashboard?at=Heating)**
