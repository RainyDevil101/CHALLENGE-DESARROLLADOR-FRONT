<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCounters } from '../composables/useCounters'
import CounterList from './CounterList.vue'
import CounterFilters from './CounterFilters.vue'
import CounterStats from './CounterStats.vue'
import AddCounterModal from './AddCounterModal.vue'

const {
  counters,
  canAddCounter,
  filteredCounters,
  filters,
  addCounter,
  deleteCounter,
  incrementCounter,
  decrementCounter,
  changeSort,
  applyFilterValue,
  clearFilters,
  updateSearchQuery,
  initializeStore
} = useCounters()

onMounted(() => {
  initializeStore()
})

const showModal = ref(false)


const handleAddCounter = async (name: string) => {
  try {
    await addCounter(name)
    showModal.value = false
  } catch (error) {
    console.error(error)
    throw error
  }
}

const openModal = () => {
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}

defineExpose({
  openModal,
  updateSearchQuery
})

</script>

<template>
  <div class="counter-page">

    <CounterFilters :filters="filters" @change-sort="changeSort" @apply-filter="applyFilterValue"
      @clear-filters="clearFilters" />

    <CounterList :counters="filteredCounters" :totalCounters="counters.length" :canAddCounter="canAddCounter"
      @increment="incrementCounter" @decrement="decrementCounter" @delete="deleteCounter" @add-counter="openModal" />

    <CounterStats :counters="counters" />

    <AddCounterModal v-if="showModal" @add-counter="handleAddCounter" @close="closeModal" />
  </div>
</template>

<style scoped>
.counter-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: var(--bg-body);
  min-height: 100vh;
}

.header h1 {
  color: var(--color-dark-text);
  margin: 0;
  font-size: 2.2rem;
  font-weight: 600;
}
</style>