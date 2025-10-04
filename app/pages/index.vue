<template>
  <div class="min-h-screen" style="background: linear-gradient(135deg, #faf5ff 0%, #f0f9ff 100%);">
    <!-- Header -->
    <header class="header-nav">
      <div class="header-content">
        <div class="logo-section">
          <div class="logo-icon"></div>
          <span class="logo-text">Luma</span>
        </div>
        <div class="nav-buttons">
          <button class="btn-login">
            Iniciar Sesión
          </button>
          <button 
            @click="goToRegister"
            class="btn-register"
          >
            Registrarse
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-container">
      <div class="hero-card">
        <!-- Left side - Text -->
        <div class="text-section">
          <h1 class="main-title">
            <span class="title-line">Luma</span>
          </h1>
          <div class="quote-container">
            <div class="quote-icon">"</div>
            <p class="quote-text">
              definicion de que es luma
            </p>
          </div>
          <button @click="goToRegister" class="cta-button">
            Comienza Ahora
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" class="arrow-icon">
              <path d="M10 3l7 7-7 7M3 10h14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <!-- Right side - Illustration -->
        <div class="illustration-section">
          <div class="floating-card">
            <svg width="280" height="360" viewBox="0 0 280 360" fill="none" xmlns="http://www.w3.org/2000/svg">
              <!-- Graduation cap -->
              <g class="cap-group">
                <path d="M140 80 L220 110 L140 140 L60 110 Z" fill="#0c4a6e"/>
                <ellipse cx="140" cy="110" rx="80" ry="12" fill="#0c4a6e" opacity="0.2"/>
                <rect x="133" y="110" width="14" height="60" rx="7" fill="#0c4a6e"/>
                <circle cx="140" cy="175" r="8" fill="#0c4a6e"/>
              </g>
              
              <!-- Person icon -->
              <g class="person-group">
                <circle cx="140" cy="220" r="40" fill="#0c4a6e"/>
                <path d="M85 300 Q140 250 195 300 L195 330 Q140 310 85 330 Z" fill="#0c4a6e"/>
              </g>
              
              <!-- Checkmark swoosh -->
              <g class="check-group">
                <path d="M165 270 L190 295 L245 220" stroke="#0c4a6e" stroke-width="16" stroke-linecap="round" fill="none"/>
              </g>

              <!-- Decorative circles -->
              <circle cx="50" cy="100" r="15" fill="#67e8f9" opacity="0.4" class="deco-circle-1"/>
              <circle cx="240" cy="280" r="20" fill="#a78bfa" opacity="0.4" class="deco-circle-2"/>
              <circle cx="70" cy="320" r="12" fill="#fbbf24" opacity="0.4" class="deco-circle-3"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Features Section -->
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon" style="background: linear-gradient(135deg, #67e8f9 0%, #3b82f6 100%);">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h3 class="feature-title">Educación</h3>
          <p class="feature-text">Aprende con los mejores recursos</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon" style="background: linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%);">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 6v6l4 2"/>
            </svg>
          </div>
          <h3 class="feature-title">Flexibilidad</h3>
          <p class="feature-text">A tu propio ritmo</p>
        </div>

        <div class="feature-card">
          <div class="feature-icon" style="background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
          </div>
          <h3 class="feature-title">Certificación</h3>
          <p class="feature-text">Valida tus logros</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
const router = useRouter()

const goToRegister = () => {
  router.push('/registro')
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

.nav-buttons {
  display: flex;
  gap: 1rem;
}

.btn-login {
  color: #7c3aed;
  font-weight: 600;
  padding: 0.75rem 2rem;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 50px;
}

.btn-login:hover {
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

.main-container {
  padding: 2rem 4rem;
  max-width: 1400px;
  margin: 0 auto;
}

.hero-card {
  background: linear-gradient(135deg, #a7f3d0 0%, #67e8f9 100%);
  border-radius: 40px;
  padding: 4rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);
  margin-bottom: 3rem;
  animation: fadeInUp 0.8s ease-out;
  position: relative;
  overflow: hidden;
}

.hero-card::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, transparent 70%);
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.text-section {
  flex: 1;
  z-index: 1;
}

.main-title {
  font-size: 7rem;
  font-weight: 900;
  color: #0c4a6e;
  margin-bottom: 2rem;
  line-height: 1;
  animation: slideInLeft 0.8s ease-out;
  text-shadow: 0 4px 10px rgba(12, 74, 110, 0.2);
}

.quote-container {
  position: relative;
  margin-bottom: 2rem;
}

.quote-icon {
  font-size: 4rem;
  color: #0c4a6e;
  opacity: 0.2;
  position: absolute;
  top: -20px;
  left: -10px;
}

.quote-text {
  color: #164e63;
  font-size: 1.15rem;
  line-height: 1.8;
  padding-left: 2rem;
  font-weight: 500;
}

.cta-button {
  background: linear-gradient(135deg, #0c4a6e 0%, #0369a1 100%);
  color: white;
  padding: 1rem 2.5rem;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(12, 74, 110, 0.4);
}

.cta-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 25px rgba(12, 74, 110, 0.5);
}

.arrow-icon {
  transition: transform 0.3s ease;
}

.cta-button:hover .arrow-icon {
  transform: translateX(5px);
}

.illustration-section {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}

.floating-card {
  animation: float 3s ease-in-out infinite;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: 3rem;
}

.feature-card {
  background: white;
  padding: 2rem;
  border-radius: 25px;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  animation: fadeIn 0.8s ease-out;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  width: 70px;
  height: 70px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.feature-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
}

.feature-text {
  color: #64748b;
  font-size: 1rem;
}

/* Animations */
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

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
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

.cap-group {
  animation: float 4s ease-in-out infinite;
}

.person-group {
  animation: float 4.5s ease-in-out infinite;
}

.check-group {
  animation: float 3.5s ease-in-out infinite;
}

.deco-circle-1 {
  animation: float 3s ease-in-out infinite;
}

.deco-circle-2 {
  animation: float 4s ease-in-out infinite 0.5s;
}

.deco-circle-3 {
  animation: float 3.5s ease-in-out infinite 1s;
}
</style>