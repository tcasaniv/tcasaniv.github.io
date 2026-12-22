---
title: "Estación automatizada NOAA con Raspberry Pi y SATNOGS"
description: "Configuración de una estación con Raspberry Pi 3B+, RTL-SDR y SATNOGS para planificar observaciones de pases NOAA."
---

## Objetivo: pasar de la operación manual a la programada

Recibir un satélite NOAA exige preparar el equipo para una ventana orbital breve. En las pruebas manuales, el operador debe estar presente para iniciar la recepción y seguir la frecuencia. Esta parte del trabajo exploró una alternativa: integrar una Raspberry Pi 3B+ con SATNOGS para planificar observaciones y coordinar el receptor durante el horario previsto.

La cadena de radiofrecuencia utilizó la antena dipolo en V descrita en [su proyecto de diseño](/projects/antena-dipolo-v-noaa), un LNA y un filtro para la banda de 137,5 MHz, conectados a un RTL-SDR V4. El dongle entrega muestras al puerto USB de la Raspberry Pi; la computadora de placa única ejecuta el cliente de estación que participa en las observaciones programadas.

## Preparar y comprobar la Raspberry Pi antes de automatizar

La puesta en marcha empezó preparando la Raspberry Pi 3B+ con la imagen Raspbian SATNOGS Lite en la microSD mediante Raspberry Pi Imager. Después conecté el RTL-SDR Blog V4 y la cadena de antena, LNA y filtro. La Pi debía quedar configurada y accesible antes de que el cliente de SATNOGS pudiera ejecutar observaciones.

![Escritura de la imagen Raspbian SATNOGS Lite en la tarjeta de la Raspberry Pi](/images/projects/noaa-satnogs-pi-os-install.webp)

Antes de dejar el receptor en manos de la automatización, levanté `rtl_tcp` en la Raspberry Pi para comprobar el dongle desde programas cliente. Con GQRX validé la conexión remota y ajusté en tiempo real la ganancia del RTL-SDR V4, incluido el nivel del frente de RF/LNA interno, mientras observaba el espectro y comparaba la SNR. La captura de configuración muestra la entrada `rtl_tcp` de GQRX; la dirección privada se ocultó en la imagen publicada.

![Configuración de GQRX como cliente del RTL-SDR remoto por rtl_tcp](/images/projects/noaa-satnogs-gqrx-rtl-tcp.webp)

En otra comprobación, GQRX quedó sintonizado cerca de 137,925 MHz, pero esa captura no contiene una señal APT identificable. Sirvió para verificar el acceso y monitorizar el canal, no para afirmar una recepción NOAA completada.

![GQRX conectado al receptor RTL-SDR para una prueba de monitorización previa](/images/projects/noaa-satnogs-gqrx-preflight.webp)

También probé el enlace de control entre SDR++ y Gpredict: SDR++ recibía el flujo del RTL-SDR por la red y Gpredict podía controlar el VFO para compensar el desplazamiento Doppler. Así comprobé la ruta de recepción y el ajuste de frecuencia antes de pasar a las observaciones automáticas. En la captura SDR++ está sintonizado cerca de 137,9 MHz; el objetivo que aparece seleccionado en el panel de Gpredict es METEOR-M 2, por lo que la imagen demuestra el enlace de control, no un seguimiento NOAA específico.

![Prueba previa de SDR++ con el panel de control Doppler de Gpredict enlazado](/images/projects/noaa-satnogs-sdrpp-gpredict.webp)

La antena capta la señal, el LNA y el filtro acondicionan la entrada de RF, el RTL-SDR digitaliza el canal y la Raspberry Pi ejecuta el software de estación. Estas pruebas manuales sirvieron para validar cada tramo antes de dejar que SATNOGS gestionara el receptor durante un pase.

## Registrar la estación y configurar el cliente local

En la web de SATNOGS creé la estación “Dipole V” y registré los datos necesarios para identificarla. Después, desde el menú de configuración local de SatNOGS Client Ansible en la Raspberry Pi, seleccioné la entrada SoapySDR/RTL-SDR (`driver=rtlsdr`), la antena de recepción y una tasa de muestreo de 1.024 MS/s (`1.024e6` muestras/s). También configuré el ID de estación, el token de API, la elevación y la ubicación. Esos datos enlazan el cliente de la Pi con la estación web y deben coincidir en ambos lados; no publico el token ni las coordenadas exactas.

![Datos generales de la estación Dipole V registrados en SATNOGS](/images/projects/noaa-satnogs-station-profile.webp)

![Menú local de configuración del cliente SATNOGS en la Raspberry Pi; los identificadores y coordenadas están ocultos](/images/projects/noaa-satnogs-client-config.webp)

## Preparar y programar un pase

Con el cliente local vinculado a la estación web, desde el planificador seleccionaba un satélite y una transmisión APT disponible, y revisaba la hora de inicio y fin, la trayectoria y la elevación máxima. AOS y LOS —adquisición y pérdida de señal— delimitan cuándo se espera que el satélite aparezca y desaparezca sobre el horizonte de la estación.

Una observación programada para NOAA 18 a 137,912 MHz quedó configurada para el 15 de diciembre de 2023. La ventana se fijó aproximadamente entre las 02:55 y las 03:06 UTC; el registro de la observación la precisa entre 02:55:06 y 03:05:21 UTC, con una elevación máxima prevista de 39°.

![Resumen de pases NOAA consultados en el planificador de SATNOGS](/images/projects/noaa-satnogs-schedule.webp)

![Formulario de SATNOGS al programar una observación NOAA 18](/images/projects/noaa-satnogs-observation-form.webp)

![Pases futuros de NOAA consultados en SATNOGS](/images/projects/noaa-satnogs-future-passes.webp)

La planificación organiza el trabajo de la estación y evita tener que iniciar manualmente cada sesión. No elimina las condiciones de recepción: una elevación baja puede dejar el pase más expuesto a edificios, cerros y ruido local, y el cliente de la Raspberry Pi debe estar conectado y operativo durante la ventana.

## Evidencia de ejecución y límites de los resultados

La página de esa observación de NOAA 18 indica que fue programada correctamente, pero su estado aún aparece como **Pending** y la pestaña de waterfall muestra “Waiting for waterfall”. Esta pantalla demuestra la planificación y el registro de la tarea, no una recepción completada.

![Registro de la observación NOAA 18: programada, pero aún pendiente en esa captura](/images/projects/noaa-satnogs-observation-record.webp)

En otra observación automatizada sí se obtuvo una reconstrucción APT de dos canales. Es un resultado distinto de la observación pendiente anterior y deja constancia de que la cadena Pi-SATNOGS-RTL-SDR llegó a producir datos que podían decodificarse.

![Reconstrucción APT de dos canales obtenida durante una observación automatizada con SATNOGS](/images/projects/noaa-satnogs-apt-result.webp)

Otra prueba de la estación generó una visualización de waterfall con potencia frente a frecuencia y tiempo. Esta representación permite inspeccionar actividad en el canal durante una captura, pero no corresponde al registro pendiente anterior: son dos observaciones distintas.

![Waterfall de una captura asociada al flujo de pruebas de SATNOGS](/images/projects/noaa-satnogs-waterfall.webp)

Cuando una observación sí produce datos utilizables, estos pueden revisarse y continuar hacia la decodificación y el postprocesamiento. El flujo documentado contempla SatDump para generar productos como imágenes procesadas; la disponibilidad de ese paso depende de que la captura contenga señal suficiente. En consecuencia, las capturas del planificador no permiten afirmar que todos los pases de NOAA 15, NOAA 18 y NOAA 19 terminaran en imágenes completas.

## Qué aportó la automatización

La prueba permitió separar tres tareas que suelen confundirse: configurar el equipo físico, programar la ventana orbital y validar el resultado de la observación. SATNOGS facilita la segunda; no corrige una mala instalación de antena ni garantiza una captura decodificable. La Raspberry Pi, por su parte, reduce la dependencia de un computador de escritorio, pero todavía requiere alimentación, conectividad y un cliente operativo.

Este método se diferencia de la recepción manual con SDR#, explicada en [la ficha de RTL-SDR y SatDump](/projects/recepcion-satelites-noaa-rtl-sdr), y de la decodificación en vivo con SDRangel. En esta estación el foco estuvo en dejar programado el pase y automatizar la adquisición, manteniendo el diseño de la antena y el análisis detallado de la imagen en sus proyectos respectivos.
