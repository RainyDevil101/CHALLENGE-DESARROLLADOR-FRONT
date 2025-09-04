<script setup lang="ts">
import { ref } from 'vue'
import type { Filters } from '../types'

interface Props {
  filters: Filters
}

interface Emits {
  (event: 'change-sort', payload: { sort: 'name' | 'value'; direction: 'asc' | 'desc' }): void
  (event: 'apply-filter', payload: { value: number; limit?: number; type: 'greater' | 'less' | 'between' }): void
  (event: 'clear-filters'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const filterValue = ref<number | null>(null)
const filterLimit = ref<number | null>(null)
const filterType = ref<'greater' | 'less' | 'between'>('greater')

const handleSortChange = (sort: 'name' | 'value') => {
  let direction: 'asc' | 'desc' = 'asc'
  
  if (props.filters.sort === sort) {
    direction = props.filters.direction === 'asc' ? 'desc' : 'asc'
  }
  
  emit('change-sort', { sort, direction })
}

const applyFilter = () => {
  if (filterValue.value !== null && !isNaN(filterValue.value)) {
    if (filterType.value === 'between') {
      if (filterLimit.value === null || isNaN(filterLimit.value)) {
        return // No aplicar filtro si falta el límite
      }
      if (filterValue.value > filterLimit.value) {
        // Intercambiar valores si el mínimo es mayor que el máximo
        const temp = filterValue.value
        filterValue.value = filterLimit.value
        filterLimit.value = temp
      }
    }
    
    const payload: any = { value: filterValue.value, type: filterType.value }
    if (filterType.value === 'between') {
      payload.limit = filterLimit.value
    }
    emit('apply-filter', payload)
  }
}

const clearFilters = () => {
  filterValue.value = null
  filterLimit.value = null
  emit('clear-filters')
}

const getSortIcon = (sortField: 'name' | 'value') => {
  if (props.filters.sort !== sortField) return '↕️'
  return props.filters.direction === 'asc' ? '⬆️' : '⬇️'
}

const getSortLabel = (sortField: 'name' | 'value') => {
  const field = sortField === 'name' ? 'Nombre' : 'Valor'
  if (props.filters.sort !== sortField) return field
  const direction = props.filters.direction === 'asc' ? 'A-Z' : 'Z-A'
  return `${field} (${direction})`
}
</script>

<template>
  <div class="counter-filters">
    <!-- Sorting controls -->
    <div class="sort-section">
      <h4>Ordenar por:</h4>
      <div class="sort-buttons">
        <button
          @click="handleSortChange('name')"
          :class="{ active: filters.sort === 'name' }"
          class="sort-btn"
        >
          {{ getSortIcon('name') }} {{ getSortLabel('name') }}
        </button>
        <button
          @click="handleSortChange('value')"
          :class="{ active: filters.sort === 'value' }"
          class="sort-btn"
        >
          {{ getSortIcon('value') }} {{ getSortLabel('value') }}
        </button>
      </div>
    </div>

    <!-- Filter controls -->
    <div class="filter-section">
      <h4>Filtrar por valor:</h4>
      <div class="filter-controls">
        <select v-model="filterType" class="filter-select">
          <option value="greater">Mayor que</option>
          <option value="less">Menor que</option>
          <option value="between">Entre</option>
        </select>
        <input
          v-model.number="filterValue"
          type="number"
          min="0"
          max="20"
          :placeholder="filterType === 'between' ? 'Valor mínimo' : 'Valor'"
          class="filter-input"
          @keyup.enter="applyFilter"
        />
        
        <!-- Límite para filtro "entre" -->
        <input
          v-if="filterType === 'between'"
          v-model.number="filterLimit"
          type="number"
          min="0"
          max="20"
          placeholder="Valor máximo"
          class="filter-input"
          @keyup.enter="applyFilter"
        />
        <button @click="applyFilter" class="apply-btn">
          Aplicar
        </button>
        <button 
          v-if="filters.filterValue !== null"
          @click="clearFilters" 
          class="clear-btn"
        >
          Limpiar
        </button>
      </div>
      
      <!-- Active filter display -->
      <div v-if="filters.filterValue !== null" class="active-filter">
        <span class="filter-label">
          Filtrando: 
          <span v-if="filters.filterType === 'between'">
            Entre {{ filters.filterValue }} y {{ filters.filterLimit || '...' }}
          </span>
          <span v-else-if="filters.filterType === 'greater'">
            Mayor que {{ filters.filterValue }}
          </span>
          <span v-else-if="filters.filterType === 'less'">
            Menor que {{ filters.filterValue }}
          </span>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.counter-filters {
  background: var(--color-card-background);
  padding: 30px;
  border-radius: 20px;
  margin-bottom: 20px;
  border: 2px solid var(--color-card-border);
  box-shadow: 0 4px 15px var(--color-card-shadow);
  max-width: 1000px;
  margin-left: auto;
  margin-right: auto;
}

.sort-section, .filter-section {
  margin-bottom: 25px;
  text-align: center;
}

.sort-section:last-child, .filter-section:last-child {
  margin-bottom: 0;
}

h4 {
  margin: 0 0 20px 0;
  color: var(--color-dark-text);
  font-size: 16px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.sort-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
}

.sort-btn {
  background: var(--color-button-outline);
  border: 2px solid var(--color-button-outline-border);
  padding: 12px 24px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
  font-weight: 500;
  min-width: 140px;
}

.sort-btn:hover {
  border-color: var(--color-accent);
  background: var(--color-button-outline-hover);
  transform: translateY(-1px);
}

.sort-btn.active {
  background: var(--color-accent);
  color: var(--color-white);
  border-color: var(--color-accent);
  box-shadow: 0 4px 15px rgba(255, 0, 200, 0.3);
}

.filter-controls {
  display: flex;
  gap: 15px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-select {
  padding: 12px 16px;
  border: 2px solid var(--color-input-border);
  border-radius: 8px;
  background: var(--color-input-background);
  font-size: 14px;
  transition: all 0.3s ease;
  min-width: 120px;
}

.filter-input {
  padding: 12px 16px;
  border: 2px solid var(--color-input-border);
  border-radius: 8px;
  width: 120px;
  font-size: 14px;
  transition: all 0.3s ease;
  text-align: center;
}

.filter-input:focus, .filter-select:focus {
  outline: none;
  border-color: var(--color-input-focus);
  box-shadow: 0 0 0 3px rgba(255, 0, 200, 0.1);
}

.apply-btn {
  background: var(--color-button-primary);
  color: var(--color-button-primary-text);
  border: 2px solid var(--color-button-primary);
  padding: 12px 24px;
  border-radius: 12px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
  min-width: 100px;
}

.apply-btn:hover {
  background: var(--color-white);
  border-color: var(--color-button-primary);
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(0, 255, 204, 0.3);
}

.clear-btn {
  background: var(--color-button-secondary);
  color: var(--color-button-secondary-text);
  border: 2px solid var(--color-button-secondary);
  border-radius: 12px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
  min-width: 100px;
  padding: 12px 24px;
}

.clear-btn:hover {
  background: var(--color-white);
  color: var(--color-button-secondary);
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(255, 0, 200, 0.3);
}

.active-filter {
  margin-top: 20px;
  text-align: center;
}

.filter-label {
  background: var(--color-filter-active);
  color: var(--color-dark-text);
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  border: 1px solid var(--border-light);
  display: inline-block;
}

@media (max-width: 768px) {
  .counter-filters {
    padding: 20px;
    margin: 20px;
  }
  
  .sort-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .filter-controls {
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }
  
  .filter-input, .filter-select {
    width: 200px;
  }
  
  .apply-btn, .clear-btn {
    width: 200px;
  }
}
</style>