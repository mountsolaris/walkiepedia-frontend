import {defineStore} from 'pinia';
import router from "@/router/index.js";
import api from "@/services/api.js";

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: {},
        users: [],
        error: null,
        token: localStorage.getItem("token") || null, // ✅ Fix: token explizit aus state
        role: localStorage.getItem("role") || null, // ✅ Fix: role explizit aus state
        updatedMessage: "",
        errorMessage: ""
    }),
    getters: {
        isLoggedIn: (state) => !!state.token,
        isAdmin: (state) => state.role === 'Administrator'
    },
    actions: {
        async register(username, email, password) {
            this.error = null;
            try {
                const response = await api.post("/api/auth/register", {username, email, password});
                const data = response.data;
                console.log('Erfolgreich registriert:', data);

                if (data.jwt && data.role) {
                    this.token = data.jwt;
                    this.role = data.role;
                    localStorage.setItem('token', this.token);
                    localStorage.setItem('role', this.role);
                    this.user = data.user;

                    // ✅ Sicherstellen, dass `role` korrekt interpretiert wird
                    const roleLower = data.role.toLowerCase();
                    console.log("Registrierte Rolle:", roleLower);

                    // ✅ Nach erfolgreicher Registrierung sofort weiterleiten
                    await router.push({name: roleLower === 'admin' ? 'admin' : 'dashboard'})
                        .catch(err => console.error("Router-Fehler nach Registrierung:", err));
                } else {
                    console.log("Fehler: Token oder Rolle fehlt in der Antwort");
                    this.errorMessage = "Unerwartete Antwort vom Server.";
                    return false;
                }
            } catch (error) {
                this.error = error.response ? error.response.data : 'Es gab einen Fehler';
                console.error('Fehler bei der Registrierung: ', this.error);
            }
        },

        async login(username, password) {
            console.log("Login gestartet mit:", username, password);
            try {
                const response = await api.post("http://localhost:8080/api/auth/login", {username, password});
                const data = response.data;
                console.log("Empfangene Daten:", data);

                if (data.jwt && data.role) {
                    this.token = data.jwt; // ✅ Backend liefert `jwt`, nicht `token`
                    this.role = data.role;
                    localStorage.setItem('token', this.token);
                    localStorage.setItem('role', this.role);
                    this.user = data.user;

                    // ✅ Enum-Wert in Kleinbuchstaben umwandeln, um Fehler zu vermeiden
                    const roleLower = data.role.toLowerCase();
                    console.log("Backend-Rolle nach Umwandlung:", roleLower);

                    // ✅ Admin-Check jetzt mit "admin"
                    await router.push({name: roleLower === 'admin' ? 'admin' : 'dashboard'})
                        .catch(err => console.error("Router-Fehler:", err));
                } else {
                    console.log("Fehler: JWT oder Rolle fehlt in der Antwort");
                    return false;
                }
            } catch (error) {
                this.errorMessage = "Login fehlgeschlagen."
                console.error("Login-Fehler:", error);
            }
        },

        logout() {
            this.token = null;
            this.role = null;
            this.user = {};
            localStorage.removeItem('token');
            localStorage.removeItem('role');
        },

        async createUser(username, email, password, role) {
            this.errorMessage = null;
            try {
                const response = await api.post("/api/auth/create", {username, email, password, role});
                const data = response.data;

                if (data && data.username) {
                    console.log("✅ Benutzer erfolgreich erstellt:", data);
                    return true; // Erfolg
                } else {
                    console.warn("❌ Fehler: Keine Benutzer-Daten in der Antwort");
                    this.errorMessage = "Unerwartete Antwort vom Server.";
                    return false;
                }
            } catch (error) {
                console.error("❌ Fehler beim Erstellen des Benutzers:", error);

                if (error.response) {
                    this.errorMessage = error.response.data.message || "Fehler beim Erstellen des Benutzers!";
                } else {
                    this.errorMessage = "Netzwerkfehler oder Server nicht erreichbar!";
                }
                return false;
            }
        },

        async getAllUsers() {
            try {
                const response = await api.get("http://localhost:8080/api/auth/allUsers");
                this.users = response.data;
                console.log("Empfangene Benutzerdaten:", this.users);
            } catch (error) {
                console.error("Fehler beim Abrufen der Benutzer:", error);
            }
        },

        async deleteUser(userId) {
            if (!userId) {
                console.error("Fehler: userId fehlt!");
                return;
            }
            try {
                await api.delete(`http://localhost:8080/api/auth/deleteUser/${userId}`);
                this.users = this.users.filter(user => user.id !== userId);
                console.log("Benutzer erfolgreich gelöscht:", userId);
            } catch (error) {
                console.error("Fehler beim Löschen des Benutzers:", error);
            }
        },

        async editUser(id, updatedUser) {
            console.log("Zu sendende Daten:", updatedUser);
            try {
                const response = await api.put(`http://localhost:8080/api/auth/editUser/${id}`, updatedUser, {
                    headers: {'Content-Type': 'application/json'}
                });
                console.log("Empfangene Daten nach Update:", response.data);
                this.updatedMessage = "User is edited!";

                this.user = {...this.user, ...updatedUser};
            } catch (error) {
                console.error("Fehler beim Bearbeiten des Benutzers:", error);
            }
        },

        async fetchCurrentUser() {
            try {
                const response = await api.get("/api/auth/me"); // ✅ Kein Header nötig, Interceptor macht das!
                this.user = response.data;
                console.log("User erfolgreich geladen:", this.user);
            } catch (error) {
                console.error("Fehler beim Laden des Users:", error);
            }
        }

    }
});