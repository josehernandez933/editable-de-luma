<script setup>
import { useVideosStore } from '../../stores/videos'

const storeVideos = useVideosStore()
const { videos, currentVideo } = storeToRefs(storeVideos)

// (opcional) si quieres mostrar un indicador de carga
const isLoading = ref(false)

onMounted(async () => {
  try {
    isLoading.value = true
    await storeVideos.fetchVideos()
  } catch (error) {
    console.error('Error al cargar videos:', error)
  } finally {
    isLoading.value = false
    console.log('Videos cargados')
  }
})
</script>

<template>
  <div>
    <h2>Lista de videos</h2>

    <div v-if="isLoading">Cargando videos...</div>

    <ul v-else>
      <li v-for="video in videos" :key="video">
        {{ video }} - {{ video }}
      </li>
    </ul>

    <div v-if="currentVideo">
      <h3>Video actual:</h3>
      <p>{{ currentVideo }}</p>
    </div>
  </div>
</template>
