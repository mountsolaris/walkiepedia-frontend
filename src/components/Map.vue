<script setup>
import { onMounted } from "vue";
import L from 'leaflet';
import "leaflet/dist/leaflet.css";


const url= "https://maps.wikimedia.org/osm-intl/{z}/{x}/{y}.png";

onMounted(() => {
  const map = L.map("map").setView([48.184606, 16.420382], 15);
  L.tileLayer(url, {
    attribution: 'copy; Wikimedia contributors',
  }).addTo(map);
});
</script>

<template>
  <v-container>
    <v-row>
      <v-col class="v-col-12">
        <div id="map" class="startmap"></div>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.startmap {
  height: 50vh;
  width: 100vw;
}
</style>