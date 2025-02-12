<script setup>
import { RouterLink, RouterView } from 'vue-router'
import NavBar from "@/views/NavBarView.vue";

</script>

<template>
  <v-app>
    <NavBar />
    <v-main>
      <RouterView/>
    </v-main>
  </v-app>
</template>

<style scoped>
#logo {
  max-width: 60px;
}
</style>
