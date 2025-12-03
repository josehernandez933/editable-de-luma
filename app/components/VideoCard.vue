<template>
  <div class="video-card" @click="handleClick">
    <div class="video-thumbnail">
      <img :src="video.thumbnail" :alt="video.title" class="thumbnail-image" />
      <div class="play-overlay">
        <div class="play-button">▶</div>
      </div>
      <span class="video-duration">{{ video.duration }} min</span>
    </div>
    
    <div class="video-body">
      <h3 class="video-title">{{ video.title }}</h3>
      <p class="video-instructor">👨‍🏫 {{ video.instructor }}</p>
      
      <div class="video-footer">
        <span class="video-category">{{ video.category }}</span>
        <button @click.stop="handleWatch" class="watch-btn">
          Ver ahora
        </button>
      </div>
      
      <div class="video-rating">
        <span v-for="star in 5" :key="star" class="star">
          {{ star <= video.rate ? '⭐' : '☆' }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
// Props recibidos del componente padre
const props = defineProps({
  video: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.id && value.title && value.instructor
    }
  }
})

// Emits para comunicarse con el padre
const emit = defineEmits(['play-video', 'video-clicked'])

const handleClick = () => {
  // Emitir evento cuando se hace clic en la tarjeta
  emit('video-clicked', props.video.id)
}

const handleWatch = () => {
  // Emitir evento cuando se hace clic en "Ver ahora"
  emit('play-video', props.video)
}
</script>

<style scoped>
.video-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
}

.video-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(124, 58, 237, 0.2);
}

.video-thumbnail {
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

.video-card:hover .thumbnail-image {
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

.video-card:hover .play-overlay {
  background: rgba(0, 0, 0, 0.5);
}

.play-button {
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

.video-card:hover .play-button {
  transform: scale(1.1);
  background: white;
}

.video-duration {
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.video-body {
  padding: 1.5rem;
}

.video-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
}

.video-instructor {
  font-size: 0.9rem;
  color: #64748b;
  margin: 0 0 1rem 0;
}

.video-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.video-category {
  background: linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%);
  color: #7c3aed;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.watch-btn {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: white;
  border: none;
  padding: 0.5rem 1.25rem;
  border-radius: 20px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.watch-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);
}

.video-rating {
  display: flex;
  gap: 0.25rem;
}

.star {
  font-size: 1rem;
}
</style>