import { computed } from 'vue';
import type { SortPayload, FilterValuePayload } from '../types';
import { ACTION_TYPES, GETTER_TYPES } from '../store';
import store from '../../../store';

export const useCounters = () => {
  const counters = computed(
    () => store.state.counter.counters || []
  );
  const filteredCounters = computed(
    () => store.getters['counter/' + GETTER_TYPES.FILTERED_COUNTERS] || []
  );
  const totalCounters = computed(
    () => store.getters['counter/' + GETTER_TYPES.TOTAL_COUNTERS] || 0
  );
  const canAddCounter = computed(
    () => store.getters['counter/' + GETTER_TYPES.CAN_ADD_COUNTER] ?? true
  );
  const availableCounters = computed(
    () => store.getters['counter/' + GETTER_TYPES.AVAILABLE_COUNTERS] ?? 20
  );
  const filters = computed(() => store.state.counter.filters || {});

  const addCounter = (name: string) => {
    return store.dispatch('counter/' + ACTION_TYPES.ADD_COUNTER, name);
  };

  const deleteCounter = (id: number) => {
    return store.dispatch('counter/' + ACTION_TYPES.DELETE_COUNTER, id);
  };

  const incrementCounter = (id: number) => {
    return store.dispatch('counter/' + ACTION_TYPES.INCREMENT_COUNTER, id);
  };

  const decrementCounter = (id: number) => {
    return store.dispatch('counter/' + ACTION_TYPES.DECREMENT_COUNTER, id);
  };

  const changeSort = (payload: SortPayload) => {
    return store.dispatch('counter/' + ACTION_TYPES.CHANGE_SORT, payload);
  };

  const applyFilterValue = (payload: FilterValuePayload) => {
    return store.dispatch(
      'counter/' + ACTION_TYPES.APPLY_FILTER_VALUE,
      payload
    );
  };

  const clearFilters = () => {
    return store.dispatch('counter/' + ACTION_TYPES.CLEAR_FILTERS);
  };

  const updateSearchQuery = (query: string) => {
    return store.dispatch('counter/' + ACTION_TYPES.UPDATE_SEARCH_QUERY, query);
  };

  const initializeStore = () => {
    return store.dispatch('counter/' + ACTION_TYPES.INITIALIZE_STORE);
  };

  return {
    // State
    counters,
    filteredCounters,
    totalCounters,
    canAddCounter,
    availableCounters,
    filters,

    // Actions
    addCounter,
    deleteCounter,
    incrementCounter,
    decrementCounter,
    changeSort,
    applyFilterValue,
    clearFilters,
    updateSearchQuery,
    initializeStore,
  };
};
