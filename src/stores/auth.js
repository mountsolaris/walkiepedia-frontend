import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios';
import router from "@/router/index.js";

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
        },
        login(username, password) {
            fetch("http://localhost:8080/api/auth/login", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: username.value,
                    password: password.value
                })
            })
                .then(result => result.json())
                .then(data => {
                    console.log(" Login btn geklickt")
                    this.store.addToken(data.jwt)
                    localStorage.setItem('token', data.jwt);
                    router.push({name: 'dashboard'});
                    console.log(data)
                })
                .catch(error => {
                    console.log(error)
                })
        }
    }
})
