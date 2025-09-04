import type { State } from '../types'

export const state: State = {
  counters: [],
  filters: {
    sort: 'name',
    direction: 'asc',
    filterValue: null,
    filterLimit: null,
    filterType: null,
    searchQuery: ''
  }
}
