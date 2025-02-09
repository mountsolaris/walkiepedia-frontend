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
        <div id="map" class="mapstyle"></div>
</template>

<style scoped>
.mapstyle {
  height: 50vh;
  weight: 100vw;
}
</style>