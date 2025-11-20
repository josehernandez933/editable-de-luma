export default defineEventHandler((event) => {
    const enrollments = [
        {
            id: 1,
            userId: 1,
            courseId: 2,
            progress: 65,
            enrolledAt: "2025-08-15",
            completed: false
        },
        {
            id: 2,
            userId: 3,
            courseId: 1,
            progress: 100,
            enrolledAt: "2025-06-05",
            completed: true
        },
        {
            id: 3,
            userId: 2,
            courseId: 3,
            progress: 45,
            enrolledAt: "2025-09-01",
            completed: false
        }
    ]
    return enrollments;
})