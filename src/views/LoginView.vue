<script setup>
import { ref } from 'vue';
import {useAuthStore} from "@/stores/auth.js";
import router from "@/router/index.js";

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
          console.log(" Login btn geklickt")
          store.addToken(data.jwt)
          localStorage.setItem('token', data.jwt);
          router.push({ name: 'dashboard' });
          console.log(data)
        })
        .catch(error => {
          console.log(error)
        })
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
              src="./src/assets/img/Walkiepedia-Logo.jpg"
          ></v-img>
        </v-container>
        <v-card class="mx-auto" max-width="250" title="Login">
          <v-container>
            <v-text-field
                v-model="username"
                color="primary"
                label="User name"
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

            <v-btn color="success" type="submit">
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

</style>