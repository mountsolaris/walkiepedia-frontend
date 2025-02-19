<script setup>

import {RouterLink} from "vue-router";
import {computed, onMounted, ref} from "vue";
import router from "@/router/index.js";
import {useAuthStore} from "@/stores/auth.js";
import {storeToRefs} from "pinia";

import { watchEffect } from 'vue';

const store = useAuthStore();
const { isLoggedIn, token } = storeToRefs(store);
console.log(store.token);


function logout() {
  store.logout();
  router.push("/");
}


</script>

<template>
  <v-app-bar elevation="1">
    <v-app-bar-title>
      <RouterLink to="/">
        <img id="logo" src="../assets/img/Walkiepedia-Logo.jpg">
      </RouterLink>
    </v-app-bar-title>
    <v-toolbar-items>
      <v-btn to="/login"><v-icon size="x-large">mdi-account</v-icon></v-btn>
      <v-btn to="/register">Register</v-btn>
      <v-btn to="/about">About</v-btn>
      <v-btn to="/" @click="logout" v-if="isLoggedIn">Logout</v-btn>
      <v-btn to="/testdash">Test-Dashboard</v-btn>

    </v-toolbar-items>
  </v-app-bar>
</template>

<style scoped>
#logo {
  max-width: 60px;
}
</style>