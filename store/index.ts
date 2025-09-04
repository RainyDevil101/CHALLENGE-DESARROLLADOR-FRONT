import { createStore } from 'vuex'
import { counterModule } from '../modules/counter/store'

const store = createStore({
  modules: {
    counter: counterModule
  },
})

export default store

// Re-export counter module constants for backwards compatibility
export { MUTATION_TYPES, ACTION_TYPES, GETTER_TYPES } from '../modules/counter/store'
