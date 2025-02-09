<script setup>
import { ref } from "vue";
import {useRouter} from "vue-router";

const router = useRouter();

const username = ref("");
const email = ref("");
const password = ref("");
const terms = ref(false);

function register() {

  fetch("http://localhost:8080/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: username.value,
      email: email.value,
      password: password.value
    })
  })
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        console.log("Erfolgreich registriert:", data);
        router.push({ name: "login" }); // Evtl. zu 'login' oder 'dashboard' ändern
      })
      .catch(error => {
        console.error("Fehler bei der Registrierung:", error);
      });
}
</script>
<template>
  <v-app>
    <v-main class="container">
      <v-container class="d-flex flex-column align-center">
        <v-img
            src="./src/assets/img/Walkiepedia-Logo.jpg"
            lazy-src="https://example.com/placeholder.jpg"
            width="300px"
            height="200px"
            class="rounded-lg"
        ></v-img>
        <v-card class="mx-auto" max-width="344" title="User Registration">
          <v-container>

            <v-text-field
                v-model="username"
                color="primary"
                label="User name"
                variant="underlined"
            ></v-text-field>

            <v-text-field
                v-model="email"
                color="primary"
                label="Email"
                variant="underlined"
            ></v-text-field>

            <v-text-field
                v-model="password"
                type="password"
                color="primary"
                label="Password"
                placeholder="Enter your password"
                variant="underlined"
            ></v-text-field>
          </v-container>

          <v-divider></v-divider>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn color="success" @click="register">
              Complete Registration

              <v-icon icon="mdi-chevron-right" end></v-icon>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-container>
    </v-main>
  </v-app>
</template>
<style>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 1200px;
  height: 100vh;
}
</style>
