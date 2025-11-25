<template>
  <div class="hero-card">
    <!-- Left side - Text -->
    <div class="text-section">
      <h1 class="main-title">
        <span class="title-line">Luma</span>
      </h1>
      <div class="quote-container">
        <div class="quote-icon">"</div>
        <p class="quote-text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>
      <button @click="handleCTA" class="cta-button">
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
          <g class="cap-group">
            <path d="M140 80 L220 110 L140 140 L60 110 Z" fill="#0c4a6e"/>
            <ellipse cx="140" cy="110" rx="80" ry="12" fill="#0c4a6e" opacity="0.2"/>
            <rect x="133" y="110" width="14" height="60" rx="7" fill="#0c4a6e"/>
            <circle cx="140" cy="175" r="8" fill="#0c4a6e"/>
          </g>
          
          <g class="person-group">
            <circle cx="140" cy="220" r="40" fill="#0c4a6e"/>
            <path d="M85 300 Q140 250 195 300 L195 330 Q140 310 85 330 Z" fill="#0c4a6e"/>
          </g>
          
          <g class="check-group">
            <path d="M165 270 L190 295 L245 220" stroke="#0c4a6e" stroke-width="16" stroke-linecap="round" fill="none"/>
          </g>

          <circle cx="50" cy="100" r="15" fill="#67e8f9" opacity="0.4" class="deco-circle-1"/>
          <circle cx="240" cy="280" r="20" fill="#a78bfa" opacity="0.4" class="deco-circle-2"/>
          <circle cx="70" cy="320" r="12" fill="#fbbf24" opacity="0.4" class="deco-circle-3"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useUserStore } from '../stores/profiles'

const userStore = useUserStore()

const handleCTA = () => {
  userStore.setView('register')
}
</script>

<style scoped>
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

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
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