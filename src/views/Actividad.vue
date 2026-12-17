<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Decisiones para comunicar la ciencia desde las colecciones biológicas',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> relacionar los fundamentos de comunicación, el uso de evidencia científica y el reconocimiento de públicos con decisiones de explicación, diálogo y participación en situaciones vinculadas con las colecciones biológicas.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            'En una consulta, la palabra «registro» tiene sentidos diferentes para dos personas. ¿Qué debe hacer el aprendiz?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Continuar porque un término técnico tiene un único significado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Aclarar el significado utilizado y confirmar que ambas personas lo comparten.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Eliminar toda referencia a registros de la conversación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Repetir la palabra con mayor volumen.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Aclarar el código compartido evita construir la explicación sobre interpretaciones distintas.',
          mensaje_incorrecto:
            'Revise el apartado 1.1. Aclarar el código compartido evita construir la explicación sobre interpretaciones distintas.',
        },
        {
          id: 2,
          texto:
            '¿Qué propósito permite orientar y revisar una explicación sobre etiquetas?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mostrar la mayor cantidad posible de ejemplares.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Hablar de todos los procedimientos de la colección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Asegurar que ninguna persona formule dudas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Que el participante identifique qué dato permite ubicar temporalmente el registro.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'El propósito debe concretarse en una acción observable relacionada con la comprensión.',
          mensaje_incorrecto:
            'Revise el apartado 1.1. El propósito debe concretarse en una acción observable relacionada con la comprensión.',
        },
        {
          id: 3,
          texto:
            'El equipo desea mantener un intercambio por correo electrónico. ¿Qué condición corresponde a este canal?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Todas las personas deben conectarse simultáneamente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La retroalimentación deja de ser necesaria.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Las intervenciones pueden producirse en momentos diferentes.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'El mensaje puede enviarse sin identificar su propósito.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'El correo permite un intercambio asincrónico que necesita instrucciones y seguimiento.',
          mensaje_incorrecto:
            'Revise el apartado 1.2. El correo permite un intercambio asincrónico que necesita instrucciones y seguimiento.',
        },
        {
          id: 4,
          texto:
            'Un grupo confirma que tiene conectividad intermitente. ¿Qué decisión es pertinente?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Acordar soportes y canales que puedan utilizarse en esas condiciones.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Enviar únicamente un video de gran tamaño.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Suponer que nadie del grupo utiliza medios digitales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Cancelar cualquier posibilidad de comunicación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La elección del canal debe responder a condiciones consultadas, sin generalizar preferencias.',
          mensaje_incorrecto:
            'Revise el apartado 1.2. La elección del canal debe responder a condiciones consultadas, sin generalizar preferencias.',
        },
        {
          id: 5,
          texto:
            'Una visitante pregunta por el origen de un ejemplar y el aprendiz no comprende el alcance de la inquietud. ¿Qué procede?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Responder de inmediato sobre otro procedimiento.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Reformular la pregunta y confirmar qué desea conocer.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Indicar que la duda no corresponde a la visita.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Suponer que cuestiona toda la actividad científica.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La paráfrasis permite comprobar el sentido antes de preparar la respuesta.',
          mensaje_incorrecto:
            'Revise el apartado 1.3. La paráfrasis permite comprobar el sentido antes de preparar la respuesta.',
        },
        {
          id: 6,
          texto:
            'Una persona evita el contacto visual durante una explicación. ¿Cuál interpretación es adecuada?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Demuestra que no desea participar.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Confirma que no comprendió el mensaje.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Justifica pedirle que se retire.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Ese comportamiento aislado no permite concluir que carece de interés.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Las expresiones no verbales necesitan interpretarse en contexto y sin reglas universales.',
          mensaje_incorrecto:
            'Revise el apartado 1.3. Las expresiones no verbales necesitan interpretarse en contexto y sin reglas universales.',
        },
        {
          id: 7,
          texto:
            'Una pregunta requiere información que el aprendiz no puede verificar. ¿Qué debe hacer?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Inventar una respuesta probable para cerrar la conversación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Presentar la primera opinión encontrada como definitiva.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Reconocer el alcance de su rol y organizar la consulta con el responsable.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Asegurar que la colección no tiene respuesta.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Reconocer un límite y dar seguimiento conserva precisión y responsabilidad.',
          mensaje_incorrecto:
            'Revise el apartado 1.3. Reconocer un límite y dar seguimiento conserva precisión y responsabilidad.',
        },
        {
          id: 8,
          texto:
            'El mensaje afirma que la colección conserva toda la biodiversidad de un municipio. ¿Qué debe revisarse?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Si la evidencia disponible permite sostener un alcance tan amplio.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Si la afirmación resulta suficientemente llamativa.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Si puede repetirse en todas las invitaciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Si se elimina la necesidad de mostrar registros.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Las afirmaciones deben mantener correspondencia con la evidencia y sus límites.',
          mensaje_incorrecto:
            'Revise el apartado 2.1. Las afirmaciones deben mantener correspondencia con la evidencia y sus límites.',
        },
        {
          id: 9,
          texto:
            'La identificación de un ejemplar es preliminar. ¿Cómo debe comunicarse?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Como definitiva para facilitar la explicación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Como provisional, indicando qué aspecto requiere revisión.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Como una prueba de que la colección no sirve.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Como un dato que nunca debe mencionarse.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La incertidumbre debe explicitarse sin convertir una interpretación provisional en certeza.',
          mensaje_incorrecto:
            'Revise el apartado 2.1. La incertidumbre debe explicitarse sin convertir una interpretación provisional en certeza.',
        },
        {
          id: 10,
          texto:
            'Una publicación recibe numerosas visualizaciones. ¿Qué puede concluirse con ese dato?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Todas las personas comprendieron la explicación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El público cambió su comportamiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La actividad fue participativa en todos sus aspectos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Describe alcance de circulación, pero no demuestra por sí solo comprensión.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Las evidencias de resultado deben corresponder al propósito comunicativo.',
          mensaje_incorrecto:
            'Revise el apartado 2.2. Las evidencias de resultado deben corresponder al propósito comunicativo.',
        },
        {
          id: 11,
          texto: '¿Qué caracteriza una actividad anunciada como diálogo?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Se utiliza exclusivamente una presentación extensa.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Se evita que aparezcan desacuerdos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Dispone condiciones para escuchar y atender las intervenciones del público.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Se entrega un enlace sin mecanismo de respuesta.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La dinámica debe ser coherente con la posibilidad de intercambio anunciada.',
          mensaje_incorrecto:
            'Revise el apartado 2.2. La dinámica debe ser coherente con la posibilidad de intercambio anunciada.',
        },
        {
          id: 12,
          texto:
            'Una persona es estudiante, habitante de una cuenca y participante de un colectivo de observación. ¿Qué muestra el caso?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Los vínculos comunitarios pueden superponerse.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Cada persona pertenece a una única comunidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Las tres pertenencias determinan todas sus preferencias.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Su condición de estudiante elimina las demás relaciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Las comunidades se articulan mediante vínculos diversos que no explican por sí solos toda experiencia.',
          mensaje_incorrecto:
            'Revise el apartado 3.1. Las comunidades se articulan mediante vínculos diversos que no explican por sí solos toda experiencia.',
        },
        {
          id: 13,
          texto:
            'Un interlocutor facilita el primer contacto con una localidad. ¿Qué debe comprobar el equipo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Que esa persona expresa automáticamente todas las opiniones.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Cómo se acuerda la representación y qué otras voces desean participar.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Que ya no es necesario consultar expectativas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Que todos los habitantes aceptaron el uso de sus aportes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La interlocución inicial no concede una representación universal del colectivo.',
          mensaje_incorrecto:
            'Revise el apartado 3.1. La interlocución inicial no concede una representación universal del colectivo.',
        },
        {
          id: 14,
          texto:
            '¿Qué información resulta más útil para elegir el horario de un encuentro?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una suposición basada únicamente en su lugar de residencia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El número de especímenes de la colección.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La preferencia de un visitante de otra actividad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La disponibilidad consultada con las personas que participarán.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Las variables de segmentación deben relacionarse con la decisión y verificarse en contexto.',
          mensaje_incorrecto:
            'Revise el apartado 3.2. Las variables de segmentación deben relacionarse con la decisión y verificarse en contexto.',
        },
        {
          id: 15,
          texto:
            'El equipo registra edad, ocupación y otros datos sin saber para qué los utilizará. ¿Qué ajuste corresponde?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Ampliar el formulario con todas las variables posibles.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Publicar los datos para que alguien encuentre una utilidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Seleccionar únicamente información pertinente para las decisiones previstas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Asignar perfiles definitivos antes de revisar las respuestas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La segmentación necesita una finalidad y evita recopilar información innecesaria.',
          mensaje_incorrecto:
            'Revise el apartado 3.2. La segmentación necesita una finalidad y evita recopilar información innecesaria.',
        },
        {
          id: 16,
          texto:
            'Una observación señala que una persona solicitó ayuda para ubicar una fecha. ¿Qué puede registrarse?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La solicitud observada, separándola de posibles explicaciones no comprobadas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Que la persona no tiene interés por la ciencia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Que todo el público desconoce las fechas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Que la ficha nunca podrá ser comprendida.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La observación estructurada distingue hechos e interpretaciones.',
          mensaje_incorrecto:
            'Revise el apartado 3.2.1. La observación estructurada distingue hechos e interpretaciones.',
        },
        {
          id: 17,
          texto:
            '¿Cuál pregunta evita introducir una valoración previa sobre un recurso?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '¿Le gustó nuestra excelente explicación?',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                '¿Qué parte le ayudó a comprender la ficha y cuál necesita otra explicación?',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '¿Por qué no puso suficiente atención?',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '¿Está de acuerdo en que el material es perfecto?',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Las preguntas deben permitir respuestas diversas sin inducir una evaluación favorable.',
          mensaje_incorrecto:
            'Revise el apartado 3.2.1. Las preguntas deben permitir respuestas diversas sin inducir una evaluación favorable.',
        },
        {
          id: 18,
          texto:
            'Un grupo focal identifica una confusión entre dos fechas. ¿Cómo se interpreta el hallazgo?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Como una estimación estadística de todos los habitantes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Como prueba de que ninguna persona comprende las etiquetas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Como una votación obligatoria para cambiar el catálogo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Como evidencia contextual para revisar el recurso, sin generalizarla a toda la población.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'El grupo focal explora interpretaciones y sus hallazgos requieren un alcance delimitado.',
          mensaje_incorrecto:
            'Revise el apartado 3.3. El grupo focal explora interpretaciones y sus hallazgos requieren un alcance delimitado.',
        },
        {
          id: 19,
          texto:
            'Una persona acepta conversar en un grupo focal. ¿Qué debe consultarse adicionalmente?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Nada, porque participar autoriza cualquier publicación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Únicamente si conoce nombres científicos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Las condiciones para registrar y utilizar su voz, imagen o aportes identificables.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Si renuncia a solicitar aclaraciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'La participación no implica autorización automática para otros usos de la información.',
          mensaje_incorrecto:
            'Revise el apartado 3.3. La participación no implica autorización automática para otros usos de la información.',
        },
        {
          id: 20,
          texto:
            'Una persona necesita ampliación del texto y dispone de conexión limitada. ¿Qué ajuste aplica el enfoque diferencial?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Considerar ambas condiciones y verificar con ella una alternativa viable.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Atender solo la ampliación y exigir conexión permanente.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Asignarle las preferencias de todas las personas de su edad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Excluirla de la consulta digital y de la presencial.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Las barreras pueden presentarse simultáneamente y requieren respuestas contextualizadas.',
          mensaje_incorrecto:
            'Revise el apartado 3.4. Las barreras pueden presentarse simultáneamente y requieren respuestas contextualizadas.',
        },
      ],
      mensaje_final_aprobado:
        '¡Muy bien! Ha alcanzado al menos el 70 % de respuestas correctas. Ha fortalecido sus criterios para comunicar la ciencia y reconocer a sus interlocutores. Revise los temas que aún necesite afianzar.',
      mensaje_final_reprobado:
        'Continúe fortaleciendo sus conocimientos. Consulte la retroalimentación, retome los apartados relacionados con sus respuestas y vuelva a realizar la actividad para revisar sus decisiones.',
    },
    parrafo: {
      tema: 'Comprendiendo el diseño de presupuestos y estrategias de ahorro',
      titulo: 'Completar frases',
      introduccion:
        '<b> Objetivo:</b> identificar conceptos clave relacionados con el presupuesto personal, la cultura del ahorro y la planificación financiera.',
      instruccion:
        'Complete correctamente los enunciados con la palabra que falta según los contenidos estudiados en el componente formativo.',
      imagen: '@/assets/actividad/imagen1.png',
      barajarPreguntas: true,
      textos: [
        {
          id: 1,
          texto:
            'El [respuesta] personal es una herramienta que permite proyectar ingresos y egresos para mantener la estabilidad económica.',
          respuesta: 'presupuesto',
        },
        {
          id: 2,
          texto:
            'La constancia en el cumplimiento del presupuesto refleja un alto nivel de [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 3,
          texto:
            'Ahorrar no es lo que sobra, sino lo que se [respuesta] guardar antes de gastar.',
          respuesta: 'planifica',
        },
        {
          id: 4,
          texto:
            'Un gasto innecesario que puede eliminarse sin afectar la calidad de vida básica se denomina gasto [respuesta].',
          respuesta: 'discrecional',
        },
        {
          id: 5,
          texto:
            'La cultura del ahorro promueve el uso responsable de los [respuesta] disponibles.',
          respuesta: 'recursos',
        },
        {
          id: 6,
          texto:
            'El estado de [respuesta] personales permite analizar la relación entre ingresos y egresos en un periodo determinado.',
          respuesta: 'resultados',
        },
        {
          id: 7,
          texto:
            'Cuando los ingresos son mayores que los egresos se generan una [respuesta] que puede destinarse al ahorro.',
          respuesta: 'utilidad',
        },
        {
          id: 8,
          texto:
            'Uno de los beneficios de ejecutar un presupuesto es la reducción del [respuesta] financiero.',
          respuesta: 'estrés',
        },
        {
          id: 9,
          texto:
            'Evitar gastos impulsivos y mantener límites presupuestales refleja [respuesta] financiera.',
          respuesta: 'disciplina',
        },
        {
          id: 10,
          texto:
            'Contar con un fondo de [respuesta] permite enfrentar gastos inesperados sin afectar el presupuesto.',
          respuesta: 'emergencia',
        },
      ],
    },
  }),
}
</script>
