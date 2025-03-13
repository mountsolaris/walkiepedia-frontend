<script setup>
import {watch, onUnmounted, ref, onMounted} from 'vue';
import {usePoiStore, useGeoStore} from "@/stores";
import Drawer from "@/components/Drawer.vue";
import {Vue3Lottie} from "vue3-lottie";
import animationData from "@/assets/img/animation-orange-button.json";

const geoStore = useGeoStore();
const poiStore = usePoiStore();

const options = {
  animationData,
  loop: true,
  autoplay: true,
};
const animationLoaded = ref(true);

const lat = ref(null);
const lon = ref(null);
const targetLat = ref(null)
const targetLon = ref(null)
const radius = ref(200);
const intervalId = ref(null);
const emit = defineEmits(["update:modelValue"]);


// Animation Loader & Fallback
onMounted(() => {
  if (!animationData || Object.keys(animationData).length === 0) {
    animationLoaded.value = false;
  }
});

// Watcher für den Radius, der an die Map und den Poi-Store übergeben wird.
// Sowie Watcher für die aktuellen Koordinaten (durch Geolocation oder Fallback).

watch(radius, (newRadius) => {
  emit("update:modelValue", newRadius);
});

watch(
    () => geoStore.fallback,
    (newVal) => {
      if (newVal && !lat.value && !lon.value) { // Nur setzen, wenn sie leer sind
        console.log(`Fallback aktiviert: lat=${geoStore.latitude}, lon=${geoStore.longitude}`);
        lat.value = geoStore.latitude;
        lon.value = geoStore.longitude;
      }
    }
);

watch(
    () => [targetLat.value, targetLon.value],
    ([lat, lon]) => {
      if (lat && lon && !intervalId.value) {
        console.log("🎯 Zielkoordinaten erhalten, starte Intervall!");

        intervalId.value = setInterval(() => {
          calculateDistanceToPoi();
        }, 1500);
      } else if (!lat || !lon) {
        // Falls kein POI mehr da ist → Intervall stoppen
        if (intervalId.value) {
          console.log("⏹️ Keine Zielkoordinaten mehr, stoppe Intervall!");
          clearInterval(intervalId.value);
          intervalId.value = null;
        }
      }
    }
);

// Funktionen zum Anzeigen und Speichern der POIs.

function loadPoi() {
  if (!lat.value || !lon.value) {
    console.error("🌍 Koordinaten fehlen, API-Request abgebrochen!");
    return;
  }

  poiStore.loadPoi(lat.value, lon.value, radius.value)
      .then(() => {
        targetLat.value = poiStore.poi.latitude;
        targetLon.value = poiStore.poi.longitude;
      })
      .catch(error => {
        console.error("⚠️ Fehler beim Laden der POIs:", error);
      });
}

function calculateDistanceToPoi() {
  if (!navigator.geolocation) {
    console.log("Distanzberechnung geht nicht.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
      (position) => {
        lat.value = position.coords.latitude;
        lon.value = position.coords.longitude;
        console.log(`lat=${lat.value}, lon=${lon.value}`);
        const distance = geoStore.calculateDistance(lat.value, lon.value, targetLat.value, targetLon.value);
        geoStore.isNear = distance < 500;
      },
      (error) => {
        console.error(error.message)
      });
}

function geoQuery(radius) {
  navigator.geolocation.getCurrentPosition(
      (position) => {
        lat.value = position.coords.latitude;
        lon.value = position.coords.longitude;
        console.log(`lat=${lat.value}, lon=${lon.value}`);
        loadPoi();
      },
      (error) => {
        loadPoi();
      }
  )
}

onUnmounted(() => {
  if (intervalId.value) {
    clearInterval(intervalId.value);
    intervalId.value = null;
  }
});


</script>

<template>
  <v-container max-width="600px">
    <v-row class="mt-16" justify="center">
<!--      Wie weit möchtest du wandern?-->
<!--    </v-row>-->
<!--    <v-row>-->
      Suche im Umkreis von
      <v-slider
          v-model="radius"
          :max="2000"
          :min="0"
          :step="10"
          thumb-label="always"
      >
        <template v-slot:thumb-label="{ modelValue }">
          {{ modelValue }}m
        </template>
      </v-slider>
    </v-row>
    <v-row justify="center" align="center" class="mt-0 px-0">
      <template v-if="animationLoaded">
      <Vue3Lottie v-bind="options" @pointerdown="geoQuery(radius); poiStore.drawer = true" class="animation-button"/>
      </template>
      <template v-else>
        <v-btn size="large" @pointerdown="geoQuery(radius); poiStore.drawer = true" elevation="1" color="primary">Auf geht's!</v-btn>
      </template>
    </v-row>
    <v-row justify="center">
    </v-row>
  </v-container>

  <drawer/>

</template>

<style scoped>

.colorButtonPOI {
  background-color: #f99000;
  font-size: 1.0rem;
}

.switchButton {
  display: flex;
  justify-content: flex-end;
  margin-right: 10px;
}

.updateMessage {
  color: #f99000;
  font-size: 1.2rem;
  font-weight: normal;
  text-align: center;
  padding: 10px;
}

.goToDashboardMessage {
  font-size: 1.2rem;
  font-weight: bold;
  padding: 10px;
  display: flex;
  justify-content: center;
}

.animation-button {
  max-width: 150px;
  max-height: auto;
  cursor: pointer;
}

</style>