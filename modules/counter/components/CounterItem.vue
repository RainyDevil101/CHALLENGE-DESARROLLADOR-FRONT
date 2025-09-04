<script setup lang="ts">
import type { Counter } from '../types'

interface Props {
  counter: Counter
}

interface Emits {
  (event: 'increment', id: number): void
  (event: 'decrement', id: number): void
  (event: 'delete', id: number): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const handleIncrement = () => {
  if (props.counter.value < 20) {
    emit('increment', props.counter.id)
  }
}

const handleDecrement = () => {
  if (props.counter.value > 0) {
    emit('decrement', props.counter.id)
  }
}

const handleDelete = () => {
  if (confirm(`¿Estás seguro de eliminar el contador "${props.counter.name}"?`)) {
    emit('delete', props.counter.id)
  }
}

const getValueColor = () => {
  if (props.counter.value === 0) return 'zero'
  if (props.counter.value >= 15) return 'high'
  if (props.counter.value >= 10) return 'medium'
  return 'low'
}
</script>

<template>
  <div class="counter-item" :class="{ 'counter-item--high-value': counter.value >= 15 }">
    <div class="counter-header">
      <h3 class="counter-name" :title="counter.name">{{ counter.name }}</h3>
      <button @click="handleDelete" class="delete-btn" title="Eliminar contador">
        🗑️
      </button>
    </div>
    
    <div class="counter-display">
      <div :class="['counter-value', getValueColor()]">
        {{ counter.value }}
      </div>
      <div class="counter-range">/ 20</div>
    </div>
    
    <div class="counter-controls">
      <button
        @click="handleDecrement"
        :disabled="counter.value <= 0"
        class="control-btn decrement"
        title="Decrementar"
      >
        ➖
      </button>
      
      <div class="counter-progress">
        <div 
          class="progress-bar"
          :style="{ width: `${(counter.value / 20) * 100}%` }"
        ></div>
      </div>
      
      <button
        @click="handleIncrement"
        :disabled="counter.value >= 20"
        class="control-btn increment"
        title="Incrementar"
      >
        ➕
      </button>
    </div>
  </div>
</template>

<style scoped>
.counter-item {
  background: var(--color-card-background);
  border-radius: 20px;
  padding: 25px;
  box-shadow: 0 8px 25px var(--color-card-shadow);
  border: 2px solid var(--color-card-border);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.counter-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--color-accent) 0%, var(--color-secondary-accent) 100%);
  transform: scaleX(0);
  transition: transform 0.4s ease;
  border-radius: 20px 20px 0 0;
}

.counter-item:hover::before {
  transform: scaleX(1);
}

.counter-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(12, 12, 29, 0.15);
  border-color: var(--color-accent);
}

.counter-item--high-value {
  border-color: var(--color-accent);
  box-shadow: 0 2px 8px rgba(255, 0, 200, 0.2);
}

.counter-item--high-value:hover {
  box-shadow: 0 8px 25px rgba(255, 0, 200, 0.3);
}

.counter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.counter-name {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: var(--color-dark-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  margin-right: 12px;
}

.delete-btn {
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: background-color 0.2s ease;
  opacity: 0.6;
}

.delete-btn:hover {
  background: var(--color-button-outline-hover);
  opacity: 1;
  color: var(--color-accent);
}

.counter-display {
  text-align: center;
  margin-bottom: 20px;
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 8px;
}

.counter-value {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1;
  transition: all 0.4s ease;
  text-shadow: 0 2px 4px rgba(12, 12, 29, 0.1);
  background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-secondary-accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.counter-value.zero {
  color: var(--text-muted);
}

.counter-value.low {
  color: var(--color-secondary-accent);
}

.counter-value.medium {
  color: var(--color-accent);
}

.counter-value.high {
  color: var(--color-accent);
}

.counter-range {
  font-size: 20px;
  color: var(--color-dark-text);
  font-weight: 500;
}

.counter-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}

.control-btn {
  background: var(--color-button-outline-hover);
  border: 2px solid var(--color-button-outline-border);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(12, 12, 29, 0.1);
}

.control-btn:not(:disabled):hover {
  transform: scale(1.15) translateY(-2px);
  border-color: var(--color-accent);
  background: var(--color-white);
  box-shadow: 0 4px 15px rgba(255, 0, 200, 0.3);
}

.control-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.control-btn.increment:not(:disabled):hover {
  background: var(--color-secondary-accent);
  border-color: var(--color-secondary-accent);
  box-shadow: 0 4px 15px rgba(0, 255, 204, 0.3);
}

.control-btn.decrement:not(:disabled):hover {
  background: var(--color-accent);
  border-color: var(--color-accent);
  box-shadow: 0 4px 15px rgba(255, 0, 200, 0.3);
}

.counter-progress {
  flex: 1;
  height: 8px;
  background: var(--color-button-outline-hover);
  border-radius: 4px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--color-secondary-accent) 0%, var(--color-accent) 100%);
  border-radius: 4px;
  transition: width 0.4s ease;
  box-shadow: 0 0 10px rgba(255, 0, 200, 0.1);
  position: relative;
  overflow: hidden;
}

.progress-bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

@media (max-width: 480px) {
  .counter-item {
    padding: 16px;
  }
  
  .counter-value {
    font-size: 36px;
  }
  
  .counter-range {
    font-size: 16px;
  }
  
  .control-btn {
    width: 40px;
    height: 40px;
    font-size: 14px;
  }
}
</style>