<script setup lang="ts">
interface Props {
  searchQuery: string
}

interface Emits {
  (event: 'update:searchQuery', value: string): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const updateSearch = (value: string) => {
  emit('update:searchQuery', value)
}
</script>

<template>
  <div class="counter-search">
    <div class="search-container">
      <div class="search-icon">🔍</div>
      <input type="text" :value="searchQuery" @input="updateSearch(($event.target as HTMLInputElement)?.value || '')"
        placeholder="Buscar contadores por nombre..." class="search-input" />
      <button v-if="searchQuery" @click="updateSearch('')" class="clear-search-btn" title="Limpiar búsqueda">
        ✕
      </button>
    </div>
  </div>
</template>

<style scoped>
.counter-search {
  margin-bottom: 20px;
}

.search-container {
  position: relative;
  max-width: 400px;
  margin: 0 auto;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
  color: var(--text-muted);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 12px 40px 12px 40px;
  border: 2px solid var(--color-input-border);
  border-radius: 25px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: var(--color-input-background);
}

.search-input:focus {
  outline: none;
  border-color: var(--color-input-focus);
  box-shadow: 0 0 0 3px rgba(255, 0, 200, 0.1);
  transform: translateY(-1px);
}

.search-input::placeholder {
  color: var(--text-muted);
}

.clear-search-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  font-size: 16px;
  color: var(--text-muted);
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
  background: var(--color-button-outline-hover);
  color: var(--color-dark-text);
}

@media (max-width: 768px) {
  .search-container {
    max-width: 100%;
  }

  .search-input {
    padding: 10px 36px 10px 36px;
    font-size: 14px;
  }
}
</style>
