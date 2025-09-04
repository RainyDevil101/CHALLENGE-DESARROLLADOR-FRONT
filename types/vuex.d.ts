declare module 'vuex' {
  export function createStore<S>(options: any): Store<S>;
  export function useStore<T = any>(): Store<T>;

  export interface Store<S> {
    state: S;
    getters: any;
    dispatch(type: string, payload?: any): any;
    commit(type: string, payload?: any): any;
  }
}

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $store: any;
  }
}
