<template>
  <div class="video-card" @click="$emit('play-video', video.id)">
    <div class="video-thumbnail">
      <img :src="video.thumbnail" :alt="video.title" />
      <div class="play-overlay">
        <div class="play-button">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
      </div>
      <div class="duration-badge">{{ video.duration }}</div>
      <button 
        class="favorite-btn" 
        @click.stop="toggleFavorite"
        :class="{ active: isFavorite }"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" :fill="isFavorite ? '#ef4444' : 'none'" stroke="white" stroke-width="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    </div>
    
    <div class="video-info">
      <h3 class="video-title">{{ video.title }}</h3>
      <p class="video-instructor">{{ video.instructor }}</p>
      <div class="video-meta">
        <span class="category-badge" :style="{ background: categoryColor }">
          {{ video.category }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '../stores/user'


//el hijo declara que recibirà el prop video, que es de tipo objeto y marcamos como requerido
const props = defineProps({
  video: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['play-video'])

const userStore = useUserStore()

const isFavorite = computed(() => userStore.isFavorite(props.video.id))

const categoryColor = computed(() => {
  const colors = {
    'Frontend': 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
    'Backend': 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    'Framework': 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    'Design': 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
  }
  return colors[props.video.category] || 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)'
})

const toggleFavorite = () => {
  userStore.toggleFavorite(props.video.id)
}
</script>


<style scoped>
.video-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  animation: fadeIn 0.5s ease-out;
}

.video-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
}

.video-thumbnail {
  position: relative;
  width: 100%;
  padding-top: 56.25%; /* 16:9 Aspect Ratio */
  background: linear-gradient(135deg, #e0e7ff 0%, #ddd6fe 100%);
  overflow: hidden;
}

.video-thumbnail img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.video-card:hover .video-thumbnail img {
  transform: scale(1.1);
}

.play-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.video-card:hover .play-overlay {
  opacity: 1;
}

.play-button {
  width: 70px;
  height: 70px;
  background: rgba(124, 58, 237, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.5);
}

.video-card:hover .play-button {
  transform: scale(1.1);
  background: rgba(124, 58, 237, 1);
}

.duration-badge {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
}

.favorite-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.5);
  border: none;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.favorite-btn:hover {
  background: rgba(0, 0, 0, 0.7);
  transform: scale(1.1);
}

.favorite-btn.active {
  background: rgba(239, 68, 68, 0.9);
}

.video-info {
  padding: 1.25rem;
}

.video-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.video-instructor {
  color: #64748b;
  font-size: 0.9rem;
  margin-bottom: 0.75rem;
}

.video-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.category-badge {
  display: inline-block;
  padding: 0.35rem 1rem;
  border-radius: 50px;
  font-size: 0.75rem;
  font-weight: 600;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.5px;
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
</style>