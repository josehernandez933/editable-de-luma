<template>
  <div class="app-container">
    <!-- Header solo visible cuando NO estás en dashboard -->
    <HeaderNav v-if="currentView !== 'dashboard'" @show-login="showLoginModal = true" />

    <!-- Contenido dinámico según la vista -->
    <main class="main-content">
      <!-- Vista Home -->
      <div v-if="currentView === 'home'" class="home-view">
        <HeroSection />
        <FeaturesGrid />
      </div>

      <!-- Vista Registro -->
      <div v-if="currentView === 'register'" class="register-view">
        <div class="register-header">
          <div class="register-icon"></div>
          <h1 class="register-title">Registro</h1>
        </div>
        <div class="register-content">
          <RegisterForm />
          <RegisterPreview />
        </div>
      </div>

      <!-- Vista Dashboard (después de registro) -->
      <div v-if="currentView === 'dashboard'" class="dashboard-view">
        <DashboardLayout />
      </div>
    </main>

    <!-- Modal de Login -->
    <div v-if="showLoginModal" class="modal-overlay" @click="showLoginModal = false">
      <div class="modal-content" @click.stop>
        <button class="modal-close" @click="showLoginModal = false">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <h2 class="modal-title">Iniciar Sesión</h2>
        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-group">
            <label class="form-label">Email</label>
            <input 
              v-model="loginEmail"
              type="email" 
              class="form-input"
              placeholder="correo@ejemplo.com"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label">Contraseña</label>
            <input 
              v-model="loginPassword"
              type="password" 
              class="form-input"
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" class="btn-submit" :disabled="loginLoading">
            {{ loginLoading ? 'Iniciando...' : 'Iniciar Sesión' }}
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUserStore } from '../stores/profiles'
import HeaderNav from '../components/HeaderNav.vue'
import HeroSection from '../components/HeroSection.vue'
import FeaturesGrid from '../components/FeaturesGrid.vue'
import RegisterForm from '../components/RegisterForm.vue'
import RegisterPreview from '../components/RegisterPreview.vue'
import DashboardLayout from '../components/DashboardLayout.vue'

const userStore = useUserStore()

// Computed property para la vista actual desde el store
const currentView = computed(() => userStore.view)

// Estado local para el modal de login
const showLoginModal = ref(false)
const loginEmail = ref('')
const loginPassword = ref('')
const loginLoading = ref(false)

// Función para manejar el login
const handleLogin = async () => {
  loginLoading.value = true
  
  try {
    // Simulación de login - en producción aquí iría la llamada a la API
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    userStore.login({
      firstName: 'Usuario',
      lastName: 'Demo',
      email: loginEmail.value,
      phone: ''
    })
    
    showLoginModal.value = false
    loginEmail.value = ''
    loginPassword.value = ''
  } catch (error) {
    console.error('Error al iniciar sesión:', error)
  } finally {
    loginLoading.value = false
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.app-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #faf5ff 0%, #f0f9ff 100%);
}

.main-content {
  min-height: 100vh;
}

.home-view {
  padding: 2rem 4rem;
  max-width: 1400px;
  margin: 0 auto;
}

.register-view {
  padding: 2rem 4rem;
  max-width: 1400px;
  margin: 0 auto;
  animation: fadeIn 0.5s ease-out;
}

.register-header {
  background: linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%);
  border-radius: 50px;
  padding: 1.5rem 2rem;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 10px 30px rgba(124, 58, 237, 0.15);
  animation: slideDown 0.5s ease-out;
}

.register-icon {
  width: 45px;
  height: 45px;
  background: linear-gradient(135deg, #67e8f9 0%, #a78bfa 100%);
  border-radius: 50%;
  box-shadow: 0 4px 10px rgba(103, 232, 249, 0.4);
  animation: pulse 2s ease-in-out infinite;
}

.register-title {
  font-size: 2rem;
  font-weight: 700;
  color: #7c3aed;
}

.register-content {
  display: flex;
  gap: 2rem;
  animation: fadeInUp 0.6s ease-out;
}

.dashboard-view {
  animation: fadeIn 0.5s ease-out;
  padding: 0;
  margin: 0;
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease-out;
}

.modal-content {
  background: white;
  border-radius: 30px;
  padding: 3rem;
  max-width: 450px;
  width: 90%;
  position: relative;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: slideUp 0.3s ease-out;
}

.modal-close {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: none;
  border: none;
  cursor: pointer;
  color: #64748b;
  transition: all 0.3s ease;
  padding: 0.5rem;
  border-radius: 50%;
}

.modal-close:hover {
  background: #f1f5f9;
  color: #1e293b;
  transform: rotate(90deg);
}

.modal-title {
  font-size: 2rem;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  color: #7c3aed;
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.3px;
}

.form-input {
  width: 100%;
  background: linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%);
  border-radius: 50px;
  padding: 0.875rem 1.5rem;
  outline: none;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  font-size: 0.95rem;
  color: #4c1d95;
}

.form-input:focus {
  border-color: #a78bfa;
  background: white;
  box-shadow: 0 0 0 4px rgba(167, 139, 250, 0.1);
  transform: translateY(-2px);
}

.form-input::placeholder {
  color: #a78bfa;
  opacity: 0.6;
}

.btn-submit {
  width: 100%;
  padding: 1rem 2rem;
  border-radius: 50px;
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: white;
  border: none;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);
  margin-top: 1rem;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.6);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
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

/* Responsive */
@media (max-width: 768px) {
  .home-view,
  .register-view {
    padding: 1rem;
  }
  
  .register-content {
    flex-direction: column;
  }
  
  .modal-content {
    padding: 2rem;
  }
}
</style>