<template>
  <div class="dashboard-container">
    <!-- Loading State -->
    <div v-if="userStore.loading" class="loading-state">
      <div class="spinner"></div>
      <p>Cargando cursos...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="userStore.error" class="error-state">
      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <h3>Error al cargar los cursos</h3>
      <p>{{ userStore.error }}</p>
      <button @click="loadVideos" class="retry-btn">Reintentar</button>
    </div>

    <!-- Main Content -->
    <template v-else>
      <!-- Welcome Section -->
      <div class="welcome-section">
        <div class="welcome-content">
          <h1 class="welcome-title">
            ¡Bienvenido, <span class="highlight">{{ userName }}</span>! 👋
          </h1>
          <p class="welcome-subtitle">
            Continúa tu aprendizaje o descubre nuevos cursos
          </p>
        </div>
        <div class="stats-row">
          <div class="stat-box">
            <div class="stat-icon">📚</div>
            <div>
              <div class="stat-value">{{ totalVideos }}</div>
              <div class="stat-label">Cursos Disponibles</div>
            </div>
          </div>
          <div class="stat-box">
            <div class="stat-icon">❤️</div>
            <div>
              <div class="stat-value">{{ favoriteCount }}</div>
              <div class="stat-label">Favoritos</div>
            </div>
          </div>
          <div class="stat-box">
            <div class="stat-icon">🎯</div>
            <div>
              <div class="stat-value">0%</div>
              <div class="stat-label">Progreso</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Filter Section -->
      <div class="filter-section">
        <div class="filter-tabs">
          <button 
            v-for="category in categories" 
            :key="category"
            @click="selectedCategory = category"
            :class="['filter-tab', { active: selectedCategory === category }]"
          >
            {{ category }}
          </button>
        </div>
        <div class="search-box">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Buscar cursos..."
            class="search-input"
          />
        </div>
      </div>

      <!-- Videos Grid -->
      <div class="videos-grid">
        <VideoCard 
          v-for="video in filteredVideos" 
          :key="video.id"
          :video="video"
          @play-video="handlePlayVideo"
        />
      </div>

      <!-- Empty State -->
      <div v-if="filteredVideos.length === 0" class="empty-state">
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="1">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
        <h3>No se encontraron cursos</h3>
        <p>Intenta con otra búsqueda o categoría</p>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '../stores/user'
import VideoCard from './VideoCard.vue'

const userStore = useUserStore()

const selectedCategory = ref('Todos')
const searchQuery = ref('')

const categories = ['Todos', 'Frontend', 'Backend', 'Framework', 'Design', 'Educativo']

const userName = computed(() => {
  if (userStore.currentUser) {
    return userStore.currentUser.firstName
  }
  return 'Usuario'
})

const totalVideos = computed(() => userStore.getAllVideos.length)
const favoriteCount = computed(() => userStore.getFavoriteVideos.length)

const filteredVideos = computed(() => {
  let videos = userStore.getAllVideos

  // Filtrar por categoría
  if (selectedCategory.value !== 'Todos') {
    videos = videos.filter(v => v.category === selectedCategory.value)
  }

  // Filtrar por búsqueda
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    videos = videos.filter(v => 
      v.title.toLowerCase().includes(query) ||
      v.instructor.toLowerCase().includes(query)
    )
  }

  return videos
})

const handlePlayVideo = (videoId) => {
  console.log('Playing video:', videoId)
  alert(`Reproduciendo video ID: ${videoId}`)
}

// Cargar videos al montar el componente
const loadVideos = async () => {
  try {
    await userStore.fetchVideos()
  } catch (error) {
    console.error('Error en loadVideos:', error)
  }
}

onMounted(() => {
  loadVideos()
  
  // Establecer usuario de ejemplo si no existe
  if (!userStore.currentUser) {
    userStore.setCurrentUser({
      id: '1',
      firstName: 'Usuario',
      email: 'usuario@example.com'
    })
  }
})
</script>

<style scoped>
.dashboard-container {
  padding: 2rem;
  animation: fadeIn 0.6s ease-out;
}

/* Loading State */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: #64748b;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #f3f4f6;
  border-top: 4px solid #7c3aed;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Error State */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  text-align: center;
  color: #64748b;
}

.error-state h3 {
  font-size: 1.5rem;
  color: #ef4444;
  margin: 1rem 0 0.5rem;
}

.error-state p {
  margin-bottom: 1.5rem;
}

.retry-btn {
  padding: 0.75rem 2rem;
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: white;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);
}

.retry-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.5);
}

.welcome-section {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  border-radius: 30px;
  padding: 2.5rem;
  margin-bottom: 2rem;
  color: white;
  box-shadow: 0 10px 30px rgba(124, 58, 237, 0.3);
}

.welcome-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.highlight {
  color: #fbbf24;
}

.welcome-subtitle {
  font-size: 1.1rem;
  opacity: 0.9;
  margin-bottom: 2rem;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.stat-box {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s ease;
}

.stat-box:hover {
  background: rgba(255, 255, 255, 0.25);
  transform: translateY(-5px);
}

.stat-icon {
  font-size: 2.5rem;
}

.stat-value {
  font-size: 1.8rem;
  font-weight: 700;
}

.stat-label {
  font-size: 0.85rem;
  opacity: 0.8;
}

.filter-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  gap: 2rem;
  flex-wrap: wrap;
}

.filter-tabs {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.filter-tab {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 50px;
  background: white;
  color: #64748b;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.filter-tab:hover {
  background: #f1f5f9;
  transform: translateY(-2px);
}

.filter-tab.active {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);
}

.search-box {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: white;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  min-width: 300px;
}

.search-input {
  border: none;
  outline: none;
  flex: 1;
  font-size: 1rem;
  color: #1e293b;
}

.search-input::placeholder {
  color: #94a3b8;
}

.videos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  color: #64748b;
}

.empty-state h3 {
  font-size: 1.5rem;
  margin: 1rem 0 0.5rem;
  color: #1e293b;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .stats-row {
    grid-template-columns: 1fr;
  }
  
  .filter-section {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-box {
    min-width: 100%;
  }
  
  .videos-grid {
    grid-template-columns: 1fr;
  }
}
</style>