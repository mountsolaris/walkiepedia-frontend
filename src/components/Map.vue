<script setup>
import { onMounted } from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const url = "https://maps.wikimedia.org/osm-intl/{z}/{x}/{y}.png";

let map;

onMounted(() => {
  map = L.map("map").setView([48.184606, 16.420382], 15);

  L.tileLayer(url, {
    attribution: "&copy; Wikimedia contributors",
  }).addTo(map);

  // Nutzerposition abrufen
  if (navigator.geolocation) {
    // Geo Location heraussuchen
    navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          map.setView([latitude, longitude], 15);

          // Marker setzen
          L.marker([latitude, longitude])
              .addTo(map)
              .openPopup();
        },
        () => {
          console.error("Geolocation nicht verfügbar");
        }
    );
  } else {
    console.error("Geolocation wird nicht unterstützt");
  }
});
</script>

<template>
  <div id="map" class="mapstyle"></div>
</template>

<style scoped>
.mapstyle {
  height: 50vh;
}
</style>
