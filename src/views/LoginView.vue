<script setup>
import { ref } from 'vue';
import { useAuthStore } from "@/stores/auth.js";
import router from "@/router/index.js";

const store = useAuthStore();

const username = ref('');
const password = ref('');
const showPassword = ref(false);

async function login() {
  const success = await store.login(username.value, password.value);
  if (success) {
    router.push('/dashboard');
  }
  else {
    console.log("Store sagt: " + store.errorMessage)
  }
}
</script>

<template>
  <v-main>
    <v-form @submit.prevent="login">
      <v-container class="containerLogin">
        <v-img
            class="mx-auto"
            width="300px"
            height="200px"
            src="./src/assets/img/walkiepedia-slogan-neu.png"
        ></v-img>
      </v-container>

      <v-card class="mx-auto" max-width="250" title="Login">
        <v-container>
          <v-text-field
              v-model="username"
              color="secondary"
              label="Username"
              variant="underlined"
          ></v-text-field>

          <v-text-field
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              color="secondary"
              label="Password"
              placeholder="Bitte Passwort eingeben"
              variant="underlined"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="showPassword = !showPassword"
              :error="!!store.errorMessage"
              :error-messages="store.errorMessage"
          ></v-text-field>
        </v-container>

        <v-divider></v-divider>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn color="secondary" type="submit">
            Login
            <v-icon icon="mdi-chevron-right" end></v-icon>
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-form>
  </v-main>
</template>

<style scoped>
.containerLogin {
  display: flex;
  justify-content: center; /* Centers horizontally */
  align-items: center; /* Centers vertically */
}

.errorMessage {
  color: red;
  text-align: center;
}
</style>
