<template>
  <div class="course-card" @click="handleClick">
    <div class="course-thumbnail">
      <span class="course-level-badge">{{ course.level }}</span>
      <div class="course-category">{{ course.category }}</div>
    </div>
    
    <div class="course-body">
      <h3 class="course-title">{{ course.title }}</h3>
      <p class="course-description">{{ course.description }}</p>
      
      <div class="course-stats">
        <div class="stat-item">
          <span class="stat-icon">⭐</span>
          <span class="stat-value">{{ course.rating }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon">👥</span>
          <span class="stat-value">{{ course.students }} estudiantes</span>
        </div>
      </div>
      
      <button @click.stop="handleEnroll" class="enroll-btn">
        <span>Inscribirse</span>
        <span class="btn-icon">→</span>
      </button>
    </div>
  </div>
</template>

<script setup>
// Props del padre
const props = defineProps({
  course: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.id && value.title && value.description
    }
  }
})

// Emits para el padre
const emit = defineEmits(['enroll-course', 'course-clicked'])

const handleClick = () => {
  emit('course-clicked', props.course.id)
}

const handleEnroll = () => {
  emit('enroll-course', props.course)
}
</script>

<style scoped>
.course-card {
  background: white;
  border-radius: 25px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 2px solid transparent;
  cursor: pointer;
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
</style>
