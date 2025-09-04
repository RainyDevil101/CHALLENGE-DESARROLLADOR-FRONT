import type { VuexContext, Counter, Filters } from '../types';
import { MUTATION_TYPES, ACTION_TYPES } from './constants';

export const actions = {
  [ACTION_TYPES.INITIALIZE_STORE]({ dispatch }: VuexContext) {
    dispatch(ACTION_TYPES.LOAD_COUNTERS);
    dispatch(ACTION_TYPES.LOAD_FILTERS);
  },

  [ACTION_TYPES.LOAD_COUNTERS]({ commit }: VuexContext) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const savedCounters = localStorage.getItem('counters');
        if (savedCounters) {
          const counters: Counter[] = JSON.parse(savedCounters);
          commit(MUTATION_TYPES.SET_COUNTERS, counters);
        }
      }
    } catch (error) {
      console.error('Error loading counters:', error);
    }
  },

  [ACTION_TYPES.SAVE_COUNTERS]({ state }: VuexContext) {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('counters', JSON.stringify(state.counters));
      }
    } catch (error) {
      console.error('Error saving counters:', error);
    }
  },

  [ACTION_TYPES.ADD_COUNTER](
    { commit, state, dispatch }: VuexContext,
    name: string
  ) {
    if (state.counters.length >= 20) {
      throw new Error('Cannot create more than 20 counters');
    }

    if (!name || name.trim() === '') {
      throw new Error('Counter name cannot be empty');
    }

    if (name.length > 20) {
      throw new Error('Counter name cannot have more than 20 characters');
    }

    const newCounter: Counter = {
      id: Date.now(),
      name: name.trim(),
      value: 0,
    };

    commit(MUTATION_TYPES.ADD_COUNTER, newCounter);
    dispatch(ACTION_TYPES.SAVE_COUNTERS);
  },

  [ACTION_TYPES.DELETE_COUNTER]({ commit, dispatch }: VuexContext, id: number) {
    commit(MUTATION_TYPES.DELETE_COUNTER, id);
    dispatch(ACTION_TYPES.SAVE_COUNTERS);
  },

  [ACTION_TYPES.INCREMENT_COUNTER](
    { commit, dispatch }: VuexContext,
    id: number
  ) {
    commit(MUTATION_TYPES.INCREMENT_COUNTER, id);
    dispatch(ACTION_TYPES.SAVE_COUNTERS);
  },

  [ACTION_TYPES.DECREMENT_COUNTER](
    { commit, dispatch }: VuexContext,
    id: number
  ) {
    commit(MUTATION_TYPES.DECREMENT_COUNTER, id);
    dispatch(ACTION_TYPES.SAVE_COUNTERS);
  },

  [ACTION_TYPES.LOAD_FILTERS]({ commit }: VuexContext) {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        const savedFilters = sessionStorage.getItem('filters');
        if (savedFilters) {
          const filters: Partial<Filters> = JSON.parse(savedFilters);
          if (filters.sort && filters.direction) {
            commit(MUTATION_TYPES.SET_SORT, {
              sort: filters.sort,
              direction: filters.direction,
            });
          }
          if (filters.filterValue !== null && filters.filterType) {
            commit(MUTATION_TYPES.SET_FILTER_VALUE, {
              value: filters.filterValue,
              type: filters.filterType,
            });
          }
        }
      }
    } catch (error) {
      console.error('Error loading filters:', error);
    }
  },

  [ACTION_TYPES.SAVE_FILTERS]({ state }: VuexContext) {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        sessionStorage.setItem('filters', JSON.stringify(state.filters));
      }
    } catch (error) {
      console.error('Error saving filters:', error);
    }
  },

  [ACTION_TYPES.CHANGE_SORT](
    { commit, dispatch }: VuexContext,
    payload: { sort: 'name' | 'value'; direction: 'asc' | 'desc' }
  ) {
    commit(MUTATION_TYPES.SET_SORT, payload);
    dispatch(ACTION_TYPES.SAVE_FILTERS);
  },

  [ACTION_TYPES.APPLY_FILTER_VALUE](
    { commit, dispatch }: VuexContext,
    payload: { value: number; type: 'greater' | 'less' }
  ) {
    commit(MUTATION_TYPES.SET_FILTER_VALUE, payload);
    dispatch(ACTION_TYPES.SAVE_FILTERS);
  },

  [ACTION_TYPES.CLEAR_FILTERS]({ commit, dispatch }: VuexContext) {
    commit(MUTATION_TYPES.CLEAR_FILTERS);
    dispatch(ACTION_TYPES.SAVE_FILTERS);
  },
  
  [ACTION_TYPES.UPDATE_SEARCH_QUERY]({ commit, dispatch }: VuexContext, query: string) {
    commit(MUTATION_TYPES.SET_SEARCH_QUERY, query);
    dispatch(ACTION_TYPES.SAVE_FILTERS);
  },
};
