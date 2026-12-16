<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5.overflow-hidden
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción

    .row.justify-content-center.align-items-center.mb-5
      .col-6.col-lg-4.mb-4.mb-lg-0(data-aos="zoom-in-right")
        figure
          img(src="@/assets//curso/introduccion/img_1.png", class="img-fluid")  
      .col-12.col-lg-8.mb-0
        p.mb-4(data-aos="zoom-in-right") Las colecciones biológicas conservan especímenes e información que pueden suscitar preguntas científicas, educativas y sociales. Su relación con distintos interlocutores requiere explicar de manera comprensible qué se conserva, cómo se interpreta y qué posibilidades de consulta existen. Esa explicación necesita reconocer preguntas, experiencias y condiciones de acceso, además de mantener precisión en el contenido.
        p.mb-4(data-aos="zoom-in-right") Este componente continúa el recorrido de los componentes cinco y seis y amplía la mirada hacia la comunicación de la ciencia. Presenta fundamentos y habilidades para escuchar, seleccionar canales y construir mensajes sustentados. Después aborda el reconocimiento de comunidades, la segmentación de públicos y el uso de grupos focales para comprender interpretaciones y necesidades.
        .tarjeta.color-primario-vc.py-3.px-4.mb-0(data-aos="zoom-in-right")
          p.mb-0 Los casos son situaciones didácticas vinculadas con consultas sobre etiquetas, registros y procedencia de especímenes. No describen resultados de investigaciones realizadas ni atribuyen datos a una colección específica. El aprendiz encontrará preguntas y decisiones para analizar el intercambio antes de construir los productos y experiencias que se desarrollarán en el componente ocho.
</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
