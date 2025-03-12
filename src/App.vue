<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth';
import {onMounted} from "vue";
import NavBar from "@/components/NavBar.vue";

const userStore = useAuthStore();

onMounted(() => {
  if (!userStore.user.username) {
    userStore.fetchCurrentUser();
  }
});

</script>

<template>
  <v-app>
    <NavBar />
    <v-main>
      <RouterView/>
    </v-main>
    <v-container>
      <v-row justify="center">
        <v-footer height="30px" app="app">©2025 Walkiepedia</v-footer>
      </v-row>
    </v-container>
  </v-app>
</template>

<style scoped>

</style>
