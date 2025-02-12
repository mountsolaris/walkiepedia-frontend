import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        error: null,
        loading: false,
    }),
    actions: {
        register(username, email, password) {
            this.loading = true;
            this.error = null;
            axios.post("/api/auth/register", {
                username,
                email,
                password
            })
                .then((response) => {
                    this.user = response.data;
                    console.log('Erfolgreich registriert:', this.user);
                })
                .catch((error) => {
                    this.error = error.response ? error.response.data : 'Es gab einen Fehler';
                    console.error('Fehler bei der Registrierung:', this.error);
                })
                .finally(() => {
                    this.loading = false;
                })
        },
        addToken(token) {
            this.token = token;
        }
    }
})
