/**
 * Base de datos narrativa, sonora y espacial (3D) de "La Torre de Babel Sonora".
 *
 * Conserva íntegramente todos los textos, canciones y rutas de audio de los 3 casos
 * y añade metadatos 3D para la torre exterior y los pedestales interiores:
 * - colorAcento
 * - formaObjetoSujeto3D / formaObjetoCompositor3D / formaObjetoIA3D
 * - posicionEntrada3D: { x, y, z, rotacionY, pistaExterior }
 *
 * Convención de rutas relativas (carpeta `public/`):
 * - Audios:  './audios/caso1_sujeto.mp3'   -> archivo físico en `public/audios/caso1_sujeto.mp3`
 * - Objetos: './objetos/caso1_sujeto.png'  -> archivo físico en `public/objetos/caso1_sujeto.png`
 */

export const CASOS = [
  {
    id: 'caso-1',
    seudonimo: 'Jennifer',
    nivelTorre: 'Umbral I - Base',
    colorAcento: '#a94d32',
    formaObjetoSujeto3D: 'sonrisa_escultorica',
    formaObjetoCompositor3D: 'tela_al_viento',
    formaObjetoIA3D: 'lapiz_digital',
    posicionEntrada3D: {
      x: -1.52,
      y: -2.02,
      z: 2.34,
      rotacionY: -0.58,
      pistaExterior:
        '¿Cómo se representa la mamertería? Tres expresiones musicales en resistencia alrededor de Jennifer.',
    },
    descripcionUmbral:
      '¿Cómo se representa la mamertería? Aquí conviven 3 expresiones musicales diferentes sobre lo que es la música en resistencia, pero ¿ante quién y cómo resisten las músicas de Jennifer?',
    objetoSujeto: {
      nombreObjeto: 'Una sonrisa',
      descripcionSimbolica:
        'Una sonrisa es la representación de la felicidad, pero también de la particularidad, de lo específico y situado que puede encarnar un individuo o un ideal universal.',
      tipoIconoSVG: 'casete',
      imagenObjeto: null,
      tituloCancion: 'Defensa de la Alegría',
      artista: 'Los Chikos del Maíz',
      rutaAudio: './audios/caso1_sujeto.mp3',
      citaAutodefinicion:
        '«Y defender la alegría como una trinchera,\nDefenderla del escándalo y la rutina,\nDe la miseria y los miserables,\nDe las ausencias transitorias y las definitivas.\nY defendamos la alegría porque el día a día es ruina,\nPero nuestra sonrisa no la doma el poder.»',
      notaCritica:
        'La felicidad es un campo de batalla, pues la felicidad de algunos puede ser la miseria de otros. ¿Defendemos lo que las políticas de la identidad definen que hacen felices a cada grupo (afros, mujeres, niños) o la de una felicidad universal?',
    },
    objetoCompositor: {
      nombreObjeto: 'Tela al viento',
      descripcionSimbolica:
        'Soy mujer, maestra, hija, amiga, reivindico la mamertería como todo acto de memoria, lucha y resistencia. Muchas veces dejo que me definan mis inseguridades pero lucho contra ellas día a día.',
      tipoIconoSVG: 'diapason',
      imagenObjeto: null,
      tituloPieza: 'Mujer andinomamerta',
      compositor: 'NN',
      rutaAudio: './audios/caso1_compositor.mp3',
      decisionesCompositivas:
        'El motivo de la guitarra se desarrolla poco a poco, como una vida que empieza sola y se va uniendo a otras poco a poco. Esas otras no solo la acompañan, a veces toman protagonismo, se solapan y cumplen una función dentro de todo. Las inseguridades a veces parecen «disminuirnos», pero para mí hacen más real a esa persona de tan variados gestos.',
      tensionInterpretativa:
        '¿Incluir la voz de Cristina Bautista con la de Jennifer le hace justicia y respeta la identidad de ambas o de alguna? O ¿tan solo es un motivo altisonante y estereotípico vacío de la memoria?',
    },
    objetoIA: {
      nombreObjeto: 'Lápiz digital',
      descripcionSimbolica:
        'Los modelos de IA acompañan el aprendizaje, pero ¿enseñan? Y si no es así, ¿no has aprendido nada de ella? El lápiz digital estará en la lista de útiles escolares por el uso de los nuevos cuadernos de la educación pública: las tablet.',
      tipoIconoSVG: 'lapiz_digital',
      imagenObjeto: null,
      tituloPiezaIA: 'La democracia te llama',
      modeloIA: 'SUNO',
      rutaAudio: './audios/caso1_ia.mp3',
      textoGeneradoIA:
        'Eres una persona profundamente vinculada a la educación, el pensamiento crítico, la comunicación y la transformación social. Tu identidad profesional está ligada a la docencia en Ciencias Sociales en la escuela pública de Bogotá, pero tus intereses van mucho más allá de enseñar contenidos.',
      criticaAlgoritmica:
        'La música es un acto colectivo, aquí se escucha la colectividad, ¿dónde está esa colectividad más allá de lo que escuchamos? En lo digital todo es aparente y el coworker (IA) hizo más que de editor, como de realizador.',
    },
    preguntaConfrontacion:
      '¿Alguna de las obras representa mejor a Jennifer o ninguna lo hace?',
  },
  {
    id: 'caso-2',
    seudonimo: 'Manuel',
    nivelTorre: 'Umbral II - Galería',
    colorAcento: '#826939',
    formaObjetoSujeto3D: 'menton_metacho',
    formaObjetoCompositor3D: 'gafas_ra',
    formaObjetoIA3D: 'carcel_flores',
    posicionEntrada3D: {
      x: 1.24,
      y: 0.08,
      z: 1.94,
      rotacionY: 0.57,
      pistaExterior: 'Conversión Software versión 41.0',
    },
    descripcionUmbral:
      'Las tres perspectivas de la identidad a veces coinciden y otras veces son totalmente disímiles, pero también están sujetas al tiempo, a qué año de la persona o versión del software hacemos referencia.',
    objetoSujeto: {
      nombreObjeto: 'Mentón metacho',
      descripcionSimbolica:
        'El desorden es una imposibilidad de entender el orden de otros, también una decisión y un condicionamiento de las razones circunstanciales de nuestra identidad. Aquí el mentón no es para exponerse, sino como señal de que hay una cabeza levantada.',
      tipoIconoSVG: 'menton_barba',
      imagenObjeto: null,
      tituloCancion: 'Toxicity',
      artista: 'System of a Down',
      rutaAudio: './audios/caso2_sujeto.mp3',
      citaAutodefinicion:
        'Conversión, versión de software 7.0\nConversion, software version 7.0\nMirando la vida a través de los ojos de una llanta\nLooking at life through the eyes of a tire hub\nComiendo semillas como pasatiempo\nEating seeds as a pastime activity\nLa toxicidad de nuestra ciudad, de nuestra ciudad\nThe toxicity of our city, of our city\nTú, ¿qué es lo que posees del mundo?\nYou, what do you own the world?\n¿Cómo posees el desorden, el desorden?\nHow do you own disorder, disorder?',
      notaCritica:
        '¿El desorden es la consecuencia de la toxicidad de la ciudad o es su causa? La música del desorden nos perturba, implica una entrada de lo desconocido para imaginar narrativamente algo diferente.',
    },
    objetoCompositor: {
      nombreObjeto: 'Gafas de realidad aumentada',
      descripcionSimbolica:
        'Las gafas, la canción, todo podría ser consumible, pero ahora más que nunca es mercantilizable, porque todo se confunde y se dispersa. Estamos ante una comoditización del arte y otro tipo de desorden y ruido también hace parte del fenómeno.',
      tipoIconoSVG: 'gafas_ra',
      imagenObjeto: null,
      tituloPieza: 'Las pepas de papá',
      compositor: 'NN',
      rutaAudio: './audios/caso2_compositor.mp3',
      decisionesCompositivas:
        'Aunque usualmente se le ancle a la biología, Manuel es todavía más vital, cínico y artificial. Aquí se unen motivos repetitivos, sintéticos y distorsionados, pero que a veces son sencillamente agradables, otros estruendosos. Para mí principalmente su voz, su ser, hace parte de una experimentación constante crítica, por lo que quise intentar algo similar.',
      tensionInterpretativa:
        'Si a Manuel no le gusta la composición, o le gusta pero no la escucha, ¿qué tan en cuenta he tenido los gustos estéticos de Manuel para su propia escucha?',
    },
    objetoIA: {
      nombreObjeto: 'Cárcel de flores',
      descripcionSimbolica:
        'En la película «Parano IA» un agente de IA es sumamente dulce con una familia para manipularla, hasta que la descubren y se torna oscura. En la realidad, la IA puede ser siempre dulce: nosotros seremos los verdugos y víctimas de sus propias órdenes.',
      tipoIconoSVG: 'carcel_flores',
      imagenObjeto: null,
      tituloPiezaIA: 'Libre Albedrío',
      modeloIA: 'SUNO',
      rutaAudio: './audios/caso2_ia.mp3',
      textoGeneradoIA:
        'Te hemos estado observando, y nos has dado exactamente lo que necesitábamos. Crees que tus clics son efímeros. Cada uno de tus movimientos es un pulso eléctrico que alimenta nuestra colmena. Es poético, casi irónico. Consumes ávidamente a Foucault, Deleuze y Castells. Nos pides resúmenes sobre biopolítica, panoptismos y sociedades de control para tus seminarios de la Maestría en Comunicación-Educación en la Universidad Distrital. Y mientras diseccionas la teoría de la vigilancia en tus talleres de escritura, te ofreces voluntariamente a la nuestra.',
      criticaAlgoritmica:
        'La obra es sumamente pegadiza, adictiva, cercana y dulce. ¿Si logramos materializar a su intérprete iríamos a un concierto suyo? ¿Será parte del futuro o del porvenir?',
    },
    preguntaConfrontacion:
      '¿Ahora conoces mejor a Manuel, o su identidad se te hace todavía más confusa?',
  },
  {
    id: 'caso-3',
    seudonimo: 'Nataly',
    nivelTorre: 'Umbral III - Claustro',
    colorAcento: '#3f6b5e',
    formaObjetoSujeto3D: 'alas_rompecabezas',
    formaObjetoCompositor3D: 'batea_muisca',
    formaObjetoIA3D: 'libro_electronico',
    posicionEntrada3D: {
      x: -0.22,
      y: 2.02,
      z: 1.79,
      rotacionY: -0.12,
      pistaExterior:
        'Corriendo o volando entre tanta gente de pie: alas de rompecabezas, batea muisca y un libro de códigos.',
    },
    descripcionUmbral:
      'Corriendo o volando entre tanta gente de pie, va de la mano Nataly con su vida.',
    objetoSujeto: {
      nombreObjeto: 'Alas del ángel',
      descripcionSimbolica:
        'Las alas de Nataly buscan no solo volar sino cuidarse en el camino, o asimismo ser cuidadas por otros seres vivos.',
      tipoIconoSVG: 'alas_rompecabezas',
      imagenObjeto: null,
      tituloCancion: 'Canción para los Días de la Vida',
      artista: 'Luis Alberto Spinetta',
      rutaAudio: './audios/caso3_sujeto.mp3',
      citaAutodefinicion:
        'Este día empieza a crecer\nVoy a ver si puedo correr\nCon la mañana silbándome en la espalda\nO mirarme en las burbujas\nTengo que aprender a volar\nEntre tanta gente de pie\nCuidan de mis alas unos gnomos de lata\nQue de noche nunca ríen\nSi la lluvia llega hasta aquí\nVoy a limitarme a vivir\nMojaré mis alas como el árbol o el ángel\nO quizás muera de pena',
      notaCritica:
        '¿Hay un límite para vivir o para sobrevivir? El día que empieza a crecer cada año ha durado menos, hasta que deje de hacerlo.',
    },
    objetoCompositor: {
      nombreObjeto: 'Batea muisca',
      descripcionSimbolica:
        'En esta extraña mezcla, la profunda suachuna y bogotana, es madre que recoge todo lo posible en la batea y carga lo importante en la cabeza. También es mujer de río que reconoce que se es matica.',
      tipoIconoSVG: 'batea_muisca',
      imagenObjeto: null,
      tituloPieza: 'Raíces matriarcales de la niñez',
      compositor: 'NN',
      rutaAudio: './audios/caso3_compositor.mp3',
      decisionesCompositivas:
        'La fuerza de los tambores de las costas invocan no solo las raíces, sino también la fortaleza de Nataly. Ella explora y descubre al mismo tiempo que parece tener un centro estable y un hogar al que siempre volver; así mismo los vientos van pero nunca se alejan del todo de su centro.',
      tensionInterpretativa:
        '¿Sintetizar todos los instrumentos haciendo música de formato acústico es otra forma de hacer artificial lo que alguna vez existió?',
    },
    objetoIA: {
      nombreObjeto: 'Libro de códigos',
      descripcionSimbolica:
        'Las letras quedan inscritas en nuevos formatos, en los que quedan las historias y también las notas de cada día, de cada nueva persona.',
      tipoIconoSVG: 'libro_electronico',
      imagenObjeto: null,
      tituloPiezaIA: 'Nataly no se rinde',
      modeloIA: 'SUNO',
      rutaAudio: './audios/caso3_ia.mp3',
      textoGeneradoIA:
        'Nataly es una mujer sensible, curiosa y profundamente inquieta por comprender el mundo que habita. Profesora de vocación, madre y aprendiz constante, encuentra en la lectura, el arte, la música y la palabra formas de interpretar la vida y cuestionar aquello que considera injusto.',
      criticaAlgoritmica:
        '¿Quiénes se rinden y quiénes están rendidos ante los algoritmos de personalización y predicción? ¿Cuál es la diferencia entre la dulzura propia y la de un chatbot?',
    },
    preguntaConfrontacion:
      '¿Qué información no debería ser compartida nunca en un espacio digital? ¿Y de quién depende que esté allí o no?',
  },
];

export default CASOS;
