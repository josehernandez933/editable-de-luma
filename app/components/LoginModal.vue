<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <h2>Iniciar Sesión</h2>
      <form @submit.prevent="handleLogin">
        <input type="email" placeholder="Correo electrónico" v-model="email" required>
        <input type="password" placeholder="Contraseña" v-model="password" required>
        <button type="submit">Iniciar Sesión</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useUserStore } from '../stores/profiles';

const emit = defineEmits(['close']);
const userStore = useUserStore();

const email = ref('');
const password = ref('');

const handleLogin = () => {
  // Aquí iría la lógica de autenticación
  // Por ahora, simularemos un inicio de sesión exitoso
  userStore.login({ email: email.value });
  emit('close');
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 8px;
}
</style>
