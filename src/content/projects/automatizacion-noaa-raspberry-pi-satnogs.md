---
title: "Estación automatizada NOAA con Raspberry Pi y SATNOGS"
description: "Configuración de una estación con Raspberry Pi 3B+, RTL-SDR y SATNOGS para planificar observaciones de pases NOAA."
---

## Objetivo: pasar de la operación manual a la programada

Recibir un satélite NOAA exige preparar el equipo para una ventana orbital breve. En las pruebas manuales, el operador debe estar presente para iniciar la recepción y seguir la frecuencia. Esta parte del trabajo exploró una alternativa: integrar una Raspberry Pi 3B+ con SATNOGS para planificar observaciones y coordinar el receptor durante el horario previsto.

La cadena de radiofrecuencia utilizó la antena dipolo en V descrita en [su proyecto de diseño](/projects/antena-dipolo-v-noaa), un LNA y un filtro para la banda de 137,5 MHz, conectados a un RTL-SDR V4. El dongle entrega muestras al puerto USB de la Raspberry Pi; la computadora de placa única ejecuta el cliente de estación que participa en las observaciones programadas.

Antes de automatizar las observaciones se comprobó el acceso remoto al RTL-SDR desde GQRX mediante `rtl_tcp`, como prueba de la ruta de recepción. La pantalla muestra el receptor sintonizado cerca de 137,925 MHz, pero no una señal APT identificable; por eso esta comprobación valida la conexión y la configuración, no una recepción NOAA completada.

![GQRX conectado al receptor RTL-SDR para una prueba de monitorización previa](/images/projects/noaa-satnogs-gqrx-preflight.webp)

Cada parte cumple una función diferente: la antena capta la señal, el LNA y el filtro acondicionan la entrada de RF, el RTL-SDR digitaliza el canal y la Pi ejecuta el software de estación. Si la antena, el receptor o el cliente no están disponibles durante el pase, una observación correctamente planificada no basta para obtener datos.

## Preparación y programación de un pase

La estación se registró en SATNOGS con el nombre “Dipole V”. Desde el planificador se seleccionaba un satélite y una transmisión APT disponible, y se revisaban la hora de inicio y fin, la trayectoria y la elevación máxima. AOS y LOS —adquisición y pérdida de señal— delimitan cuándo se espera que el satélite aparezca y desaparezca sobre el horizonte de la estación.

Una observación programada para NOAA 18 a 137,912 MHz quedó configurada para el 15 de diciembre de 2023. La ventana se fijó aproximadamente entre las 02:55 y las 03:06 UTC; el registro de la observación la precisa entre 02:55:06 y 03:05:21 UTC, con una elevación máxima prevista de 39°.

![Resumen de pases NOAA consultados en el planificador de SATNOGS](/images/projects/noaa-satnogs-schedule.webp)

![Formulario de SATNOGS al programar una observación NOAA 18](/images/projects/noaa-satnogs-observation-form.webp)

![Pases futuros de NOAA consultados en SATNOGS](/images/projects/noaa-satnogs-future-passes.webp)

La planificación organiza el trabajo de la estación y evita tener que iniciar manualmente cada sesión. No elimina las condiciones de recepción: una elevación baja puede dejar el pase más expuesto a edificios, cerros y ruido local, y el cliente de la Raspberry Pi debe estar conectado y operativo durante la ventana.

## Evidencia de ejecución y límites de los resultados

La página de esa observación de NOAA 18 indica que fue programada correctamente, pero su estado aún aparece como **Pending** y la pestaña de waterfall muestra “Waiting for waterfall”. Esta pantalla demuestra la planificación y el registro de la tarea, no una recepción completada.

![Registro de la observación NOAA 18: programada, pero aún pendiente en esa captura](/images/projects/noaa-satnogs-observation-record.webp)

Otra prueba de la estación generó una visualización de waterfall con potencia frente a frecuencia y tiempo. Esta representación permite inspeccionar actividad en el canal durante una captura, pero no corresponde al registro pendiente anterior: son dos observaciones distintas.

![Waterfall de una captura asociada al flujo de pruebas de SATNOGS](/images/projects/noaa-satnogs-waterfall.webp)

Cuando una observación sí produce datos utilizables, estos pueden revisarse y continuar hacia la decodificación y el postprocesamiento. El flujo documentado contempla SatDump para generar productos como imágenes procesadas; la disponibilidad de ese paso depende de que la captura contenga señal suficiente. En consecuencia, las capturas del planificador no permiten afirmar que todos los pases de NOAA 15, NOAA 18 y NOAA 19 terminaran en imágenes completas.

## Qué aportó la automatización

La prueba permitió separar tres tareas que suelen confundirse: configurar el equipo físico, programar la ventana orbital y validar el resultado de la observación. SATNOGS facilita la segunda; no corrige una mala instalación de antena ni garantiza una captura decodificable. La Raspberry Pi, por su parte, reduce la dependencia de un computador de escritorio, pero todavía requiere alimentación, conectividad y un cliente operativo.

Este método se diferencia de la recepción manual con SDR#, explicada en [la ficha de RTL-SDR y SatDump](/projects/recepcion-satelites-noaa-rtl-sdr), y de la decodificación en vivo con SDRangel. En esta estación el foco estuvo en dejar programado el pase y automatizar la adquisición, manteniendo el diseño de la antena y el análisis detallado de la imagen en sus proyectos respectivos.
