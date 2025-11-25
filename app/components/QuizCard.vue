<template>
  <div class="quiz-card" @click="handleClick">
    <div class="quiz-header">
      <div class="quiz-category">{{ quiz.category }}</div>
      <div class="quiz-rating">
        <span class="star">⭐</span>
        <span>{{ quiz.rate }}/5</span>
      </div>
    </div>
    
    <h3 class="quiz-title">{{ quiz.title }}</h3>
    
    <div class="quiz-footer">
      <button @click.stop="handleStart" class="start-quiz-btn">
        <span>Iniciar Quiz</span>
        <span class="arrow">→</span>
      </button>
    </div>
  </div>
</template>

<script setup>
// Props del padre
const props = defineProps({
  quiz: {
    type: Object,
    required: true,
    validator: (value) => {
      return value.id && value.title && value.category
    }
  }
})

// Emits para el padre
const emit = defineEmits(['start-quiz', 'quiz-clicked'])

const handleClick = () => {
  emit('quiz-clicked', props.quiz.id)
}

const handleStart = () => {
  emit('start-quiz', props.quiz)
}
</script>

<style scoped>
.quiz-card {
  background: white;
  padding: 2rem;
  border-radius: 25px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 2px solid transparent;
  cursor: pointer;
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
</style>
