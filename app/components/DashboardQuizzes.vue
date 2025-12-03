<template>
  <div class="quizzes-section">
    <div class="section-header">
      <h1 class="page-title">Quizzes Disponibles</h1>
      <p class="page-subtitle">Pon a prueba tus conocimientos</p>
    </div>

    <!-- Filtro con v-model -->
    <div class="filter-bar">
      <input 
        v-model="searchQuery" 
        type="text" 
        placeholder="Buscar quizzes..."
        class="search-input"
      />
    </div>

    <div v-if="loading" class="loading-state">
      <div class="spinner-large"></div>
      <p>Cargando quizzes...</p>
    </div>

    <div v-else class="quizzes-grid">
      <!-- Usando QuizCard con props y @emit -->
      <QuizCard 
        v-for="quiz in filteredQuizzes" 
        :key="quiz.id"
        :quiz="quiz"
        @start-quiz="handleStartQuiz"
        @quiz-clicked="handleQuizClick"
      />
    </div>

    <!-- Modal para mostrar el quiz -->
    <QuizModal 
      :is-open="isModalOpen" 
      :quiz="selectedQuiz"
      @close="closeModal"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useQuizzesStore } from '../stores/quizzes'
import QuizCard from './QuizCard.vue'
import QuizModal from './QuizModal.vue'

const quizzesStore = useQuizzesStore()
const loading = ref(true)

// v-model para búsqueda
const searchQuery = ref('')

// Estado del modal
const isModalOpen = ref(false)
const selectedQuiz = ref(null)

const quizzes = computed(() => quizzesStore.quizzes)

// Computed para filtrar quizzes
const filteredQuizzes = computed(() => {
  if (!searchQuery.value) return quizzes.value
  
  return quizzes.value.filter(q => 
    q.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    q.category.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

// Manejadores de eventos emitidos por QuizCard
const handleStartQuiz = (quiz) => {
  console.log('Iniciando quiz:', quiz)
  selectedQuiz.value = quiz
  isModalOpen.value = true
}

const handleQuizClick = (quizId) => {
  console.log('Quiz clickeado:', quizId)
}

const closeModal = () => {
  isModalOpen.value = false
  selectedQuiz.value = null
}

onMounted(async () => {
  loading.value = true
  await quizzesStore.fetchQuizzes()
  loading.value = false
})
</script>

<style scoped>
.quizzes-section {
  max-width: 1400px;
  margin: 0 auto;
}

.section-header {
  margin-bottom: 2rem;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
}

.page-subtitle {
  font-size: 1.1rem;
  color: #64748b;
  margin: 0;
}

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem;
  color: #7c3aed;
}

.spinner-large {
  width: 50px;
  height: 50px;
  border: 4px solid #e9d5ff;
  border-top-color: #7c3aed;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 1rem;
}

.quizzes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.quiz-card {
  background: white;
  padding: 2rem;
  border-radius: 25px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.quiz-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(124, 58, 237, 0.2);
  border-color: #7c3aed;
}

.quiz-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.quiz-category {
  background: linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%);
  color: #7c3aed;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.quiz-rating {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-weight: 600;
  color: #f59e0b;
}

.star {
  font-size: 1.2rem;
}

.quiz-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 1.5rem 0;
  line-height: 1.4;
}

.quiz-footer {
  display: flex;
  justify-content: flex-end;
}

.start-quiz-btn {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: white;
  border: none;
  padding: 0.875rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3);
}

.start-quiz-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4);
}

.arrow {
  font-size: 1.2rem;
  transition: transform 0.3s ease;
}

.start-quiz-btn:hover .arrow {
  transform: translateX(5px);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
