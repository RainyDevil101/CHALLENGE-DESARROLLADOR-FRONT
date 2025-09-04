<script setup lang="ts">
import type { Counter } from '../types'
import CounterItem from './CounterItem.vue'

interface Props {
  counters: Counter[]
  totalCounters: number
  canAddCounter: boolean
}

interface Emits {
  (event: 'increment', id: number): void
  (event: 'decrement', id: number): void
  (event: 'delete', id: number): void
  (event: 'add-counter'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const handleIncrement = (id: number) => {
  emit('increment', id)
}

const handleDecrement = (id: number) => {
  emit('decrement', id)
}

const handleDelete = (id: number) => {
  emit('delete', id)
}

const handleAddCounter = () => {
  emit('add-counter')
}
</script>

<template>
  <div class="counter-list">
    <!-- Empty state -->
    <div v-if="counters.length === 0" class="empty-state">
      <div class="empty-icon">📊</div>
      <h3>No hay contadores</h3>
      <p v-if="totalCounters === 0">Crea tu primer contador para comenzar</p>
      <p v-else>No hay contadores que coincidan con tu búsqueda</p>
      <button v-if="totalCounters === 0 && canAddCounter" @click="handleAddCounter" class="create-first-btn">
        Crear Contador
      </button>
    </div>

    <!-- Counter list -->
    <TransitionGroup v-else name="counter-list" tag="div" class="counters-grid">
      <CounterItem v-for="counter in counters" :key="counter.id" :counter="counter" @increment="handleIncrement"
        @decrement="handleDecrement" @delete="handleDelete" />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.counter-list {
  margin: 20px 0;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  background: var(--color-card-background);
  border-radius: 20px;
  border: 3px dashed var(--color-card-border);
  box-shadow: 0 8px 25px var(--color-card-shadow);
  transition: all 0.3s ease;
}

.empty-state:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 35px rgba(12, 12, 29, 0.1);
  border-color: var(--color-accent);
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-state h3 {
  color: var(--color-dark-text);
  margin: 0 0 8px 0;
}

.empty-state p {
  color: var(--color-dark-text);
  margin: 0 0 24px 0;
}

.create-first-btn {
  background: var(--color-button-secondary);
  color: var(--color-button-secondary-text);
  border: none;
  padding: 15px 30px;
  border-radius: 25px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(255, 0, 200, 0.3);
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.create-first-btn:hover {
  background: var(--color-button-primary);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 255, 204, 0.4);
}

.counters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

/* Transitions for counter list */
.counter-list-enter-active,
.counter-list-leave-active {
  transition: all 0.5s ease;
}

.counter-list-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.9);
}

.counter-list-leave-to {
  opacity: 0;
  transform: translateY(-30px) scale(0.9);
}

.counter-list-move {
  transition: transform 0.5s ease;
}

@media (max-width: 768px) {
  .counters-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .empty-state {
    padding: 40px 15px;
  }
}
</style>