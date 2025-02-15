<script setup>
import { ref } from 'vue';
import { usePoiStore } from "@/stores/poi.js";

const poiStore = usePoiStore();


function geoQuery() {
  navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        console.log(`lat=${lat}, lon=${lng}`);
        poiStore.loadPoi(lat, lng);
      },
      (error) => {
        console.error("Fehler beim Abrufen der Position:", error);
      }
  )
}

</script>

<template>
  <v-dialog max-width="500" variant="elevated">
    <template v-slot:activator="{ props: activate }">
      <v-btn v-bind="activate" elevation="1">Generiere POI</v-btn>
    </template>
    <template v-slot:default="{ isActive }">
      <v-card>
      <v-img :src="poiStore.poi.imageUrl"></v-img>
        <v-card-item>
          <v-card-title>
               {{ poiStore.poi.title }}
          </v-card-title>
        </v-card-item>
        <v-card-text>
          {{ poiStore.poi.body }}<br><br>
          <strong><a target="_blank" :href="poiStore.poi.url">mehr lesen</a></strong>
        </v-card-text>
        <v-btn display="block" @click="isActive.value=false">Schließen</v-btn>
      </v-card>
    </template>
  </v-dialog>
  <br><v-btn @pointerdown="geoQuery()">GeoQuery</v-btn>
</template>

<style scoped>

</style>