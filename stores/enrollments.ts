import { defineStore } from 'pinia'

interface Enrollment {
    id: number;
    userId: number;
    courseId: number;
    progress: number;
    enrolledAt: string;
    completed: boolean;
}

export const useEnrollmentsStore = defineStore('enrollments', {
  state: () => ({
    enrollments: [] as Enrollment[],
    currentEnrollment: null as Enrollment | null,
  }),
  actions: {
    async fetchEnrollments() {
      try {
        const response = await fetch('/api/enrollments');
        const data: Enrollment[] = await response.json();
        this.enrollments = data;
        if (this.enrollments.length > 0) {
          this.setCurrentEnrollment(this.enrollments[0] as Enrollment);
        }
      } catch (error) {
        console.error('Error fetching enrollments:', error);
      }
    },
    setCurrentEnrollment(enrollment: Enrollment) {
      this.currentEnrollment = enrollment;
    },
  },
})
