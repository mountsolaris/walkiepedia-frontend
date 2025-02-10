<script setup>
import Map from "@/components/Map.vue";
</script>

<template>

  <v-container class="containerstyle">
    <v-row justify="center">
      <v-card class="v-col-12" elevation="0">
        <Map></Map>
      </v-card>
    </v-row>
  </v-container>
  <v-container>
    <v-row justify="center">
      <v-card>
        <v-btn>Kreiere POI</v-btn>
      </v-card>
    </v-row>
  </v-container>
</template>

<style scoped>
.containerstyle {
  width: 100vw;
}
</style>
