<template>
  <div class="profile-section">
    <div class="profile-header">
      <div class="avatar-large">
        {{ userInitials }}
      </div>
      <div class="profile-info">
        <h1 class="profile-name">{{ fullName }}</h1>
        <p class="profile-email">{{ userEmail }}</p>
      </div>
    </div>

    <div class="profile-content">
      <div class="info-card">
        <h2 class="card-title">Información Personal</h2>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">Nombre</span>
            <span class="info-value">{{ currentUser?.firstName }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Apellido</span>
            <span class="info-value">{{ currentUser?.lastName }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Email</span>
            <span class="info-value">{{ currentUser?.email }}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Teléfono</span>
            <span class="info-value">{{ currentUser?.phone || 'No especificado' }}</span>
          </div>
        </div>
      </div>

      <div class="info-card">
        <h2 class="card-title">Estadísticas de Aprendizaje</h2>
        <div class="stats-list">
          <div class="stat-row">
            <span class="stat-icon">📚</span>
            <span class="stat-text">Cursos completados</span>
            <span class="stat-badge">0</span>
          </div>
          <div class="stat-row">
            <span class="stat-icon">🎥</span>
            <span class="stat-text">Videos vistos</span>
            <span class="stat-badge">0</span>
          </div>
          <div class="stat-row">
            <span class="stat-icon">📝</span>
            <span class="stat-text">Quizzes completados</span>
            <span class="stat-badge">0</span>
          </div>
          <div class="stat-row">
            <span class="stat-icon">🏆</span>
            <span class="stat-text">Puntos acumulados</span>
            <span class="stat-badge">0</span>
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

const currentUser = computed(() => userStore.currentUser)

const fullName = computed(() => {
  if (currentUser.value) {
    return `${currentUser.value.firstName} ${currentUser.value.lastName}`
  }
  return 'Usuario'
})

const userEmail = computed(() => currentUser.value?.email || '')

const userInitials = computed(() => {
  if (currentUser.value) {
    const first = currentUser.value.firstName.charAt(0)
    const last = currentUser.value.lastName.charAt(0)
    return `${first}${last}`.toUpperCase()
  }
  return 'U'
})
</script>

<style scoped>
.profile-section {
  max-width: 1000px;
  margin: 0 auto;
}

.profile-header {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  padding: 3rem;
  border-radius: 30px;
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 10px 40px rgba(124, 58, 237, 0.3);
}

.avatar-large {
  width: 120px;
  height: 120px;
  background: white;
  color: #7c3aed;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-weight: 800;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.profile-info {
  flex: 1;
  color: white;
}

.profile-name {
  font-size: 2.5rem;
  font-weight: 800;
  margin: 0 0 0.5rem 0;
}

.profile-email {
  font-size: 1.1rem;
  opacity: 0.9;
  margin: 0;
}

.profile-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.info-card {
  background: white;
  padding: 2.5rem;
  border-radius: 25px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 2rem 0;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.info-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #7c3aed;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.info-value {
  font-size: 1.1rem;
  font-weight: 600;
  color: #1e293b;
}

.stats-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.stat-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-radius: 15px;
  transition: all 0.3s ease;
}

.stat-row:hover {
  transform: translateX(5px);
  background: linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%);
}

.stat-icon {
  font-size: 2rem;
}

.stat-text {
  flex: 1;
  font-size: 1.05rem;
  font-weight: 600;
  color: #1e293b;
}

.stat-badge {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: white;
  padding: 0.5rem 1.25rem;
  border-radius: 20px;
  font-weight: 700;
  font-size: 1.1rem;
  min-width: 60px;
  text-align: center;
}
</style>
