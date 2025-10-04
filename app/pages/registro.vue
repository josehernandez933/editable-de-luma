<template>
  <div class="min-h-screen p-8" style="background: linear-gradient(135deg, #f5f3ff 0%, #faf5ff 100%);">
    <!-- Header -->
    <div class="header-card mb-6">
      <div class="flex items-center gap-3">
        <div class="icon-gradient"></div>
        <h1 class="text-xl font-semibold" style="color: #7c3aed;">Registro</h1>
      </div>
    </div>

    <!-- Main Content -->
    <div class="content-wrapper">
      <!-- Form Section -->
      <div class="form-section">
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <!-- Name Fields -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="input-label">First Name</label>
              <input 
                v-model="formData.firstName"
                type="text" 
                class="input-field"
                placeholder="Ingresa tu nombre"
                required
              />
            </div>
            <div>
              <label class="input-label">Last Name</label>
              <input 
                v-model="formData.lastName"
                type="text" 
                class="input-field"
                placeholder="Ingresa tu apellido"
                required
              />
            </div>
          </div>

          <!-- Email -->
          <div>
            <label class="input-label">Email Address</label>
            <input 
              v-model="formData.email"
              type="email" 
              class="input-field"
              placeholder="correo@ejemplo.com"
              required
            />
          </div>

          <!-- Phone -->
          <div>
            <label class="input-label">Teléfono</label>
            <input 
              v-model="formData.phone"
              type="tel" 
              class="input-field"
              placeholder="+57 300 123 4567"
              required
            />
          </div>

          <!-- Buttons -->
          <div class="flex gap-6 mt-12">
            <button 
              type="submit"
              class="btn-primary"
            >
              Registrarse
            </button>
            <button 
              type="button"
              @click="goBack"
              class="btn-secondary"
            >
              Atrás
            </button>
          </div>
        </form>
      </div>

      <!-- parte de la imagen-->
      <div class="preview-section">
        <div class="preview-card">
          <div class="preview-content">
            <svg width="120" height="120" viewBox="0 0 120 120" class="mb-4">
              <circle cx="60" cy="60" r="50" fill="#94a3b8" opacity="0.3"/>
              <circle cx="60" cy="45" r="15" fill="#64748b"/>
              <path d="M35 85 Q60 65 85 85 L85 95 L35 95 Z" fill="#64748b"/>
            </svg>
            <p class="text-slate-600 text-sm"> poner una imagen </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const router = useRouter()

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: ''
})

const handleSubmit = () => {
  console.log('Form submitted:', formData.value)
  alert('¡Registro exitoso!')
}

const goBack = () => {
  router.push('/')
}
</script>

<style scoped>
.header-card {
  background: linear-gradient(135deg, #e9d5ff 0%, #ddd6fe 100%);
  border-radius: 50px;
  padding: 1rem 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  animation: slideDown 0.5s ease-out;
}

.icon-gradient {
  width: 35px;
  height: 35px;
  background: linear-gradient(135deg, #67e8f9 0%, #a78bfa 100%);
  border-radius: 50%;
  box-shadow: 0 4px 10px rgba(103, 232, 249, 0.4);
  animation: pulse 2s ease-in-out infinite;
}

.content-wrapper {
  display: flex;
  gap: 2rem;
  animation: fadeIn 0.6s ease-out;
}

.form-section {
  flex: 1;
  background: white;
  padding: 2.5rem;
  border-radius: 30px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.input-label {
  display: block;
  color: #7c3aed;
  margin-bottom: 0.75rem;
  margin-top: 0.25rem;
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.3px;
}

.input-field {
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

.input-field:focus {
  border-color: #a78bfa;
  background: white;
  box-shadow: 0 0 0 4px rgba(167, 139, 250, 0.1);
  transform: translateY(-2px);
}

.input-field::placeholder {
  color: #a78bfa;
  opacity: 0.6;
}

.btn-primary, .btn-secondary {
  padding: 0.875rem 2.5rem;
  border-radius: 50px;
  font-weight: 600;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  letter-spacing: 0.5px;
  margin-right: 0.5rem;
}

.btn-primary {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.6);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-secondary {
  background: linear-gradient(135deg, #6b7280 0%, #9333ea 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(107, 114, 128, 0.4);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(147, 51, 234, 0.5);
}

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
}

.preview-content {
  text-align: center;
  color: white;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}
</style>