<script setup>
import Map from '@/components/Map.vue';
import POIBtn from "@/components/POIBtn.vue";
import {VFileUpload} from 'vuetify/labs/VFileUpload';
import {usePoiStore} from "@/stores/poi.js";
import {watch} from "vue";
import L from "leaflet";

const poiStore = usePoiStore();

const prop = defineProps()
poiStore.loadPoiUser()

watch(
    () => poiStore.poi,
    () => {
      console.log("Watcher ausgelöst", poiStore.poi);

      // POI-Marker für jeden geladenen POI setzen
      poiStore.poi.forEach((poi) => {
        const marker = L.marker([poi.poi.latitude, poi.poi.longitude], )
            .addTo(map)
            .bindPopup(poi.title)
            .openPopup();
      });

      // Falls der User-Standort existiert, Routing für den ersten POI berechnen
      if (userLocation.latitude !== null && userLocation.longitude !== null && poiStore.poi.length > 0) {
        removeRouting();

      }
    },
    { deep: true }
);


</script>

<template>
  <v-container>
    <v-row class="title">
      <h1>Dashboard</h1>
    </v-row>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <Map></Map>
        <POIBtn></POIBtn>
      </v-col>
    </v-row>
  </v-container>
  <v-container>
    <v-row>
      <v-card elevation="1" class="v-col-12 v-col-md-6" id="POIDashboard">
        <h2>My visited Points of Interest</h2>
        <v-row v-for="user in poiStore.poi" >
          <v-list activatable="activatable">
            <v-list-item>{{user.poi.title}}
              <!--<v-col cols="12" md="10">
                <v-textarea variant="solo" auto-grow label="Notes" class="fieldheight"
                            placeholder="Das ist eine Textarea für Notizen des Users."></v-textarea>
                <v-btn>Save</v-btn>
              </v-col>-->
            </v-list-item>
          </v-list>
        </v-row>
      </v-card>
      <v-card elevation="1" class="v-col-12 v-col-md-6">
        <h2>Pictures</h2>
        <v-file-upload></v-file-upload>
      </v-card>
    </v-row>

  </v-container>
</template>


<style scoped>
.fieldheight {
  height: 90%;
}

.title h1{
  display: flex;
  justify-content: center;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 20px;
  margin-top: 20px;
}

#POIDashboard h2{
  margin-bottom: 20px;
}


</style>