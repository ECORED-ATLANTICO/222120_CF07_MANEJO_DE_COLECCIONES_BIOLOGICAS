<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5.overflow-hidden
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Comunicación

    .bloque-texto-t.justify-content-center.align-items-center.mb-0(data-aos="zoom-in-right")
      .bloque-texto-t__img.mb-0
        img(src="@/assets/curso/tema1/img_1.png")
      .bloque-texto-t__texto.texto-largo.color-primario-vc.col-12.col-lg-10.mb-0
        p.mb-0 La comunicación acompaña el trabajo con las colecciones biológicas desde la recepción de una consulta hasta la explicación del valor de un espécimen. Comprender cómo se construyen y se interpretan los mensajes permite relacionar la información técnica con las preguntas de quienes participan. Este capítulo presenta los elementos del proceso comunicativo, los criterios para elegir canales y las habilidades que facilitan un intercambio claro, respetuoso y verificable.

    Separador

    #t_1_1.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 1.1 Fundamentos
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema1/img_2.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") La comunicación es un proceso situado de construcción e intercambio de significados. Las personas interpretan mensajes desde sus experiencias, conocimientos, lenguas y relaciones con el tema. Por ello, disponer de información correcta constituye una condición necesaria, pero no asegura que el interlocutor comprenda lo que se quiso expresar. En una colección, la palabra «registro» puede referirse a una ficha, una grabación o una entrada en una base de datos. Aclarar el sentido utilizado evita que una conversación avance sobre interpretaciones diferentes.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Quien comunica debe reconocer el propósito del intercambio y la situación en la que ocurre. Informar una fecha de visita, explicar por qué se conservan especímenes y escuchar preocupaciones sobre una recolección requieren decisiones distintas. El propósito debe poder expresarse mediante una acción observable: que una persona encuentre un dato, explique una relación, formule una pregunta o participe en una conversación. «Dar a conocer la colección» necesita concretarse para orientar el mensaje y comprobar sus resultados.

    .row.justify-content-center.align-items-center.mb-5
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_3.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right")
        p.mb-0 Los elementos del proceso se relacionan entre sí. Una persona o un equipo formula un mensaje, utiliza signos y recursos compartidos y lo hace circular mediante un canal. El interlocutor lo interpreta en un contexto y puede responder. Las funciones de emisor y receptor cambian durante el diálogo. La retroalimentación permite identificar qué se entendió, qué requiere aclaración y qué preguntas no habían sido consideradas.

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 1.
      |  Elementos de la comunicación en una consulta sobre colecciones

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-2 Elemento
            th.col-auto.col-lg-4 Pregunta orientadora
            th.col-auto.col-lg-6 Aplicación en la colección
        tbody
          tr.bg-table-01
            td.text-start 
              strong Participantes
            td.text-start ¿Quiénes intervienen y desde qué experiencia?
            td.text-start Una visitante pregunta y un aprendiz explica con apoyo del curador.
          tr.bg-table-02
            td.text-start 
              strong Propósito
            td.text-start ¿Qué debe facilitar el intercambio?
            td.text-start Comprender cómo se vinculan espécimen y localidad.
          tr.bg-table-01
            td.text-start 
              strong Mensaje
            td.text-start ¿Cuál es la idea central?
            td.text-start La información de procedencia aporta contexto al ejemplar.
          tr.bg-table-02
            td.text-start 
              strong Código
            td.text-start ¿Qué palabras o representaciones se comparten?
            td.text-start Lenguaje cotidiano con términos técnicos explicados.
          tr.bg-table-01
            td.text-start 
              strong Canal
            td.text-start ¿Por qué medio se establece el contacto?
            td.text-start Conversación presencial apoyada en una ficha ampliada.
          tr.bg-table-02
            td.text-start 
              strong Contexto
            td.text-start ¿Qué condiciones influyen?
            td.text-start Tiempo disponible, ruido, idioma y motivo de la visita.
          tr.bg-table-01
            td.text-start 
              strong Retroalimentación
            td.text-start ¿Cómo se reconocerá la interpretación?
            td.text-start La visitante explica con sus palabras qué aporta la etiqueta.

    .bloque-texto-g.color-adicional-4.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema1/img_4.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Las barreras pueden aparecer en distintos momentos. El ruido del lugar dificulta escuchar; una sigla desconocida interrumpe la interpretación; una imagen pequeña impide distinguir detalles. También influyen las relaciones entre los participantes: una persona puede evitar preguntar si siente que su duda será descalificada. Identificar la barrera exige observar la situación y consultar a los interlocutores, en lugar de atribuir el problema automáticamente a su atención o a su escolaridad.
        br
        br
        p.mb-0 Explore situaciones que pueden dificultar una explicación y la decisión que ayuda a resolverlas.

    .row.justify-content-center.cursor-pointer.mb-5
      .col-xl-3.col-lg-6.col-md-9.col-11.mb-4.mb-lg-4(data-aos="zoom-in-right")
        .crd_hover_txt
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/img_5.png", class="img-fluid")
          .crd_hover_txt--body_2
            h4.mb-3 Barrera del entorno
            p.mb-3 Durante una conversación junto a un equipo ruidoso se pierden palabras. Proponga trasladarse a un espacio autorizado más silencioso o apoyarse en un texto legible. Elevar la voz de forma continua puede no resolver la dificultad.
      .col-xl-3.col-lg-6.col-md-9.col-11.mb-4.mb-lg-4(data-aos="zoom-in-right")
        .crd_hover_txt
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/img_6.png", class="img-fluid")
          .crd_hover_txt--body_2
            h4.mb-3 Barrera del lenguaje
            p.mb-3 El público escucha «curaduría» y lo relaciona con un tratamiento médico. Pregunte qué entiende por el término y explique su sentido en la colección mediante una tarea concreta, como revisar identificación y documentación.
      .col-xl-3.col-lg-6.col-md-9.col-11.mb-4.mb-lg-4(data-aos="zoom-in-right")
        .crd_hover_txt
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/img_7.png", class="img-fluid")
          .crd_hover_txt--body_2
            h4.mb-3 Barrera de acceso
            p.mb-3 Una explicación depende exclusivamente de una imagen distante. Describa sus elementos relevantes y facilite una versión que pueda consultarse directamente. Verifique con la persona qué apoyo resulta útil.
      .col-xl-3.col-lg-6.col-md-9.col-11.mb-4.mb-lg-4(data-aos="zoom-in-right")
        .crd_hover_txt
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/img_8.png", class="img-fluid")
          .crd_hover_txt--body_2
            h4.mb-3 Barrera de relación
            p.mb-3 Una participante deja de intervenir después de que se corrige su vocabulario con burla. Reconozca su pregunta, reformule con respeto y acuerde una conversación en la que sea posible pedir aclaraciones.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto Diferenciar observación e interpretación

    .row.justify-content-center.align-items-center.mb-3
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema1/img_10.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Durante una visita, observar que varias personas miran hacia la salida no permite concluir que el contenido carece de interés. Pueden existir dificultades para escuchar, cansancio, una necesidad de desplazamiento o un compromiso posterior. Una intervención como «¿Necesitamos una pausa o revisar el tiempo disponible?» permite comprobar la situación sin atribuir intenciones. El registro de lo ocurrido debe separar lo observable de la explicación que posteriormente se confirme.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-3 La responsabilidad comunicativa también comprende reconocer el alcance del propio rol. Si una pregunta exige una determinación taxonómica o una decisión institucional, el aprendiz puede organizar la consulta y remitirla al responsable. Una respuesta provisional debe identificarse como tal. Registrar la pregunta, el destinatario y el medio de devolución evita que la remisión se convierta en una interrupción sin seguimiento.
          p.mb-0 Comprender estos fundamentos permite revisar la comunicación como un proceso compartido. La claridad se construye al precisar el propósito, reconocer el contexto y comprobar la interpretación, con disposición para ajustar el mensaje cuando la respuesta de los interlocutores lo requiera.

    Separador

    #t_1_2.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 1.2 Canales de comunicación
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema1/img_11.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-0(data-aos="fade-right") Un canal de comunicación es el medio por el que circula el mensaje y se hace posible la interacción. Puede ser presencial, impreso, sonoro o digital. También puede combinar varios soportes. Su elección depende de lo que se necesita comunicar, de las condiciones de acceso de los participantes y de la posibilidad de responder. El medio más novedoso no es necesariamente el más adecuado para una situación concreta.

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-7.order-1.order-lg-2.mb-5.mb-lg-0
        p.mb-4(data-aos="fade-right") Los canales sincrónicos permiten intercambiar mensajes en un mismo momento, como una conversación o una llamada. Los asincrónicos, como un correo o un documento de consulta, admiten respuestas en momentos diferentes. La primera modalidad facilita aclaraciones inmediatas, aunque exige coincidir en horario. La segunda permite revisar la información con mayor calma, pero necesita instrucciones claras para formular dudas y conocer cuándo se atenderán.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Antes de seleccionar un canal, identifique el lugar de acceso, la conectividad, los dispositivos disponibles, las lenguas de uso y las necesidades de accesibilidad. Estas condiciones deben consultarse y comprobarse. Tener un teléfono móvil no significa disponer de datos suficientes para descargar un video. Tampoco puede suponerse que todas las personas de una localidad prefieren el mismo medio.
      .col-8.col-lg-5.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema1/img_12.png", class="img-fluid")

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 2.
      |  Criterios para comparar canales de comunicación

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-2 Canal
            th.col-auto.col-lg-5 Posibilidad principal
            th.col-auto.col-lg-5 Condición que debe revisarse
        tbody
          tr.bg-table-01
            td.text-start Conversación presencial
            td.text-start Aclarar dudas y observar cómo se interpreta el mensaje.
            td.text-start Espacio autorizado, desplazamiento y condiciones para escuchar.
          tr.bg-table-02
            td.text-start Material impreso
            td.text-start Consultar información sin conexión y conservarla.
            td.text-start Legibilidad, distribución y mecanismo para solicitar aclaraciones.
          tr.bg-table-01
            td.text-start Audio o llamada
            td.text-start Comunicar mediante la voz y facilitar escucha a distancia.
            td.text-start Calidad de sonido y alternativa textual cuando se requiera.
          tr.bg-table-02
            td.text-start Correo electrónico
            td.text-start Enviar una respuesta documentada y mantener seguimiento.
            td.text-start Dirección de contacto, archivos accesibles y plazo de respuesta.
          tr.bg-table-01
            td.text-start Sitio web
            td.text-start Organizar información consultable y actualizable.
            td.text-start Navegación, accesibilidad, conectividad y responsable de actualización.
          tr.bg-table-02
            td.text-start Encuentro virtual
            td.text-start Reunir participantes ubicados en lugares distintos.
            td.text-start Conexión, manejo de turnos y apoyos para participar.

    .bg_img_1.mb-3

      .subtitulo-destacado.mb-5(data-aos="fade-up")
        .subtitulo-destacado__fondo
          h4.subtitulo-destacado__texto Coherencia entre canal y propósito

      .row.justify-content-center.align-items-center.mb-5
        .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
          figure
            img(src="@/assets/curso/tema1/img_14.png", class="img-fluid")
        .col-12.col-lg-7
          p.mb-3(data-aos="fade-right") Si el propósito es resolver una duda puntual sobre una etiqueta, una respuesta breve y una imagen legible pueden ser suficientes. Si se busca comprender por qué una comunidad desconfía de una visita de investigadores, conviene disponer de un espacio de escucha que permita preguntas y seguimiento. La selección del canal debe considerar la complejidad de la interacción y las responsabilidades que el equipo puede asumir.
          p.mb-0(data-aos="fade-right") Compare tres decisiones de canal para una misma colección. Los casos son ejemplos didácticos.

      .row.justify-content-center.align-items-center.mb-5
        .col-12.col-lg-8.order-1.order-lg-2.mb-5.mb-lg-0
          TabsA.color-primario-vo.uno(data-aos="zoom-in-right")
            .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Consulta individual")
              p.mb-0 Una estudiante necesita interpretar los campos de una ficha. Se envía un ejemplo autorizado con explicación y se ofrece un canal para aclaraciones. El resultado se comprueba solicitando que ubique el dato que buscaba.
            .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Intercambio con una organización local")
              p.mb-0 La organización desea conversar sobre registros de su territorio. Se acuerdan interlocutores, horario y modalidad a partir de sus posibilidades. La devolución queda definida antes del encuentro.
            .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Información para visitantes")
              p.mb-0 Las personas necesitan conocer horarios y condiciones de ingreso. La información se mantiene coherente entre el punto de atención, el impreso y el sitio web. Se indica una fecha de actualización.
        .col-8.col-lg-4.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
          figure
            img(src="@/assets/curso/tema1/img_15.png", class="img-fluid")

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema1/img_16.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-3(data-aos="fade-right") Cuando se combinan canales, el mensaje central y los datos de contacto deben mantenerse consistentes. Un cambio de horario necesita reflejarse en los medios utilizados. La combinación también puede facilitar continuidad: un encuentro presencial puede terminar con un resumen impreso y una dirección para preguntas posteriores. El equipo debe definir quién actualiza cada soporte y cómo evita que circulen versiones contradictorias.

    .row.justify-content-center.align-items-center.mb-3
      .col-12.col-lg-7.order-1.order-lg-2.mb-5.mb-lg-0
        p.mb-4(data-aos="fade-right") En los recursos digitales, el acceso incluye condiciones de uso del contenido. Las orientaciones de la Web Accessibility Initiative recomiendan prever materiales accesibles y apoyos durante presentaciones y encuentros. En este componente se aplican mediante descripciones de imágenes, alternativas textuales y opciones de participación que se consultan con los asistentes (Henry, 2022).
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 La selección del canal se completa al establecer cómo se recibirá la respuesta del público. Una publicación puede tener muchas visualizaciones y aun así dejar una duda sin resolver. Por ello, el canal debe acompañarse de un mecanismo viable de consulta y de una evidencia de comprensión relacionada con el propósito inicial.
      .col-8.col-lg-5.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema1/img_17.png", class="img-fluid")

    Separador

    #t_1_3.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 1.3 Habilidades comunicativas verbales y no verbales
    .mb-0

    .bloque-texto-g.color-adicional-4.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema1/img_18.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Las habilidades verbales comprenden la elección de palabras, la organización de las ideas y el uso de la voz para establecer un intercambio comprensible. Las habilidades no verbales incluyen gestos, postura, orientación corporal, distancia y uso del espacio. Ambas dimensiones se interpretan en un contexto cultural y personal. No existe un gesto aislado que permita conocer de manera universal la intención o el grado de interés de una persona.

    .bg_img_2.mb-3

      .row.justify-content-center.align-items-center.mb-5
        .col-12.col-lg-7.order-1.order-lg-2.mb-5.mb-lg-0
          p.mb-4(data-aos="fade-right") La escucha activa requiere conceder tiempo para que el interlocutor exprese su pregunta, evitar interrupciones innecesarias y confirmar el sentido antes de responder. Parafrasear consiste en devolver la idea con otras palabras para comprobar la interpretación: «Si comprendo bien, desea saber por qué conservamos varios ejemplares de una misma especie». La persona puede aceptar esa reformulación o precisar su inquietud.
          .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
            p.mb-0 Las preguntas abiertas invitan a ampliar una experiencia o explicación; las preguntas cerradas ayudan a confirmar un dato puntual. Durante una visita, «¿Qué información buscaría en esta etiqueta?» permite conocer el razonamiento del participante. «¿Puede leer la fecha desde allí?» verifica una condición específica. La elección depende de lo que se necesita comprender, sin convertir la conversación en un interrogatorio. Revise una secuencia breve para responder una pregunta del público.
        .col-8.col-lg-5.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
          figure
            img(src="@/assets/curso/tema1/img_20.png", class="img-fluid")

      .row.justify-content-center.align-items-center.mb-5
        .col-12.col-lg-8(data-aos="fade-up")
          TabsC.color-acento-contenido
            .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Escuchar")
              .row.justify-content-center.align-items-center.mb-0
                .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                  h4.mb-4 Escuchar
                  p.mb-0 Permita que la persona termine su intervención. Si hay varias preguntas, identifíquelas antes de responder para evitar atender solo la última.
                .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                  figure
                    img(src="@/assets/curso/tema1/img_21.png", class="img-fluid")
            .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Confirmar")
              .row.justify-content-center.align-items-center.mb-0
                .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                  h4.mb-4 Confirmar
                  p.mb-0 Reformule la inquietud con respeto. Pregunte si la interpretación es correcta, especialmente cuando una expresión tenga distintos significados. 
                .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                  figure
                    img(src="@/assets/curso/tema1/img_22.png", class="img-fluid")
            .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Explicar")
              .row.justify-content-center.align-items-center.mb-0
                col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                  h4.mb-4 Explicar
                  p.mb-0 Presente primero la idea central. Añada un ejemplo relacionado con la colección y explique los términos necesarios para seguir el razonamiento.
                .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                  figure
                    img(src="@/assets/curso/tema1/img_23.png", class="img-fluid")
            .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Comprobar")
              .row.justify-content-center.align-items-center.mb-0
                col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                  h4.mb-4 Comprobar
                  p.mb-0 Invite a utilizar la explicación: interpretar una ficha, comparar dos casos o formular una nueva pregunta. La respuesta orienta el siguiente ajuste.
                .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                  figure
                    img(src="@/assets/curso/tema1/img_24.png", class="img-fluid")

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto Coherencia entre voz y presencia

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema1/img_25.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") La voz debe adecuarse al espacio, al ruido y al tiempo disponible. Las pausas ayudan a separar ideas y permiten que aparezcan preguntas. Conviene evitar una velocidad que obligue al interlocutor a elegir entre escuchar y leer. Cuando se muestra una etiqueta, se puede señalar el campo que se está explicando y dar tiempo para observarlo. La demostración debe realizarse con materiales autorizados y respetando las condiciones de conservación.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Los gestos y el uso del espacio deben facilitar la participación. Dirigirse únicamente a quien pregunta con mayor frecuencia puede dejar fuera a otros asistentes. Sin embargo, exigir contacto visual o interpretar su ausencia como falta de atención desconoce formas diferentes de interacción. Es preferible ofrecer varias maneras de intervenir, como hablar, escribir una pregunta o solicitar una aclaración posterior.

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 3.
      |  Expresiones que facilitan una conversación respetuosa

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-3 Situación
            th.col-auto.col-lg-4 Respuesta que puede dificultar
            th.col-auto.col-lg-5 Reformulación propuesta
        tbody
          tr.bg-table-01
            td.text-start Duda sobre un término
            td.text-start Eso ya lo expliqué.
            td.text-start Retomemos el término con un ejemplo de esta ficha.
          tr.bg-table-02
            td.text-start Pregunta fuera del propio alcance
            td.text-start Seguro que esa especie está amenazada.
            td.text-start Debo verificar su situación con una fuente pertinente antes de responder.
          tr.bg-table-01
            td.text-start Desacuerdo con una afirmación
            td.text-start Usted está equivocado.
            td.text-start Revisemos qué evidencia tenemos y qué parte de la afirmación está en discusión.
          tr.bg-table-02
            td.text-start Necesidad de apoyo
            td.text-start Todos pueden verlo desde allí.
            td.text-start ¿Qué ajuste facilitaría que consulte este material?

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto Ejercicio de reformulación

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema1/img_26.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Imagine que un visitante pregunta por qué una colección conserva organismos que ya no están vivos. Una respuesta centrada únicamente en procedimientos de preservación puede dejar sin atender la inquietud de fondo. Primero se puede confirmar si la persona pregunta por la utilidad científica, por las condiciones de obtención o por ambas. Después se responde dentro del alcance del rol y se remiten las cuestiones que requieren explicación del responsable de la colección.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 El aprendizaje de estas habilidades requiere práctica y observación. En parejas, una persona puede explicar el significado de una etiqueta y otra registrar qué expresiones facilitaron la comprensión, en qué momento apareció una duda y cómo se atendió. La retroalimentación debe describir conductas concretas, como «la sigla se utilizó antes de explicarse», y proponer un ajuste que pueda ensayarse.

    .row.justify-content-center.align-items-center.mb-5
      .col-2.col-lg-1.mb-4.py-0.px-1.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_3.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right")
        p.mb-0 Una comunicación cuidadosa combina precisión en las palabras, escucha y disposición corporal para el intercambio. El aprendiz fortalece su desempeño cuando reconoce el efecto de sus decisiones, verifica la comprensión y trata las preguntas como información necesaria para mejorar la relación entre la colección y sus interlocutores.
        
    .row.justify-content-center.align-items-center.mb-0
      .col-12.col-lg-10.mb-5(data-aos="zoom-in-right")
        .tarjeta.tarjeta--fondo-img-01.py-3.px-5.mb-0(data-aos="zoom-in-right")
          .row.justify-content-start.align-items-center.mb-0
            .col-12.col-xl-8.mt-4.mb-4.pe-0.pe-xl-5.me-0.me-xl-2
              p.mb-4 Consulte el podcast #[strong «La pregunta que cambia la explicación»]. Identifique cómo la escucha y la elección del canal modifican la respuesta del equipo de la colección.
              TarjetaAudio.color-acento-contenido.p-3.mb-0(
                texto="<span style='font-style: normal !important;'>La pregunta que cambia la explicación"
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                tiempo
              )
</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
