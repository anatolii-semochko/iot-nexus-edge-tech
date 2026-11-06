---
title: "Roles - pruebe cada uno en la demo"
description: "Invitado, propietario, operador, ingeniero, técnico de servicio, administrador: qué ve y hace cada uno, con un enlace a la demo en ese rol."
---

Una persona trabaja en Nexus Edge a través de un rol. Un rol es una tabla:
qué objetos (un campo de energía, una calefacción, un acuario) puede ver,
controlar o configurar, qué secciones y páginas tiene
([Roles](/es/docs/platform/configuration/users/roles/)). Abajo - un conjunto
habitual; cada instalación crea el suyo.

Cada enlace abre la demo pública en ese rol, sin iniciar sesión. La demo es
compartida, así que cada rol allí es **solo de lectura**: ve las páginas, los
paneles y los botones del rol, y nada cambia.

## Invitado - una página pública del sistema

El sistema puede estar abierto a todos, sin cuenta: un visitante obtiene su
propia página - p. ej. un acuario público, una estación meteorológica, la
energía de una sala de exposición. El administrador activa el invitado y
elige su rol ([Invitado](/es/docs/platform/configuration/users/guest/)) - qué
ve, qué páginas, cuántos tokens de IA al día para todos los visitantes. Cada
navegador tiene su propia sesión de invitado; las elecciones del visitante
(idioma, tema) quedan en su navegador; el invitado no cambia nada.

El visitante de la demo ve el tiempo y los acuarios - solo el Panel, sin menú.

**[Abrir la demo como invitado](demo:?account=visitor)**

## Propietario - los paneles de información

El propietario de una casa, un sitio o un negocio mira, no opera: el Panel
con todos los paneles, el asistente de IA para preguntar por el estado, la
biblioteca, la documentación, los mensajes. Sin páginas técnicas, sin marcas
de simulación, sin ajustes.

**[Abrir la demo como propietario](demo:?account=owner)**

## Operador - los paneles de control

Un operador lleva su área - los mismos paneles, con los controles: modos,
consignas, estrategias, la luz, arrancar y parar los equipos; el asistente de
IA que puede actuar dentro del rol; los registros y los mensajes. La demo
tiene el operador de energía, el operador de calefacción y el cuidador de
acuarios.

**[Abrir la demo como operador de energía](demo:?account=energy)** -
**[como operador de calefacción](demo:?account=heating)**

## Ingeniero - acceso a todo lo técnico

El ingeniero configura el sistema: los nodos y los dispositivos, los
procesos y sus ajustes, el simulador, los eventos en vivo y los registros, la
biblioteca, el servicio (las tarjetas del Panel, los comandos, la base de
datos). Cada objeto en cada nivel - ver, controlar, configurar.

**[Abrir la demo como ingeniero](demo:?account=engineer)**

## Técnico de servicio - el mantenimiento

El técnico de servicio mantiene el equipo en funcionamiento: pruebas,
calibraciones, limpieza y reemplazos en cada instalación - ver, controlar,
configurar. Las instalaciones se ven como reales: sin simulador, sin
marcas de simulación, sin el servicio del sistema (copias de seguridad,
base de datos).

**[Abrir la demo como técnico de servicio](demo:?account=service)**

## Administrador - todo el sistema

El administrador (integrado) hace todo lo que hace el ingeniero y gestiona a
las personas: los usuarios, sus roles y tokens de IA, el invitado, las tablas
de roles, las conexiones de IA, las copias de seguridad.

**[Abrir la demo como administrador](demo:?account=admin)**
