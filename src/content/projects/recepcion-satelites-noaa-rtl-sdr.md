---
title: "Recepción y decodificación NOAA con RTL-SDR"
description: "Captura manual de transmisiones NOAA APT con RTL-SDR y SDR#, seguida de decodificación y procesamiento de imágenes con NOAA-APT-Decoder y SatDump."
---

## Propósito y contexto

Este proyecto documenta el flujo manual de recepción de imágenes APT de los satélites meteorológicos NOAA. Se desarrolló como parte del curso de quinto año **Comunicación Satelital** y formó parte de un trabajo mayor de recepción y automatización. La antena dipolo en V tiene su propia ficha en [Diseño y construcción del dipolo en V](/projects/antena-dipolo-v-noaa); aquí el foco está en seguir un pase, recuperar la señal y convertirla en productos de imagen.

La recepción se hizo con un RTL-SDR y SDR#. La antena se conectaba primero a un LNA y a un filtro centrado en 137,5 MHz, antes de llegar al receptor. El filtro ayuda a reducir señales fuera de banda y el amplificador compensa parte de las pérdidas de la cadena; ninguno sustituye una instalación despejada ni elimina el ruido captado por la propia antena.

![Montaje portátil de la antena dipolo en V y el computador durante una prueba de recepción](/images/projects/noaa-rtl-sdr-field-setup.webp)

## De la señal a la imagen

El receptor entrega muestras I/Q al computador. Para este método, SDR# demodulaba la señal FM y permitía escuchar o grabar el audio APT. Como el satélite se desplaza rápidamente respecto de la estación, la frecuencia recibida cambia durante el pase por efecto Doppler. El seguimiento con Gpredict servía para conocer la trayectoria y apoyar los ajustes manuales de frecuencia en SDR#.

![Diagrama de la cadena de recepción propuesta para las pruebas](/images/projects/noaa-reception-flow-reference.webp)

La cadena conecta la antena con un preamplificador y un filtro de 137,5 MHz, continúa por el RTL-SDR y la demodulación FM, y termina en la reconstrucción de imagen. En la primera configuración se contempló WxtoImg; en las pruebas posteriores se utilizaron NOAA-APT-Decoder y SatDump, que son las herramientas descritas en esta página.

La demodulación produce audio, no una imagen meteorológica lista para usar. NOAA-APT-Decoder reconstruye la imagen línea por línea a partir de ese audio. Después, SatDump permite revisar los productos y aplicar procesamientos como falso color, superposición de mapas y visualización de precipitaciones. Es importante separar ambas etapas: el postprocesamiento cambia la presentación y facilita interpretar la imagen, pero no mejora la información que no llegó a captarse.

![Espectrograma de un segmento de audio registrado durante la recepción APT](/images/projects/noaa-apt-audio-spectrogram.webp)

El espectrograma permite inspeccionar cómo cambia la energía de la señal de audio en el tiempo antes de reconstruir la imagen. No es un producto meteorológico: es una vista de la señal recibida que ayuda a distinguir la etapa de captura de las etapas posteriores de decodificación y presentación.

![Interfaz de NOAA-APT-Decoder durante el procesamiento de una imagen recibida](/images/projects/noaa-noaaapt-decoder.webp)

## Observaciones y resultados

Se recibieron señales de NOAA 15, NOAA 18 y NOAA 19, y se generaron imágenes reconstruidas y productos de SatDump. En las pruebas, el SNR se situó entre 20 y 33 dB para elevaciones superiores a 30° cuando no había obstrucciones importantes. El rango refleja varias observaciones, no un valor constante: cambia con la elevación, el entorno y la calidad de cada pase.

En una sesión concreta, SDR# quedó sintonizado en 137,913208 MHz y mostró una lectura de SNR de 35,6 dB. También se recibió un pase de NOAA 18 el 19 de enero de 2024, entre las 10:15 y las 10:29; la imagen se procesó a las 10:40. El desarrollo del proyecto comenzó en 2023 y las pruebas continuaron durante la etapa de procesamiento y validación.

![Detalle de SDR# durante un pase NOAA 18, con la sintonía y el SNR de 35,6 dB](/images/projects/noaa-sdrsharp-signal-detail.webp)

![Imagen APT reconstruida a partir de una recepción](/images/projects/noaa-apt-decoded.webp)

![Otra reconstrucción APT obtenida durante las pruebas de recepción](/images/projects/noaa-apt-decoded-additional.webp)

En esta segunda salida se aprecian franjas y ruido en los bordes de los canales. Son artefactos de la captura y la reconstrucción, no detalles meteorológicos; ayudan a distinguir una imagen decodificada de una imagen con recepción limpia.

Las imágenes procesadas ilustran varias formas de presentar los datos: una vista con color falso, una imagen con límites cartográficos y una proyección sobre un mapa regional. Cada producto responde a una tarea distinta: distinguir estructuras de nubes, situar visualmente la cobertura y relacionar el segmento recibido con la trayectoria del satélite.

![Producto de SatDump con una paleta de color falso](/images/projects/noaa-satdump-false-color.webp)

![Cobertura de nubes con superposición cartográfica](/images/projects/noaa-satdump-map-overlay.webp)

![Proyección regional de la imagen recibida y la zona cubierta](/images/projects/noaa-satdump-geographic-coverage.webp)

Otras salidas de SatDump permiten comparar paletas y capas cartográficas aplicadas a la recepción. Son distintas presentaciones de los datos captados, no mediciones meteorológicas adicionales.

![Producto coloreado de SatDump con límites geográficos superpuestos](/images/projects/noaa-satdump-color-overlay.webp)

![Vista regional de la cobertura nubosa procesada con SatDump](/images/projects/noaa-satdump-region-clouds.webp)

![Imagen satelital con una capa cartográfica de referencia](/images/projects/noaa-satdump-map-product.webp)

![Otra vista de la cobertura nubosa generada durante el postprocesamiento](/images/projects/noaa-satdump-cloud-product.webp)

![Cobertura nubosa del pase NOAA 18 del 19 de enero de 2024, con artefactos visibles de recepción](/images/projects/noaa-apt-noaa18-cloud-product.webp)

![Producto de SatDump con topónimos y referencias geográficas superpuestos](/images/projects/noaa-satdump-geographic-labels.webp)

## Qué aporta el flujo manual

El método manual permitió observar cada etapa por separado y ajustar la frecuencia durante el pase, lo que resultó útil para entender qué parte del resultado dependía de la recepción y cuál del decodificador. Su principal costo operativo es que requiere atención durante la trayectoria: iniciar la captura, vigilar la sintonía y preparar el audio para procesarlo después.

También se ensayó la decodificación en vivo con SDRangel y la programación de observaciones con SATNOGS. Son pruebas distintas y se describen por separado en [Recepción en vivo con SDRangel](/projects/recepcion-noaa-sdrangel-live) y [Estación Raspberry Pi con SATNOGS](/projects/automatizacion-noaa-raspberry-pi-satnogs).
