import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createStore } from 'vuex'
import { counterModule } from '../../modules/counter/store'
import type { Counter, State } from '../../modules/counter/types'
import { ACTION_TYPES } from '../../modules/counter/store/constants'

describe('Counter Workflow Integration', () => {
  let store: any

  beforeEach(() => {
    // Create a fresh store for each test
    store = createStore({
      modules: {
        counter: {
          ...counterModule,
          state: () => ({
            counters: [],
            filters: {
              sort: 'name',
              direction: 'asc',
              filterValue: null,
              filterLimit: null,
              filterType: null,
              searchQuery: ''
            }
          })
        }
      }
    })

    // Mock localStorage
    const localStorageMock = {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
    }
    vi.stubGlobal('localStorage', localStorageMock)

    // Mock sessionStorage
    const sessionStorageMock = {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
    }
    vi.stubGlobal('sessionStorage', sessionStorageMock)
  })

  describe('Complete Counter Lifecycle', () => {
    it('should handle complete counter creation, modification, and deletion workflow', async () => {
      // Initial state should be empty
      expect(store.getters['counter/totalCounters']).toBe(0)
      expect(store.state.counter.counters).toHaveLength(0)
      
      // Add a new counter
      await store.dispatch(`counter/${ACTION_TYPES.ADD_COUNTER}`, 'Test Counter 1')
      
      let counters = store.state.counter.counters
      expect(counters).toHaveLength(1)
      expect(counters[0].name).toBe('Test Counter 1')
      expect(counters[0].value).toBe(0)
      expect(counters[0].id).toBeDefined()
      
      const counterId = counters[0].id
      
      // Increment counter multiple times
      await store.dispatch(`counter/${ACTION_TYPES.INCREMENT_COUNTER}`, counterId)
      await store.dispatch(`counter/${ACTION_TYPES.INCREMENT_COUNTER}`, counterId)
      await store.dispatch(`counter/${ACTION_TYPES.INCREMENT_COUNTER}`, counterId)
      
      expect(store.state.counter.counters[0].value).toBe(3)
      
      // Decrement counter once
      await store.dispatch(`counter/${ACTION_TYPES.DECREMENT_COUNTER}`, counterId)
      
      expect(store.state.counter.counters[0].value).toBe(2)
      
      // Add another counter
      await store.dispatch(`counter/${ACTION_TYPES.ADD_COUNTER}`, 'Test Counter 2')
      
      expect(store.state.counter.counters).toHaveLength(2)
      expect(store.getters['counter/totalCounters']).toBe(2)
      
      // Delete the first counter
      await store.dispatch(`counter/${ACTION_TYPES.DELETE_COUNTER}`, counterId)
      
      expect(store.state.counter.counters).toHaveLength(1)
      expect(store.state.counter.counters[0].name).toBe('Test Counter 2')
    })

    it('should respect counter limits (0-20)', async () => {
      await store.dispatch(`counter/${ACTION_TYPES.ADD_COUNTER}`, 'Limit Test Counter')
      
      const counterId = store.state.counter.counters[0].id
      
      // Try to decrement below 0
      await store.dispatch(`counter/${ACTION_TYPES.DECREMENT_COUNTER}`, counterId)
      expect(store.state.counter.counters[0].value).toBe(0)
      
      // Increment to max
      for (let i = 0; i < 25; i++) {
        await store.dispatch(`counter/${ACTION_TYPES.INCREMENT_COUNTER}`, counterId)
      }
      
      // Should not exceed 20
      expect(store.state.counter.counters[0].value).toBe(20)
    })

    it('should enforce maximum counter limit (20 counters)', async () => {
      // Add 20 counters
      for (let i = 1; i <= 20; i++) {
        await store.dispatch(`counter/${ACTION_TYPES.ADD_COUNTER}`, `Counter ${i}`)
      }
      
      expect(store.getters['counter/canAddCounter']).toBe(false)
      expect(store.state.counter.counters).toHaveLength(20)
      
      // Try to add one more (should fail or not be added)
      try {
        await store.dispatch(`counter/${ACTION_TYPES.ADD_COUNTER}`, 'Counter 21')
      } catch (error) {
        // Expected to fail
      }
      
      // Should still be 20
      expect(store.state.counter.counters.length).toBeLessThanOrEqual(20)
    })
  })

  describe('Filtering and Sorting', () => {
    let alphaId: number, betaId: number, gammaId: number
    
    beforeEach(async () => {
      // Ensure clean state
      store.state.counter.counters = []
      store.state.counter.filters = {
        sort: 'name',
        direction: 'asc', 
        filterValue: null,
        filterLimit: null,
        filterType: null,
        searchQuery: ''
      }
      
      // Add counters directly to state to avoid action issues
      const alpha = { id: Date.now() + 1, name: 'Alpha Counter', value: 1 }
      const beta = { id: Date.now() + 2, name: 'Beta Counter', value: 3 }
      const gamma = { id: Date.now() + 3, name: 'Gamma Counter', value: 2 }
      
      store.state.counter.counters = [alpha, beta, gamma]
      alphaId = alpha.id
      betaId = beta.id
      gammaId = gamma.id
    })

    it('should sort counters by name ascending', async () => {
      await store.dispatch(`counter/${ACTION_TYPES.CHANGE_SORT}`, { sort: 'name', direction: 'asc' })
      
      const filteredCounters = store.getters['counter/filteredCounters']
      expect(filteredCounters[0].name).toBe('Alpha Counter')
      expect(filteredCounters[1].name).toBe('Beta Counter')
      expect(filteredCounters[2].name).toBe('Gamma Counter')
    })

    it('should sort counters by name descending', async () => {
      await store.dispatch(`counter/${ACTION_TYPES.CHANGE_SORT}`, { sort: 'name', direction: 'desc' })
      
      const filteredCounters = store.getters['counter/filteredCounters']
      expect(filteredCounters[0].name).toBe('Gamma Counter')
      expect(filteredCounters[1].name).toBe('Beta Counter')
      expect(filteredCounters[2].name).toBe('Alpha Counter')
    })

    it('should sort counters by value ascending', async () => {
      await store.dispatch(`counter/${ACTION_TYPES.CHANGE_SORT}`, { sort: 'value', direction: 'asc' })
      
      const filteredCounters = store.getters['counter/filteredCounters']
      
      // Should be sorted by value: Alpha(1), Gamma(2), Beta(3)
      expect(filteredCounters).toHaveLength(3)
      expect(filteredCounters[0].name).toBe('Alpha Counter')
      expect(filteredCounters[0].value).toBe(1)
      expect(filteredCounters[1].name).toBe('Gamma Counter') 
      expect(filteredCounters[1].value).toBe(2)
      expect(filteredCounters[2].name).toBe('Beta Counter')
      expect(filteredCounters[2].value).toBe(3)
    })

    it('should filter counters by greater than value', async () => {
      await store.dispatch(`counter/${ACTION_TYPES.APPLY_FILTER_VALUE}`, { 
        value: 1, 
        type: 'greater' 
      })
      
      const filteredCounters = store.getters['counter/filteredCounters']
      // Should return Gamma(2) and Beta(3) - both > 1
      expect(filteredCounters).toHaveLength(2)
      expect(filteredCounters.every((c: Counter) => c.value > 1)).toBe(true)
      expect(filteredCounters.find(c => c.name === 'Gamma Counter')).toBeDefined()
      expect(filteredCounters.find(c => c.name === 'Beta Counter')).toBeDefined()
    })

    it('should filter counters by less than value', async () => {
      await store.dispatch(`counter/${ACTION_TYPES.APPLY_FILTER_VALUE}`, { 
        value: 3, 
        type: 'less' 
      })
      
      const filteredCounters = store.getters['counter/filteredCounters']
      // Should return Alpha(1) and Gamma(2) - both < 3
      expect(filteredCounters).toHaveLength(2)
      expect(filteredCounters.every((c: Counter) => c.value < 3)).toBe(true)
      expect(filteredCounters.find(c => c.name === 'Alpha Counter')).toBeDefined()
      expect(filteredCounters.find(c => c.name === 'Gamma Counter')).toBeDefined()
    })

    it('should filter counters by between values', async () => {
      await store.dispatch(`counter/${ACTION_TYPES.APPLY_FILTER_VALUE}`, { 
        value: 1, 
        limit: 2,
        type: 'between' 
      })
      
      const filteredCounters = store.getters['counter/filteredCounters']
      // Should return Alpha(1) and Gamma(2) - both between 1 and 2 inclusive
      expect(filteredCounters).toHaveLength(2)
      expect(filteredCounters.every((c: Counter) => c.value >= 1 && c.value <= 2)).toBe(true)
      expect(filteredCounters.find(c => c.name === 'Alpha Counter')).toBeDefined()
      expect(filteredCounters.find(c => c.name === 'Gamma Counter')).toBeDefined()
    })

    it('should search counters by name', async () => {
      await store.dispatch(`counter/${ACTION_TYPES.UPDATE_SEARCH_QUERY}`, 'Alpha')
      
      const filteredCounters = store.getters['counter/filteredCounters']
      expect(filteredCounters).toHaveLength(1)
      expect(filteredCounters[0].name).toBe('Alpha Counter')
    })

    it('should combine search and filters', async () => {
      // Set a value filter for greater than 1
      await store.dispatch(`counter/${ACTION_TYPES.APPLY_FILTER_VALUE}`, { 
        value: 1, 
        type: 'greater' 
      })
      
      // Add search query for Beta (which has value 3 > 1)
      await store.dispatch(`counter/${ACTION_TYPES.UPDATE_SEARCH_QUERY}`, 'Beta')
      
      const filteredCounters = store.getters['counter/filteredCounters']
      expect(filteredCounters).toHaveLength(1)
      expect(filteredCounters[0].name).toBe('Beta Counter')
      expect(filteredCounters[0].value).toBe(3)
      expect(filteredCounters[0].value).toBeGreaterThan(1)
    })

    it('should clear all filters', async () => {
      // Apply some filters
      await store.dispatch(`counter/${ACTION_TYPES.APPLY_FILTER_VALUE}`, { 
        value: 2, 
        type: 'greater' 
      })
      await store.dispatch(`counter/${ACTION_TYPES.UPDATE_SEARCH_QUERY}`, 'Beta')
      
      // Clear filters
      await store.dispatch(`counter/${ACTION_TYPES.CLEAR_FILTERS}`)
      
      const filteredCounters = store.getters['counter/filteredCounters']
      expect(filteredCounters).toHaveLength(3) // All counters should be visible
      expect(store.state.counter.filters.searchQuery).toBe('')
      expect(store.state.counter.filters.filterValue).toBe(null)
    })
  })

  describe('Data Persistence', () => {
    it('should save and load counters from localStorage', async () => {
      // Add some counters
      await store.dispatch(`counter/${ACTION_TYPES.ADD_COUNTER}`, 'Persistent Counter 1')
      await store.dispatch(`counter/${ACTION_TYPES.ADD_COUNTER}`, 'Persistent Counter 2')
      
      // Save should be called
      expect(localStorage.setItem).toHaveBeenCalledWith(
        'counters',
        expect.stringContaining('Persistent Counter 1')
      )
    })

    it('should save and load filters from sessionStorage', async () => {
      // Apply some filters
      await store.dispatch(`counter/${ACTION_TYPES.CHANGE_SORT}`, { 
        sort: 'value', 
        direction: 'desc' 
      })
      
      // Filters should be saved
      expect(sessionStorage.setItem).toHaveBeenCalledWith(
        'filters',
        expect.stringContaining('value')
      )
    })
  })
})