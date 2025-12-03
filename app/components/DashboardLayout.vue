<template>
  <div class="dashboard-container">
    <!-- Sidebar Navigation -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo-icon"></div>
        <h2 class="logo-text">Luma</h2>
      </div>
      
      <nav class="nav-menu">
        <button 
          v-for="item in menuItems" 
          :key="item.id"
          @click="currentSection = item.id"
          :class="['nav-item', { active: currentSection === item.id }]"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-label">{{ item.label }}</span>
        </button>
      </nav>

      <div class="sidebar-footer">
        <button @click="handleLogout" class="logout-btn">
          <span class="nav-icon">🚪</span>
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="main-content">
      <!-- Dashboard Home -->
      <div v-if="currentSection === 'home'" class="section-content">
        <DashboardHome />
      </div>

      <!-- Videos Section -->
      <div v-if="currentSection === 'videos'" class="section-content">
        <DashboardVideos 
          :video-to-play="videoToPlay"
          @clear-video-to-play="videoToPlay = null"
        />
      </div>

      <!-- Quizzes Section -->
      <div v-if="currentSection === 'quizzes'" class="section-content">
        <DashboardQuizzes />
      </div>

      <!-- Courses Section (Ahora actúa como catálogo alternativo) -->
      <div v-if="currentSection === 'courses'" class="section-content">
        <DashboardCourses @navigate-to-video="handleNavigateToVideo" />
      </div>

      <!-- Profile Section -->
      <div v-if="currentSection === 'profile'" class="section-content">
        <DashboardProfile />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../stores/profiles'
import DashboardHome from './DashboardHome.vue'
import DashboardVideos from './DashboardVideos.vue'
import DashboardQuizzes from './DashboardQuizzes.vue'
import DashboardCourses from './DashboardCourses.vue'
import DashboardProfile from './DashboardProfile.vue'

const userStore = useUserStore()
const currentSection = ref('home')
const videoToPlay = ref(null)

const handleNavigateToVideo = (video) => {
  videoToPlay.value = video
  currentSection.value = 'videos'
}

const menuItems = [
  { id: 'home', label: 'Inicio', icon: '🏠' },
  { id: 'videos', label: 'Videos', icon: '🎥' },
  { id: 'quizzes', label: 'Quizzes', icon: '📝' },
  { id: 'courses', label: 'Cursos', icon: '📚' },
  { id: 'profile', label: 'Perfil', icon: '👤' }
]

const handleLogout = () => {
  userStore.logout()
}
</script>

<style scoped>
.dashboard-container {
  display: flex;
  min-height: 100vh;
  background: linear-gradient(135deg, #faf5ff 0%, #f0f9ff 100%);
}

.sidebar {
  width: 280px;
  background: linear-gradient(180deg, #7c3aed 0%, #a855f7 100%);
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: 4px 0 20px rgba(124, 58, 237, 0.2);
  position: sticky;
  top: 0;
  height: 100vh;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid rgba(255, 255, 255, 0.2);
}

.logo-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #67e8f9 0%, #fff 100%);
  border-radius: 50%;
  box-shadow: 0 4px 15px rgba(103, 232, 249, 0.4);
}

.logo-text {
  font-size: 1.8rem;
  font-weight: 800;
  color: white;
  margin: 0;
}

.nav-menu {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  border-radius: 15px;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: left;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateX(5px);
}

.nav-item.active {
  background: white;
  color: #7c3aed;
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
}

.nav-icon {
  font-size: 1.5rem;
}

.nav-label {
  flex: 1;
}

.sidebar-footer {
  margin-top: auto;
  padding-top: 2rem;
  border-top: 2px solid rgba(255, 255, 255, 0.2);
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: rgba(220, 38, 38, 0.2);
  border: none;
  border-radius: 15px;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
}

.logout-btn:hover {
  background: rgba(220, 38, 38, 0.3);
  transform: translateY(-2px);
}

.main-content {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
}

.section-content {
  animation: fadeIn 0.4s ease-out;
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
  .dashboard-container {
    flex-direction: column;
  }
  
  .sidebar {
    width: 100%;
    height: auto;
    position: relative;
  }
  
  .nav-menu {
    flex-direction: row;
    overflow-x: auto;
  }
}
</style>
