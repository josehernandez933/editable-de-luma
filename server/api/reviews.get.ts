export default defineEventHandler((event) => {
    const reviews = [
        {
            id: 1,
            courseId: 2,
            userId: 1,
            rating: 5,
            comment: "Excelente curso, muy claro y dinámico.",
            date: "2025-09-10"
        },
        {
            id: 2,
            courseId: 1,
            userId: 3,
            rating: 4,
            comment: "Me encantó el contenido, aunque faltaron ejemplos prácticos.",
            date: "2025-09-12"
        },
        {
            id: 3,
            courseId: 3,
            userId: 2,
            rating: 5,
            comment: "Ideal para docentes, con enfoque didáctico sólido.",
            date: "2025-09-20"
        }
    ]
    return reviews;
})