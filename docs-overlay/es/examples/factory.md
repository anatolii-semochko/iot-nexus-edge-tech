---
title: "Fábrica"
description: "El taller de mecanizado de la demo: piezas de aluminio de la barra al palé - la sierra, el CNC, la línea de anodizado con su grúa, el horno, el control de calidad - con las personas, la química y la energía en un plano."
---

![El plano del taller de mecanizado: el almacén, la sierra, el CNC, la línea de anodizado con su grúa, el horno, el embalaje, los servicios y la química](screen:factory-shop)

**Para qué sirve.** Un taller pequeño pierde sus horas entre las máquinas, no
en ellas: piezas que esperan un baño, el horno abierto para nada, el
concentrado pedido un día tarde, personas que van y vienen por un dato. Aquí
la nave es un plano con todos los datos encima, la automatización espera a las
personas donde tienen que actuar y cada lote se puede seguir hasta el baño y el
minuto.

## Cómo está hecho

El taller fabrica piezas de aluminio de la barra al palé: las piezas en bruto
se cortan, se mecanizan en dos máquinas CNC, se anodizan en una línea de ocho
baños con grúa automática, se secan en el horno, se controlan y se embalan.
Sus procesos, cada uno un paquete de la plataforma con sus propios ajustes:

| Proceso | Qué lleva |
|---|---|
| Machining (`machining`) | la sierra, las dos máquinas CNC, los trabajos y sus programas, el almacén de barras |
| Anodizing line (`anodizing-line`) | los ocho baños según la receta, la grúa, el rectificador |
| Drying oven (`drying-oven`) | la temperatura de la cámara, su puerta, las cargas |
| QC and packing (`quality-control`) | el control de la capa, la parte aceptada, los paquetes |
| Chemistry and wastewater (`chem-wastewater`) | los concentrados, la dosificación de los baños, la depuración |
| Shop utilities (`shop-utilities`) | el compresor, la enfriadora, el agua desmineralizada |
| Metal shop (`metal-shop`) | el taller en conjunto: su electricidad al precio de la red, los lotes en curso, el OEE |

Trabajan en él tres personas: el operario del CNC, el operario de la línea con
su carro y el embalador. La automatización los espera: la grúa toma una barra
solo cuando sus piezas están colgadas, un ciclo CNC empieza solo cuando la
pieza en bruto está sujeta, el horno se abre solo para cargar o descargar.
Cada paso se cierra con el botón verde del panel de la unidad; el rojo la
detiene.

## Qué muestra

**Factory -> Metal shop** es la nave misma: ocho salas en el orden en que van
las piezas y las cifras principales de cada zona sobre el suelo como
indicadores - las piezas en bruto en el CNC, las temperaturas de los baños y
del horno, el aire comprimido, el almacén de barras, la química y las aguas
residuales. Las imágenes se mueven con el taller: la grúa lleva las barras, la
sierra corta, la puerta del horno se abre cuando llega el operario. Una zona
abre su ventana:

![La ventana de la línea de anodizado: la temperatura de cada baño y la barra en él con su temporizador, el rectificador, la capa, las barras, piezas y kWh del día](screen:factory-line)

- **la línea de anodizado** - los ocho baños (desengrase, enjuague, decapado,
  enjuague, anodizado, enjuague, tinte, sellado) con sus temperaturas y la
  barra de cada uno con el temporizador de su paso; la corriente, la tensión y
  la densidad del rectificador, la capa calculada a partir de los
  amperios-hora;

![La ventana del mecanizado CNC: el estado, el programa, el trabajo y el ciclo de cada máquina, la vida de la herramienta, el OEE](screen:factory-cnc)

- **el mecanizado CNC** - el estado de cada máquina (en marcha, preparación,
  esperando, cambio de herramienta), su programa y su trabajo, el ciclo y la
  vida que le queda a la herramienta, el OEE del día; la sierra corta para la
  máquina con menos piezas en bruto;

![La ventana de química y aguas residuales: los niveles de los concentrados y los días que quedan, la dosificación, la depuración](screen:factory-chem)

- **la química y las aguas residuales** - el nivel de cada concentrado, sus
  litros al día y los días que dura; la dosificación de los baños de vuelta a
  su banda; el rebose de los enjuagues, el pH de la neutralización, el filtro
  prensa, el vertido.

La fila de resumen sobre el plano abre el **análisis** del taller: los
pedidos y su riesgo frente al plazo, el OEE desglosado para cada máquina, la
línea y el horno, el día de cada unidad y de cada persona (trabajando,
andando, esperando), el mantenimiento pendiente, el consumo en kWh y euros, el
registro de eventos y la **trazabilidad** - el camino completo de un lote del
material al palé.

El taller es una de las cargas del sitio: su contador entra en el balance de
la energía, el panel muestra el pico de 15 minutos del día tal como lo factura
la red, y la línea calienta sus baños hasta el borde superior de su banda en
las horas baratas y se mantiene en el inferior en las caras.

Con el móvil en horizontal el plano cabe en la pantalla - véase
[La demo en el móvil](../phone/).

## Qué cambiar

Los trabajos, los materiales y el turno, en los ajustes de **Machining**; la
receta (el baño y los minutos de cada paso) y las velocidades de la línea, en
los de **Anodizing line**; los concentrados, las bandas de dosificación y el
pH de las aguas residuales, en los de **Chemistry and wastewater** (Procesos ->
el proceso -> el botón Ajustes del proceso). El asistente de IA conoce todo el
taller: pídale el informe del turno, el camino de un lote o la causa de un
aviso. La demo hace funcionar el taller las 24 horas y acelerado (ciclos CNC de
15 a 40 s, baños de 35 s, enjuagues de 15 s) para que el visitante vea el
movimiento; los valores por defecto de los procesos son los tiempos de un
taller real.

Por qué se automatiza así un taller y cuánto vale - la sección
[Fábrica](/es/solutions/factory/); el módulo en la guía -
[Fábrica](/es/docs/modules/factory/).

**[Abrir la demo - el taller de mecanizado](demo:?account=owner#/dashboard?at=Factory)**
