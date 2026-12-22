export const SITE_TITLE = 'Terry Joel Casani Valencia';
export const SITE_DESCRIPTION = 'Ingeniero en Telecomunicaciones';

export const SOCIAL_LINKS = {
  email: 'mailto:tcasaniv@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tcasaniv/',
  github: 'https://github.com/tcasaniv',
};

export const RESUME = {
  summary: "Ingeniero en Telecomunicaciones y estudiante de Maestría en Ciencias: Informática, con experiencia en la organización, operación y mantenimiento de laboratorios de telecomunicaciones. Especializado en comunicaciones satelitales, procesamiento digital de señales (DSP), desarrollo de software en Rust y tecnologías de Radio Definida por Software (SDR).",
  experience: [
    {
      company: "Universidad Nacional de San Agustín de Arequipa (EPIT)",
      role: "Laboratorista en Ingeniería en Telecomunicaciones",
      period: "Feb 2024 - Dic 2026",
      description: [
        "Gestión, mantenimiento y calibración de laboratorios especializados con equipos SDR (RTL-SDR, bladeRF, HackRF, USRP) e instrumentación Rohde & Schwarz (VNA, analizador de espectros, osciloscopios) y LibreVNA.",
        "Operación y soporte de entrenadores de antenas/microondas (Lucas-Nülle, Infinit Technologies), routers (Huawei, Cisco, MikroTik), switches (Cisco, Huawei), Raspberry Pi y estaciones Windows, Linux (Ubuntu, Fedora, Linux Lite) y macOS.",
        "Preparación y participación directa en prácticas de laboratorio, asesorando a docentes y estudiantes en el uso de equipamiento RF y de comunicaciones.",
        "Asesoramiento en proyectos avanzados (4.º y 5.º año): recepción satelital (NOAA, Meteor, GOES), redes celulares privadas/BTS con SDR (OpenBTS, OpenLain5G para 2G/4G/5G), posicionamiento WiFi/RSSI, transmisores AM/FM/NFM/BPSK/QPSK (GNU Radio, MATLAB, Python) e IoT."
      ]
    },
    {
      company: "Instituto de Investigación Astronómico y Aeroespacial Pedro Paulet - UNSA",
      role: "Asistente de Investigación en Ingeniería en Telecomunicaciones",
      period: "Ene 2024 - Mar 2024",
      description: [
        "Investigación en comunicaciones satelitales y automatización de la recepción de imágenes con SATNOGS."
      ]
    },
    {
      company: "Instituto de Investigación Astronómico y Aeroespacial Pedro Paulet - UNSA",
      role: "Practicante Pre-Profesional de Ingeniería en Telecomunicaciones",
      period: "Jun 2023 - Dic 2023",
      description: [
        "Recepción y procesamiento de señales satelitales. Automatización de recepción de imágenes con SDR."
      ]
    },
    {
      company: "Grupo Informático Auditronic SRL",
      role: "Técnico de Mantenimiento y Soporte de Computadoras",
      period: "2018 - 2019",
      description: [
        "Ensamblaje, formateo, instalación de software y resolución de problemas técnicos."
      ]
    }
  ],
  education: [
    {
      institution: "Universidad Nacional de San Agustín de Arequipa",
      degree: "Estudiante de Maestría en Ciencias: Informática",
      period: "2025 - 2027"
    },
    {
      institution: "Universidad Nacional de San Agustín de Arequipa",
      degree: "Título Profesional de Ingeniero en Telecomunicaciones",
      period: "2026"
    },
    {
      institution: "Universidad Nacional de San Agustín de Arequipa",
      degree: "Bachiller en Ingeniería en Telecomunicaciones",
      period: "2019 - 2023 (Grado 2024)"
    },
    {
      institution: "Instituto Educación Superior Tecnológico Público 'Pedro P. Díaz'",
      degree: "Computación e Informática",
      period: "2018"
    }
  ],
  skills: [
    {
      category: "Comunicaciones Satelitales",
      items: "Operación y automatización de sistemas satelitales, procesamiento de señales."
    },
    {
      category: "Radio Definida por Software (SDR)",
      items: "Manejo de dispositivos (RTL-SDR, hackRF, bladeRF, USRP) y software (GNU Radio)."
    },
    {
      category: "Programación",
      items: "Rust (egui/eframe, DSP/SDR), Python (Pandas, OpenCV, Flet), TypeScript, C, C++ (Arduino), HTML, CSS, JavaScript, Node.js, Astro."
    },
    {
      category: "Instrumentación RF y Redes",
      items: "Rohde & Schwarz (VNA, Analizador de Espectros, Osciloscopios), LibreVNA, Lucas-Nülle, Infinit Technologies, Routers y Switches (Cisco, Huawei, MikroTik)."
    },
    {
      category: "Sistemas Operativos",
      items: "Administración y uso eficiente de Linux (Ubuntu, Fedora, Linux Lite), macOS y Windows 10/11."
    },
    {
      category: "Proyectos IoT y Embebidos",
      items: "Implementación con Raspberry Pi, Arduino, ESP8266, sensores y actuadores."
    },
    {
      category: "Ofimática y Documentación",
      items: "MS Office, Google Workspace, LaTeX, Typst."
    }
  ],
  projects: [
    {
      title: "Signals SDR — Suite de Generación, Modulación y Transmisión RF",
      slug: "signals-sdr",
      description: "Suite y entorno gráfico de generación, modulación, simulación de canal físico (AWGN, fading, Doppler) y transmisión de señales de radiofrecuencia (RF) y satelitales en tiempo real, desarrollada en Rust con egui y eframe.",
      technologies: "Rust, egui, eframe, WASM, SDR, DSP",
      links: {
        website: "https://tcasaniv.github.io/signals-sdr/",
        github: "https://github.com/tcasaniv/signals-sdr",
      },
      mainImage: "/images/projects/signals-sdr-1.png",
      gallery: ["/images/projects/signals-sdr-2.png"],
      date: "2026",
      featured: true
    },
    {
      title: "USRP Manager — CLI Interactiva para Equipos Ettus USRP",
      slug: "usrp-manager",
      description: "Herramienta CLI interactiva desarrollada en Rust para gestionar, diagnosticar y configurar dispositivos SDR Ettus Research USRP.",
      technologies: "Rust, CLI, USRP, SDR",
      links: {
        github: "https://github.com/tcasaniv/usrp-manager",
      },
      mainImage: "/images/projects/usrp-manager-1.png",
      gallery: [
        "/images/projects/usrp-manager-2.png",
        "/images/projects/usrp-manager-3.png",
        "/images/projects/usrp-manager-4.png",
      ],
      date: "2026",
      featured: true
    },
    {
      title: "lain5g-manager — Gestor Interactivo de OpenLain5G",
      slug: "lain5g-manager",
      description: "CLI interactiva en Bash para instalar, desinstalar, reinstalar y administrar OpenLain5G en GNU/Linux, así como iniciar y detener escenarios 4G/5G. Incluye estado detallado y una guía educativa sobre redes móviles, Docker, SDR y seguridad RF.",
      technologies: "Bash, GNU/Linux, Docker, OpenLain5G, 4G/5G, SDR",
      links: {
        github: "https://github.com/tcasaniv/lain5g-manager",
      },
      mainImage: "/images/projects/lain5g-manager-1.png",
      gallery: [
        "/images/projects/lain5g-manager-2.png",
        "/images/projects/lain5g-manager-3.png",
      ],
      featured: true
    },
    {
      title: "EPIT Labs — Gestión de Laboratorios de Telecomunicaciones",
      slug: "epit-labs",
      description: "Plataforma web para organizar y gestionar los laboratorios de la Escuela Profesional de Ingeniería en Telecomunicaciones, con documentos, equipos, software, hojas de vida y mantenimientos.",
      technologies: "Web, Gestión Documental, Gestión de Equipos, Mantenimiento",
      links: {
        website: "https://labs.telecounsa.com/",
        github: "https://github.com/EPIT-UNSA/EPIT-Labs",
      },
      mainImage: "/images/projects/epit-labs-1.png",
      gallery: [
        "/images/projects/epit-labs-2.png",
        "/images/projects/epit-labs-3.png",
        "/images/projects/epit-labs-4.png",
        "/images/projects/epit-labs-5.png",
      ],
      date: "2026",
      featured: true
    },
    {
      title: "Tesis: Sistema de Transmisión de Imágenes APT con SDR (APT-Tx)",
      slug: "sistema-transmision-imagenes-apt-sdr",
      description: "Diseño e implementación de un software que simula pases de satélites meteorológicos NOAA. El sistema toma dos imágenes, las codifica al formato estándar APT (Automatic Picture Transmission), modula la señal de audio resultante en FM usando GNU Radio y la transmite a través de un dispositivo SDR (hackRF, bladeRF, USRP).",
      technologies: "Python, Flet, GNU Radio, SDR, Procesamiento de Señales",
      links: {
        website: "https://tcasaniv.github.io/apt-tx-web/",
        github: "https://github.com/tcasaniv/APT-Tx",
        customLinks: [
          {
            text: "Consultar tesis",
            url: "https://hdl.handle.net/20.500.12773/23911",
          },
        ],
      },
      mainImage: "/images/projects/apt-tx.jpeg",
      gallery: [
        "/images/projects/apt-tx-1.png",
        "/images/projects/apt-tx-2.png",
        "/images/projects/apt-tx-3.png",
        "/images/projects/apt-tx-4.png",
        "/images/projects/apt-tx-5.png",
        "/images/projects/apt-tx-6.jpg",
        "/images/projects/apt-tx-7.png",
        "/images/projects/apt-tx-9.png",
        "/images/projects/apt-tx-8.png",
      ],
      date: "2025",
      featured: true
    },
    {
      title: "Recepción y Decodificación NOAA con RTL-SDR, SDR# y SatDump",
      slug: "recepcion-satelites-noaa-rtl-sdr",
      description: "Captura de transmisiones NOAA APT con RTL-SDR y SDR#, seguida de decodificación y postprocesamiento con NOAA-APT-Decoder y SatDump.",
      technologies: "RTL-SDR, SDR#, Gpredict, NOAA APT, NOAA-APT-Decoder, SatDump",
      links: {
        customLinks: [
          { text: "SDR#", url: "https://airspy.com/download/" },
          { text: "SatDump", url: "https://github.com/SatDump/SatDump" },
        ],
      },
      mainImage: "/images/projects/noaa-sdrsharp-reception.webp",
      gallery: [
        "/images/projects/noaa-apt-decoded.webp",
        "/images/projects/noaa-noaaapt-decoder.webp",
      ],
      date: "2023",
      featured: true
    },
    {
      title: "Diseño y Construcción de una Antena Dipolo en V para NOAA",
      slug: "antena-dipolo-v-noaa",
      description: "Diseño, simulación, construcción y caracterización de una antena dipolo en V con apertura de 120°, optimizada para recibir transmisiones NOAA alrededor de 137.5 MHz.",
      technologies: "Ansys HFSS, Antenas, VNA ZNL6, LiteVNA, SDR",
      mainImage: "/images/projects/noaa-v-dipole-prototype.webp",
      gallery: [
        "/images/projects/noaa-v-dipole-hfss-gain-3d.webp",
        "/images/projects/noaa-v-dipole-construction.webp",
        "/images/projects/noaa-v-dipole-installation.webp",
        "/images/projects/noaa-v-dipole-vna-measurement.webp",
        "/images/projects/noaa-v-dipole-measured-s11.webp",
      ],
      date: "2023",
      featured: false
    },
    {
      title: "Recepción en Vivo de Satélites NOAA con SDRangel",
      slug: "recepcion-noaa-sdrangel-live",
      description: "Prueba de recepción y decodificación APT en tiempo real con SDRangel, incluyendo seguimiento de satélites y ajuste Doppler.",
      technologies: "SDRangel, RTL-SDR, NOAA APT, Ajuste Doppler, Decodificación en vivo",
      links: {
        customLinks: [
          { text: "SDRangel", url: "https://github.com/f4exb/sdrangel" },
        ],
      },
      mainImage: "/images/projects/noaa-sdrangel-live.webp",
      gallery: [
        "/images/projects/noaa-sdrangel-apt-demodulator.webp",
        "/images/projects/noaa-sdrangel-receiver-panel.webp",
      ],
      date: "2023",
      featured: false
    },
    {
      title: "Estación Automatizada de Recepción NOAA con Raspberry Pi y SATNOGS",
      slug: "automatizacion-noaa-raspberry-pi-satnogs",
      description: "Configuración de una estación con Raspberry Pi 3B+, RTL-SDR y SATNOGS para programar y automatizar la recepción de pases de satélites NOAA.",
      technologies: "Raspberry Pi 3B+, RTL-SDR V4, SATNOGS, LNA, SatDump",
      links: {
        customLinks: [
          { text: "SATNOGS", url: "https://satnogs.org/" },
        ],
      },
      mainImage: "/images/projects/noaa-satnogs-schedule.webp",
      gallery: [
        "/images/projects/noaa-satnogs-waterfall.webp",
        "/images/projects/noaa-satnogs-pi-rtl-sdr-hardware.webp",
        "/images/projects/noaa-satnogs-future-passes.webp",
      ],
      date: "2023",
      featured: false
    },
    {
      title: "Planificador de Planes de Estudio",
      slug: "planificador-planes-estudio",
      description: "Herramienta web para la visualización y gestión de planes de estudio universitarios. Utilizada para organizar los planes de estudio y sumillas del Programa de Estudios 2025 de Ingeniería en Telecomunicaciones (UNSA) y de Ingeniería Biomédica (UNSA). Genera la malla curricular en diagrama de flujo, muestra sumillas, créditos y pre-requisitos.",
      technologies: "TypeScript, React, HTML, CSS, JSON",
      links: {
        website: "https://tcasaniv.github.io/Curriculum-Planner-Pro/",
        github: "https://github.com/tcasaniv/Curriculum-Planner-Pro"
      },
      mainImage: "/images/projects/curriculum-planner-pro-1.png",
      gallery: [
        "/images/projects/curriculum-planner-pro-2.png",
        "/images/projects/curriculum-planner-pro-3.png",
      ],
      date: "2024",
      featured: true
    },
    {
      title: "APT-Tx CLI — Codificador NOAA APT por Línea de Comandos",
      slug: "apt-tx-cli",
      description: "Versión de línea de comandos de APT-Tx en Python para codificar imágenes al formato estándar NOAA APT (Automatic Picture Transmission) y generar señales listas para transmisión SDR.",
      technologies: "Python, CLI, NOAA APT, SDR",
      links: {
        github: "https://github.com/tcasaniv/APT-Tx-cli",
      },
      mainImage: "/images/projects/apt-tx-cli-1.png",
      gallery: [
        "/images/projects/apt-tx-cli-2.png",
        "/images/projects/apt-tx-cli-3.png",
        "/images/projects/apt-tx-cli-4.png",
        "/images/projects/apt-tx-cli-5.png",
        "/images/projects/apt-tx-cli-6.png",
      ],
      date: "2025",
      featured: false
    },
    {
      title: "NiceLIMS — Sistema de Gestión de Información de Laboratorio",
      slug: "nicelims",
      description: "Sistema de Gestión de la Información de Laboratorio (LIMS) orientado al control de muestras, equipos y flujos de trabajo.",
      technologies: "TypeScript, Web",
      links: {
        github: "https://github.com/tcasaniv/nicelims",
      },
      mainImage: "/images/projects/nicelims.jpeg",
      date: "2025",
      featured: true
    },
    {
      title: "Planificador y Gestor de Horarios Universitario",
      slug: "planificador-gestor-horarios-universitario",
      description: "Aplicación web para la gestión completa de horarios de una escuela profesional. Permite visualizar la planificación por ambientes (aulas, laboratorios), cursos, docentes y secciones, evitando conflictos y optimizando el uso de recursos.",
      technologies: "React, HTML, CSS, JS, JSON",
      links: {
         website: "https://tcasaniv.github.io/generador-de-horarios/",
         github: "https://github.com/tcasaniv/generador-de-horarios"
      },
      mainImage: "/images/projects/generador-horarios-1.png",
      date: "2025",
      featured: false
    },
    {
      title: "Make a Session, Please!",
      slug: "make-a-session-please",
      description: "Paǵina web estática en Astro para generar una sesión de aprendizaje lista para imprimir o guardar en PDF desde Markdown.",
      technologies: "Astro.js, HTML, CSS, JS, Markdown",
      links: {
        website: "https://tcasaniv.github.io/make-a-session-please/",
        github: "https://github.com/tcasaniv/make-a-session-please"
      },
      mainImage: "/images/projects/make-a-session-please-1.jpg",
      date: "2025",
      featured: false
    },
/*     {
      title: "Plataforma Virtual de Soporte Docente",
      slug: "plataforma-virtual-soporte-docente",
      description: "Plataforma virtual con foco en herramientas digitales de soporte para mejorar el desempeño docente. Basada en la metodología TPACK, abarca herramientas digitales desde la planificación hasta la evaluación del aprendizaje.",
      technologies: "React, HTML, CSS, JS, JSON, Markdown, Pollinations AI",
      links: {
        website: "https://plataforma-docente.netlify.app/",
        github: "https://github.com/tcasaniv/plataforma-docente"
      },
      // mainImage: "/images/projects/Placeholder.svg",
      // gallery: ["/images/projects/Placeholder.svg", "/images/projects/Placeholder.svg"],
      gallery: [],
      date: "2025",
      featured: false
    }, */
    {
      title: "Comparador de Imágenes (Diff my image)",
      slug: "comparador-imagenes-diff-image",
      description: "Software que compara dos imágenes para determinar su similitud estructural utilizando algoritmos como SSIM (Índice de Similitud Estructural) o MSE (Error Cuadrático Medio). Como resultado, genera una tercera imagen que resalta visualmente las diferencias encontradas.",
      technologies: "Python, OpenCV, Scikit-image, Flet",
      links: {
        website: "https://tcasaniv.github.io/diff-my-image-web/",
        github: "https://github.com/tcasaniv/Diff-my-image"
      },
      mainImage: "/images/projects/diff-my-image-1.png",
      gallery: [
        "/images/projects/diff-my-image-2.png",
        "/images/projects/diff-my-image-3.png",
        "/images/projects/diff-my-image-4.png",
      ],
      date: "2025",
      featured: false
    },
    {
      title: "signal-instrument — Instrumento Virtual de Análisis de Señales",
      slug: "signal-instrument",
      description: "Instrumento virtual en Rust para visualizar y analizar señales digitalizadas, tanto en streaming desde SDR o red como desde archivos. Ofrece un widget integrable en egui/eframe, un núcleo DSP sin interfaz y una aplicación independiente.",
      technologies: "Rust, egui, eframe, DSP, SDR",
      links: {
        website: "https://crates.io/crates/signal-instrument",
        github: "https://github.com/tcasaniv/signal-instrument-rs",
      },
      mainImage: "/images/projects/signal-instrument-1.png",
      gallery: [
        "/images/projects/signal-instrument-2.png",
        "/images/projects/signal-instrument-3.png",
        "/images/projects/signal-instrument-4.png",
      ],
      date: "2026",
      featured: false
    },
    {
      title: "iq-files — Lectura y Escritura de Archivos I/Q en Rust",
      slug: "iq-files",
      description: "Crate en Rust de alto rendimiento para lectura, escritura, normalización y conversión de archivos de señales I/Q complejas en formatos SDR (SC16 Q11, SC16 Full, Float32, Int8, WAV, CSV).",
      technologies: "Rust, SDR, DSP, crates.io",
      links: {
        website: "https://crates.io/crates/iq-files",
        github: "https://github.com/tcasaniv/iq-files",
      },
      date: "2026",
      featured: false
    },
    {
      title: "apt-encoder — Codificador NOAA APT en Rust",
      slug: "apt-encoder",
      description: "Codificador NOAA APT (Automatic Picture Transmission), modulador de audio AM y sintetizador I/Q FM de alto rendimiento en Rust.",
      technologies: "Rust, Satélites, NOAA APT, SDR, crates.io",
      links: {
        website: "https://crates.io/crates/apt-encoder",
        github: "https://github.com/tcasaniv/apt-encoder-rs",
      },
      date: "2026",
      featured: false
    },
    {
      title: "lrpt-encoder — Codificador Meteor-M N2-4 LRPT en Rust",
      slug: "lrpt-encoder",
      description: "Crate en Rust para codificar imágenes en señales digitales Meteor-M N2-4 LRPT (Low Rate Picture Transmission) y banda base OQPSK I/Q.",
      technologies: "Rust, Satélites, LRPT, OQPSK, crates.io",
      links: {
        website: "https://crates.io/crates/lrpt-encoder",
        github: "https://github.com/tcasaniv/lrpt-encoder-rs",
      },
      date: "2026",
      featured: false
    },
    {
      title: "sstv-encoder — Codificador SSTV en Rust",
      slug: "sstv-encoder",
      description: "Codificador SSTV (Slow Scan Television), procesador de imágenes y modulador de audio de alto rendimiento en Rust.",
      technologies: "Rust, SSTV, DSP, crates.io",
      links: {
        website: "https://crates.io/crates/sstv-encoder",
        github: "https://github.com/tcasaniv/sstv-encoder-rs",
      },
      date: "2026",
      featured: false
    },
    {
      title: "rf-channels — Simulación de Canales RF en Rust",
      slug: "rf-channels",
      description: "Modelos de simulación y degradación de canales de radiofrecuencia (AWGN, desvanecimiento multitrayecto, desplazamiento Doppler y ruido de fase) para SDR.",
      technologies: "Rust, RF, DSP, SDR, crates.io",
      links: {
        website: "https://crates.io/crates/rf-channels",
        github: "https://github.com/tcasaniv/rf-channels-rs",
      },
      date: "2026",
      featured: false
    },
    {
      title: "signal-generator — Generador Sintético de Señales en Rust",
      slug: "signal-generator",
      description: "Generador de señales y formas de onda sintéticas (seno, cuadrada, triangular, diente de sierra, chirp y ruido) para DSP de audio y SDR.",
      technologies: "Rust, DSP, SDR, crates.io",
      links: {
        website: "https://crates.io/crates/signal-generator",
        github: "https://github.com/tcasaniv/signal-generator-rs",
      },
      date: "2026",
      featured: false
    },
    {
      title: "am-modulator — Modulador AM en Rust",
      slug: "am-modulator",
      description: "Modulador AM de alto rendimiento en Rust para codificar audio WAV y MP3 a banda base I/Q y señales portadoras RF para SDR.",
      technologies: "Rust, AM, SDR, DSP, crates.io",
      links: {
        website: "https://crates.io/crates/am-modulator",
        github: "https://github.com/tcasaniv/am-modulator-rs",
      },
      date: "2026",
      featured: false
    },
    {
      title: "fm-modulator — Modulador FM en Rust",
      slug: "fm-modulator",
      description: "Modulador FM de alto rendimiento en Rust para codificar audio WAV y MP3 a señales banda base I/Q para SDR.",
      technologies: "Rust, FM, SDR, DSP, crates.io",
      links: {
        website: "https://crates.io/crates/fm-modulator",
        github: "https://github.com/tcasaniv/fm-modulator-rs",
      },
      date: "2026",
      featured: false
    },
    {
      title: "ask-modulator — Modulador Digital ASK/OOK en Rust",
      slug: "ask-modulator",
      description: "Modulador digital banda base I/Q para Amplitude Shift Keying (ASK) y On-Off Keying (OOK) en Rust para SDR.",
      technologies: "Rust, ASK, OOK, SDR, crates.io",
      links: {
        website: "https://crates.io/crates/ask-modulator",
        github: "https://github.com/tcasaniv/ask-modulator-rs",
      },
      date: "2026",
      featured: false
    },
    {
      title: "cw-modulator — Generador y Modulador CW (Morse) en Rust",
      slug: "cw-modulator",
      description: "Generador de código Morse internacional (CW) y modulador banda base I/Q con envolvente raised-cosine anti-clic en Rust para SDR.",
      technologies: "Rust, CW, Morse, SDR, crates.io",
      links: {
        website: "https://crates.io/crates/cw-modulator",
        github: "https://github.com/tcasaniv/cw-modulator-rs",
      },
      date: "2026",
      featured: false
    },
    {
      title: "fsk-modulator — Modulador Digital FSK/CPFSK en Rust",
      slug: "fsk-modulator",
      description: "Modulador digital banda base I/Q para Frequency Shift Keying (FSK) y CPFSK de alto rendimiento en Rust para SDR.",
      technologies: "Rust, FSK, CPFSK, SDR, crates.io",
      links: {
        website: "https://crates.io/crates/fsk-modulator",
        github: "https://github.com/tcasaniv/fsk-modulator-rs",
      },
      date: "2026",
      featured: false
    },
    {
      title: "psk-modulator — Modulador Digital BPSK/QPSK en Rust",
      slug: "psk-modulator",
      description: "Modulador digital banda base I/Q para Phase Shift Keying (BPSK, QPSK) con conformado de pulso Root-Raised Cosine (RRC) en Rust para SDR.",
      technologies: "Rust, BPSK, QPSK, SDR, crates.io",
      links: {
        website: "https://crates.io/crates/psk-modulator",
        github: "https://github.com/tcasaniv/psk-modulator-rs",
      },
      date: "2026",
      featured: false
    }
  ]
};
