<script setup>
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth.js";

const authStore = useAuthStore();

const username = ref("");
const email = ref("");
const password = ref("");
const confirmPassword = ref(""); // NEU: Passwort-Bestätigung
const role = ref("USER");

const loading = ref(false);
const error = ref(null);
const successMessage = ref("");

// Funktion zum Erstellen eines neuen Users
async function createUser() {
  if (!username.value || !email.value || !password.value || !confirmPassword.value) {
    error.value = "Bitte alle Felder ausfüllen!";
    return;
  }
  if (password.value.length < 6) {
    error.value = "Passwort muss mindestens 6 Zeichen lang sein!";
    return;
  }
  if (password.value !== confirmPassword.value) {
    error.value = "Passwörter stimmen nicht überein!";
    return;
  }

  loading.value = true;
  error.value = null;
  successMessage.value = "";

  try {
    await authStore.createUser(username.value, email.value, password.value, role.value);
    successMessage.value = "Benutzer erfolgreich erstellt!";

    // Felder zurücksetzen
    username.value = "";
    email.value = "";
    password.value = "";
    confirmPassword.value = "";
    role.value = "User";
  } catch (err) {
    error.value = "Fehler beim Erstellen des Benutzers!";
    console.error(err);
  }

  loading.value = false;
}
</script>

<template>
  <v-card class="mx-auto mt-4" max-width="450">
    <v-card-title>Neuen Benutzer erstellen</v-card-title>
    <v-container>
      <v-text-field v-model="username" label="Benutzername" variant="underlined"></v-text-field>
      <v-text-field v-model="email" label="E-Mail" variant="underlined"></v-text-field>

      <!-- Passwort -->
      <v-text-field v-model="password" type="password" label="Passwort" variant="underlined"></v-text-field>
      <v-text-field v-model="confirmPassword" type="password" label="Passwort bestätigen" variant="underlined"></v-text-field>

      <!-- Rolle -->
      <v-select v-model="role" :items="['USER', 'ADMIN']" label="Rolle wählen"></v-select>

      <!-- Fehlermeldungen -->
      <v-alert v-if="error" type="error" class="mt-2">{{ error }}</v-alert>
      <v-alert v-if="successMessage" type="success" class="mt-2">{{ successMessage }}</v-alert>

      <v-btn block color="blue-darken-2" :loading="loading" @click="createUser">
        Benutzer erstellen
      </v-btn>
    </v-container>
  </v-card>
</template>

<style scoped>
.v-container {
  padding: 16px;
}
</style>
