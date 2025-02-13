<script setup>
import { ref } from 'vue';
import { usePoiStore } from "@/stores/poi.js";

const poiStore = usePoiStore();

poiStore.loadPoi();

</script>

<template>
  <v-dialog max-width="500" variant="elevated">
    <template v-slot:activator="{ props: activate }">
      <v-btn v-bind="activate">Kreiere POI</v-btn>
    </template>
    <template v-slot:default="{ isActive }">
      <v-card>
        <v-card-item>
          <v-card-title>
            Titel
          </v-card-title>
        </v-card-item>
        <v-card-text>
          {{ poiStore.poi }}
          <strong><a target="_blank" :href="poiStore.poi.url">Weiter zu Wikipedia</a></strong>
        </v-card-text>
        <v-btn display="block" @click="isActive.value=false">Schließen</v-btn>
      </v-card>
    </template>
  </v-dialog>
</template>

<style scoped>

</style>