export const techPathsData = {
  logicas: {
    color: '#3b82f6',
    name: 'Lógicas',
    roles: [
      {
        name: 'Ingeniería Informática',
        description: 'Diseño, desarrollo y optimización de sistemas informáticos y software a gran escala.',
        employability: 'Muy Alta',
        possibleOutcomes: ['Desarrolladora de Sistemas', 'Arquitecta de Software', 'CTO en startups'],
        mentors: ['Inés García - Software Architect'],
        resources: ['Computer Science Basics', 'Algoritmos y Estructuras de Datos']
      },
      {
        name: 'Ingeniería del Software',
        description: 'Enfoque en procesos, calidad y diseño de software sostenible y escalable.',
        employability: 'Muy Alta',
        possibleOutcomes: ['Ingeniera de Software', 'QA Lead', 'DevOps Engineer'],
        mentors: ['Raquel Gómez - Senior Software Engineer'],
        resources: ['Software Engineering Practices', 'Testing y CI/CD']
      },
      {
        name: 'Ingeniería de Computadores',
        description: 'Diseño y optimización de hardware, sistemas embebidos y arquitecturas de computadores.',
        employability: 'Alta',
        possibleOutcomes: ['Ingeniera de Hardware', 'Diseñadora de SoC', 'Ingeniera de Firmware'],
        mentors: ['Laura Ruiz - Embedded Systems'],
        resources: ['Arquitectura de Computadores', 'FPGA y C']
      },
      {
        name: 'Ciencia de Datos',
        description: 'Análisis de grandes volúmenes de datos para extraer conocimiento y soporte a la toma de decisiones.',
        employability: 'Muy Alta',
        possibleOutcomes: ['Data Scientist', 'Data Analyst', 'Machine Learning Engineer'],
        mentors: ['María Peña - Data Scientist'],
        resources: ['Python para Data Science', 'Kaggle', 'Estadística aplicada']
      },
      {
        name: 'Desarrollo de Videojuegos',
        description: 'Creación de experiencias interactivas y juegos, desde el diseño hasta la optimización y publicación.',
        employability: 'Media-Alta',
        possibleOutcomes: ['Game Developer', 'Level Designer', 'Technical Artist'],
        mentors: ['Brenda Romero - Game Design'],
        resources: ['Unity', 'Unreal Engine', 'Gameplay Programming']
      },
      {
        name: 'Inteligencia Artificial',
        description: 'Diseño y entrenamiento de modelos que automatizan tareas y extraen patrones complejos.',
        employability: 'Muy Alta',
        possibleOutcomes: ['ML Engineer', 'AI Researcher', 'AI Product Manager'],
        mentors: ['Elena González - ML Engineer'],
        resources: ['Machine Learning Foundations', 'TensorFlow/PyTorch']
      },
      {
        name: 'Matematicas',
        description: 'Fundamento teórico para modelado, algoritmos y análisis cuantitativo en tecnología.',
        employability: 'Alta',
        possibleOutcomes: ['Analista Cuantitativo', 'Investigadora', 'Especialista en ML'],
        mentors: ['Lucía Navarro - Matemáticas Aplicadas'],
        resources: ['Álgebra Lineal', 'Cálculo', 'Probabilidad y Estadística']
      },
      {
        name: 'Ciberseguridad',
        description: 'La carrera de Ciberseguridad trata sobre proteger sistemas y datos de ataques informáticos. Aprendes cómo piensan los hackers y cómo evitar que roben o dañen información. Ideal si te gusta la tecnología y resolver problemas.',
        employability: 'Muy Alta',
        possibleOutcomes: [
          'Analista de ciberseguridad - Supervisa sistemas, detecta amenazas y responde a incidentes',
          'Técnico SOC (Security Operations Center) - Monitorea alertas y ataques en tiempo real',
          'Auditor de seguridad - Evalúa vulnerabilidades y cumplimiento de normas',
          'Analista forense digital - Investiga incidentes y recupera evidencias tras ataques',
          'Pentester / Ethical Hacker - Realiza pruebas de intrusión para detectar fallos',
          'CISO (Chief Information Security Officer) - Dirige la estrategia global de ciberseguridad de la organización'
        ],
        mentors: [
          {
            name: 'Soledad Antelada Toledano',
            country: 'España',
            description: 'Fue fichada por la campaña de Kamala Harris como Subdirectora de Seguridad de la Información (Deputy CISO) para la campaña presidencial.',
            image: 'soledad.png'
          },
          {
            name: 'Radia Perlman',
            country: 'EE.UU.',
            description: 'Conocida como la "madre de Internet", inventó el Spanning Tree Protocol (STP), base para la seguridad de las redes modernas.',
            image: 'radia.png'
          },
          {
            name: 'Joan Clarke',
            country: 'Reino Unido',
            description: 'Fue criptóloga en la segunda guerra mundial, donde colaboró con Alan Turing en la ruptura de los códigos Enigma de los nazis.',
            image: 'joan.png'
          },
          {
            name: 'Marta Barrio',
            country: 'España',
            description: 'Especialista española en seguridad ofensiva, creadora de la comunidad de divulgación "Securiters".',
            image: 'marta.png'
          },
          {
            name: 'Parisa Tabriz',
            country: 'Irán / EE.UU.',
            description: 'Ingeniera en Google, donde dirige los equipos de seguridad de Chrome y ha impulsado estándares globales de seguridad web.',
            image: 'parisa.png'
          }
        ],
        resources: [
          'ISC2 Certified in Cybersecurity (CC) - Fundamentos de seguridad y operaciones básicas (gratuito) - https://www.isc2.org/landing/1mcc',
          'Introducción a la ciberseguridad de Cisco Networking Academy - Conceptos básicos de amenazas y protección (gratuito) - https://www.netacad.com/es/courses/introduction-to-cybersecurity',
          'Google Cybersecurity Certificate (Coursera) - Ciberseguridad práctica con redes y Python - https://www.coursera.org/professional-certificates/google-cybersecurity'
        ]
      }
    ]
  },

  visionarios: {
    color: '#16a34a',
    name: 'Eco-friendly',
    roles: [
      {
        name: 'Ciencias Ambientales',
        description: 'Estudio y solución de problemas ambientales mediante tecnología y políticas sostenibles.',
        employability: 'Alta',
        possibleOutcomes: ['Consultora Ambiental', 'Investigadora', 'Gestora de Proyectos Sostenibles'],
        mentors: ['Ana Molina - Environmental Scientist'],
        resources: ['Ecología aplicada', 'GIS para medio ambiente']
      },
      {
        name: 'Energías Renovables',
        description: 'Diseño e implementación de soluciones energéticas limpias como solar, eólica y otras fuentes sostenibles.',
        employability: 'Alta',
        possibleOutcomes: ['Ingeniera de Proyectos Renovables', 'Consultora Energética', 'Investigadora'],
        mentors: ['Sara Vidal - Renewable Energy'],
        resources: ['Fundamentos de Energías Renovables', 'Diseño de Parques Solares']
      },
      {
        name: 'Ingeniería Ambiental',
        description: 'Aplicación de ingeniería para prevenir y mitigar impactos ambientales.',
        employability: 'Alta',
        possibleOutcomes: ['Ingeniera Ambiental', 'Gestora de Residuos', 'Especialista en Sostenibilidad'],
        mentors: ['Marcela Torres - Environmental Engineer'],
        resources: ['Tratamiento de Agua', 'Evaluación de Impacto Ambiental']
      },
      {
        name: 'Ingeniería en Energías Renovables',
        description: 'Ingeniería enfocada en el diseño técnico de sistemas de generación y almacenamiento de energía verde.',
        employability: 'Alta',
        possibleOutcomes: ['Diseñadora de Plantas', 'Especialista en Baterías', 'Project Manager Energías'],
        mentors: ['Pilar Sánchez - Renewable Systems'],
        resources: ['Electricidad y Energías Renovables', 'Almacenamiento de Energía']
      }
    ]
  },

  cientificas: {
    color: '#fbbf24',
    name: 'Científicas',
    roles: [
      { name: 'Biotecnología', description: 'Aplicación de biología y tecnología para crear productos y terapias innovadoras.', employability: 'Alta', possibleOutcomes: ['Investigadora Biotech', 'Técnica de Laboratorio', 'Gestora de I+D'], mentors: ['Dra. Carmen López - Biotech'], resources: ['Biología Molecular', 'Bioinformatics'] },
      { name: 'Bioquímica', description: 'Estudio de procesos químicos en organismos y desarrollo de soluciones en salud y industria.', employability: 'Alta', possibleOutcomes: ['Investigadora', 'Analista de Laboratorio', 'Desarrollo de Productos'], mentors: ['Dra. Marta Beltrán - Bioquímica'], resources: ['Química Orgánica', 'Técnicas de Laboratorio'] },
      { name: 'Física', description: 'Aplicación de principios físicos para innovación tecnológica y modelado avanzado.', employability: 'Alta', possibleOutcomes: ['Investigadora', 'Ingeniera en I+D', 'Data Scientist'], mentors: ['Dr. Álvaro Ruiz - Física Aplicada'], resources: ['Mecánica Cuántica', 'Modelado Numérico'] },
      { name: 'Ingeniería Biomédica', description: 'Diseño de dispositivos y soluciones para salud mediante ingeniería.', employability: 'Alta', possibleOutcomes: ['Ingeniera Biomédica', 'Especialista en dispositivos médicos', 'Product Manager Salud'], mentors: ['Dra. Elena Martín - Biomedical'], resources: ['Biomecánica', 'Regulación de Dispositivos Médicos'] },
      { name: 'Matematicas', description: 'Base matemática para modelado, simulación y análisis en investigación y tecnología.', employability: 'Alta', possibleOutcomes: ['Modeladora Matemática', 'Analista Cuantitativa', 'Investigadora'], mentors: ['Prof. Lucía Navarro - Matemáticas'], resources: ['Análisis Numérico', 'Estadística Avanzada'] },
      { name: 'Ciencias Ambientales', description: 'Intervención científica para preservar y recuperar ecosistemas.', employability: 'Alta', possibleOutcomes: ['Investigadora Ambiental', 'Consultora de Sostenibilidad', 'Gestora de Proyectos'], mentors: ['Dra. Ana Molina - Environmental Science'], resources: ['Ecología', 'Monitoreo Ambiental'] },
      { name: 'Química', description: 'Desarrollo de procesos y materiales para industria, salud y energía.', employability: 'Alta', possibleOutcomes: ['Química Analítica', 'R&D Chemist', 'Ingeniera de Procesos'], mentors: ['Prof. Javier Torres - Química'], resources: ['Química Analítica', 'Laboratorio'] },
      { name: 'Ciencia de Materiales', description: 'Diseño y estudio de materiales avanzados para nuevas aplicaciones tecnológicas.', employability: 'Alta', possibleOutcomes: ['Investigadora de Materiales', 'Ingeniera de Materiales', 'Especialista en Nanomateriales'], mentors: ['Dra. Raquel Pérez - Materials Science'], resources: ['Caracterización de Materiales', 'Nanotecnología'] }
    ]
  },

  creativas: {
    color: '#ff00ff',
    name: 'Creativas',
    roles: [
      { name: 'Animación y Realidad Virtual', description: 'Diseño de experiencias inmersivas y narrativas digitales.', employability: 'Media-Alta', possibleOutcomes: ['Animadora 3D', 'VR Designer', 'Artista Técnico'], mentors: ['María Luna - VR Artist'], resources: ['Unreal Engine', 'Blender', 'Modelado 3D'] },
      { name: 'UX UI', description: 'Diseño de interfaces centradas en la experiencia de usuario.', employability: 'Muy Alta', possibleOutcomes: ['UX/UI Designer', 'Product Designer', 'Researcher'], mentors: ['Paula Borowska - UI Designer'], resources: ['Figma', 'Design Systems', 'UX Research'] },
      { name: 'Diseño Sostenible', description: 'Creación de productos y espacios pensando en impacto ambiental y circularidad.', employability: 'Alta', possibleOutcomes: ['Diseñadora Sostenible', 'Consultora de Producto', 'Investigadora'], mentors: ['Lucía Verde - Sustainable Design'], resources: ['Design for Sustainability', 'Materiales Sostenibles'] },
      { name: 'Desarrollo de Videojuegos', description: 'Creación y publicación de videojuegos con énfasis en diseño y experiencia.', employability: 'Media-Alta', possibleOutcomes: ['Game Designer', 'Level Designer', 'Narrative Designer'], mentors: ['Brenda Romero - Game Design'], resources: ['Game Design', 'Unity', 'Prototipado'] },
      { name: 'Diseño Industrial', description: 'Diseño de productos físicos y procesos de producción.', employability: 'Alta', possibleOutcomes: ['Diseñadora Industrial', 'Product Manager', 'Prototyper'], mentors: ['Carlos Medina - Industrial Design'], resources: ['Sketching', 'Prototipado Rápido'] },
      { name: 'Ingeniería Multimedia', description: 'Integración de audio, video y sistemas interactivos para medios digitales.', employability: 'Alta', possibleOutcomes: ['Desarrolladora Multimedia', 'Producer', 'Interactive Designer'], mentors: ['Ana Ruiz - Multimedia Engineer'], resources: ['Audio Processing', 'Video Editing', 'Interactive Systems'] },
      { name: 'Ingeniería del Sonido e Imagen', description: 'Producción y tratamiento profesional de audio y video para medios.', employability: 'Alta', possibleOutcomes: ['Ingeniera de Sonido', 'Postproducción', 'Supervisor de VFX'], mentors: ['Sofía Ortega - Sound Designer'], resources: ['DAWs', 'Postproduction Techniques'] }
    ]
  },

  constructoras: {
    color: '#f97316',
    name: 'Constructoras',
    roles: [
      { name: 'Ingeniería Mecánica', description: 'Diseño y análisis de sistemas mecánicos y procesos industriales.', employability: 'Alta', possibleOutcomes: ['Ingeniera de Diseño', 'R&D Mecánico', 'Project Engineer'], mentors: ['María Torres - Mechanical Engineer'], resources: ['SolidWorks', 'Mecánica de Fluidos'] },
      { name: 'Ingeniería de Computadores', description: 'Integración de hardware y software para sistemas computacionales.', employability: 'Alta', possibleOutcomes: ['Ingeniera de Hardware', 'Firmware Developer', 'Architecta de Sistemas Embebidos'], mentors: ['Laura Ruiz - Embedded Systems'], resources: ['Digital Design', 'FPGA'] },
      { name: 'Diseño Industrial', description: 'Diseño de productos enfocado en manufactura y usabilidad.', employability: 'Alta', possibleOutcomes: ['Diseñadora Industrial', 'Product Engineer'], mentors: ['Carlos Medina - Industrial Design'], resources: ['Prototyping', 'Materials Science'] },
      { name: 'Ingeniería Electrónica', description: 'Diseño de circuitos, sistemas electrónicos y comunicaciones.', employability: 'Alta', possibleOutcomes: ['Ingeniera Electrónica', 'RF Engineer', 'Embedded Developer'], mentors: ['Pedro Sánchez - Electronics'], resources: ['Circuit Design', 'PCB Layout'] },
      { name: 'Ingeniería Biomédica', description: 'Desarrollo de tecnologías médicas y dispositivos sanitarios.', employability: 'Alta', possibleOutcomes: ['Ingeniera Biomédica', 'Device QA', 'R&D en Salud'], mentors: ['Dra. Elena Martín - Biomedical'], resources: ['Biomedical Devices', 'Regulatory Affairs'] },
      { name: 'Ingeniería Robótica', description: 'Diseño y programación de sistemas robóticos y automatizados.', employability: 'Alta', possibleOutcomes: ['Robotics Engineer', 'Automation Specialist', 'Control Systems Engineer'], mentors: ['Cynthia Breazeal - Robotics'], resources: ['ROS', 'Control Theory'] },
      { name: 'Ingeniería Ambiental', description: 'Soluciones técnicas para mitigación y gestión ambiental.', employability: 'Alta', possibleOutcomes: ['Consultora Ambiental', 'Ingeniera de Proyectos'], mentors: ['Marcela Torres - Environmental Engineer'], resources: ['Water Treatment', 'Environmental Monitoring'] },
      { name: 'Ingeniería Aeroespacial', description: 'Diseño de vehículos y sistemas aeroespaciales.', employability: 'Media-Alta', possibleOutcomes: ['Aerospace Engineer', 'Flight Systems Designer', 'Structures Engineer'], mentors: ['Ana Belén - Aerospace'], resources: ['Aeroelasticity', 'Flight Mechanics'] },
      { name: 'Ingeniería Civil', description: 'Diseño y gestión de infraestructuras y obra civil.', employability: 'Alta', possibleOutcomes: ['Civil Engineer', 'Site Manager', 'Structural Engineer'], mentors: ['Luis García - Civil Engineering'], resources: ['Cálculo Estructural', 'Topografía'] }
    ]
  }
};
