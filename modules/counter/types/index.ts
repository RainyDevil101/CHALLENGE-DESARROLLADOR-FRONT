// Types for counters
export interface Counter {
  id: number
  name: string
  value: number
}

// Types for filters
export interface Filters {
  sort: 'name' | 'value'
  direction: 'asc' | 'desc'
  filterValue: number | null
  filterLimit: number | null
  filterType: 'greater' | 'less' | 'between' | null
  searchQuery: string
}

// Main application state
export interface State {
  counters: Counter[]
  filters: Filters
}

// Types for action payloads
export interface SortPayload {
  sort: 'name' | 'value'
  direction: 'asc' | 'desc'
}

export interface FilterValuePayload {
  value: number
  limit?: number
  type: 'greater' | 'less' | 'between'
}

// Types for Vuex context
export interface VuexContext {
  commit: any
  dispatch: any
  state: State
  getters: any
}
