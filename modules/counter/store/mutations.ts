import type { State, Counter, SortPayload, FilterValuePayload } from '../types'
import { MUTATION_TYPES } from './constants'

export const mutations = {
  // Mutations for counters
  [MUTATION_TYPES.SET_COUNTERS](state: State, counters: Counter[]) {
    state.counters = counters
  },
  
  [MUTATION_TYPES.ADD_COUNTER](state: State, counter: Counter) {
    state.counters.push(counter)
  },
  
  [MUTATION_TYPES.DELETE_COUNTER](state: State, id: number) {
    state.counters = state.counters.filter(c => c.id !== id)
  },
  
  [MUTATION_TYPES.INCREMENT_COUNTER](state: State, id: number) {
    const counter = state.counters.find(c => c.id === id)
    if (counter && counter.value < 20) {
      console.log('Incrementing counter', counter, counter.value)
      counter.value++
    }
  },
  
  [MUTATION_TYPES.DECREMENT_COUNTER](state: State, id: number) {
    const counter = state.counters.find(c => c.id === id)
    if (counter && counter.value > 0) {
      counter.value--
    }
  },
  
  // Mutations for filters
  [MUTATION_TYPES.SET_SORT](state: State, payload: SortPayload) {
    state.filters.sort = payload.sort
    state.filters.direction = payload.direction
  },
  
  [MUTATION_TYPES.SET_FILTER_VALUE](state: State, payload: FilterValuePayload) {
    state.filters.filterValue = payload.value
    state.filters.filterType = payload.type
    state.filters.filterLimit = payload.limit || null
  },
  
  [MUTATION_TYPES.CLEAR_FILTERS](state: State) {
    state.filters.filterValue = null
    state.filters.filterType = null
    state.filters.filterLimit = null
    state.filters.searchQuery = ''
  },
  
  [MUTATION_TYPES.SET_SEARCH_QUERY](state: State, query: string) {
    state.filters.searchQuery = query
  }
}
