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
      company: "Universidad Nacional de San Agustín de Arequipa",
      role: "Laboratorista en Ingeniería en Telecomunicaciones",
      period: "Feb 2024 - Actualidad",
      description: [
        "Gestión integral de laboratorios: mantenimiento, calibración y actualización de equipos técnicos.",
        "Asesoramiento técnico a docentes y estudiantes en el manejo de equipos como USRP, BladeRF, RTL-SDR y VNA.",
        "Desarrollo de simulaciones en MATLAB, GNU Radio y Python para aplicaciones educativas."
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
      degree: "Ingeniero en Telecomunicaciones (Título Profesional)",
      period: "2019 - 2026"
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
      category: "Sistemas Operativos",
      items: "Administración y uso eficiente de Linux, macOS y Windows."
    },
    {
      category: "Proyectos IoT",
      items: "Implementación con Arduino, sensores y actuadores."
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
      technologies: "Rust, egui, eframe, SDR, DSP",
      links: {
        github: "https://github.com/tcasaniv/signals-sdr",
      },
      date: "2026",
      featured: true
    },
    {
      title: "Ecosistema de Crates Rust para SDR y DSP (crates.io)",
      slug: "ecosistema-crates-rust-sdr",
      description: "Colección de 12 crates de alto rendimiento publicados en crates.io para procesamiento de señales, modulación analógica/digital (AM, FM, ASK, CW, FSK, PSK), codificación satelital (NOAA APT, Meteor-M LRPT, SSTV), simulación de canales RF y manejo de archivos I/Q.",
      technologies: "Rust, crates.io, DSP, SDR, Satélites",
      links: {
        website: "https://crates.io/users/tcasaniv",
        github: "https://github.com/tcasaniv/iq-files",
      },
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
      date: "2026",
      featured: true
    },
    {
      title: "StockReserv — Sistema de Reservas de Equipos Informáticos",
      slug: "stockreserv",
      description: "Sistema web para la gestión de inventario y reserva de equipos informáticos y de laboratorio.",
      technologies: "TypeScript, Web",
      links: {
        github: "https://github.com/tcasaniv/StockReserv",
      },
      date: "2026",
      featured: true
    },
    {
      title: "NiceLIMS — Sistema de Gestión de Información de Laboratorio",
      slug: "nicelims",
      description: "Sistema de Gestión de la Información de Laboratorio (LIMS) orientado al control de muestras, equipos y flujos de trabajo.",
      technologies: "TypeScript, Web",
      links: {
        github: "https://github.com/tcasaniv/nicelims",
      },
      date: "2026",
      featured: true
    },
    {
      title: "Tesis: Sistema de Transmisión de Imágenes APT con SDR (APT-Tx)",
      slug: "sistema-transmision-imagenes-apt-sdr",
      description: "Diseño e implementación de un software que simula pases de satélites meteorológicos NOAA. El sistema toma dos imágenes, las codifica al formato estándar APT (Automatic Picture Transmission), modula la señal de audio resultante en FM usando GNU Radio y la transmite a través de un dispositivo SDR (hackRF, bladeRF, USRP).",
      technologies: "Python, Flet, GNU Radio, SDR, Procesamiento de Señales",
      links: {
        github: "https://github.com/tcasaniv/APT-Tx",
      },
      // mainImage: "/images/projects/Placeholder.svg",
      // gallery: ["/images/projects/Placeholder.svg", "/images/projects/Placeholder.svg"],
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
      // mainImage: "/images/projects/Placeholder.svg",
      // gallery: ["/images/projects/Placeholder.svg", "/images/projects/Placeholder.svg"],
      date: "2025",
      featured: true
    },
    {
      title: "Planificador de Planes de Estudio",
      slug: "planificador-planes-estudio",
      description: "Herramienta web para la visualización y gestión de planes de estudio universitarios. Genera la malla curricular en formato de diagrama de flujo, muestra las sumillas (resumen y temario) y detalla la información de cada asignatura, como créditos y pre-requisitos.",
      technologies: "React, HTML, CSS, JS, JSON",
      links: {
        website: "https://tcasaniv.github.io/Curriculum-Planner-Pro/",
        github: "https://github.com/tcasaniv/Curriculum-Planner-Pro"
      },
      // mainImage: "/images/projects/Placeholder.svg",
      // gallery: ["/images/projects/Placeholder.svg", "/images/projects/Placeholder.svg"],
      gallery: [],
      date: "2024",
      featured: true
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
      // mainImage: "/images/projects/Placeholder.svg",
      // gallery: ["/images/projects/Placeholder.svg", "/images/projects/Placeholder.svg"],
      gallery: [],
      date: "2025",
      featured: true
    },
    {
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
      featured: true
    },
    {
      title: "Comparador de Imágenes (Diff my image)",
      slug: "comparador-imagenes-diff-image",
      description: "Software que compara dos imágenes para determinar su similitud estructural utilizando algoritmos como SSIM (Índice de Similitud Estructural) o MSE (Error Cuadrático Medio). Como resultado, genera una tercera imagen que resalta visualmente las diferencias encontradas.",
      technologies: "Python, OpenCV, Scikit-image, Flet",
      links: {
        github: "https://github.com/tcasaniv/Diff-my-image"
      },
      // mainImage: "/images/projects/Placeholder.svg",
      // gallery: ["/images/projects/Placeholder.svg", "/images/projects/Placeholder.svg"],
      gallery: [],
      date: "2025",
      featured: false
    }
  ]
};
