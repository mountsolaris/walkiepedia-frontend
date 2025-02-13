<script setup>

import {RouterLink} from "vue-router";
import {computed, ref} from "vue";
import router from "@/router/index.js";

const token = computed(() => localStorage.getItem("token"));

function logout() {
  localStorage.removeItem("token");
  token.value = "";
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
      <div v-if="token">
        <v-btn to="/" @click="logout">Logout</v-btn>
      </div>
      <v-btn to="/admin">Admin</v-btn><!--Die Verlinkung auf die Admin-Page hier ist nur vorläufig! -->
    </v-toolbar-items>
  </v-app-bar>
</template>

<style scoped>
#logo {
  max-width: 60px;
}
</style>