<script setup>
import { RouterLink, RouterView } from 'vue-router'

</script>

<template>
  <v-app>
    <v-app-bar>
      <v-app-bar-title>title</v-app-bar-title>
      <v-toolbar-items>
        Toolbar-Items-Bereich
      </v-toolbar-items>
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </v-app-bar>
    <v-main>
      <RouterView/>
    </v-main>
  </v-app>
</template>

<style scoped>

</style>
