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
| Office building | 4 | 2 (sala técnica) | 16 - planta 1 y las doce unidades |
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

## Qué muestra

- **Heating -> House / Office building / Workshop / Hangar** - la escena: el aire
  exterior, las bombas de calor, los depósitos, las salas y los flujos de calor;
  un bloque abre sus detalles y sus gráficos.
- **Heating -> Plan** - el plan del planificador y lo que ahorra frente al
  control simple por banda.
- **Premises -> un edificio -> Heating** - el mismo sistema visto desde el
  edificio, junto a sus salas.

## Qué cambiar

La consigna y el horario de una sala, la prioridad de una bomba de calor, la
banda de los depósitos, el modo, en los **ajustes** del proceso del edificio
(Procesos -> su calefacción -> el botón Ajustes del proceso); la estrategia, en
el planificador. Una nota del día "sala cerrada" baja una sala durante ese día.
La IA puede hacer el plan de calefacción del día de forma programada (IA -> el
calendario).

Más sobre el módulo: [Calefacción](/es/docs/modules/heating/).

**[Abrir la demo como operador de calefacción](demo:?account=heating#/dashboard?at=Heating)**
