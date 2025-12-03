import { defineStore } from 'pinia'

interface Quiz {
  id: number;
  title: string;
  thumbnail: string;
  rate: number;
  category: string;
  educaplayUrl: string;
}

export const useQuizzesStore = defineStore('quizzes', {
  state: () => ({
    quizzes: [] as Quiz[],
    currentQuiz: null as Quiz | null,
  }),
  actions: {
    async fetchQuizzes() {
      try {
        const response = await fetch('/api/quizzes');
        const data: Quiz[] = await response.json();
        this.quizzes = data;
        if (this.quizzes.length > 0) {
          this.setCurrentQuiz(this.quizzes[0] as Quiz);
        }
      } catch (error) {
        console.error('Error fetching quizzes:', error);
      }
    },
    setCurrentQuiz(quiz: Quiz) {
      this.currentQuiz = quiz;
    },
  },
})
