<template>
  <div class="preview-section">
    <div class="preview-card">
      <div class="preview-content">
        <div class="profile-illustration">
          <svg width="150" height="150" viewBox="0 0 150 150" class="mb-4">
            <circle cx="75" cy="75" r="70" fill="#94a3b8" opacity="0.2"/>
            <circle cx="75" cy="55" r="25" :fill="avatarColor"/>
            <path d="M30 115 Q75 85 120 115 L120 130 L30 130 Z" :fill="avatarColor"/>
          </svg>
        </div>
        
        <div class="preview-info">
          <h3 class="preview-title">Vista Previa del Perfil</h3>
          <div v-if="hasData" class="data-preview">
            <p class="preview-name">{{ fullName }}</p>
            <p class="preview-email">{{ userEmail }}</p>
            <p class="preview-phone">{{ userPhone }}</p>
          </div>
          <p v-else class="preview-placeholder">
            Completa el formulario para ver tu perfil
          </p>
        </div>

        <div class="preview-stats">
          <div class="stat-item">
            <div class="stat-icon">📚</div>
            <div class="stat-text">
              <span class="stat-number">0</span>
              <span class="stat-label">Cursos</span>
            </div>
          </div>
          <div class="stat-item">
            <div class="stat-icon">🏆</div>
            <div class="stat-text">
              <span class="stat-number">0</span>
              <span class="stat-label">Logros</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '../stores/profiles'

const userStore = useUserStore()

const hasData = computed(() => {
  const data = userStore.registrationData
  return data.firstName || data.lastName || data.email || data.phone
})

const fullName = computed(() => {
  const data = userStore.registrationData
  if (data.firstName || data.lastName) {
    return `${data.firstName} ${data.lastName}`.trim() || 'Tu Nombre'
  }
  return 'Tu Nombre'
})

const userEmail = computed(() => {
  return userStore.registrationData.email || 'correo@ejemplo.com'
})

const userPhone = computed(() => {
  return userStore.registrationData.phone || '+57 300 000 0000'
})

const avatarColor = computed(() => {
  const colors = ['#64748b', '#3b82f6', '#8b5cf6', '#10b981', '#f59e0b']
  const index = fullName.value.length % colors.length
  return colors[index]
})
</script>

<style scoped>
.preview-section {
  flex: 1;
  background: linear-gradient(135deg, #a7f3d0 0%, #67e8f9 100%);
  border-radius: 30px;
  padding: 2rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.preview-card {
  background: linear-gradient(135deg, #64748b 0%, #475569 100%);
  border-radius: 30px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.2);
  padding: 2rem;
}

.preview-content {
  text-align: center;
  color: white;
  width: 100%;
}

.profile-illustration {
  margin-bottom: 1.5rem;
  animation: fadeIn 0.6s ease-out;
}

.preview-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: #e2e8f0;
}

.data-preview {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  animation: slideUp 0.5s ease-out;
}

.preview-name {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: white;
}

.preview-email, .preview-phone {
  font-size: 0.9rem;
  color: #cbd5e1;
  margin: 0.25rem 0;
}

.preview-placeholder {
  color: #cbd5e1;
  font-size: 0.95rem;
  font-style: italic;
  margin: 2rem 0;
}

.preview-stats {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 2rem;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 1rem 1.5rem;
  border-radius: 15px;
}

.stat-icon {
  font-size: 2rem;
}

.stat-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.stat-number {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
}

.stat-label {
  font-size: 0.75rem;
  color: #cbd5e1;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slideUp {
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