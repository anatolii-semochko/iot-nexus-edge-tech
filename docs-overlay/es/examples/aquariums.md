---
title: "Acuarios"
description: "Los tres acuarios de la demo: uno plantado con todos los módulos, uno tranquilo y uno de peces disco; luz, CO2, dosificación, agua, equipo, mantenimiento."
---

![Un acuario](screen:aquarium)

**Para qué sirve.** Un sistema vivo no perdona un fallo (unas horas con un
calentador bloqueado o sin oxígeno y la pérdida no tiene arreglo), y cuidarlo a
mano lleva horas a la semana. Aquí el acuario funciona solo durante meses y le
dice a la persona, con antelación, lo que necesita.

## Cómo está hecho

Un acuario es un **árbol de nodos**: el controlador del tanque y los módulos que
cuelgan de él, cada uno con su propio proceso ([el paquete del acuario](https://github.com/anatolii-semochko/iot-nexus-edge-aquarium),
construido sobre el mismo núcleo):

| Tanque | Sus procesos |
|---|---|
| Planted Aquascape | Control, Light, CO2, Dosing, Water Quality, Simulation, la simulación de la luz |
| Calm Tank | Control, Simulation |
| Discus Tank | Control, Light, Simulation, la simulación de la luz |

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

## Un día del acuario plantado

**La luz.** La luminaria sigue un perfil de día - las curvas de sus canales a
lo largo del día - y mantiene un objetivo en Wh al día, de modo que las
plantas reciben la misma luz con un perfil corto de invierno que con uno largo
de verano. Los perfiles están en **Service -> Main Light** del acuario: el de
por defecto, un día de demostración, una siesta (la luz bajada a mediodía
contra las algas), un día de verano y uno de invierno, cada uno con su
potencia máxima y sus Wh en total; la semana, el mes y el año deciden qué
perfil funciona cuándo.

![Los perfiles de día de Main Light: cada uno con su vista previa, su potencia máxima y sus Wh al día](screen:aq-light-day)

Un perfil se hace con dos editores. La **plantilla espectral** fija la mezcla
de los siete canales de la luminaria - dos canales para plantas, blanco frío y
cálido, rojo, verde y azul -, cada uno con su potencia en vatios, así que «un
día soleado» o «una puesta de sol» es un color, no solo un brillo. La **curva
de potencia** dibuja cómo va toda la potencia a lo largo de las 24 horas - su
paso, en bruto o suavizada, la subida del amanecer y la bajada del ocaso - y
la reproduce en la luminaria como prueba antes de guardarla; el total en Wh
se cuenta mientras se dibuja.

![El editor de la plantilla espectral: los siete canales de la plantilla «Sunny Day», cada uno con su potencia](screen:aq-light-spectrum-edit)

![El editor de la curva de potencia: la curva «Summer Day» en 24 horas, su paso y su suavizado, la prueba y el total en Wh](screen:aq-light-curves-edit)

**El agua y los fertilizantes.** El agua nueva se cambia cada día en dosis
pequeñas - aquí el 10 % del volumen repartido en cuatro dosis - y solo cuando
la entrada tiene presión; una dosis que tarda más de lo esperado se detiene.
Los cinco fertilizantes - N, P, K, Fe y micro - se dosifican en mililitros al
día, un canal tras otro con una pausa entre ellos, y el nivel de cada botella
dice para cuántos días alcanza.

![La pestaña Dosing: el cambio de agua diario, sus dosis y su presión; los cinco fertilizantes en ml al día y cuánto dura una botella](screen:aq-service-dosing)

**Qué pasó.** La **History** del acuario pone cada sonda y cada equipo en una
misma línea de tiempo: la temperatura, el O2, el pH, el caudal, los cartuchos
de los filtros y la botella de CO2 arriba, y debajo cuándo funcionaron el
calentador, el compresor, el CO2, el UV y cada bomba dosificadora; así una
bajada del pH aparece junto al CO2 que la causó.

![La History: las sondas como curvas, el trabajo de los equipos como barras en la misma línea de tiempo](screen:aq-history-parameters)

**Qué toca.** La lista de mantenimiento de la tarjeta del acuario cuenta hacia
atrás hasta cada tarea - el cambio de agua, cada cartucho de filtro por los
litros que le quedan, la botella de CO2 por su presión, las botellas de
fertilizante: en verde mientras hay tiempo, en amarillo cuando toca.

![La lista de mantenimiento: el cambio de agua hoy, los cartuchos de los filtros en litros y días, la botella de CO2](screen:aq-maintenance-list)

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
