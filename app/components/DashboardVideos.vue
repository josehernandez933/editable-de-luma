<template>
  <div class="videos-section">
    <div class="section-header">
      <h1 class="page-title">Videos Educativos</h1>
      <p class="page-subtitle">Aprende con nuestros videos interactivos</p>
    </div>

    <!-- Filtro con v-model -->
    <div class="filter-bar">
      <input 
        v-model="searchQuery" 
        type="text" 
        placeholder="Buscar videos..."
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
      <p>Cargando videos...</p>
    </div>

    <div v-else class="videos-grid">
      <!-- Usando VideoCard con props y @emit -->
      <VideoCard 
        v-for="video in filteredVideos" 
        :key="video.id"
        :video="video"
        @play-video="handlePlayVideo"
        @video-clicked="handleVideoClick"
      />
    </div>

    <div v-if="!loading && filteredVideos.length === 0" class="empty-state">
      <p>No se encontraron videos</p>
    </div>

    <!-- Modal de reproducción de video -->
    <VideoPlayerModal 
      :is-open="isModalOpen" 
      :video="selectedVideo" 
      @close="closeVideoModal"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useVideosStore } from '../stores/videos'
import VideoCard from './VideoCard.vue'
import VideoPlayerModal from './VideoPlayerModal.vue'

const props = defineProps({
  videoToPlay: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['clear-video-to-play'])

const videosStore = useVideosStore()
const loading = ref(true)

// v-model para filtros
const searchQuery = ref('')
const selectedCategory = ref('')

// Estado del modal
const isModalOpen = ref(false)
const selectedVideo = ref(null)

const videos = computed(() => videosStore.videos)

// Computed para filtrar videos basado en v-model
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

// Manejadores de eventos emitidos por VideoCard
const handlePlayVideo = (video) => {
  selectedVideo.value = video
  isModalOpen.value = true
}

const handleVideoClick = (videoId) => {
  console.log('Video clickeado:', videoId)
}

const closeVideoModal = () => {
  isModalOpen.value = false
  selectedVideo.value = null
  emit('clear-video-to-play')
}

// Watch para abrir video automáticamente si viene de otra sección
watch(() => props.videoToPlay, (newVideo) => {
  if (newVideo) {
    console.log('Abriendo video automáticamente:', newVideo.title)
    selectedVideo.value = newVideo
    isModalOpen.value = true
  }
}, { immediate: true })

onMounted(async () => {
  loading.value = true
  await videosStore.fetchVideos()
  loading.value = false
})
</script>

<style scoped>
.videos-section {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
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

.filter-bar {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.search-input,
.category-select {
  padding: 0.875rem 1.5rem;
  border-radius: 50px;
  border: 2px solid #e2e8f0;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.search-input {
  flex: 1;
}

.search-input:focus,
.category-select:focus {
  outline: none;
  border-color: #7c3aed;
  box-shadow: 0 0 0 4px rgba(124, 58, 237, 0.1);
}

.category-select {
  min-width: 200px;
  cursor: pointer;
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

.videos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 2rem;
}

.empty-state {
  text-align: center;
  padding: 4rem;
  color: #64748b;
  font-size: 1.1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>