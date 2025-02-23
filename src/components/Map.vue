<script setup>
import {onMounted, watch, watchEffect} from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { usePoiStore } from "@/stores/poi.js";

const poiStore = usePoiStore();
const url = "https://maps.wikimedia.org/osm-intl/{z}/{x}/{y}.png";

let map;
let poiMarker;

onMounted(() => {
  console.log("🚀 Map wird initialisiert...");
  map = L.map("map").setView([48.184606, 16.420382], 15);

  L.tileLayer(url, {
    attribution: "&copy; Wikimedia contributors",
  }).addTo(map);

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log(`📍 Nutzerposition: lat=${latitude}, lon=${longitude}`);
          map.setView([latitude, longitude], 15);
          L.marker([latitude, longitude]).addTo(map).openPopup();
        },
        () => {
          console.error("Geolocation nicht verfügbar");
        }
    );
  } else {
    console.error("Geolocation wird nicht unterstützt");
  }
});

// Icon für POI-Marker
const redIcon = L.icon({
  iconUrl: "src/assets/img/Standort.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

console.log("Aktueller POI:", poiStore.poi);
watch(
    () => poiStore.poi,
    () => {
      console.log("Watcher ausgelöst", poiStore.poi);
        if (poiMarker) {
          map.removeLayer(poiMarker);
        }
        poiMarker = L.marker([poiStore.poi.latitude, poiStore.poi.longitude], { icon: redIcon })
            .addTo(map)
            .openPopup();

        map.setView([poiStore.poi.latitude, poiStore.poi.longitude], 15);
      },
    { deep: true }
);
</script>


<template>
  <div id="map" class="mapstyle"></div>
</template>

<style scoped>
.mapstyle {
  height: 50vh;
}
</style>
