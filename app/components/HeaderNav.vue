<template>
  <header class="header-nav">
    <div class="header-content">
      <div class="logo-section" @click="goHome">
        <div class="logo-icon"></div>
        <span class="logo-text">Luma</span>
      </div>
      
      <div v-if="!isAuthenticated" class="nav-buttons">
        <button class="btn-login" @click="$emit('show-login')">
          Iniciar Sesión
        </button>
        <button class="btn-register" @click="goToRegister">
          Registrarse
        </button>
      </div>
      
      <div v-else class="user-menu">
        <div class="user-info">
          <div class="user-avatar">{{ userInitials }}</div>
          <span class="user-name">{{ userName }}</span>
        </div>
        <button class="btn-logout" @click="handleLogout">
          Cerrar Sesión
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '../stores/profiles'

const userStore = useUserStore()

const isAuthenticated = computed(() => userStore.isAuthenticated)
const userName = computed(() => {
  if (userStore.currentUser) {
    return `${userStore.currentUser.firstName} ${userStore.currentUser.lastName}`
  }
  return ''
})

const userInitials = computed(() => {
  if (userStore.currentUser) {
    const first = userStore.currentUser.firstName.charAt(0)
    const last = userStore.currentUser.lastName.charAt(0)
    return `${first}${last}`.toUpperCase()
  }
  return 'U'
})

defineEmits(['show-login'])

const goHome = () => {
  userStore.setView('home')
}

const goToRegister = () => {
  userStore.setView('register')
}

const handleLogout = () => {
  userStore.logout()
}
</script>

<style scoped>
.header-nav {
  padding: 2rem;
  animation: slideDown 0.6s ease-out;
}

.header-content {
  background: linear-gradient(135deg, rgba(233, 213, 255, 0.8) 0%, rgba(221, 214, 254, 0.8) 100%);
  backdrop-filter: blur(10px);
  border-radius: 50px;
  padding: 1.5rem 2.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 10px 30px rgba(124, 58, 237, 0.15);
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 1rem;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.logo-section:hover {
  transform: scale(1.05);
}

.logo-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #67e8f9 0%, #a78bfa 100%);
  border-radius: 50%;
  box-shadow: 0 4px 15px rgba(103, 232, 249, 0.4);
  animation: pulse 2s ease-in-out infinite;
}

.logo-text {
  font-size: 1.8rem;
  font-weight: 800;
  background: linear-gradient(135deg, #7c3aed 0%, #0c4a6e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-buttons, .user-menu {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.btn-login, .btn-logout {
  color: #7c3aed;
  font-weight: 600;
  padding: 0.75rem 2rem;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 50px;
}

.btn-login:hover, .btn-logout:hover {
  background: rgba(124, 58, 237, 0.1);
}

.btn-register {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: white;
  padding: 0.75rem 2rem;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);
}

.btn-register:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.6);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-avatar {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 0.9rem;
}

.user-name {
  color: #7c3aed;
  font-weight: 600;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}
</style>