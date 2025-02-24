<script setup>
import { ref } from 'vue';
import { usePoiStore } from "@/stores/poi.js";
import routingControl from "@/components/Map.vue";
import routing from "@/components/Map.vue";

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

function closeDialogAndEmptyPoi(isActive) {
  isActive.value = false;
}


</script>

<template>
  <v-dialog max-width="500" variant="elevated">
    <template v-slot:activator="{ props: activate }">
      <v-btn @pointerdown="geoQuery()" v-bind="activate" elevation="1" class="colorButtonPOI">Los!</v-btn>
    </template>
    <template v-slot:default="{ isActive }">
      <v-card>
      <v-img :src="poiStore.poi.imageUrl"></v-img>
        <v-card-item>
          <v-card-title>
            <v-text-field variant="underlined" loading v-if="!poiStore.poi.title">Bitte warten, Point of Interest wird geladen.</v-text-field>
               {{ poiStore.poi.title }}
          </v-card-title>
        </v-card-item>
        <v-card-text>
          {{ poiStore.poi.body }}<br><br>
          <strong v-if="poiStore.poi.title"><a target="_blank" :href="poiStore.poi.url">mehr lesen</a></strong>
        </v-card-text>
        <v-btn color="blue-lighten-2" class="saveButton"  ><v-icon >mdi-book</v-icon></v-btn>
        <v-btn display="block" @pointerdown="closeDialogAndEmptyPoi(isActive)">Schließen</v-btn>
      </v-card>
    </template>
  </v-dialog>
</template>

<style scoped>

.colorButtonPOI{
  background-color: #ff9900;
  font-size: 1.0rem;
}
</style>