---
title: "Acuarios"
description: "Los tres acuarios de la demo: uno plantado con todos los módulos, uno tranquilo y uno de cíclidos; luz, CO2, dosificación, agua, equipo, mantenimiento."
---

![Un acuario](screen:aquarium)

**Para qué sirve.** Un sistema vivo no perdona un fallo (unas horas con un
calentador bloqueado o sin oxígeno y la pérdida no tiene arreglo), y cuidarlo a
mano lleva horas a la semana. Aquí el acuario funciona solo durante meses y le
dice a la persona, con antelación, lo que necesita.

## Cómo está hecho

Un acuario es un **árbol de nodos**: el controlador del tanque y los módulos que
cuelgan de él, cada uno con su propio proceso (el paquete del acuario, uno
privado construido sobre el mismo núcleo):

| Tanque | Sus procesos |
|---|---|
| Planted Aquascape | Control, Light, CO2, Dosing, Water Quality, Simulation, la simulación de la luz |
| Calm Tank | Control, Simulation |
| Cichlid Tank | Control, Light, Simulation, la simulación de la luz |

- **Control** - el tanque en sí: su biología (los peces y las plantas que tiene),
  el equipo (el calentador, el filtro, la circulación, el UV), el fallo seguro:
  una salida que podría hacer daño se cierra sola;
- **Light** - los canales de la luminaria según el día, la semana, el mes y el
  año, ajustados a un objetivo de Wh al día (las plantas reciben la misma luz sea
  cual sea la forma de la estación);
- **CO2** - según el pH y el KH, el nivel de la bombona;
- **Dosing** - los fertilizantes según el plan, el nivel de las botellas con
  meses de antelación;
- **Water Quality** - las sondas (temperatura, pH, conductividad...), su
  calibración, las pruebas manuales.

## Qué muestra

**Aquariums -> un tanque**: la escena del tanque en vivo (el agua, los peces, la
luz, el equipo); el bloque de un módulo abre su panel, su historia y sus
gráficos; la lista de mantenimiento: qué toca, cuándo, qué comprar.

## Qué cambiar

Los programas y el objetivo de la luz, la banda de pH del CO2, el plan de
dosificación, los límites del equipo: en la ventana **Servicio** del tanque
(Panel -> el tanque -> Servicio: Control, Devices, Main Light, Dosing,
Calibration, Profile, Settings); una prueba de agua o una calibración, también
ahí. El rol de acuarista maneja los tanques y nada más.

Más sobre el módulo: [Acuario](/es/docs/modules/aquarium/).

**[Abrir la demo - los acuarios](demo:?account=owner#/dashboard?at=Aquariums)**
