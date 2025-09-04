<script setup lang="ts">
import { computed } from 'vue'
import type { Counter } from '../types'

interface Props {
  counters: Counter[]
}

const props = defineProps<Props>()

const totalSum = computed(() => {
  return props.counters.reduce((sum, counter) => sum + counter.value, 0)
})

const totalCounters = computed(() => {
  return props.counters.length
})

const averageValue = computed(() => {
  if (props.counters.length === 0) return 0
  return Math.round((totalSum.value / props.counters.length) * 10) / 10
})
</script>

<template>
  <footer class="counter-stats">
    <div class="stats-container">
      <div class="stat-item primary">
        <div class="stat-icon">🧮</div>
        <div class="stat-content">
          <div class="stat-label">Suma Total</div>
          <div class="stat-value">{{ totalSum }}</div>
        </div>
      </div>
      
      <div class="stat-item">
        <div class="stat-icon">📊</div>
        <div class="stat-content">
          <div class="stat-label">Total Contadores</div>
          <div class="stat-value">{{ totalCounters }}/20</div>
        </div>
      </div>
      
      <div class="stat-item">
        <div class="stat-icon">📈</div>
        <div class="stat-content">
          <div class="stat-label">Promedio</div>
          <div class="stat-value">{{ averageValue }}</div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.counter-stats {
  margin-top: 40px;
  padding: 30px 0;
  box-shadow: 0 -4px 15px rgba(12, 12, 29, 0.05);
}

.stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.stat-item {
  display: flex;
  align-items: center;
  background: #ffffff;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(12, 12, 29, 0.1);
  border: 2px solid #dfe6e9;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.stat-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(12, 12, 29, 0.15);
  border-color: #ff00c8;
}

.stat-item.primary {
  background: #ff00c8;
  color: #ffffff;
  border: 2px solid #ff00c8;
}

.stat-item.primary:hover {
  box-shadow: 0 4px 20px rgba(255, 0, 200, 0.3);
  background: #00ffcc;
  border-color: #00ffcc;
}

.stat-icon {
  font-size: 32px;
  margin-right: 16px;
  opacity: 0.9;
}

.stat-content {
  flex: 1;
}

.stat-label {
  font-size: 14px;
  font-weight: 500;
  opacity: 0.8;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #0c0c1d;
}

.stat-item.primary .stat-label {
  opacity: 0.9;
  color: #ffffff;
}

.stat-item.primary .stat-value {
  color: #ffffff;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  line-height: 1;
  color: #0c0c1d;
}

@media (max-width: 768px) {
  .counter-stats {
    padding: 15px;
  }
  
  .stats-container {
    grid-template-columns: 1fr;
    gap: 15px;
  }
  
  .stat-item {
    padding: 15px;
  }
  
  .stat-icon {
    font-size: 28px;
    margin-right: 12px;
  }
  
  .stat-value {
    font-size: 24px;
  }
}

@media (max-width: 480px) {
  .stat-item {
    flex-direction: column;
    text-align: center;
  }
  
  .stat-icon {
    margin: 0 0 12px 0;
    font-size: 36px;
  }
}
</style>