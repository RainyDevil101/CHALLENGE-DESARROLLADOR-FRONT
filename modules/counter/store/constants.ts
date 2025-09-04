// Constants for mutation names
export const MUTATION_TYPES = {
  // Counters
  SET_COUNTERS: 'SET_COUNTERS',
  ADD_COUNTER: 'ADD_COUNTER',
  DELETE_COUNTER: 'DELETE_COUNTER',
  INCREMENT_COUNTER: 'INCREMENT_COUNTER',
  DECREMENT_COUNTER: 'DECREMENT_COUNTER',
  
  // Filters
  SET_SORT: 'SET_SORT',
  SET_FILTER_VALUE: 'SET_FILTER_VALUE',
  CLEAR_FILTERS: 'CLEAR_FILTERS',
  SET_SEARCH_QUERY: 'SET_SEARCH_QUERY'
} as const

// Constants for action names
export const ACTION_TYPES = {
  // Counters
  LOAD_COUNTERS: 'loadCounters',
  SAVE_COUNTERS: 'saveCounters',
  ADD_COUNTER: 'addCounter',
  DELETE_COUNTER: 'deleteCounter',
  INCREMENT_COUNTER: 'incrementCounter',
  DECREMENT_COUNTER: 'decrementCounter',
  
  // Filters
  LOAD_FILTERS: 'loadFilters',
  SAVE_FILTERS: 'saveFilters',
  CHANGE_SORT: 'changeSort',
  APPLY_FILTER_VALUE: 'applyFilterValue',
  CLEAR_FILTERS: 'clearFilters',
  UPDATE_SEARCH_QUERY: 'updateSearchQuery',
  
  // Initialization
  INITIALIZE_STORE: 'initializeStore'
} as const

// Constants for getter names
export const GETTER_TYPES = {
  FILTERED_COUNTERS: 'filteredCounters',
  TOTAL_COUNTERS: 'totalCounters',
  CAN_ADD_COUNTER: 'canAddCounter',
  AVAILABLE_COUNTERS: 'availableCounters'
} as const
