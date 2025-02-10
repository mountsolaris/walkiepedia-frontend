<script setup>
import { ref } from 'vue';
import {useAuthStore} from "@/stores/store.js";

  const store = useAuthStore();

  const visible = ref(false)

  const username = ref('')
  const password = ref('')

  function login(){
    const credentials = btoa(`${username.value}:${password.value}`)
    console.log(username.value)
    console.log(password.value)
    console.log(credentials)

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
          store.addToken(data.jwt)
          console.log(data)
        })
        .catch(error => {
          console.log(error)
        })
  }
</script>

<template>
    <v-main>
      <v-container class="containerLogin">
        <v-img
            class="mx-auto"
            width="300px"
            height="200px"
            src="./src/assets/img/Walkiepedia-Logo.jpg"
        ></v-img>
      </v-container>
      <v-card
          class="mx-auto pa-12 pb-8"
          elevation="1"
          max-width="450"
          rounded="rounded-lg"
      >
        <div class="text-subtitle-1 text-medium-emphasis">Account</div>


      <v-text-field
          density="compact"
          placeholder="E-mail address"
          prepend-inner-icon="mdi-email-outline"
          variant="outlined"
          v-model="username"
      ></v-text-field>


        <div class="text-subtitle-1 text-medium-emphasis d-flex align-center justify-space-between">
          Password


          <a
              class="text-caption text-decoration-none text-blue"
              href="#"
              rel="noopener noreferrer"
              target="_blank"
          >
            Forgot login password?</a>
        </div>


      <v-text-field
          :append-inner-icon="visible ? 'mdi-eye-off' : 'mdi-eye'"
          :type="visible ? 'text' : 'password'"
          density="compact"
          placeholder="Enter your password"
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          v-model="password"
          @click:append-inner="visible = !visible"
      ></v-text-field>


        <v-card
            class="mb-12"
            color="surface-variant"
            variant="tonal"
        >
          <v-card-text class="text-medium-emphasis text-caption">
            Warning: After 3 consecutive failed login attempts, you account will be temporarily locked for three hours. If you must login now, you can also click "Forgot login password?" below to reset the login password.
          </v-card-text>
        </v-card>


      <v-btn
          class="mb-8"
          color="blue"
          size="large"
          variant="tonal"
          block
          @click="login"
      >
        Log In
      </v-btn>


        <v-card-text class="text-center">
          <a
              class="text-blue text-decoration-none"
              href="#"
              rel="noopener noreferrer"
          >
            Sign up now <v-icon icon="mdi-chevron-right"></v-icon>
          </a>
        </v-card-text>
      </v-card>
    </v-main>
</template>

<style scoped>
.containerLogin {
  display: flex;
  justify-content: center; /* Centers horizontally */
  align-items: center; /* Centers vertically */

}

</style>