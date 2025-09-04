<script setup lang="ts">
import { ref } from 'vue'

interface Emits {
  (event: 'add-counter', name: string): void
  (event: 'close'): void
}

const emit = defineEmits<Emits>()

const counterName = ref('')
const error = ref('')

const validateAndAdd = () => {
  error.value = ''
  
  if (!counterName.value.trim()) {
    error.value = 'El nombre del contador no puede estar vacío'
    return
  }
  
  if (counterName.value.length > 20) {
    error.value = 'El nombre no puede tener más de 20 caracteres'
    return
  }
  
  try {
    emit('add-counter', counterName.value.trim())
    counterName.value = ''
  } catch (err: any) {
    error.value = err.message || 'Error al agregar contador'
  }
}

const cancel = () => {
  counterName.value = ''
  error.value = ''
  emit('close')
}

const handleBackdropClick = (event: MouseEvent) => {
  if (event.target === event.currentTarget) {
    cancel()
  }
}
</script>

<template>
  <div class="modal-backdrop" @click="handleBackdropClick">
    <div class="modal">
      <div class="modal-header">
        <h3>Agregar Contador</h3>
        <button @click="cancel" class="close-btn">&times;</button>
      </div>
      
      <div class="modal-body">
        <div class="form-group">
          <label for="counter-name">Nombre del contador:</label>
          <input
            id="counter-name"
            v-model="counterName"
            type="text"
            maxlength="20"
            placeholder="Ingresa el nombre del contador"
            class="form-input"
            @keyup.enter="validateAndAdd"
          />
          <div class="character-count">{{ counterName.length }}/20</div>
        </div>
        
        <div v-if="error" class="error-message">
          {{ error }}
        </div>
      </div>
      
      <div class="modal-footer">
        <button @click="cancel" class="cancel-btn">Cancelar</button>
        <button 
          @click="validateAndAdd" 
          :disabled="!counterName.trim()"
          class="confirm-btn"
        >
          Agregar
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: var(--color-card-background);
  border-radius: 20px;
  min-width: 400px;
  max-width: 500px;
  box-shadow: 0 8px 25px rgba(12, 12, 29, 0.2);
  animation: modalEnter 0.2s ease-out;
  border: 2px solid var(--color-card-border);
}

@keyframes modalEnter {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 2px solid var(--border-light);
  background: var(--color-filter-active);
  border-radius: 20px 20px 0 0;
}

.modal-header h3 {
  margin: 0;
  color: var(--color-dark-text);
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--text-muted);
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: var(--text-primary);
}

.modal-body {
  padding: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: bold;
  color: var(--text-primary);
}

.form-input {
  width: 100%;
  padding: 12px;
  border: 2px solid var(--color-input-border);
  border-radius: 8px;
  font-size: 16px;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--color-input-focus);
  box-shadow: 0 0 0 3px rgba(255, 0, 200, 0.1);
}

.character-count {
  text-align: right;
  font-size: 12px;
  color: var(--text-muted);
  margin-top: 4px;
}

.error-message {
  color: var(--color-error);
  font-size: 14px;
  margin-top: 10px;
  padding: 8px;
  background-color: var(--color-error-light);
  border: 1px solid var(--color-error-light);
  border-radius: 4px;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 20px;
  border-top: 2px solid var(--border-light);
  background: var(--color-filter-active);
  border-radius: 0 0 20px 20px;
}

.cancel-btn, .confirm-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.cancel-btn {
  background: var(--color-button-outline-border);
  color: var(--color-dark-text);
  border: 2px solid var(--color-button-outline-border);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.cancel-btn:hover {
  background: var(--color-button-outline-hover);
  border-color: var(--color-accent);
}

.confirm-btn {
  background: var(--color-button-secondary);
  color: var(--color-button-secondary-text);
  border: 2px solid var(--color-button-secondary);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.confirm-btn:hover:not(:disabled) {
  background: var(--color-button-primary);
  border-color: var(--color-button-primary);
  transform: translateY(-1px);
}

.confirm-btn:disabled {
  background: var(--color-disabled);
  color: var(--color-dark-text);
  border-color: var(--color-disabled);
  cursor: not-allowed;
  transform: none;
}
</style>