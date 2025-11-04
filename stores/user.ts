//cambiar a ts//
import { defineStore } from 'pinia'

// Videos/Cursos disponibles
//esta info para el server
interface Video {
    id: number;
    title: string;
    thumbnail: string;
    path: string;
    rate: number;
    duration: number;
    instructor: string;
    category: string;
  }

interface Quiz {
  id: number;
  title: string;
  thumbnail: string;
  rate: number;
  category: string;
}

export const useUserStore = defineStore('user', {
  state: () => ({
    // Estado del usuario
    videos: [] as Video[],
    currentVideo: null as Video | null,
    quizes: [] as Quiz[],
    currentQuiz: null as Quiz | null,
  }),  
})
