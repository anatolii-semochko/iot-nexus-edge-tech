---
title: "Ejemplos de sistemas"
description: "Cómo se construyen los procesos y los sistemas en Rasbora: los de la demo como ejemplos resueltos, cada uno con un enlace a ella."
---

La plataforma es un juego de construcción: los nodos y los dispositivos, los
procesos que los manejan, el Panel que los muestra, los roles que los abren a
las personas y la IA que los lee. Esta sección enseña cómo esas piezas forman un
sistema que funciona. Cada ejemplo es un sistema que la demo pública ejecuta de
verdad (para qué sirve, cómo está hecho, qué muestra, qué cambiar), así que se
puede leer como plantilla para la instalación de un cliente.

La demo es una instalación con hardware simulado (el mismo núcleo y los mismos
paquetes que una instalación real; solo se interpreta la física): la casa del
propietario, un edificio de oficinas en alquiler, un taller y un hangar, un
campo de energía con la red, calefacción en cada edificio, una estación
meteorológica y tres acuarios.

![El Panel de la demo: la energía, la calefacción, los acuarios, los edificios, la fábrica y el tiempo](screen:dashboard)

- **[La instalación](site/)** - las zonas, los edificios y las plantas; cómo se
  construyen el árbol del Panel y su navegador.
- **[Energía](energy/)** - fotovoltaica, viento, baterías y la red según los
  precios del día siguiente; el Ledger, en dinero.
- **[Calefacción](heating/)** - bombas de calor y depósitos de inercia en cuatro
  edificios, un planificador para todos.
- **[Tiempo](weather/)** - la estación que leen todos los demás sistemas.
- **[Acuarios](aquariums/)** - tres tanques: luz, CO2, dosificación, agua,
  mantenimiento.
- **[Fábrica](factory/)** - un taller de mecanizado de la barra al palé: el CNC,
  la línea de anodizado, el horno, la química, las personas.
- **[Simulación y servicio](simulation/)** - cómo funciona la demo sin hardware,
  y las visitas de servicio.
- **[La demo en el móvil](phone/)** - el mismo panel en una pantalla estrecha:
  qué cambia, la fábrica en horizontal, la pantalla de inicio.

Habrá más ejemplos a medida que crezca la demo.

**[Abrir la demo](demo:?account=owner)**

![El campo energético del ejemplo de energía](screen:energy-overview)

![El taller del ejemplo de la fábrica](screen:factory-shop)
