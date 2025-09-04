import { describe, it, expect, beforeEach } from 'vitest'
import { mutations } from '../../modules/counter/store/mutations'
import { MUTATION_TYPES } from '../../modules/counter/store/constants'
import type { State, Counter } from '../../modules/counter/types'

describe('Counter Store Mutations', () => {
  let state: State

  beforeEach(() => {
    // Reset state before each test
    state = {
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
  })

  describe('SET_COUNTERS', () => {
    it('should set the counters array', () => {
      const counters: Counter[] = [
        { id: 1, name: 'Test Counter 1', value: 5 },
        { id: 2, name: 'Test Counter 2', value: 10 }
      ]

      mutations[MUTATION_TYPES.SET_COUNTERS](state, counters)

      expect(state.counters).toEqual(counters)
      expect(state.counters).toHaveLength(2)
    })
  })

  describe('ADD_COUNTER', () => {
    it('should add a new counter to the array', () => {
      const newCounter: Counter = { id: 1, name: 'New Counter', value: 0 }

      mutations[MUTATION_TYPES.ADD_COUNTER](state, newCounter)

      expect(state.counters).toHaveLength(1)
      expect(state.counters[0]).toEqual(newCounter)
    })

    it('should add multiple counters', () => {
      const counter1: Counter = { id: 1, name: 'Counter 1', value: 0 }
      const counter2: Counter = { id: 2, name: 'Counter 2', value: 5 }

      mutations[MUTATION_TYPES.ADD_COUNTER](state, counter1)
      mutations[MUTATION_TYPES.ADD_COUNTER](state, counter2)

      expect(state.counters).toHaveLength(2)
      expect(state.counters).toContain(counter1)
      expect(state.counters).toContain(counter2)
    })
  })

  describe('DELETE_COUNTER', () => {
    beforeEach(() => {
      state.counters = [
        { id: 1, name: 'Counter 1', value: 5 },
        { id: 2, name: 'Counter 2', value: 10 },
        { id: 3, name: 'Counter 3', value: 15 }
      ]
    })

    it('should remove counter by id', () => {
      mutations[MUTATION_TYPES.DELETE_COUNTER](state, 2)

      expect(state.counters).toHaveLength(2)
      expect(state.counters.find(c => c.id === 2)).toBeUndefined()
      expect(state.counters.find(c => c.id === 1)).toBeDefined()
      expect(state.counters.find(c => c.id === 3)).toBeDefined()
    })

    it('should not affect state if counter id does not exist', () => {
      const originalLength = state.counters.length

      mutations[MUTATION_TYPES.DELETE_COUNTER](state, 999)

      expect(state.counters).toHaveLength(originalLength)
    })
  })

  describe('INCREMENT_COUNTER', () => {
    beforeEach(() => {
      state.counters = [
        { id: 1, name: 'Counter 1', value: 5 },
        { id: 2, name: 'Counter 2', value: 19 },
        { id: 3, name: 'Counter 3', value: 20 }  // At max
      ]
    })

    it('should increment counter value by 1', () => {
      mutations[MUTATION_TYPES.INCREMENT_COUNTER](state, 1)

      const counter = state.counters.find(c => c.id === 1)
      expect(counter?.value).toBe(6)
    })

    it('should not increment beyond max value of 20', () => {
      mutations[MUTATION_TYPES.INCREMENT_COUNTER](state, 3)

      const counter = state.counters.find(c => c.id === 3)
      expect(counter?.value).toBe(20) // Should remain at 20
    })

    it('should increment counter at 19 to 20', () => {
      mutations[MUTATION_TYPES.INCREMENT_COUNTER](state, 2)

      const counter = state.counters.find(c => c.id === 2)
      expect(counter?.value).toBe(20)
    })

    it('should not affect other counters', () => {
      const originalValues = state.counters.map(c => ({ id: c.id, value: c.value }))

      mutations[MUTATION_TYPES.INCREMENT_COUNTER](state, 1)

      expect(state.counters.find(c => c.id === 2)?.value).toBe(originalValues[1].value)
      expect(state.counters.find(c => c.id === 3)?.value).toBe(originalValues[2].value)
    })
  })

  describe('DECREMENT_COUNTER', () => {
    beforeEach(() => {
      state.counters = [
        { id: 1, name: 'Counter 1', value: 5 },
        { id: 2, name: 'Counter 2', value: 1 }, // Near min
        { id: 3, name: 'Counter 3', value: 0 }  // At min
      ]
    })

    it('should decrement counter value by 1', () => {
      mutations[MUTATION_TYPES.DECREMENT_COUNTER](state, 1)

      const counter = state.counters.find(c => c.id === 1)
      expect(counter?.value).toBe(4)
    })

    it('should not decrement below min value of 0', () => {
      mutations[MUTATION_TYPES.DECREMENT_COUNTER](state, 3)

      const counter = state.counters.find(c => c.id === 3)
      expect(counter?.value).toBe(0) // Should remain at 0
    })

    it('should decrement counter at 1 to 0', () => {
      mutations[MUTATION_TYPES.DECREMENT_COUNTER](state, 2)

      const counter = state.counters.find(c => c.id === 2)
      expect(counter?.value).toBe(0)
    })
  })

  describe('SET_SORT', () => {
    it('should set sort field and direction', () => {
      mutations[MUTATION_TYPES.SET_SORT](state, { sort: 'value', direction: 'desc' })

      expect(state.filters.sort).toBe('value')
      expect(state.filters.direction).toBe('desc')
    })
  })

  describe('SET_FILTER_VALUE', () => {
    it('should set filter value and type', () => {
      mutations[MUTATION_TYPES.SET_FILTER_VALUE](state, { 
        value: 10, 
        type: 'greater' 
      })

      expect(state.filters.filterValue).toBe(10)
      expect(state.filters.filterType).toBe('greater')
      expect(state.filters.filterLimit).toBe(null)
    })

    it('should set filter with limit for between type', () => {
      mutations[MUTATION_TYPES.SET_FILTER_VALUE](state, { 
        value: 5, 
        limit: 15,
        type: 'between' 
      })

      expect(state.filters.filterValue).toBe(5)
      expect(state.filters.filterLimit).toBe(15)
      expect(state.filters.filterType).toBe('between')
    })
  })

  describe('CLEAR_FILTERS', () => {
    beforeEach(() => {
      // Set some filters first
      state.filters = {
        sort: 'value',
        direction: 'desc',
        filterValue: 10,
        filterLimit: 15,
        filterType: 'between',
        searchQuery: 'test search'
      }
    })

    it('should clear all filters except sort', () => {
      mutations[MUTATION_TYPES.CLEAR_FILTERS](state)

      expect(state.filters.filterValue).toBe(null)
      expect(state.filters.filterType).toBe(null)
      expect(state.filters.filterLimit).toBe(null)
      expect(state.filters.searchQuery).toBe('')
      
      // Sort should remain unchanged
      expect(state.filters.sort).toBe('value')
      expect(state.filters.direction).toBe('desc')
    })
  })

  describe('SET_SEARCH_QUERY', () => {
    it('should set search query', () => {
      mutations[MUTATION_TYPES.SET_SEARCH_QUERY](state, 'my search')

      expect(state.filters.searchQuery).toBe('my search')
    })

    it('should update existing search query', () => {
      state.filters.searchQuery = 'old search'
      
      mutations[MUTATION_TYPES.SET_SEARCH_QUERY](state, 'new search')

      expect(state.filters.searchQuery).toBe('new search')
    })
  })
})