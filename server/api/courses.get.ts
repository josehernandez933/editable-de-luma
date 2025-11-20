export default defineEventHandler((event) => {
    const courses = [
        {
            id: 1,
            title: "Fundamentos de Diseño Digital",
            description: "Aprende los principios del diseño visual y la composición con herramientas digitales.",
            instructorId: 2,
            category: "Diseño",
            thumbnail: "img_course_design",
            level: "Principiante",
            rating: 4.7,
            students: 150
        },
        {
            id: 2,
            title: "JavaScript desde Cero",
            description: "Domina los conceptos fundamentales de programación con JS y crea tus primeros proyectos web.",
            instructorId: 3,
            category: "Programación",
            thumbnail: "img_course_js",
            level: "Intermedio",
            rating: 4.8,
            students: 280
        },
        {
            id: 3,
            title: "Evaluación en Ciencias Naturales",
            description: "Explora estrategias didácticas para la enseñanza y evaluación de las ciencias naturales.",
            instructorId: 1,
            category: "Educación",
            thumbnail: "img_course_science",
            level: "Avanzado",
            rating: 4.6,
            students: 90
        }
    ]
    return courses;
})