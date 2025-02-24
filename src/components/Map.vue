<script setup>
import { onMounted, watch } from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { usePoiStore } from "@/stores/poi.js";
import "leaflet-routing-machine";

const poiStore = usePoiStore();
const url = "https://maps.wikimedia.org/osm-intl/{z}/{x}/{y}.png";

let map;
let poiMarker;
let routingControl = null;
let userLocation = { latitude: null, longitude: null };

const redIcon = L.icon({
  iconUrl: "src/assets/img/Standort.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

onMounted(() => {
  console.log("🚀 Map wird initialisiert...");
  map = L.map("map").setView([48.184606, 16.420382], 15);

  L.tileLayer(url, {
    attribution: "&copy; Wikimedia contributors",
  }).addTo(map);

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        (position) => {
          userLocation.latitude = position.coords.latitude;
          userLocation.longitude = position.coords.longitude;
          console.log(`📍 Nutzerposition: lat=${userLocation.latitude}, lon=${userLocation.longitude}`);
          map.setView([userLocation.latitude, userLocation.longitude], 15);
          L.marker([userLocation.latitude, userLocation.longitude] ).addTo(map).openPopup();
        },
        (error) => {
          console.error("Fehler beim Abrufen der Position:", error.code, error.message);
        }
    );
  } else {
    console.error("Geolocation wird nicht unterstützt");
  }
});


function removeRouting() {
  if (routingControl) {
    map.removeControl(routingControl);
    routingControl = null;
  }
}

watch(
    () => poiStore.poi,
    () => {
      console.log("Watcher ausgelöst", poiStore.poi);

      if (poiMarker) {
        map.removeLayer(poiMarker);
      }

      poiMarker = L.marker([poiStore.poi.latitude, poiStore.poi.longitude], { icon: redIcon })
          .addTo(map)
          .bindPopup(poiStore.poi.title)
          .openPopup();

      map.setView([poiStore.poi.latitude, poiStore.poi.longitude], 15);

      if (userLocation.latitude !== null && userLocation.longitude !== null) {
        removeRouting();

        routingControl = L.Routing.control({
          waypoints: [
            L.latLng(userLocation.latitude, userLocation.longitude), // Startpunkt (aktuelle Position)
            L.latLng(poiStore.poi.latitude, poiStore.poi.longitude) // Zielpunkt (POI)
          ],
          routeWhileDragging: true
        }).addTo(map);
      }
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