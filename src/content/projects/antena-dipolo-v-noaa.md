---
title: "Diseño y construcción de una antena dipolo en V para NOAA"
description: "Diseño, simulación y caracterización de una antena dipolo en V con apertura de 120°, construida para recibir transmisiones NOAA APT alrededor de 137,5 MHz."
---

## Contexto y objetivo

Este trabajo separa el diseño de la antena de las pruebas de recepción que la utilizaron. El objetivo fue construir y caracterizar un dipolo en V para recibir las transmisiones APT de los satélites meteorológicos NOAA en torno a 137,5 MHz. La elección permitió recorrer el ciclo completo de un diseño de RF: estimar dimensiones, modelar la geometría, fabricar prototipos, medir su adaptación y probarlos en recepción.

La antena consta de dos brazos conductores alimentados desde el centro y abiertos en un ángulo de 120°. El montaje se realizó en orientación horizontal. Antes de modelar, se puede obtener una primera dimensión de referencia con la longitud de onda en espacio libre:

`λ = c / f ≈ 300 000 000 / 137 500 000 ≈ 2,18 m`

Para un dipolo de media onda, la longitud total teórica sería aproximadamente 1,09 m, es decir, unos 54,5 cm por brazo. No se tomó esta estimación como una medida final: la apertura en V, el punto de alimentación, los extremos de los conductores y el entorno de instalación afectan la longitud eléctrica y requieren ajuste.

## Modelo electromagnético

La geometría se modeló en Ansys HFSS alrededor de 137,5 MHz para estudiar tanto la adaptación de impedancia como el patrón de radiación. En la simulación, S11 alcanza −43,12 dB en 137,5 MHz y la ROE/VSWR es 1,01. El gráfico de impedancia sitúa la parte resistiva cerca de 50 Ω y la reactiva en −0,37 Ω; el resultado puede expresarse como una impedancia de entrada aproximada de 50 − j0,37 Ω.

![Geometría en V representada dentro del espacio de simulación](/images/projects/noaa-v-dipole-hfss-geometry.webp)

![S11 simulado en HFSS: mínimo de −43,12 dB a 137,5 MHz](/images/projects/noaa-v-dipole-hfss-s11.webp)

![Impedancia de entrada simulada alrededor de 137,5 MHz](/images/projects/noaa-v-dipole-hfss-impedance.webp)

Estos parámetros describen el modelo y su adaptación en la frecuencia objetivo; no predicen por sí solos la calidad de una imagen recibida. También importan el patrón de radiación, las pérdidas, la polarización, la altura de montaje y los obstáculos. Por eso el análisis incluyó vistas de ganancia total y cortes angulares, que permiten estudiar hacia qué direcciones el modelo concentra o reduce la energía.

![Vista tridimensional de la ganancia total simulada](/images/projects/noaa-v-dipole-hfss-gain-3d.webp)

![Corte de ganancia HFSS en Phi = 0° a 137,5 MHz](/images/projects/noaa-v-dipole-hfss-elevation-pattern.webp)

![Corte de ganancia HFSS en Theta = 90° a 137,5 MHz](/images/projects/noaa-v-dipole-hfss-theta-pattern.webp)

### Visualización complementaria en 4NEC2

El patrón también se visualizó con el modelo `DipoloV.out` en 4NEC2 a 138 MHz. Esta salida complementa el análisis de HFSS: muestra la distribución tridimensional de ganancia y los cortes en los planos horizontal y vertical. Son resultados de simulación, no mediciones del prototipo.

![Distribución tridimensional de ganancia del modelo DipoloV.out a 138 MHz](/images/projects/noaa-v-dipole-4nec2-total-gain.webp)

![Patrones de radiación en los planos horizontal y vertical a 138 MHz](/images/projects/noaa-v-dipole-4nec2-plane-patterns.webp)

![Vista tridimensional adicional del patrón y la geometría DipoloV a 138 MHz](/images/projects/noaa-v-dipole-4nec2-138mhz-pattern-detail.webp)

### Comparación exploratoria de altura sobre el suelo

El trabajo presenta cuatro escenarios como alturas de un cuarto, media, una y dos longitudes de onda sobre el suelo. Incluyo las capturas correspondientes para que se vea la comparación que se hizo. Hay una limitación importante: las ventanas de 4NEC2 muestran frecuencias de 0,545, 1,08, 2,16 y 4,32 MHz, respectivamente, todas alejadas de la banda NOAA y distintas entre sí. Por eso estas imágenes documentan una exploración cualitativa; no son una comparación controlada que permita validar el patrón a 137,5 MHz ni aislar únicamente el efecto de la altura.

![Caso identificado como altura de un cuarto de longitud de onda; la captura muestra 0,545 MHz](/images/projects/noaa-v-dipole-height-quarter-wave.webp)

![Caso identificado como altura de media longitud de onda; la captura muestra 1,08 MHz](/images/projects/noaa-v-dipole-height-half-wave.webp)

![Caso identificado como altura de una longitud de onda; la captura muestra 2,16 MHz](/images/projects/noaa-v-dipole-height-one-wave.webp)

![Caso identificado como altura de dos longitudes de onda; la captura muestra 4,32 MHz](/images/projects/noaa-v-dipole-height-two-wave.webp)

La altura de referencia anotada para la instalación fue cercana a un cuarto de longitud de onda, unos 54,5 cm a 137,5 MHz. Esa elección queda como decisión de diseño del montaje; las capturas anteriores, por sus frecuencias, no constituyen su validación electromagnética en banda NOAA.

## Fabricación de prototipos

Después de la simulación se construyeron dos versiones. El proceso incluyó preparar los brazos, mantener la apertura de 120° y resolver el soporte mecánico para que la geometría se conservara durante las pruebas. Las fotografías muestran etapas distintas, desde los elementos sobre la mesa hasta la instalación.

![Brazos conductores preparados para ensamblar el dipolo](/images/projects/noaa-v-dipole-elements.webp)

![Antena dipolo en V durante el proceso de construcción](/images/projects/noaa-v-dipole-construction.webp)

![Montaje interior del dipolo en V junto a otras antenas del laboratorio](/images/projects/noaa-v-dipole-installation.webp)

La comparación entre versiones fue importante: el primer prototipo permitió detectar que una buena adaptación en la banda no garantizaba recepción satisfactoria en todos los pases. Se observó una degradación cuando los satélites estaban por debajo de unos 45° de elevación, por lo que se construyó una segunda versión. Esta se acercó más a los resultados simulados y se tomó como versión final para las pruebas de campo.

## Medición: simulación frente a prototipo

Se caracterizó el prototipo con un analizador vectorial Rohde & Schwarz ZNL6 y un LiteVNA. Las mediciones reales se mantienen separadas de las curvas simuladas de HFSS. En el ZNL6, un barrido de S11 muestra el mínimo cerca de 137,5 MHz. En una lectura independiente del LiteVNA, el marcador en 137,18975 MHz indica S11 de −25,17 dB y VSWR de 1,016; son resultados de equipos y barridos distintos.

![Configuración de medición del dipolo con el analizador vectorial ZNL6](/images/projects/noaa-v-dipole-vna-measurement.webp)

![Barrido de S11 del prototipo registrado con el ZNL6](/images/projects/noaa-v-dipole-measured-s11.webp)

Otra evaluación a 137 MHz presenta S11 de 0,033 con una fase de −84° y una impedancia de entrada de 50,3 − j3,34 Ω. Esta lectura corresponde a una salida independiente y no sustituye los valores del LiteVNA citados arriba.

![Carta de Smith del dipolo a 137 MHz con S11 e impedancia de entrada](/images/projects/noaa-v-dipole-smith-chart-137mhz.webp)

![S11 medido con LiteVNA cerca de la banda de recepción](/images/projects/noaa-v-dipole-litevna-s11.webp)

![VSWR medido en el mismo rango de frecuencia](/images/projects/noaa-v-dipole-litevna-vswr.webp)

![Carta de Smith obtenida durante la caracterización del prototipo](/images/projects/noaa-v-dipole-litevna-smith.webp)

Para estudiar el patrón práctico se utilizó además el módulo Antennas Lab. El equipo genera una señal con su VNA, transmite hacia una antena de referencia y registra la potencia mientras un rotor cambia el ángulo. Esto produce curvas polares y cartesianas que se pueden contrastar con la simulación, aunque no equivalen a una medición en cámara anecoica.

![Sala de laboratorio preparada con antenas de prueba, monitor y equipo de medición](/images/projects/noaa-v-dipole-radiation-pattern.webp)

![Curvas polares y cartesianas registradas por Antennas Lab durante el giro del rotor](/images/projects/noaa-v-dipole-antennas-lab-measurement.webp)

La comparación de Antennas Lab presentó diferencias entre curvas, atribuibles al movimiento del cable durante la prueba, las reflexiones e interferencias del entorno y la ausencia de una cámara anecoica. Por ello, esos diagramas sirven para observar tendencias del prototipo, pero no para afirmar un patrón ideal sin incertidumbre.

## Instalación, resultados y límites

La antena se instaló para pruebas de campo a 2473 m s. n. m. Después de optimizar su altura respecto del suelo, se recibieron señales de NOAA 15, NOAA 18 y NOAA 19, así como de varios satélites ORBCOMM en el mismo rango de recepción. Los resultados detallados del flujo de radio y de las imágenes están en [Recepción NOAA con RTL-SDR y SatDump](/projects/recepcion-satelites-noaa-rtl-sdr).

![Mástil y elementos de la antena durante la instalación en el sitio de pruebas](/images/projects/noaa-v-dipole-mast-installation.webp)

![Vista exterior del dipolo en V instalado para las pruebas de recepción](/images/projects/noaa-v-dipole-field-installation.webp)

Una limitación del diseño es la polarización: el dipolo utilizado es lineal, mientras que una antena circularmente polarizada podría acoplarse mejor durante el pase. Este desajuste puede implicar una pérdida de hasta la mitad de la potencia recibida. Como líneas futuras se plantearon una antena QFH, Turnstile o de dipolos cruzados; esas alternativas no se construyeron en este proyecto.

La misma antena se utilizó en la prueba de [recepción en vivo con SDRangel](/projects/recepcion-noaa-sdrangel-live) y en la [estación Raspberry Pi con SATNOGS](/projects/automatizacion-noaa-raspberry-pi-satnogs). Esas páginas describen sus propios equipos y resultados sin repetir aquí el diseño.
