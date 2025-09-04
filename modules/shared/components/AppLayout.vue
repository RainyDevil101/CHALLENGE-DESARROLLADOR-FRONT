<template>
  <div class="app-layout">
    <AppHeader 
      @open-add-modal="handleOpenAddModal"
      @update-search="handleUpdateSearch"
    />
    
    <main class="main-content">
      <slot />
    </main>
    
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppHeader from './AppHeader.vue'
import AppFooter from './AppFooter.vue'

// Emit events to parent component
const emit = defineEmits<{
  (event: 'open-add-modal'): void
  (event: 'update-search', query: string): void
}>()

const handleOpenAddModal = () => {
  emit('open-add-modal')
}

const handleUpdateSearch = (query: string) => {
  emit('update-search', query)
}
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg-body);
}

.main-content {
  flex: 1;
  padding: 20px 0;
}
</style>