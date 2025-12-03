export default defineEventHandler((event) => {
    const videos = [
        {
            id: 1,
            title: "Introducción a la Programación con Python",
            thumbnail: "https://i.ytimg.com/vi/_6N18g3ewnw/maxresdefault.jpg",
            youtubeId: "_6N18g3ewnw",
            youtubeUrl: "https://www.youtube.com/watch?v=_6N18g3ewnw",
            rate: 5,
            duration: 134,
            instructor: "freeCodeCamp",
            category: "Programación"
        },
        {
            id: 2,
            title: "Fundamentos de Diseño Gráfico",
            thumbnail: "https://i.ytimg.com/vi/7N2v0bpNFKA/maxresdefault.jpg",
            youtubeId: "7N2v0bpNFKA",
            youtubeUrl: "https://www.youtube.com/watch?v=7N2v0bpNFKA",
            rate: 4,
            duration: 45,
            instructor: "Curso de Diseño",
            category: "Diseño"
        },
        {
            id: 3,
            title: "JavaScript para Principiantes",
            thumbnail: "https://i.ytimg.com/vi/_L7IxAwEgrY/maxresdefault.jpg",
            youtubeId: "_L7IxAwEgrY",
            youtubeUrl: "https://www.youtube.com/watch?v=_L7IxAwEgrY",
            rate: 5,
            duration: 195,
            instructor: "freeCodeCamp",
            category: "Programación"
        },

        {
            id: 5,
            title: "Diseño Web Responsive",
            thumbnail: "https://i.ytimg.com/vi/oB8o2jfUcZ8/maxresdefault.jpg",
            youtubeId: "oB8o2jfUcZ8",
            youtubeUrl: "https://www.youtube.com/watch?v=oB8o2jfUcZ8",
            rate: 5,
            duration: 240,
            instructor: "freeCodeCamp",
            category: "Diseño"
        },

    ]
    return videos;
})