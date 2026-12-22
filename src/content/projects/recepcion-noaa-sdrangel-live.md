---
title: "Recepción en vivo de satélites NOAA con SDRangel"
description: "Prueba de recepción y demodulación APT en tiempo real con SDRangel, con seguimiento del satélite y ajuste de frecuencia por efecto Doppler."
---

## Por qué probar SDRangel

En el flujo manual, SDR# se utilizaba para recibir y demodular la señal, mientras que un decodificador separado reconstruía la imagen. Se probó SDRangel para integrar más de esas tareas en una sola sesión: recibir el flujo I/Q del RTL-SDR, seguir el pase y visualizar la imagen APT a medida que se decodificaba.

El equipo de radio fue un RTL-SDR conectado a la [antena dipolo en V de 120°](/projects/antena-dipolo-v-noaa). La prueba se enfocó en NOAA 19 y en el complemento APT Demodulator de SDRangel. A diferencia del método manual, el programa incluye herramientas para relacionar la frecuencia observada con la posición y el movimiento del satélite.

## Configuración de la sesión

La captura de trabajo muestra SDRangel 7.15.1 en Ubuntu 22.04, con la fuente RTL-SDR a 1 MS/s. En esa sesión se ve una sintonía próxima a 137,100 MHz y el demodulador APT configurado con 40 kHz de ancho de banda y 17 kHz de desviación. Son los parámetros visibles de la prueba, no una configuración universal para todos los receptores ni todos los satélites.

![Panel del demodulador APT y controles usados durante la sesión](/images/projects/noaa-sdrangel-receiver-panel.webp)

![Imagen NOAA 19 reconstruida en SDRangel](/images/projects/noaa-sdrangel-apt-demodulator.webp)

![Vista integrada del RTL-SDR y el demodulador APT durante la recepción](/images/projects/noaa-sdrangel-live-demodulator-crop.webp)

![Canales Near-IR (0.725-1.0 um) y Thermal-IR (10.3-11.3 um) de NOAA 19 mostrados en SDRangel](/images/projects/noaa-sdrangel-noaa19-dual-channel.webp)

El panel del complemento permite observar la señal y la imagen en el mismo entorno. La captura muestra salidas Near-IR y Thermal-IR, además de los controles de banda y desviación que afectan la demodulación. Mantener estos parámetros visibles ayudó a vincular la calidad de la señal con los ajustes del receptor y el resultado de imagen.

## Seguimiento y corrección Doppler

El rastreador de satélites de la aplicación mostraba el objetivo, el paso polar y la ventana temporal prevista. Para la sesión documentada, el panel identificaba a NOAA 19 y presentaba un pase aproximado entre las 08:24 y las 08:40 del 26 de septiembre de 2023; la captura se tomó cerca de las 08:34 y el seguimiento mostraba una elevación máxima prevista de 71°.

Durante el paso, la variación Doppler desplaza la frecuencia recibida. SDRangel puede vincular el seguimiento con la sintonía para compensar ese cambio automáticamente, reduciendo la necesidad de modificar a mano el dial a lo largo de la trayectoria. El mapa y el gráfico polar ayudan a entender el punto del pase, mientras que el espectro y el waterfall permiten observar la señal que alimenta al demodulador.

## Resultado y alcance

La prueba documenta la recepción de una imagen de NOAA 19 dentro de SDRangel y permite comprobar que la decodificación en vivo era viable con el RTL-SDR y la antena disponible. El beneficio práctico fue evitar la separación entre programa de radio y decodificador para esa sesión; la captura también deja constancia de los valores de configuración usados.

El resultado no demuestra que todos los pases produjeran imágenes completas ni que una única configuración sea óptima para cualquier instalación. La elevación, las obstrucciones y la adaptación de la antena siguen afectando la señal, y la imagen reconstruida depende de que el audio APT llegue con continuidad suficiente. Para el proceso manual con SDR# y el postprocesamiento de SatDump, consulta [Recepción y decodificación NOAA con RTL-SDR](/projects/recepcion-satelites-noaa-rtl-sdr).

## Proyectos relacionados

- [Diseño de la antena dipolo en V](/projects/antena-dipolo-v-noaa)
- [Recepción manual con SDR# y SatDump](/projects/recepcion-satelites-noaa-rtl-sdr)
- [Estación automatizada con Raspberry Pi y SATNOGS](/projects/automatizacion-noaa-raspberry-pi-satnogs)
