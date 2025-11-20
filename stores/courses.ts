import { defineStore } from 'pinia'

interface Course {
    id: number;
    title: string;
    description: string;
    instructorId: number;
    category: string;
    thumbnail: string;
    level: string;
    rating: number;
    students: number;
}

export const useCoursesStore = defineStore('courses', {
  state: () => ({
    courses: [] as Course[],
    currentCourse: null as Course | null,
  }),
  actions: {
    async fetchCourses() {
      try {
        const response = await fetch('/api/courses');
        const data: Course[] = await response.json();
        this.courses = data;
        if (this.courses.length > 0) {
          this.setCurrentCourse(this.courses[0] as Course);
        }
      } catch (error) {
        console.error('Error fetching courses:', error);
      }
    },
    setCurrentCourse(course: Course) {
      this.currentCourse = course;
    },
  },
})
