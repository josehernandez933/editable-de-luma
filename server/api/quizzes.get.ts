export default defineEventHandler((event) => {
  const quizzesData = [
    {
      id: 1,
      title: "Quiz de Fundamentos de Vue.js",
      thumbnail: "/img/img_lecc_1.png",
      rate: 5,
      category: "Desarrollo Web"
    },
    {
      id: 2,
      title: "Quiz Avanzado de Nuxt 3",
      thumbnail: "/img/img_lecc_2.png",
      rate: 4,
      category: "Desarrollo Web"
    },
    {
      id: 3,
      title: "Quiz sobre Pinia y State Management",
      thumbnail: "/img/img_lecc_3.png",
      rate: 4,
      category: "Desarrollo Web"
    },
    {
      id: 4,
      title: "Quiz de TypeScript en Vue",
      thumbnail: "/img/img_lecc_4.png",
      rate: 5,
      category: "Desarrollo Web"
    }
  ];

  return quizzesData;
});
