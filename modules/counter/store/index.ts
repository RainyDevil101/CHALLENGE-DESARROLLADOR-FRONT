import { state } from './state'
import { mutations } from './mutations'
import { actions } from './actions'
import { getters } from './getters'

export const counterModule = {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}

export { state, mutations, actions, getters }
export { MUTATION_TYPES, ACTION_TYPES, GETTER_TYPES } from './constants'