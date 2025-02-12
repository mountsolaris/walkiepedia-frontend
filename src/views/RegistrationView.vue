<script setup>
import { ref } from "vue";
import {useAuthStore} from "@/stores/auth.js";
import {useRouter} from "vue-router";

const router = useRouter();
const store = useAuthStore();

const username = ref("");
const email = ref("");
const password = ref("");

function register(){
  console.log("geklickt")
  store.register(username.value, email.value, password.value,);
  username.value = ""
  email.value = ""
  password.value = ""
}

</script>
<template>
    <v-main class="container">
      <v-container class="d-flex flex-column align-center">
        <v-form @submit.prevent="register">
        <v-img
            src="./src/assets/img/Walkiepedia-Logo.jpg"
            lazy-src="https://example.com/placeholder.jpg"
            width="300px"
            height="200px"
            class="rounded-lg"
        ></v-img>
          <v-card class="mx-auto" max-width="450" title="User Registration">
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

              <v-btn color="success" type="submit">
                Complete Registration

                <v-icon icon="mdi-chevron-right" end></v-icon>
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-form>
      </v-container>
    </v-main>
</template>
<style>
.container {
  display: flex;
  justify-content: center;

}
</style>
