---
title: "Tiempo"
description: "La estación meteorológica de la demo: sus sensores, la previsión para su ciudad y los sistemas que la leen."
---

![La estación meteorológica](screen:weather)

**Para qué sirve.** El sol, el viento y el frío deciden lo que da el campo de
energía y lo que necesita la calefacción. Una estación que leen todos los
sistemas, en lugar de un sensor para cada uno.

## Cómo está hecho

El proceso **Weather Node** (`weather-control`) en su nodo, con ocho
dispositivos: temperatura, humedad, presión, velocidad del viento, lluvia,
luminosidad, radiación solar y un heartbeat. La **previsión**: tres días para
Schilda, una ciudad de un libro antiguo con el tiempo real del centro de
Alemania (51,31 N, 9,48 E), actualizada cada hora; las **zonas** de luz (oscuro,
crepúsculo, nublado, medio, soleado, muy soleado, cada una con su umbral y su
color). En la demo los sensores son simulados y **siguen la previsión** cada
cinco minutos, así que el día de la instalación se parece al día real en el
centro de Alemania.

Quién la lee: el **Energy Field** (la radiación y el viento: la generación), el
**Energy Ledger** (la previsión: el plan del día), cada **Heating control** (el
aire exterior: calentar o enfriar) y el planificador, y la IA (su herramienta del
tiempo).

## Qué muestra

El avatar **Weather** en el nivel superior del Panel y **Premises -> Energy Field
-> Weather**: ahora, las próximas horas, los tres días y el anemómetro, que gira
con el viento.

![Las próximas 24 horas y los días siguientes](screen:weather-forecast)

## Qué cambiar

Los **ajustes** de su proceso (Procesos -> Weather Node -> el botón Ajustes del
proceso): el lugar y sus coordenadas, los días, la actualización, las zonas de
luz; en una instalación real, sus dispositivos en lugar de la simulación.

Más sobre el módulo: [Tiempo](/es/docs/modules/weather/).

**[Abrir la demo - el tiempo](demo:?account=owner#/dashboard?at=Weather)**

![Los ajustes: el lugar, el pronóstico, las zonas de luz](screen:config-weather)
