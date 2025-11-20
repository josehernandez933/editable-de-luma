export default defineEventHandler((event) => {
    const profiles = [
        {
            id: 1,
            name: "María Gómez",
            avatar: "img_user_1",
            bio: "Apasionada por el aprendizaje digital y la tecnología.",
            path: "./img/lecc_1.mp4",
            type: "usuario",
            joinedAt: "2023-08-12",
            interests: ["Educación", "Tecnología", "Crecimiento personal"]
        },
        {
            id: 2,
            name: "Luis Torres",
            avatar: "img_user_2",
            bio: "Diseñador gráfico con enfoque en experiencia de usuario.",
            path: "./img/lecc_2.mp4",
            type: "instructor",
            joinedAt: "2022-11-05",
            interests: ["Diseño UX", "Arte digital", "Tipografía"]
        },
        {
            id: 3,
            name: "Sofía Martínez",
            avatar: "img_user_3",
            bio: "Curiosa del mundo del código y amante del café.",
            path: "./img/lecc_3.mp4",
            type: "usuario",
            joinedAt: "2024-01-22",
            interests: ["Programación", "Ciencia", "Viajes"]
        }
    ]
    return profiles;
}) 