<script setup>
import { ref } from "vue";

const first = ref("");
const last = ref("");
const email = ref("");
const password = ref("");
const terms = ref(false);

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
                v-model="first"
                color="primary"
                label="First name"
                variant="underlined"
            ></v-text-field>

            <v-text-field
                v-model="last"
                color="primary"
                label="Last name"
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
                color="primary"
                label="Password"
                placeholder="Enter your password"
                variant="underlined"
            ></v-text-field>

            <v-checkbox
                v-model="terms"
                color="secondary"
                label="I agree to site terms and conditions"
            ></v-checkbox>
          </v-container>

          <v-divider></v-divider>

          <v-card-actions>
            <v-spacer></v-spacer>

            <v-btn color="success">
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
