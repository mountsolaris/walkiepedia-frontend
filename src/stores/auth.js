import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import axios from 'axios';
import router from "@/router/index.js";

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: [],
        error: null,
        loading: false,
        token: localStorage.getItem("token"),
        role: localStorage.getItem("role"),
        updatedMessage: ""
    }),
    getters: {
        isLoggedIn: (state) => !!state.token,
        isAdmin: (state) => state.role === 'ADMIN'
    },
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
                    console.log("Empfangene Daten:", data); // Debugging

                    if (data.jwt && data.role) {
                        this.token = data.jwt;
                        this.role = data.role;
                        localStorage.setItem('token', this.token);
                        localStorage.setItem('role', this.role);
                        console.log("Token gespeichert:", localStorage.getItem('token'));
                        console.log("Rolle gespeichert:", localStorage.getItem('role'));

                        if (data.role === 'Administrator') {
                            console.log("Navigiere zu Admin...");
                            console.log("Das ist in meinem Store " + this.user)
                            router.push({name: 'admin'});
                        } else {
                            console.log("Navigiere zu Dashboard...");
                            router.push({name: 'dashboard'});
                        }
                    } else {
                        console.log("Fehler: JWT oder Rolle fehlt in der Antwort");
                    }
                })
                .catch(error => {
                    console.log(error)
                })
        },
        logout() {
            this.token = null;
            this.role = null;
            localStorage.removeItem('token');
            localStorage.removeItem('role');
        },
        getAllUsers() {
            fetch("http://localhost:8080/api/auth/allUsers")
                .then(result => result.json())
                .then(data => {
                    console.log("Empfangene Daten:", data); // Debugging
                    for (let users of data) {
                        console.log(users)
                        this.user.push(users)
                    }
                })
                .catch(error => {
                    console.log(error)
                })
        },
        deleteUser(userId) {
            console.log(userId)
            fetch("http://localhost:8080/api/auth/deleteUser" + "/" + userId, {
                method: 'DELETE'
            })
                .then(result => result.json())
                .then(data => {
                    const deletedUser = this.user.findIndex(user => user.userId === userId)
                    this.user.splice(deletedUser,1)
                                })
                .catch(error => {
                    console.log(error)
                })
        },
        editUser(id, updatedUser){
            console.log(updatedUser)
            fetch(`http://localhost:8080/api/auth/editUser/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(
                  updatedUser
                )
            })
                .then(result => result.json())
                .then(data => {
                    this.updatedMessage = "User erfolgreich geändert.";
                    console.log("Empfangene Daten:", data); // Debugging
                })
                .catch(error => {
                    console.log(error)
                })
        }
    }
})
