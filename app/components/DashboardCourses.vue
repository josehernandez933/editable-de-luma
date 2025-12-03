<template>
  <div class="courses-section">
    <div class="section-header">
      <h1 class="page-title">Videos Educativos</h1>
      <p class="page-subtitle">Explora nuestro catálogo completo de videos</p>
    </div>

    <!-- Filtros con v-model -->
    <div class="filter-bar">
      <input 
        v-model="searchQuery" 
        type="text" 
        placeholder="Buscar cursos..."
        class="search-input"
      />
      <select v-model="selectedCategory" class="category-select">
        <option value="">Todas las categorías</option>
        <option value="Programación">Programación</option>
        <option value="Diseño">Diseño</option>
        <option value="Ciencias">Ciencias</option>
      </select>
    </div>

    <div v-if="loading" class="loading-state">
      <div class="spinner-large"></div>
      <p>Cargando cursos...</p>
    </div>

    <div v-else class="courses-grid">
      <!-- Usando VideoCard con props y @emit -->
      <VideoCard 
        v-for="video in filteredVideos" 
        :key="video.id"
        :video="video"
        @play-video="handleVideoSelect"
        @video-clicked="handleVideoSelect"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useVideosStore } from '../stores/videos'
import VideoCard from './VideoCard.vue'

const videosStore = useVideosStore()
const loading = ref(true)

const emit = defineEmits(['navigate-to-video'])

// v-model para filtros
const searchQuery = ref('')
const selectedCategory = ref('')

const videos = computed(() => videosStore.videos)

// Computed para filtrar cursos
// Computed para filtrar videos
const filteredVideos = computed(() => {
  let result = videos.value

  if (searchQuery.value) {
    result = result.filter(v => 
      v.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      v.instructor.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  if (selectedCategory.value) {
    result = result.filter(v => v.category === selectedCategory.value)
  }

  return result
})

// Manejadores de eventos
const handleVideoSelect = (video) => {
  // Si recibimos solo el ID (desde click en tarjeta), buscamos el objeto completo
  let videoObj = video
  if (typeof video === 'number') {
    videoObj = videos.value.find(v => v.id === video)
  }
  
  console.log('Navegando a video:', videoObj)
  emit('navigate-to-video', videoObj)
}

onMounted(async () => {
  loading.value = true
  await videosStore.fetchVideos()
  loading.value = false
})
</script>

<style scoped>
.courses-section {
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

.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: 2rem;
}

.course-card {
  background: white;
  border-radius: 25px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.course-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(124, 58, 237, 0.2);
  border-color: #7c3aed;
}

.course-thumbnail {
  height: 200px;
  background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.course-level-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.95);
  color: #7c3aed;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 700;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.course-category {
  background: rgba(255, 255, 255, 0.95);
  color: #3b82f6;
  padding: 0.75rem 1.5rem;
  border-radius: 25px;
  font-size: 1.1rem;
  font-weight: 700;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.course-body {
  padding: 2rem;
}

.course-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 1rem 0;
  line-height: 1.3;
}

.course-description {
  font-size: 0.95rem;
  color: #64748b;
  line-height: 1.6;
  margin: 0 0 1.5rem 0;
}

.course-stats {
  display: flex;
  gap: 2rem;
  margin-bottom: 1.5rem;
  padding: 1rem 0;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
  color: #64748b;
  font-weight: 600;
}

.stat-icon {
  font-size: 1.2rem;
}

.enroll-btn {
  width: 100%;
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1.05rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.3);
}

.enroll-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4);
}

.btn-icon {
  font-size: 1.3rem;
  transition: transform 0.3s ease;
}

.enroll-btn:hover .btn-icon {
  transform: translateX(5px);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
