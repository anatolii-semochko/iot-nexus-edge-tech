---
title: "La instalación"
description: "La instalación de la demo como árbol (zonas, edificios, plantas, salas) y cómo la muestran el Panel y su navegador."
---

![El navegador sobre el Panel](screen:demo-navigator)

Una instalación real es un lugar, no una lista de dispositivos: una casa, una
oficina, un taller, cada uno con sus plantas y salas y el equipo que hay en
ellas. Rasbora guarda ese lugar como el **árbol de tarjetas del Panel**, y es
ese mismo árbol el que recorre una persona, el que recorta un rol y el que lee la
IA.

## El árbol

El nivel superior de la demo, según lo que hace la instalación:

- **Energy** - el campo, el Ledger, la vista general;
- **Heating** - la calefacción de los cuatro edificios, el plan del
  planificador, la vista general;
- **Aquariums** - tres tanques;
- **Premises** - según dónde está cada cosa: **Residential Building** (planta baja y
  primera, su calefacción y su electricidad), **Office building** (plantas 1-3,
  doce unidades alquiladas en las plantas 2-3), **Workshop**, **Hangar**,
  **Energy Field** con el tiempo;
- **System** - el monitor de recursos, los nodos, los procesos, los registros;
- **Weather** - el avatar de la estación en el nivel superior.

Un dispositivo puede estar en dos ramas: el radiador de una sala está en Heating
(el sistema que lo maneja) y en Premises (la sala que calienta). De eso se
trata: el operador de energía mira por sistemas, el responsable del edificio por
lugares y el propietario, por las dos cosas.

Cómo está hecho: una tarjeta **carpeta** por nivel, un **avatar** por unidad en
vivo (su imagen pequeña abre su componente), un **componente** a todo el ancho
de un nivel (p. ej. la vista general de la energía). Servicio -> Configuración
-> Panel lo ordena; la imagen propia de una carpeta (las islas, los edificios)
se sube allí.

## El navegador

![El navegador - las zonas en franjas](screen:demo-navigator-zones)

Bajo el nivel superior, la demo añade un **componente** propio: un navegador
sobre el mismo árbol, para una instalación con muchos lugares:

- **las pestañas de los edificios** (Residential Building, Office building, Workshop,
  Hangar): las plantas como bloques 3D una al lado de otra; una sala o un acuario
  de la imagen abre su tarjeta y el nombre de la planta, la de la planta; el
  estado de cada sala en su centro (verde, todo bien; amarillo, un aviso; rojo,
  un error);
- **Árbol** - todo el árbol con una búsqueda por un fragmento de la palabra; las
  carpetas abiertas siguen abiertas;
- **Zonas** - los niveles como franjas de fichas; una ficha abre el nivel
  siguiente y la cadena queda como la dejó.

Es un paquete de la demo, no del núcleo (`demo/plugins/demo-navigator`): así
añade el proyecto de un cliente su propia vista, con sus mapas (qué imagen, qué
zonas activas: los contornos de las salas) y sus textos en cuatro idiomas.

## Quién ve qué

Un rol recorta el mismo árbol: el inquilino de la Unit 2.01 ve solo su unidad y
su contador; el operador de calefacción, Heating y las salas que calienta; el
propietario, todo para mirar y nada para cambiar. Una tarjeta aparece solo donde
el rol ve su objeto; una carpeta, solo si tiene algo dentro. Los roles con sus
enlaces a la demo: [Roles](/es/docs/getting-started/roles/).

**[Abrir la demo - Premises](demo:?account=owner#/dashboard?at=Premises)**
