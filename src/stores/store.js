import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth',{
  state: () => ({ token: localStorage.getItem("auth-token") !== "null" ? localStorage.getItem("auth-token") : null }),
      getters: {
    isAuthenticated: (state) => !!state.token,
        getToken() {
            return this.token
        }
    },
    actions:{
        addToken(token){
          this.token = token
          localStorage.setItem("auth-token", token)
        }
    }
})
