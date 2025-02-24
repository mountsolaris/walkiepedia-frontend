<script setup>
import { ref } from 'vue';

import { usePoiStore } from "@/stores/poi.js";

const radius = ref(200);

const poiStore = usePoiStore();


function geoQuery(radius) {
  navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        console.log(`lat=${lat}, lon=${lng}`);
        poiStore.loadPoi(lat, lng, radius);
      },
      (error) => {
        console.error("Fehler beim Abrufen der Position:", error);
      }
  )
}

function closeDialogAndEmptyPoi(isActive) {
  isActive.value = false;
  poiStore.emptyPoi();
}

</script>

<template>
  <v-container max-width="600px">
    <v-row class="mt-16 mb-10" justify="center">
      Wähle den Umkreis, in dem Du nach Points of Interest suchen willst:
    </v-row>
    <v-row>
      <v-slider
        v-model="radius"
        :max="2000"
        :min="0"
        :step="10"
        thumb-label="always"
      ></v-slider>
    </v-row>
    <v-row justify="center">
      <v-dialog max-width="500" variant="elevated">
        <template v-slot:activator="{ props: activate }">
          <v-btn @pointerdown="geoQuery(radius)" v-bind="activate" elevation="1" class="colorButtonPOI">Los!</v-btn>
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
            <v-btn display="block" @pointerdown="closeDialogAndEmptyPoi(isActive)">Schließen</v-btn>
          </v-card>
        </template>
      </v-dialog>
    </v-row>
  </v-container>
</template>

<style scoped>

.colorButtonPOI{
  background-color: #ff9900;
  font-size: 1.0rem;
}
</style>