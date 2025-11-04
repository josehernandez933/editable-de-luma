export default defineEventHandler( (event)=>{
    const videos =[
        {
            id: 1,
            title: "Lección 1",
            thumbnail: "img_lecc_1",
            path: "./img/lecc_1.mp4",
            rate: 0,
            duration: 120,
            instructor: "Jhon Doe",
            category: "Educativo"
        },
        {
            id: 2,
            title: "Lección 2",
            thumbnail: "img_lecc_2",
            path: "./img/lecc_2.mp4",
            rate: 0,
            duration: 120,
            instructor: "Jhon Doe",
            category: "Educativo"
        },
        {
            id: 3,
            title: "Lección 3",
            thumbnail: "img_lecc_3",
            path: "./img/lecc_3.mp4",
            rate: 0,
            duration: 120,
            instructor: "Jhon Doe",
            category: "Educativo"
        }
    ]
    return videos;
})