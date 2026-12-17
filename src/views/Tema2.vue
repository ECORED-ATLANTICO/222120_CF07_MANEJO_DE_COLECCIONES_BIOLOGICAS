<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5.overflow-hidden
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Comunicación de la ciencia

    .bloque-texto-t.justify-content-center.align-items-center.mb-0(data-aos="zoom-in-right")
      .bloque-texto-t__img.mb-0
        img(src="@/assets/curso/tema2/img_1.png")
      .bloque-texto-t__texto.texto-largo.color-primario-vc.col-12.col-lg-10.mb-0
        p.mb-0 Comunicar la ciencia implica poner en relación preguntas, procesos y evidencias científicas con las experiencias de distintos interlocutores. En las colecciones biológicas, este trabajo permite explicar qué información se conserva, cómo se produce y para qué puede utilizarse. El capítulo aborda fundamentos y tipos de comunicación que ayudan a definir el alcance de cada intercambio antes de diseñar una estrategia específica.

    Separador

    #t_2_1.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 2.1 Fundamentos
    .mb-0

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_2.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") La comunicación de la ciencia comprende prácticas mediante las cuales circulan y se discuten conocimientos, métodos y asuntos relacionados con la actividad científica. Puede ocurrir entre especialistas y también con personas que participan desde otras experiencias. Su propósito debe definirse para cada situación: facilitar una explicación, intercambiar preguntas, examinar una evidencia o abrir una conversación sobre un tema de interés común.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 La investigación sobre comunicación científica reconoce que la comprensión y el uso de información están relacionados con factores sociales, culturales y del contexto. Por ello, las decisiones comunicativas deben responder a públicos y circunstancias concretos, sin suponer que entregar más datos resolverá por sí solo cualquier desacuerdo (National Academies of Sciences, Engineering, and Medicine [NASEM], 2017).

    .row.justify-content-center.align-items-center.mb-5
      .col-2.col-lg-1.mb-4.py-0.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema2/img_3.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right")
        p.mb-0 En una colección biológica, el objeto visible constituye un punto de partida para explicar relaciones. Un ejemplar puede acompañarse de datos de procedencia, fecha e identificación y estar vinculado con un proyecto de investigación. La explicación necesita hacer comprensible esa relación. Mostrar muchos objetos sin aclarar qué preguntas permiten explorar puede producir una experiencia llamativa con escasas oportunidades para comprender la actividad científica.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto De la afirmación a la evidencia

    .tarjeta--bg-img.color-secundario-v.rounded-3.p-0.mb-5.overflow-hidden(data-aos="fade-right")
      .row.justify-content-center.align-items-center.mb-0.h-100
        .col-12.col-xl-5.mb-lg-0.mb-3.p-0.align-self-stretch.d-none.d-xl-block
          figure.p-0.m-0.h-100
            img(src="@/assets/curso/tema2/img_4.png" class="img-fluid w-100 h-100 object-fit-cover").p-0
        .col-12.col-xl-7.p-5
          p.mb-0 Un mensaje científico debe permitir reconocer qué se afirma y qué evidencia lo sustenta. Si se explica que una colección documenta organismos de un territorio, conviene mostrar un registro autorizado e indicar qué datos respaldan esa afirmación. También se debe precisar el alcance: un conjunto de registros disponibles no describe automáticamente toda la diversidad del lugar ni demuestra por sí solo cómo cambió a lo largo del tiempo.

    .bloque-texto-g.color-adicional-4.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in-right")
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require('@/assets/curso/tema2/img_5.png')})`}"
        role="img"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El lenguaje puede simplificarse sin borrar condiciones relevantes. «Este ejemplar ayuda a estudiar la biodiversidad» necesita desarrollarse mediante una pregunta concreta y una explicación de la información asociada. Las analogías pueden apoyar ese trabajo si se aclaran sus límites. Comparar una colección con una biblioteca puede ayudar a comprender organización y consulta, pero no sustituye explicar la naturaleza de los especímenes y los cuidados que requieren.
        br
        br
        p.mb-0 Revise cuatro componentes para preparar una explicación científica breve.

    br
    br
    br

    .bg_img_3.mb-3

      .row.justify-content-center.align-items-center.mb-5
        .col-6.col-lg-3.mb-4.py-0.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
          figure
            img(src="@/assets/curso/tema2/img_7.png", class="img-fluid")
        .col-12.col-lg-9.mb-0(data-aos="fade-right")
          SlyderA(tipo="a").tarjeta.tarjeta--blanca.p-5.mb-4
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Pregunta
                p.mb-3 Determine qué inquietud orienta la explicación y qué se espera que el participante comprenda. Por ejemplo, qué permite conocer la fecha registrada en una etiqueta, cómo se interpreta un dato o qué información aporta un registro. La pregunta debe ser concreta, contextualizada y ayudar a seleccionar la información pertinente, evitando desviarse del propósito de la explicación.
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Evidencia
                p.mb-3 Identifique el espécimen, documento, imagen, registro o material que puede mostrarse para responder la pregunta planteada. Verifique su procedencia, vigencia y pertinencia, y confirme su interpretación con el responsable. Utilice únicamente materiales autorizados para ese propósito, procurando que sean claros, legibles y representativos del aspecto que se desea explicar.
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Alcance
                p.mb-3 Explique qué información aporta la evidencia, qué conclusiones permite establecer y cuáles son sus limitaciones. Diferencie los datos observables de las interpretaciones y de los aspectos que todavía requieren verificación. Evite generalizar los resultados de un ejemplo particular o convertir una observación puntual en una afirmación aplicable a todos los organismos o territorios.
            .row.justify-content-center.align-items-center
              .col-10.col-lg-10.mb-0
                h4.mb-3 Intercambio
                p.mb-3 Promueva la participación mediante preguntas, observaciones y reflexiones sobre la evidencia presentada. Invite a los participantes a interpretar el ejemplo, contrastar sus conocimientos y expresar inquietudes. Registre las dudas que requieran una consulta adicional, identifique los temas que necesitan profundización y acuerde cómo se comunicará posteriormente la respuesta.

    br

    .tarjeta.color-adicional-3.py-4.px-4.mb-5(data-aos="zoom-in-right")
      p.mb-0 La incertidumbre forma parte de muchas explicaciones científicas. Comunicarla requiere indicar qué aspecto se conoce, cuál permanece en revisión y qué evidencia sería necesaria para avanzar. Una identificación preliminar puede describirse como provisional y vincularse con el proceso de revisión. Presentarla como definitiva para hacer más sencillo el mensaje modifica el contenido y puede generar expectativas incorrectas.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.ms-4 Ciencia abierta y apropiación social del conocimiento

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_8.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-0(data-aos="fade-right") La Recomendación de la UNESCO sobre la Ciencia Abierta promueve la participación de actores sociales y el diálogo con otros sistemas de conocimiento. También reconoce que la apertura debe considerar derechos y condiciones que pueden justificar restricciones. Para este componente, ello orienta una comunicación que explique las posibilidades de consulta sin asumir que toda información de una colección debe difundirse sin revisión (UNESCO, 2021).

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-7.order-1.order-lg-2.mb-5.mb-lg-0
        p.mb-4(data-aos="fade-right") En Colombia, la Política Pública de Apropiación Social del Conocimiento, adoptada mediante la Resolución 0643 de 2021, plantea condiciones de participación, intercambio y uso de conocimientos alrededor de situaciones de interés colectivo. Este marco permite comprender la apropiación social como un proceso que necesita participación contextualizada, y no como un nombre equivalente a cualquier publicación sobre ciencia (Ministerio de Ciencia, Tecnología e Innovación, 2021).
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Una aplicación didáctica consiste en discutir con una organización local qué preguntas desea explorar a partir de registros de su territorio y qué información puede aportar cada participante. El acuerdo debe distinguir los compromisos reales del equipo y las solicitudes que requieren gestión institucional. Una conversación puede abrir posibilidades de colaboración sin constituir, por sí sola, una investigación participativa completa.
      .col-8.col-lg-5.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_9.png", class="img-fluid")

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 4.
      | Revisión de afirmaciones sobre una colección

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-3 Afirmación inicial
            th.col-auto.col-lg-4 Dificultad identificada
            th.col-auto.col-lg-5 Ajuste propuesto
        tbody
          tr.bg-table-01
            td.text-start La colección tiene toda la biodiversidad del municipio.
            td.text-start El alcance excede la evidencia presentada.
            td.text-start La colección conserva registros disponibles de determinados organismos y localidades.
          tr.bg-table-02
            td.text-start El mapa muestra que la especie desapareció.
            td.text-start La falta de un registro no demuestra desaparición.
            td.text-start El mapa muestra los registros consultados; evaluar cambios requiere un análisis específico.
          tr.bg-table-01
            td.text-start Este nombre nunca cambia.
            td.text-start Se omite la posibilidad de revisión taxonómica.
            td.text-start El nombre corresponde a la identificación vigente en la fuente consultada.
          tr.bg-table-02
            td.text-start Este proyecto resolverá el problema ambiental.
            td.text-start Se promete un resultado que no está sustentado.
            td.text-start El proyecto aportará información para una pregunta delimitada.

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.ms-4 Verificación de fuentes antes de comunicar

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_10.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Antes de utilizar una cifra, una imagen o una afirmación, identifique de dónde proviene, a qué periodo corresponde y cuál fue su contexto. Una fotografía encontrada en una búsqueda puede mostrar una especie diferente de la mencionada. Una cifra del inventario puede referirse a registros y no a especies. La consulta con el responsable del dato permite evitar que una diferencia entre unidades se convierta en un error en el mensaje.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 La referencia debe facilitar que otra persona encuentre la fuente. Durante una conversación se puede mencionar la institución y ofrecer un enlace o una ficha de consulta; en un recurso escrito se incorporan los créditos y referencias correspondientes. Cuando se detecta un error después de comunicar, conviene corregir el contenido e indicar el ajuste mediante los canales pertinentes.

    .row.justify-content-center.align-items-center.mb-3
      .col-2.col-lg-1.mb-4.px-1.py-0.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_3.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right")
        p.mb-0 Estos fundamentos permiten comunicar el valor de las colecciones con explicaciones sustentadas y alcances explícitos. La relación con los públicos se fortalece cuando las preguntas reciben atención, las fuentes pueden revisarse y el equipo diferencia con claridad lo conocido, lo provisional y lo que requiere una nueva consulta.

    Separador

    #t_2_2.titulo-segundo.color-acento-contenido
      .h2(data-aos="fade-right") 2.2 Tipos
    .mb-0

     .bloque-texto-t.justify-content-center.align-items-center.mb-0(data-aos="zoom-in-right")
      .bloque-texto-t__img.mb-0
        img(src="@/assets/curso/tema2/img_10-1.png")
      .bloque-texto-t__texto.texto-largo.color-primario-vc.col-12.col-lg-10.mb-0
        p.mb-0 Los tipos de comunicación de la ciencia pueden distinguirse según su propósito, sus interlocutores y las posibilidades de intercambio. Las denominaciones varían entre instituciones y enfoques. Para orientar el aprendizaje se presentan categorías de uso frecuente que pueden coexistir en una misma iniciativa. Deben entenderse como una clasificación pedagógica, no como una norma que obligue a ubicar cada actividad en una sola categoría.

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-8.order-1.order-lg-2.mb-5.mb-lg-0
        TabsA.color-primario-vo.dos(data-aos="zoom-in-right")
          .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Comunicación entre especialistas")
            h5.mb-4 Comunicación entre especialistas
            p.mb-0 Se realiza entre personas que comparten conocimientos y procedimientos de un campo, aunque puedan pertenecer a disciplinas diferentes. Puede centrarse en métodos, resultados, determinaciones o problemas de investigación. Requiere precisión y suficiente contexto para revisar la evidencia. Incluso entre especialistas es necesario aclarar abreviaturas y unidades cuando sus usos difieren entre equipos o colecciones.
          .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Divulgación científica")
            h5.mb-4 Divulgación científica
            p.mb-0 Busca hacer comprensibles temas científicos para interlocutores que no necesitan compartir una especialización determinada. La selección de conceptos y ejemplos debe responder a las preguntas y condiciones del público. Una explicación breve del valor de las etiquetas puede ser divulgativa cuando facilita reconocer información científica que habitualmente circula en contextos técnicos. El formato utilizado no determina por sí solo esta función.
          .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Mediación científica")
            h5.mb-4 Mediación científica
            p.mb-0 Se centra en facilitar un intercambio entre las personas, los contenidos y los recursos disponibles. La persona mediadora escucha interpretaciones, formula preguntas y ayuda a examinar relaciones. No necesita responder de inmediato todas las inquietudes, pero sí reconocer cuáles puede atender y cuáles debe remitir. La mediación puede apoyarse en un espécimen autorizado, una imagen ampliada o un registro sonoro sin depender exclusivamente de la exposición oral.
          .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Comunicación pública con participación")
            h5.mb-4 Comunicación pública con participación
            p.mb-0 Abre espacios para que actores sociales formulen preguntas, discutan asuntos científicos o aporten a decisiones delimitadas. Debe explicarse qué aspectos están abiertos a discusión y cómo se utilizarán las contribuciones. Recibir comentarios no implica que el público pueda decidir sobre todos los procedimientos de una colección. Precisar el alcance de la participación evita prometer una incidencia que la institución no ha acordado.
          .tarjeta.color-primario-v.p-4.h-100.d-flex.flex-column.justify-content-center(titulo="Comunicación digital de la ciencia")
            h5.mb-4 Comunicación digital de la ciencia
            p.mb-0 Comprende intercambios mediados por entornos digitales. Puede servir a la comunicación especializada, a la divulgación o al diálogo. Un recurso publicado en internet no se vuelve participativo únicamente por estar disponible. La posibilidad de responder, la moderación y la devolución deben planearse de acuerdo con la finalidad del intercambio. 
      .col-8.col-lg-4.order-1.order-lg-2.mb-5.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_11.png", class="img-fluid")

    .titulo-sexto.color-acento-contenido(data-aos="zoom-in-right")
      h5 Tabla 5.
      | Comparación de tipos de comunicación de la ciencia

    .tabla-a.mb-5(data-aos="flip-left")
      table
        thead
          tr
            th.col-auto.col-lg-2 Tipo
            th.col-auto.col-lg-5 Propósito en el ejemplo
            th.col-auto.col-lg-5 Interacción propuesta
        tbody
          tr.bg-table-01
            td.text-start Entre especialistas
            td.text-start Revisar una identificación asociada con un ejemplar.
            td.text-start Comparación de evidencia y consulta técnica documentada.
          tr.bg-table-02
            td.text-start Divulgación
            td.text-start Explicar por qué una etiqueta aporta valor científico.
            td.text-start Ejemplo comprensible y espacio para aclaraciones.
          tr.bg-table-01
            td.text-start Mediación
            td.text-start Explorar interpretaciones sobre dos registros.
            td.text-start Preguntas y acompañamiento para examinar la información.
          tr.bg-table-02
            td.text-start Pública con participación
            td.text-start Reconocer preguntas locales sobre una colección.
            td.text-start Discusión con alcance y devolución acordados.
          tr.bg-table-01
            td.text-start Digital
            td.text-start Facilitar la consulta remota de información.
            td.text-start Acceso al contenido y canal de interacción definido.

    .tarjeta.color-adicional-3.py-4.px-4.mb-5(data-aos="zoom-in-right")
      p.text-center.mb-0 Examine cómo cambia la comunicación cuando se modifica el propósito de una misma consulta.

    .row.justify-content-center.align-items-center.mb-5
      .col-12.col-lg-8(data-aos="fade-up")
        TabsC.color-acento-contenido
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Explicar")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Explicar
                p.mb-0 Una visitante pregunta qué significa la fecha de una etiqueta. El aprendiz desarrolla el concepto con un ejemplo y comprueba su interpretación. El propósito inmediato es comprender ese campo.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_12.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Dialogar")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Dialogar
                p.mb-0 Un grupo plantea distintas preocupaciones sobre el origen de los ejemplares. El equipo escucha, identifica preguntas y organiza respuestas dentro de sus responsabilidades. El intercambio puede modificar la explicación inicial.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_13.png", class="img-fluid")
          .tarjeta.color-secundario-vc.py-4.px-5.px-md-4.rounded-0(titulo="Participar")
            .row.justify-content-center.align-items-center.mb-0
              .col-12.col-lg-9.order-1.order-lg-2.mb-5.mb-lg-0
                h4.mb-4 Participar
                p.mb-0 Una organización y la colección acuerdan priorizar preguntas para un encuentro posterior. Se aclara quién decide cada aspecto y cómo se incorporarán los aportes. La participación tiene un alcance definido.
              .col-4.col-lg-3.mb-4.mb-lg-0.order-1.order-lg-2.mb-5.mb-lg-0
                figure
                  img(src="@/assets/curso/tema2/img_14.png", class="img-fluid")

    .subtitulo-destacado.mb-5(data-aos="fade-up")
      .subtitulo-destacado__fondo
        h4.subtitulo-destacado__texto.ms-4 Coherencia entre lo anunciado y lo realizado

    .row.justify-content-center.align-items-center.mb-5
      .col-8.col-lg-5.mb-4.mb-lg-0(data-aos="fade-up")
        figure
          img(src="@/assets/curso/tema2/img_15.png", class="img-fluid")
      .col-12.col-lg-7
        p.mb-4(data-aos="fade-right") Si una actividad se anuncia como diálogo, necesita tiempo y condiciones para escuchar y responder. Una presentación completa seguida de una despedida no cumple ese propósito, aunque el tema sea relevante. Si se anuncia una consulta, los participantes deben conocer qué se consultará y cómo se utilizarán sus aportes. La coherencia se revisa comparando la invitación, la dinámica realmente desarrollada y la devolución ofrecida.
        .tarjeta.color-adicional-3.py-4.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Para comprobar resultados, seleccione evidencias acordes con el tipo de intercambio. En una explicación, interesa observar si el participante interpreta una relación. En un diálogo, conviene registrar las preguntas, las respuestas y los asuntos pendientes. En una consulta participativa, además se necesita conocer qué decisiones fueron informadas por los aportes. El número de asistentes describe alcance, pero no sustituye estas evidencias.

    .row.justify-content-center.align-items-center.mb-3
      .col-2.col-lg-1.mb-4.py-0.mb-lg-0.d-none.d-lg-block(data-aos="fade-right")
        figure
          img(src="@/assets/curso/tema1/img_3.png", class="img-fluid")
      .col-12.col-lg-11.mb-0(data-aos="fade-right")
        p.mb-0 Distinguir tipos de comunicación ayuda a definir compromisos y seleccionar formas de interacción. El aprendiz debe justificar la elección a partir del propósito y los interlocutores, manteniendo correspondencia entre lo que se anuncia, lo que se hace y lo que puede demostrarse al finalizar.
</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
