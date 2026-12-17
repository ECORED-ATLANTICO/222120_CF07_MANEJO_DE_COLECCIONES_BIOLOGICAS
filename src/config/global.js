export default {
  global: {
    Name: 'Consideraciones básicas para comunicación de la ciencia',
    Description:
      'Este componente desarrolla fundamentos de comunicación y criterios para explicar la ciencia asociada a las colecciones biológicas. Aborda canales, habilidades comunicativas, comunidades, segmentación de públicos, grupos focales y enfoque diferencial. Incluye una ficha para relacionar las características del entorno y del público con los objetivos de comunicación, documentar fuentes y reportar hallazgos y requerimientos.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Comunicación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Fundamentos',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Canales de comunicación',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Habilidades comunicativas verbales y no verbales',
            hash: 't_1_3',
          },
        ],
      },

      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Comunicación de la ciencia',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Fundamentos',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Tipos',
            hash: 't_2_2',
          },
        ],
      },

      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Comunidades',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Tipos',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Segmentación de públicos',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Técnicas de segmentación',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Grupos focales',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Enfoque diferencial',
            hash: 't_3_5',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Biodiversidad',
      significado:
        'Variedad de organismos, ecosistemas y relaciones biológicas presentes en un territorio.',
    },
    {
      termino: 'Accesibilidad',
      significado:
        'Condiciones que permiten consultar contenidos y participar mediante apoyos y ajustes pertinentes.',
    },
    {
      termino: 'Asincrónico',
      significado:
        'Intercambio cuyas intervenciones pueden producirse en momentos diferentes.',
    },
    {
      termino: 'Barrera comunicativa',
      significado:
        'Condición del entorno, del recurso o de la interacción que dificulta el intercambio.',
    },
    {
      termino: 'Canal',
      significado:
        'Medio por el que circula un mensaje y se establece contacto.',
    },
    {
      termino: 'Código',
      significado:
        'Conjunto de signos y convenciones utilizados para construir e interpretar mensajes.',
    },
    {
      termino: 'Comunidad',
      significado:
        'Colectivo articulado por vínculos territoriales, prácticas, intereses u otras relaciones.',
    },
    {
      termino: 'Comunicación de la ciencia',
      significado:
        'Prácticas de intercambio y discusión sobre conocimientos, procesos y asuntos científicos.',
    },
    {
      termino: 'Divulgación científica',
      significado:
        'Comunicación que hace comprensibles asuntos científicos a interlocutores sin una especialización compartida.',
    },
    {
      termino: 'Enfoque diferencial',
      significado:
        'Perspectiva que reconoce condiciones diversas para identificar barreras y orientar ajustes pertinentes.',
    },
    {
      termino: 'Evidencia',
      significado:
        'Información que permite sustentar o examinar una afirmación dentro de un alcance definido.',
    },
    {
      termino: 'Grupo focal',
      significado:
        'Técnica cualitativa de conversación moderada para explorar percepciones e interpretaciones.',
    },
    {
      termino: 'Incertidumbre',
      significado:
        'Aspecto que permanece sin resolver o cuya precisión necesita explicitarse.',
    },
    {
      termino: 'Interseccionalidad',
      significado:
        'Perspectiva para examinar condiciones que se presentan de manera simultánea y sus efectos en un contexto.',
    },
    {
      termino: 'Mediación científica',
      significado:
        'Facilitación del intercambio entre personas, contenidos y recursos relacionados con ciencia.',
    },
    {
      termino: 'Paráfrasis',
      significado:
        'Reformulación de una idea con otras palabras para comprobar o facilitar su interpretación.',
    },
    {
      termino: 'Público',
      significado:
        'Personas o colectivos con quienes se establece un intercambio de comunicación.',
    },
    {
      termino: 'Retroalimentación',
      significado:
        'Respuesta que permite revisar la interpretación y ajustar el intercambio.',
    },
    {
      termino: 'Segmentación',
      significado:
        'Organización de públicos según variables pertinentes para tomar decisiones de comunicación.',
    },
    {
      termino: 'Sesgo de selección',
      significado:
        'Distorsión que puede surgir cuando quienes participaron no reflejan las situaciones que se pretende comprender.',
    },
    {
      termino: 'Sincrónico',
      significado: 'Intercambio que ocurre en un mismo momento.',
    },
  ],
  referencias: [
    {
      referencia:
        'Departamento Administrativo Nacional de Estadística (s. f.). Enfoque diferencial e interseccional. Recuperado de:',
      link: 'https://www.dane.gov.co/index.php/estadisticas-por-tema/enfoque-diferencial-e-interseccional',
    },
    {
      referencia:
        'Global Indigenous Data Alliance (s. f.). <em>CARE principles for Indigenous data governance</em>. Recuperado de:',
      link: 'https://www.gida-global.org/careprinciples',
    },
    {
      referencia:
        'Henry, S. L. (Ed.) (2022, 31 de agosto). <em>Making events accessible: Checklist for meetings, conferences, training, and presentations that are remote/virtual, in-person, or hybrid</em>. World Wide Web Consortium. Recuperado de:',
      link: 'https://www.w3.org/WAI/teach-advocate/accessible-presentations/',
    },
    {
      referencia:
        'Ministerio de Ciencia, Tecnología e Innovación (2021). Resolución 0643 de 2021 Por la cual se adopta la Política Pública de Apropiación Social del Conocimiento en el marco de la Ciencia, Tecnología e Innovación. Recuperado de:',
      link: 'https://minciencias.gov.co/normatividad/resolucion-0643-2021',
    },
    {
      referencia:
        'National Academies of Sciences, Engineering, and Medicine (2017). <em>Communicating science effectively: A research agenda</em>. The National Academies Press. Recuperado de:',
      link: 'https://doi.org/10.17226/23674',
    },
    {
      referencia:
        'Servicio Nacional de Aprendizaje. (2026, junio). Diseño curricular del programa de formación Manejo de colecciones biológicas (código 222120, versión 1). Matriz de la competencia 220201116, pp. 33–35.',
      link: '',
    },
    {
      referencia:
        'UNESCO (2021). Recomendación sobre la Ciencia Abierta. Recuperado de:',
      link: 'https://www.unesco.org/en/legal-affairs/recommendation-open-science',
    },
    {
      referencia:
        'UNICEF (2020, marzo). <em>Minimum quality standards and indicators in community engagement</em>. Recuperado de:',
      link: 'https://www.unicef.org/mena/reports/community-engagement-standards',
    },
    {
      referencia:
        'Wolff, B., Mahoney, F., Lohiniva, A. L., & Corkum, M. (2024, 8 de agosto). <em>Collecting and analyzing qualitative data</em>. Centers for Disease Control and Prevention. Recuperado de:',
      link: 'https://www.cdc.gov/field-epi-manual/php/chapters/qualitative-data.html',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel de Jesús Paredes Maestre ',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'María Fernanda Morales Angulo',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Andres Felipe Herrera Roldan',
          cargo: 'Diseñador de contenidos',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Donado Molinares',
          cargo: 'Desarrollador <i>full stack</i>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Rafael Acosta Bedoya',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nelson Iván Vera Briceño',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luis Gabriel Urueta Álvarez',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
