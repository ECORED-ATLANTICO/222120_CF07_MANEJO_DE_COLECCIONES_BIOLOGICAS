<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5.overflow-hidden
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Comunidades

    .bloque-texto-t.justify-content-center.align-items-center.mb-0(data-aos="zoom-in-right")
      .bloque-texto-t__img.mb-0
        img(src="@/assets/curso/tema3/img_1.png")
      .bloque-texto-t__texto.texto-largo.color-primario-vc.col-12.col-lg-10.mb-0
        p.mb-0 Las colecciones biológicas se relacionan con personas y colectivos que tienen vínculos diferentes con los territorios, la investigación y el patrimonio científico. Conocer estas relaciones permite preparar intercambios pertinentes y reconocer barreras para participar. Este capítulo desarrolla tipos de comunidades, segmentación de públicos, grupos focales y enfoque diferencial como bases para una comunicación respetuosa y contextualizada.

    Separador

    #t_3_1.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 3.1 Tipos
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_2.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Una comunidad puede construirse alrededor de un territorio compartido, una práctica, un interés, una identidad o una relación de colaboración. Estas formas de vinculación se superponen y cambian con el tiempo. Una persona puede pertenecer a una organización campesina, ser estudiante y participar en un colectivo de observación de aves. Ninguna de esas pertenencias explica por sí sola todas sus preguntas o preferencias.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Para este componente se utiliza una clasificación pedagógica que ayuda a reconocer vínculos posibles con las colecciones. Las comunidades territoriales comparten relaciones con un lugar; las de práctica se organizan alrededor de una actividad; las de interés se articulan en torno a un asunto; y las educativas reúnen a personas relacionadas con procesos de aprendizaje. No son grupos cerrados ni categorías que deban asignarse sin consulta.

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 6.
      | Vínculos comunitarios y preguntas que pueden surgir

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-2 Vínculo
            th.col-auto.col-lg-5 Ejemplo didáctico
            th.col-auto.col-lg-5 Pregunta para iniciar el acercamiento
        tbody
          tr.bg-table-01
            td.text-start Territorial
            td.text-start Habitantes de una cuenca con registros biológicos disponibles.
            td.text-start ¿Qué asuntos del territorio desean conversar con la colección?
          tr.bg-table-02
            td.text-start Práctica
            td.text-start Colectivo que registra sonidos de fauna.
            td.text-start ¿Qué procedimientos utilizan y qué dificultades encuentran?
          tr.bg-table-01
            td.text-start Interés
            td.text-start Personas interesadas en polinizadores.
            td.text-start ¿Qué preguntas orientan su interés y qué información consultan?
          tr.bg-table-02
            td.text-start Educativo
            td.text-start Grupo de aprendices acompañado por su instructor.
            td.text-start ¿Qué experiencia previa tiene el grupo y qué necesita comprender?
          tr.bg-table-01
            td.text-start Profesional o científico
            td.text-start Equipo que consulta material para un estudio.
            td.text-start ¿Cuál es la pregunta de investigación y qué requiere verificar?

    .tarjeta.color-adicional-3.py-4.px-4.mb-5(data-aos="zoom-in-right")
      p.mb-0 Reconocer una comunidad requiere identificar también sus formas de organización y sus interlocutores. Una persona que facilita el primer contacto no representa necesariamente todas las voces del colectivo. Conviene preguntar cómo se toman acuerdos, quiénes desean participar y qué personas podrían quedar fuera del encuentro. La interlocución inicial debe facilitar la ampliación de la escucha, sin atribuir una representación que no ha sido acordada.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.me-3  Reciprocidad y seguimiento

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
        p.mb-4(data-aos="fade-right") El acercamiento incluye explicar qué busca la colección y qué puede ofrecer dentro de sus responsabilidades. La reciprocidad puede expresarse en una devolución comprensible, una respuesta a preguntas o el reconocimiento de aportes, de acuerdo con lo convenido. No debe suponerse que recibir información de una comunidad concede automáticamente autorización para divulgarla o incorporarla a otros productos.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 UNICEF plantea la participación comunitaria como un proceso que amplía la influencia de actores locales y se apoya en capacidades existentes. En este componente se retoma esa orientación para acordar interlocución y seguimiento. Los ejemplos sobre colecciones son adaptaciones pedagógicas y no una aplicación automática de todos los estándares de ese organismo (UNICEF, 2020). Revise decisiones para establecer un primer contacto con una comunidad.
      .col-6.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_3.png", class="img-fluid")

    .row.justify-content-center.align-items-center.mb-5
      .col-6.col-lg-3.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_4.png", class="img-fluid")
      .col-12.col-lg-9(data-aos="fade-up")
        TabsC.color-acento-contenido
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Presentación")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Presentación
                p.mb-0 Explique quién realiza el acercamiento, cuál es su función y qué propósito tiene el encuentro. Presente los objetivos y el contexto de la actividad, aclarando el alcance de su participación.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema3/img_5.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Reconocimiento")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Reconocimiento
                p.mb-0 Pregunte por los vínculos del colectivo con el tema, sus experiencias y expectativas. Escuche y registre sus respuestas respetando sus perspectivas y conocimientos.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema3/img_6.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Acuerdos")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Acuerdos
                p.mb-0 Defina los interlocutores, las condiciones de participación, los compromisos y el alcance del intercambio. Establezca qué información puede registrarse y cómo será utilizada.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema3/img_7.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Devolución")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Devolución
                p.mb-0 Acuerde qué respuesta o resultado se entregará, a quién y por qué canal. Informe cómo se gestionarán las solicitudes que estén fuera del alcance del equipo.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema3/img_8.png", class="img-fluid")

    .tarjeta.color-adicional-3.py-4.px-4.mb-3(data-aos="zoom-in-right")
      p.mb-0 Distinguir tipos de comunidades permite reconocer relaciones relevantes sin reducir la diversidad de sus integrantes. La comunicación comienza con un acercamiento claro y continúa mediante acuerdos que puedan cumplirse y revisarse con las personas involucradas.

    Separador

    #t_3_2.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 3.2 Segmentación de públicos
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-6.col-lg-3.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_9.png", class="img-fluid")
      .col-12.col-lg-9
        p.mb-4(data-aos="fade-right") La segmentación consiste en organizar públicos en conjuntos útiles para tomar decisiones de comunicación. Su finalidad es reconocer diferencias que afectan el propósito, el lenguaje, los canales o las condiciones de participación. No busca asignar un valor mayor a un grupo ni predecir las preferencias de una persona únicamente por su edad, ocupación o lugar de residencia.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Las variables deben seleccionarse en función del problema comunicativo. Si se necesita facilitar una consulta remota, importan la disponibilidad de conexión y la posibilidad de utilizar el recurso. Si se prepara una explicación sobre etiquetas, interesa conocer la familiaridad con sus campos y las preguntas del público. Recopilar datos personales sin relación con estas decisiones añade trabajo y puede generar una exposición innecesaria de información.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.me-3 De la descripción a una decisión

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
        p.mb-4(data-aos="fade-right") Un perfil útil describe condiciones verificadas y explica qué ajuste requieren. «Público rural» aporta poca orientación por sí solo. Es más informativo señalar que las personas consultadas prefieren un encuentro después de sus labores y que el sitio acordado tiene conectividad intermitente. Esta caracterización orienta horario y soporte sin atribuir a toda una población las mismas condiciones.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Conviene diferenciar la información comprobada de las hipótesis. El equipo puede suponer inicialmente que las familias prefieren actividades de fin de semana, pero necesita consultarlo. Si esa preferencia no se confirma, se revisa el perfil y la decisión asociada. La segmentación es una herramienta de trabajo que cambia cuando se dispone de nueva información, no una descripción permanente del público.
      .col-6.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_10.png", class="img-fluid")

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 7.
      | Variables de segmentación vinculadas con decisiones

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-4 Variable pertinente
            th.col-auto.col-lg-4 Información que debe consultarse
            th.col-auto.col-lg-4 Decisión que puede orientar
        tbody
          tr.bg-table-01
            td.text-start Relación con el tema
            td.text-start Experiencias y preguntas sobre las colecciones.
            td.text-start Punto de partida y ejemplos que se utilizarán.
          tr.bg-table-02
            td.text-start Propósito de la consulta
            td.text-start Qué necesita conocer o discutir el grupo.
            td.text-start Selección y alcance del contenido.
          tr.bg-table-01
            td.text-start Acceso al canal
            td.text-start Conectividad, dispositivos y posibilidades de desplazamiento.
            td.text-start Modalidad y soportes disponibles.
          tr.bg-table-02
            td.text-start Lenguas y formas de expresión
            td.text-start Preferencias y apoyos requeridos.
            td.text-start Mediación lingüística y opciones de intervención.
          tr.bg-table-01
            td.text-start Disponibilidad
            td.text-start Horarios y duración viable del encuentro.
            td.text-start Organización del tiempo y mecanismos de continuidad.
          tr.bg-table-02
            td.text-start Barreras de participación
            td.text-start Condiciones que dificultan consultar o intervenir.
            td.text-start Ajustes que deben acordarse con las personas.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.me-3 Ejemplo de dos perfiles de consulta

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_11.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Un primer grupo necesita interpretar información de un catálogo para una actividad de formación. Sus integrantes han consultado imágenes, pero no distinguen los campos de una ficha. Otro grupo desea discutir qué registros existen de su territorio y cómo puede acceder a ellos. Aunque ambos se relacionan con la misma colección, requieren preguntas iniciales y formas de acompañamiento diferentes.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Para el primer grupo, una decisión puede ser utilizar una ficha autorizada y comprobar cómo localizan sus datos. Para el segundo, conviene conocer las preguntas territoriales y preparar una conversación con los responsables de la información. Estos perfiles describen situaciones del ejercicio; no establecen que todo estudiante necesite lo mismo ni que toda organización territorial tenga un único interés. La segmentación debe revisarse también por sus exclusiones. Si la convocatoria circula solo por un canal digital, la caracterización posterior puede reflejar principalmente a quienes lograron acceder a él. El equipo debe registrar cómo se produjo el contacto y qué voces podrían estar ausentes, antes de presentar sus hallazgos como descripción del público completo.

    .row.justify-content-center.align-items-center.mb-3
      .col-2.col-lg-1.mb-4.py-0.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_3.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right")
        p.mb-0 Una segmentación pertinente conecta información del público con decisiones justificadas. Su utilidad se reconoce cuando permite ajustar el intercambio y explicar por qué se eligió una forma de comunicación, manteniendo abiertas las posibilidades de revisión y participación.

    Separador

    #t_3_3.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 3.3 Técnicas de segmentación
    .mb-0

    .bloque-texto-t.justify-content-center.align-items-center.mb-0(data-aos="zoom-in-right")
      .bloque-texto-t__img.mb-0
        img(src="@/assets/curso/tema3/img_12.png")
      .bloque-texto-t__texto.texto-largo.color-primario-vc.col-12.col-lg-10.mb-0
        p.mb-0 Las técnicas de segmentación permiten recoger y organizar información sobre los públicos. Pueden combinar revisión de antecedentes, observación, consultas breves, entrevistas y análisis de condiciones de acceso. La selección depende de la pregunta, del tiempo disponible y del tipo de información necesaria. El procedimiento debe ser proporcional al alcance del trabajo y a las responsabilidades del equipo.
        
    br
    br
    br

    .bg_img_3.mb-3

      .row.justify-content-center.align-items-center.mb-5
        .col-6.col-lg-3.mb-4.py-0.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
          figure
            img(src="@/assets/curso/tema3/img_13.png", class="img-fluid")
        .col-12.col-lg-9.mb-0(data-aos="fade-right")
          SlyderA(tipo="a").tarjeta.tarjeta--blanca.p-5.mb-4
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Revisión de antecedentes
                p.mb-3 Los registros de consultas anteriores, las preguntas frecuentes y los informes de encuentros pueden mostrar intereses o dificultades que conviene explorar. Antes de utilizarlos, revise su fecha, su propósito y las personas que participaron. Un informe sobre visitantes escolares no permite describir automáticamente a quienes consultan un catálogo a distancia. Los antecedentes orientan preguntas, pero requieren contrastarse con la situación actual.
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Observación estructurada
                p.mb-3 Consiste en registrar aspectos previamente definidos de una situación. Durante una consulta autorizada se puede observar qué campos de una ficha generan preguntas o qué instrucciones requieren repetición. El registro debe describir lo ocurrido sin atribuir motivos no comprobados. «Solicitó ayuda para ubicar la fecha» aporta evidencia diferente de «no comprendió porque no le interesa».
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Consulta breve e entrevista
                p.mb-3 Una consulta con pocas preguntas ayuda a identificar una necesidad puntual: qué se busca conocer, cómo se prefiere acceder a la información y qué apoyo se requiere. La entrevista permite desarrollar las razones y experiencias detrás de esas respuestas. Las preguntas deben relacionarse con decisiones previstas y utilizar un lenguaje que las personas puedan interpretar. Conviene ensayarlas antes de aplicarlas al conjunto de participantes.

    br

    .tarjeta.color-adicional-3.py-4.px-4.mb-5(data-aos="zoom-in-right")
      p.text-center.mb-0 Siga una secuencia para construir una segmentación a partir de información verificable.

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-8.order-1.order-lg-2.mb-5.mb-lg-0
        TabsA.color-primario-vo.uno(data-aos="zoom-in-right")
          .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Precisar la decisión")
            h5.mb-4 Precisar la decisión
            p.mb-0 Formule qué necesita decidir el equipo: lenguaje inicial, canal, horario o apoyos. Evite comenzar acumulando características del público sin una finalidad.
          .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Seleccionar variables")
            h5.mb-4 Seleccionar variables
            p.mb-0 Elija solo las condiciones relacionadas con esa decisión. Indique cómo obtendrá cada dato y qué autorización o acuerdo requiere su registro.
          .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Recoger información")
            h5.mb-4 Recoger información
            p.mb-0 Aplique preguntas u observaciones claras. Registre el alcance del contacto y distinga respuestas de las personas e interpretaciones del equipo.
          .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Agrupar situaciones")
            h5.mb-4 Agrupar situaciones
            p.mb-0 Organice necesidades semejantes sin borrar diferencias relevantes. Una persona puede requerir más de un apoyo y no necesita encajar en un único perfil.
          .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Contrastar y ajustar")
            h5.mb-4 Contrastar y ajustar
            p.mb-0 Revise los perfiles con interlocutores del público cuando sea viable. Documente qué cambió y qué decisión se adoptó a partir de esa revisión.
      .col-8.col-lg-4.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_14.png", class="img-fluid")

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 8.
      | Selección de técnicas según la pregunta

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-4 Pregunta del equipo
            th.col-auto.col-lg-4 Técnica propuesta
            th.col-auto.col-lg-4 Límite que debe reconocerse
        tbody
          tr.bg-table-01
            td.text-start ¿Qué dudas aparecen con mayor frecuencia?
            td.text-start Revisión de consultas y observación estructurada.
            td.text-start Los registros disponibles pueden omitir preguntas no expresadas.
          tr.bg-table-02
            td.text-start ¿Qué dificulta utilizar un recurso?
            td.text-start Entrevista breve y observación de una tarea.
            td.text-start Una dificultad observada requiere aclarar su contexto.
          tr.bg-table-01
            td.text-start ¿Qué modalidad resulta viable?
            td.text-start Consulta sobre disponibilidad y acceso.
            td.text-start Preferir una modalidad no garantiza poder utilizarla siempre.
          tr.bg-table-02
            td.text-start ¿Cómo se interpreta una explicación?
            td.text-start Prueba de comprensión con interlocutores.
            td.text-start Los resultados del ensayo no representan automáticamente a todo el público.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.ms-3 Preguntas que orientan sin inducir respuestas

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-8.order-1.order-lg-2.mb-5.mb-lg-0
        p.mb-4(data-aos="fade-right") Preguntar «¿Le gustó nuestra excelente explicación?» introduce una valoración que puede condicionar la respuesta. Una alternativa es «¿Qué parte le ayudó a comprender la ficha y qué parte necesita otra explicación?». Del mismo modo, «¿Por qué no utiliza el catálogo?» presupone una decisión personal; «¿Ha intentado consultarlo y qué ocurrió?» permite conocer experiencias y barreras sin atribuir una causa anticipada.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Al organizar la información, conserve la relación entre dato y decisión. Si se cambia el horario porque varias personas expresaron dificultades de desplazamiento, registre ese fundamento. Cuando no sea posible atender todas las solicitudes, explique los criterios aplicados y las alternativas disponibles. La devolución permite que el público conozca el uso real de sus aportes.
      .col-8.col-lg-4.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_15.png", class="img-fluid")

    .row.justify-content-center.align-items-center.mb-3
      .col-12.col-lg-10
        .tarjeta.color-adicional-4.py-4.px-4.mb-0
          .row.justify-content-around.align-items-center
            .col-4.col-sm-3.col-lg-1.px-1
              img(src="@/assets/curso/tema3/img_16.png")
            .col
              .row.justify-content-between.align-items-center
                .col.mb-3.mb-sm-0.text-white
                  h4.mb-1 Ficha de caracterización del entorno y del público
                  p.mb-0 Desarrolle la ficha de caracterización (Anexo 1) del entorno y del público a partir de un caso real autorizado o simulado. Registre información verificada, identifique las necesidades de los participantes y relaciónelas con los objetivos de comunicación de la ciencia, conservando las fuentes consultadas.  
                .col-sm-auto
                  a.boton.color-adicional-5(
                    href="https://www.freepik.es/icono/reproductor-video_1324244#fromView=search&page=1&position=3&uuid=2552c347-c94b-4710-a77e-0bd62f345dc5"
                    target="_blank"
                    rel="noopener noreferrer"
                  )
                    span Ir al recurso

    Separador

    #t_3_4.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 3.4 Grupos focales
    .mb-0

    .bloque-texto-g.color-adicional-4.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema3/img_17.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Un grupo focal es una técnica cualitativa de conversación moderada que explora percepciones, experiencias y formas de interpretar un asunto. El intercambio entre participantes forma parte de la información que se analiza. Puede utilizarse para revisar cómo se comprende una explicación sobre colecciones o qué preguntas despierta un recurso. No equivale a una reunión general ni a una votación para decidir qué piensa toda una comunidad.

    .tarjeta.color-adicional-3.py-4.px-4.mb-5(data-aos="zoom-in-right")
      p.mb-0 La guía de investigación cualitativa de Wolff et al. (2024) describe el uso de grupos focales para explorar percepciones compartidas y señala que determinados asuntos pueden requerir entrevistas individuales. Los participantes se seleccionan por su relación con el tema. Los hallazgos deben interpretarse dentro del alcance del grupo y no como estimaciones estadísticas de la población.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto Preparación del encuentro

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_18.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Primero se precisa una pregunta de exploración, como «¿Cómo interpretan las personas el valor científico de la etiqueta?». Después se define qué experiencia de los participantes permitirá discutirla. El número de personas y la duración se acuerdan de manera que exista oportunidad real para intervenir. En un ejercicio de formación puede ensayarse con un grupo pequeño, sin presentarlo como tamaño universal ni como requisito metodológico suficiente para una investigación.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 La invitación debe explicar propósito, condiciones de participación y uso previsto de la información. Se consulta por separado la posibilidad de tomar notas, registrar audio o utilizar citas. La participación en una conversación no implica autorización automática para publicar nombres, imágenes o voces. También se debe aclarar que el equipo puede acordar reserva, pero no garantizar por completo lo que otros asistentes recuerden o compartan fuera del encuentro. Revise responsabilidades que sostienen una conversación focalizada.

    .row.justify-content-center.align-items-stretch.mb-5
      .col-12.col-lg-9.order-2.order-lg-1.mb-0
        AcordionA.mb-0(tipo="b" clase-tarjeta="tarjeta color-secundario-vc")
          div(titulo="Moderación")
            p.mb-0 Presenta el propósito, formula preguntas abiertas y cuida que distintas personas tengan oportunidad de intervenir. Evita corregir cada respuesta como si se tratara de un examen.
          div(titulo="Registro")
            p.mb-0 Organiza notas sobre lo expresado y sobre las interacciones relevantes. Distingue citas autorizadas, paráfrasis e interpretaciones y protege los datos de identificación.
          div(titulo="Participación")
            p.mb-0 Permite expresar acuerdos y diferencias sin exigir consenso. Nadie está obligado a responder un asunto que no desea tratar. Se acuerda cómo solicitar una pausa o retirarse.
          div(titulo="Devolución")
            p.mb-0 Resume los asuntos comprendidos, permite aclaraciones y explica cómo se comunicarán los resultados. Los compromisos y preguntas pendientes quedan identificados.
      .col-6.col-lg-3.order-1.order-lg-2.mb-5.mb-lg-0
        figure
          img(src="@/assets/curso/tema3/img_19.png", class="img-fluid")

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto Guion orientador para un ejercicio sobre etiquetas

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_20.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") El encuentro puede comenzar con una pregunta de experiencia: «¿En qué ocasiones ha consultado información sobre organismos de su entorno?». Luego se presenta una reproducción autorizada de una etiqueta y se invita a describir qué información reconocen. Las preguntas centrales exploran qué les ayuda a interpretarla, qué resulta confuso y qué quisieran preguntar a la colección. Al finalizar se revisan las ideas principales y se consulta si falta alguna perspectiva importante.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 La moderación debe pedir ejemplos cuando una respuesta resulte muy general. «Es difícil» puede desarrollarse preguntando «¿Qué parte fue difícil de interpretar?». Si una persona interviene continuamente, el moderador puede agradecer su aporte e invitar a escuchar otras experiencias. Cuando aparecen desacuerdos, se exploran sus razones sin forzar una respuesta única. Las preguntas no deben dirigirse a confirmar una idea preferida por el equipo.

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 9.
      | Registro de hallazgos de un grupo focal

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-4 Registro del ejercicio
            th.col-auto.col-lg-4 Interpretación provisional
            th.col-auto.col-lg-4 Decisión que requiere revisión
        tbody
          tr.bg-table-01
            td.text-start Varias personas confunden fecha de colecta con fecha de ingreso.
            td.text-start Las dos fechas necesitan una explicación diferenciada.
            td.text-start Probar una ficha con nombres completos de los campos.
          tr.bg-table-02
            td.text-start Una participante pide consultar el texto con mayor tamaño.
            td.text-start El soporte presentado genera una barrera de lectura.
            td.text-start Ofrecer una versión ampliada y verificar su utilidad.
          tr.bg-table-01
            td.text-start Se expresan preguntas distintas sobre el origen de los ejemplares.
            td.text-start El tema incluye inquietudes científicas y de procedimiento.
            td.text-start Organizar respuestas con los responsables pertinentes.
          tr.bg-table-02
            td.text-start Una persona discrepa de la explicación ofrecida.
            td.text-start Existe una perspectiva que no debe borrarse del resumen.
            td.text-start Revisar el argumento y conservar el desacuerdo documentado.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto Organización e interpretación de resultados

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_21.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Después del encuentro se agrupan las notas por asuntos relacionados con la pregunta inicial. Es necesario conservar las diferencias y los casos que no encajan en la interpretación más frecuente. Una expresión repetida puede orientar una revisión del recurso, pero su frecuencia dentro del grupo no permite calcular qué porcentaje de toda la comunidad comparte esa opinión. Las conclusiones deben distinguir lo expresado de las propuestas del equipo.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 El informe puede explicar la finalidad, el criterio de convocatoria, las condiciones del encuentro, los principales hallazgos y las limitaciones. Los nombres se incluyen únicamente cuando corresponda según los acuerdos y procedimientos aplicables. Una devolución comprensible permite mostrar qué ajustes se proponen y qué asuntos requieren nueva consulta. El grupo focal aporta a la toma de decisiones cuando sus resultados se interpretan con ese alcance.

    .row.justify-content-center.align-items-center.mb-3
      .col-2.col-lg-1.px-1.mb-4.py-0.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_3.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right")
        p.mb-0 La utilidad del grupo focal depende de una pregunta delimitada, moderación cuidadosa y registro que conserve distintas perspectivas. Su aplicación permite comprender cómo se interpreta un contenido, siempre que se eviten generalizaciones sobre quienes no participaron y se cumplan los acuerdos de uso y devolución de la información.

    .row.justify-content-center.align-items-center.mb-0
      .col-12.col-lg-10.mb-5(data-aos="zoom-in-right")
        .tarjeta.tarjeta--fondo-img-01.py-3.px-5.mb-0(data-aos="zoom-in-right")
          .row.justify-content-start.align-items-center.mb-0
            .col-12.col-xl-8.mt-4.mb-4.pe-0.pe-xl-5.me-0.me-xl-2
              p.mb-4 Consulte el podcast #[strong «Escuchar antes de elegir el mensaje».] Reconozca qué acuerdos necesita el equipo para caracterizar a sus interlocutores y devolver los resultados de una conversación.
              TarjetaAudio.color-acento-contenido.p-3.mb-0(
                texto="<span style='font-style: normal !important;'>La pregunta que cambia la explicación"
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                tiempo
              )

    Separador

    #t_3_5.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 3.5 Enfoque diferencial
    .mb-0

    .bloque-texto-t.justify-content-center.align-items-center.mb-0(data-aos="zoom-in-right")
      .bloque-texto-t__img.mb-0
        img(src="@/assets/curso/tema3/img_22.png")
      .bloque-texto-t__texto.texto-largo.color-primario-vc.col-12.col-lg-10.mb-0
        p.mb-0 El enfoque diferencial reconoce que las personas pueden enfrentar condiciones y barreras distintas para acceder a información y participar. En comunicación, su aplicación requiere revisar cómo influyen la lengua, la edad, la discapacidad, las relaciones territoriales y otras condiciones relevantes para la situación. Su propósito es acordar ajustes pertinentes sin reducir a cada persona a una categoría ni atribuirle necesidades sin consultarla.

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_23.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") El DANE presenta el enfoque diferencial y la interseccionalidad como perspectivas para reconocer características poblacionales y experiencias vinculadas con desigualdades. Se retoma aquí su orientación conceptual, procedente del ámbito estadístico, para analizar barreras de comunicación. Esto no convierte sus lineamientos estadísticos en un protocolo específico de divulgación de colecciones (Departamento Administrativo Nacional de Estadística [DANE], s. f.).
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 La interseccionalidad ayuda a examinar condiciones que se presentan simultáneamente. Una persona puede necesitar una alternativa a un recurso visual y, además, contar con conectividad limitada. Resolver solo una condición puede dejar intacta la otra. El ajuste debe considerar la experiencia concreta y revisarse con quien utilizará el recurso, evitando suponer que una solución sirve de la misma manera a todas las personas.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto Accesibilidad y formas de participar

    .bloque-texto-g.color-adicional-4.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema3/img_24.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La accesibilidad comprende tanto el contenido como las condiciones del encuentro. Una explicación oral puede acompañarse de texto; una imagen necesita una descripción de su información relevante; una conversación puede ofrecer opciones para preguntar por escrito. También se revisan las condiciones físicas del lugar y el acceso al material de consulta. Los apoyos deben prepararse con anticipación y comprobarse durante el intercambio. Examine ajustes relacionados con barreras concretas. Las propuestas se acuerdan con las personas y con el equipo responsable.

    .row.justify-content-center.align-items-center.mb-5
      .col-6.col-lg-3.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_25.png", class="img-fluid")
      .col-12.col-lg-9(data-aos="fade-up")
        TabsC.color-acento-contenido
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Acceso visual")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Acceso visual
                p.mb-0 Ofrezca ampliación, contraste adecuado y descripción de la información relevante. Si se utiliza una etiqueta, describa los campos necesarios para la tarea. No dependa exclusivamente del color para diferenciar datos.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema3/img_26.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Acceso auditivo")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Acceso auditivo
                p.mb-0 Disponga alternativas textuales y apoyos acordados para seguir el intercambio. Si se utiliza un audio, facilite una transcripción o descripción pertinente para el propósito de la actividad.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema3/img_27.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Comprensión y expresión")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Comprensión y expresión
                p.mb-0 Organice las instrucciones en pasos, explique términos y conceda tiempo para responder. Ofrezca distintas formas de formular preguntas sin infantilizar a las personas adultas.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema3/img_28.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Lengua y contexto cultural")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Lengua y contexto cultural
                p.mb-0 Consulte las lenguas de uso y la necesidad de mediación. Acuerde cómo se utilizarán nombres locales y conocimientos aportados, conservando su atribución y contexto.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema3/img_29.png", class="img-fluid")

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto Reconocimiento de conocimientos locales

    .bloque-texto-t.justify-content-center.align-items-center.mb-0(data-aos="zoom-in-right")
      .bloque-texto-t__img.mb-0
        img(src="@/assets/curso/tema3/img_30.png")
      .bloque-texto-t__texto.texto-largo.color-primario-vc.col-12.col-lg-10.mb-0
        p.mb-0 Una conversación sobre colecciones puede incorporar nombres comunes, memorias y formas locales de observar organismos. El equipo debe escuchar estos aportes y distinguir su contexto de las categorías utilizadas en los registros científicos. Un nombre local puede referirse a varios organismos y varios nombres pueden aludir a uno mismo. La relación debe explorarse con evidencia y con las personas que utilizan esos términos, sin imponer equivalencias por semejanza verbal.

    .tarjeta.color-adicional-3.py-4.px-4.mb-5(data-aos="zoom-in-right")
      p.mb-0 Los principios CARE de la Global Indigenous Data Alliance orientan la atención al beneficio colectivo, la autoridad para controlar, la responsabilidad y la ética en la gobernanza de datos indígenas. En este componente sirven como referencia para reconocer que compartir información exige atender derechos, propósitos y protocolos de los pueblos involucrados. No reemplazan los acuerdos y procedimientos que correspondan a cada situación (Global Indigenous Data Alliance, s. f.).

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto Revisión de una situación de participación

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema3/img_31.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Un equipo prepara una conversación con habitantes de dos localidades y propone enviar la invitación por un único grupo de mensajería. Antes de confirmar el plan, consulta cómo circulan los avisos y quiénes podrían quedar fuera. También pregunta por horarios, desplazamiento y lenguas de uso. Con esa información acuerda medios complementarios y condiciones de participación. La decisión responde a barreras identificadas, no a una imagen general de las localidades.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Durante el encuentro, una persona solicita tiempo adicional para revisar una ficha y otra prefiere formular su pregunta por escrito. El equipo incorpora ambas opciones y comprueba si facilitan el intercambio. Al finalizar registra qué apoyos fueron útiles y qué dificultades permanecieron. La revisión debe centrarse en las condiciones del proceso y en las respuestas de los participantes, evitando describir sus características como problemas que deban corregirse.

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 10.
      | Revisión de condiciones para una comunicación incluyente

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-4 Momento
            th.col-auto.col-lg-4 Comprobación
            th.col-auto.col-lg-4 Evidencia posible
        tbody
          tr.bg-table-01
            td.text-start Antes del encuentro
            td.text-start Se consultaron barreras, lenguas y apoyos requeridos.
            td.text-start Acuerdos de convocatoria y ajustes previstos.
          tr.bg-table-02
            td.text-start Durante el intercambio
            td.text-start Las personas pueden consultar el material y formular preguntas.
            td.text-start Observaciones y solicitudes atendidas.
          tr.bg-table-01
            td.text-start En el registro
            td.text-start Los aportes conservan contexto y condiciones de uso.
            td.text-start Notas revisadas y acuerdos sobre identificación o reserva.
          tr.bg-table-02
            td.text-start En la devolución
            td.text-start El resultado se comunica por un medio accesible y acordado.
            td.text-start Entrega, respuesta de los interlocutores y asuntos pendientes.

    .bloque-texto-g.color-adicional-4.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema3/img_32.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El enfoque diferencial se concreta en decisiones que amplían posibilidades reales de participación. Consultar, ajustar y verificar permite reconocer necesidades sin convertirlas en estereotipos. El aprendiz aporta a una relación respetuosa cuando documenta los acuerdos, reconoce los límites de su rol y mantiene abierta la revisión de las condiciones de comunicación.

    .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
      p.mb-0 Las consideraciones básicas para comunicación de la ciencia integran la comprensión del proceso comunicativo, el uso responsable de la evidencia y el reconocimiento de los interlocutores. Escuchar, precisar propósitos y acordar condiciones de participación permite explicar el valor de las colecciones biológicas con claridad y respeto. El aprendiz cuenta así con criterios para caracterizar públicos, seleccionar canales y revisar mensajes antes de construir las estrategias y los recursos que se desarrollarán en el componente ocho.
</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
