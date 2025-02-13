import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios';
import router from "@/router/index.js";

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        error: null,
        loading: false,
        token: localStorage.getItem("token")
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
        login(username, password) {
            console.log(username, password)
            fetch("http://localhost:8080/api/auth/login", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            })
                .then(result => result.json())
                .then(data => {
                    console.log(" Login btn geklickt")
                    localStorage.setItem('token', data.jwt);
                    console.log(data.jwt);
                    this.token = data.jwt;
                    router.push({name: 'dashboard'});
                    console.log(data)
                })
                .catch(error => {
                    console.log(error)
                })
        }
    }
})
