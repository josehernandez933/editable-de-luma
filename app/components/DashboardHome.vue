<template>
  <div class="dashboard-home">
    <div class="welcome-section">
      <h1 class="welcome-title">¡Bienvenido, {{ userName }}! 👋</h1>
      <p class="welcome-subtitle">Continúa tu aprendizaje donde lo dejaste</p>
    </div>

    <!-- Stats Cards -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">📚</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ coursesCount }}</h3>
          <p class="stat-label">Cursos Disponibles</p>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">🎥</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ videosCount }}</h3>
          <p class="stat-label">Videos</p>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">📝</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ quizzesCount }}</h3>
          <p class="stat-label">Quizzes</p>
        </div>
      </div>
      
      <div class="stat-card">
        <div class="stat-icon">🏆</div>
        <div class="stat-content">
          <h3 class="stat-value">{{ completedCount }}</h3>
          <p class="stat-label">Completados</p>
        </div>
      </div>
    </div>

    <!-- Recent Videos -->
    <section class="content-section">
      <h2 class="section-title">Videos Recientes</h2>
      <div class="cards-grid">
        <div v-for="video in recentVideos" :key="video.id" class="content-card" @click="handlePlayVideo(video)">
          <div class="card-thumbnail">
            <img :src="video.thumbnail" :alt="video.title" class="thumbnail-image" />
            <div class="play-overlay">
              <div class="play-icon">▶</div>
            </div>
          </div>
          <div class="card-body">
            <h3 class="card-title">{{ video.title }}</h3>
            <p class="card-meta">{{ video.instructor }} • {{ video.duration }} min</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Modal de reproducción de video -->
    <VideoPlayerModal 
      :is-open="isModalOpen" 
      :video="selectedVideo" 
      @close="closeVideoModal"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '../stores/profiles'
import { useVideosStore } from '../stores/videos'
import { useQuizzesStore } from '../stores/quizzes'
import VideoPlayerModal from './VideoPlayerModal.vue'

const userStore = useUserStore()
const videosStore = useVideosStore()
const quizzesStore = useQuizzesStore()

// Estado del modal
const isModalOpen = ref(false)
const selectedVideo = ref(null)

const userName = computed(() => {
  if (userStore.currentUser) {
    return userStore.currentUser.firstName
  }
  return 'Usuario'
})

const videosCount = computed(() => videosStore.videos.length)
const coursesCount = computed(() => videosStore.videos.length) // Ahora cursos = videos
const quizzesCount = computed(() => quizzesStore.quizzes.length)
const completedCount = ref(0)

const recentVideos = computed(() => videosStore.videos.slice(0, 3))

// Manejador para reproducir video
const handlePlayVideo = (video) => {
  selectedVideo.value = video
  isModalOpen.value = true
}

const closeVideoModal = () => {
  isModalOpen.value = false
  selectedVideo.value = null
}

onMounted(async () => {
  await videosStore.fetchVideos()
  await quizzesStore.fetchQuizzes()
})
</script>

<style scoped>
.dashboard-home {
  max-width: 1400px;
  margin: 0 auto;
}

.welcome-section {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  padding: 3rem;
  border-radius: 30px;
  color: white;
  margin-bottom: 2rem;
  box-shadow: 0 10px 40px rgba(124, 58, 237, 0.3);
}

.welcome-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin: 0 0 0.5rem 0;
}

.welcome-subtitle {
  font-size: 1.2rem;
  opacity: 0.9;
  margin: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: white;
  padding: 2rem;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(124, 58, 237, 0.15);
}

.stat-icon {
  font-size: 3rem;
  background: linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%);
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 2.5rem;
  font-weight: 800;
  color: #7c3aed;
  margin: 0 0 0.25rem 0;
}

.stat-label {
  font-size: 1rem;
  color: #64748b;
  margin: 0;
}

.content-section {
  margin-bottom: 3rem;
}

.section-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 1.5rem 0;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.content-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
}

.content-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(124, 58, 237, 0.15);
}

.card-thumbnail {
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: #000;
}

.thumbnail-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.content-card:hover .thumbnail-image {
  transform: scale(1.05);
}

.play-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.content-card:hover .play-overlay {
  background: rgba(0, 0, 0, 0.5);
}

.play-icon {
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #7c3aed;
  transition: all 0.3s ease;
  z-index: 2;
}

.content-card:hover .play-icon {
  transform: scale(1.1);
  background: white;
}

.card-body {
  padding: 1.5rem;
}

.card-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
}

.card-meta {
  font-size: 0.9rem;
  color: #64748b;
  margin: 0;
}

.course-rating {
  font-size: 0.9rem;
  color: #64748b;
}
</style>
