import type { State, Counter } from '../types'
import { GETTER_TYPES } from './constants'

export const getters = {
  // Getters for counters
  [GETTER_TYPES.FILTERED_COUNTERS]: (state: State): Counter[] => {
    let counters = [...state.counters]
    
    // Apply search filter
    if (state.filters.searchQuery && state.filters.searchQuery.trim() !== '') {
      const searchTerm = state.filters.searchQuery.toLowerCase().trim()
      counters = counters.filter(c => 
        c.name.toLowerCase().includes(searchTerm)
      )
    }
    
    // Apply value filters
    if (state.filters.filterValue !== null && state.filters.filterType) {
      if (state.filters.filterType === 'greater') {
        counters = counters.filter(c => c.value > state.filters.filterValue!)
      } else if (state.filters.filterType === 'less') {
        counters = counters.filter(c => c.value < state.filters.filterValue!)
      } else if (state.filters.filterType === 'between' && state.filters.filterLimit !== null) {
        counters = counters.filter(c => 
          c.value >= state.filters.filterValue! && c.value <= state.filters.filterLimit!
        )
      }
    }
    
    // Apply sorting
    counters.sort((a, b) => {
      let valueA: string | number, valueB: string | number
      
      if (state.filters.sort === 'name') {
        valueA = a.name.toLowerCase()
        valueB = b.name.toLowerCase()
      } else {
        valueA = a.value
        valueB = b.value
      }
      
      if (state.filters.direction === 'asc') {
        return valueA > valueB ? 1 : -1
      } else {
        return valueA < valueB ? 1 : -1
      }
    })
    
    return counters
  },
  
  [GETTER_TYPES.TOTAL_COUNTERS]: (state: State): number => {
    return state.counters.reduce((total, counter) => total + counter.value, 0)
  },
  
  [GETTER_TYPES.CAN_ADD_COUNTER]: (state: State): boolean => {
    return state.counters.length < 20
  },
  
  [GETTER_TYPES.AVAILABLE_COUNTERS]: (state: State): number => {
    return 20 - state.counters.length
  }
}
