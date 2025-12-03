export default defineEventHandler((event) => {
  const quizzesData = [
    {
      id: 1,
      videoId: 1,
      title: "Quiz: Introducción a la Programación con Python",
      thumbnail: "https://i.ytimg.com/vi/rfscVS0vtbw/maxresdefault.jpg",
      rate: 5,
      category: "Programación",
      educaplayUrl: "https://es.educaplay.com/recursos-educativos/6207822-lenguaje_programacion_python.html"
    },
    {
      id: 2,
      videoId: 2,
      title: "Quiz: Fundamentos de Diseño Gráfico",
      thumbnail: "https://i.ytimg.com/vi/YqQx75OPRa0/maxresdefault.jpg",
      rate: 4,
      category: "Diseño",
      educaplayUrl: "https://es.educaplay.com/recursos-educativos/8675841-repaso_de_conceptos.html"
    },
    {
      id: 3,
      videoId: 3,
      title: "Quiz: JavaScript para Principiantes",
      thumbnail: "https://i.ytimg.com/vi/PkZNo7MFNFg/maxresdefault.jpg",
      rate: 5,
      category: "Programación",
      educaplayUrl: "https://es.educaplay.com/recursos-educativos/26231318-ranitas_javascript.html"
    },
    {
      id: 4,
      videoId: 5,
      title: "Quiz: Diseño Web Responsive",
      thumbnail: "https://i.ytimg.com/vi/srvUrASNj0s/maxresdefault.jpg",
      rate: 5,
      category: "Diseño",
      educaplayUrl: "https://es.educaplay.com/recursos-educativos/4980292-diseno_web_responsive.html"
    }
  ];

  return quizzesData;
});
