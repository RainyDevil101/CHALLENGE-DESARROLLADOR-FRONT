<template>
  <header class="app-header">
    <div class="container">
      <div class="header-content">
        <div class="logo">
          <h1>Administrador de Contadores</h1>
          <span class="logo-subtitle">Counter Challenge</span>
        </div>
        
        <div class="header-controls">
          <!-- Search -->
          <div class="search-container">
            <div class="search-icon">🔍</div>
            <input
              type="text"
              :value="searchQuery"
              @input="updateSearch"
              placeholder="Buscar contadores por nombre..."
              class="search-input"
            />
            <button
              v-if="searchQuery"
              @click="clearSearch"
              class="clear-search-btn"
              title="Limpiar búsqueda"
            >
              ✕
            </button>
          </div>
          
          <!-- Add Counter Button -->
          <button 
            @click="openAddModal" 
            :disabled="!canAddCounter"
            class="add-counter-btn"
          >
            ➕ Agregar Contador
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCounters } from '../../counter/composables/useCounters'

interface Emits {
  (event: 'open-add-modal'): void
  (event: 'update-search', query: string): void
}

const emit = defineEmits<Emits>()

const { canAddCounter } = useCounters()
const searchQuery = ref('')

const updateSearch = (event: Event) => {
  const target = event.target as HTMLInputElement
  searchQuery.value = target.value
  emit('update-search', target.value)
}

const clearSearch = () => {
  searchQuery.value = ''
  emit('update-search', '')
}

const openAddModal = () => {
  emit('open-add-modal')
}
</script>

<style scoped>
.app-header {
  background: var(--color-dark-text);
  color: var(--color-white);
  box-shadow: 0 4px 20px rgba(12, 12, 29, 0.2);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 2px solid var(--color-accent);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
}

.logo h1 {
  margin: 0;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--color-white);
}

.logo-subtitle {
  font-size: 0.9rem;
  opacity: 0.9;
  font-weight: 400;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 20px;
}

.search-container {
  position: relative;
  min-width: 300px;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
  color: var(--color-white);
  opacity: 0.8;
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 12px 40px 12px 40px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 25px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.1);
  color: var(--color-white);
  backdrop-filter: blur(10px);
}

.search-input:focus {
  outline: none;
  border-color: var(--color-accent);
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 0 0 3px rgba(255, 0, 200, 0.2);
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.clear-search-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 16px;
  color: rgba(255, 255, 255, 0.8);
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;
  transition: all 0.2s ease;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.clear-search-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: var(--color-white);
}

.add-counter-btn {
  background: var(--color-button-secondary);
  color: var(--color-button-secondary-text);
  border: 2px solid var(--color-button-secondary);
  padding: 12px 24px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  white-space: nowrap;
}

.add-counter-btn:hover:not(:disabled) {
  background: var(--color-button-primary);
  border-color: var(--color-button-primary);
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 255, 204, 0.3);
}

.add-counter-btn:disabled {
  background: rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.6);
  border-color: rgba(255, 255, 255, 0.3);
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
  
  .logo h1 {
    font-size: 1.5rem;
  }
  
  .header-controls {
    flex-direction: column;
    gap: 16px;
    width: 100%;
  }
  
  .search-container {
    min-width: 100%;
  }
  
  .add-counter-btn {
    width: 100%;
    max-width: 300px;
  }
}
</style>