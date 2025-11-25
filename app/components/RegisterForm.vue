<template>
  <div class="form-section">
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Name Fields -->
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="input-label">First Name</label>
          <input 
            v-model="firstName"
            type="text" 
            class="input-field"
            placeholder="Ingresa tu nombre"
            required
          />
        </div>
        <div>
          <label class="input-label">Last Name</label>
          <input 
            v-model="lastName"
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
          v-model="email"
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
          v-model="phone"
          type="tel" 
          class="input-field"
          placeholder="+57 300 123 4567"
          required
        />
      </div>

      <!-- Password -->
      <div>
        <label class="input-label">Contraseña</label>
        <input 
          v-model="password"
          type="password" 
          class="input-field"
          placeholder="Mínimo 8 caracteres"
          required
          minlength="8"
        />
      </div>

      <!-- Confirm Password -->
      <div>
        <label class="input-label">Confirmar Contraseña</label>
        <input 
          v-model="confirmPassword"
          type="password" 
          class="input-field"
          placeholder="Repite tu contraseña"
          required
        />
      </div>

      <!-- Loading/Error messages -->
      <div v-if="loading" class="message-box loading">
        <div class="spinner"></div>
        <span>Procesando registro...</span>
      </div>

      <div v-if="errorMessage" class="message-box error">
        {{ errorMessage }}
      </div>

      <!-- Buttons -->
      <div class="flex gap-4 pt-4">
        <button 
          type="submit"
          class="btn-primary"
          :disabled="loading"
        >
          <span v-if="!loading">Registrarse</span>
          <span v-else>Registrando...</span>
        </button>
        <button 
          type="button"
          @click="goBack"
          class="btn-secondary"
          :disabled="loading"
        >
          Atrás
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useUserStore } from '../stores/profiles'

const userStore = useUserStore()

// v-model local para cada campo
const firstName = ref('')
const lastName = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const confirmPassword = ref('')

const loading = ref(false)
const errorMessage = ref('')

// Watch para sincronizar con el store (opcional)
watch([firstName, lastName, email, phone], () => {
  userStore.updateRegistrationData({
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    phone: phone.value
  })
})

const handleSubmit = async () => {
  // Validar que las contraseñas coincidan
  if (password.value !== confirmPassword.value) {
    errorMessage.value = 'Las contraseñas no coinciden'
    return
  }

  // Validar longitud mínima
  if (password.value.length < 8) {
    errorMessage.value = 'La contraseña debe tener al menos 8 caracteres'
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    const result = await userStore.registerUser({
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      phone: phone.value,
      password: password.value
    })

    if (!result.success) {
      errorMessage.value = result.message
    }
    // Si es exitoso, el store cambiará automáticamente la vista
  } catch (error) {
    errorMessage.value = 'Error inesperado. Por favor intenta de nuevo.'
  } finally {
    loading.value = false
  }
}

const goBack = () => {
  userStore.setView('home')
}
</script>

<style scoped>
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
  margin-bottom: 0.5rem;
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

.input-field:disabled {
  opacity: 0.5;
  cursor: not-allowed;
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
}

.btn-primary {
  background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(124, 58, 237, 0.6);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-secondary {
  background: linear-gradient(135deg, #6b7280 0%, #9333ea 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(107, 114, 128, 0.4);
}

.btn-secondary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(147, 51, 234, 0.5);
}

.btn-secondary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.message-box {
  padding: 1rem;
  border-radius: 15px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.9rem;
  animation: slideIn 0.3s ease-out;
}

.message-box.loading {
  background: linear-gradient(135deg, #dbeafe 0%, #e0e7ff 100%);
  color: #3b82f6;
}

.message-box.error {
  background: linear-gradient(135deg, #fee2e2 0%, #fecaca 100%);
  color: #dc2626;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 3px solid #e0e7ff;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.space-y-6 > * + * {
  margin-top: 1.5rem;
}

.grid {
  display: grid;
}

.grid-cols-2 {
  grid-template-columns: repeat(2, 1fr);
}

.gap-4 {
  gap: 1rem;
}

.flex {
  display: flex;
}

.pt-4 {
  padding-top: 1rem;
}
</style>