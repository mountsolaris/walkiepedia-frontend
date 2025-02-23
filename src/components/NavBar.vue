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
        <img id="logo" src="../assets/img/Walkiepedia-Logo-Klein.png">
      </RouterLink>
    </v-app-bar-title>
    <v-toolbar-items>
      <v-btn to="/login">Login</v-btn>
      <v-btn to="/register">Registrieren</v-btn>
      <v-btn to="/about">Über uns</v-btn>
      <v-btn to="/" @click="logout" v-if="isLoggedIn">Logout</v-btn>
      <v-btn to="/testdash">Test-Dashboard</v-btn>

    </v-toolbar-items>
  </v-app-bar>
</template>

<style scoped>
#logo {
  max-width: 60px;
  margin-top: 15px;
}
</style>