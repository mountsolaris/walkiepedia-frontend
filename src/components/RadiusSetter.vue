<script setup>
import { ref } from 'vue';

import { usePoiStore } from "@/stores/poi.js";
import {watch} from "vue";
import {useCheckInStore} from "@/stores/checkIn.js";
import {useAuthStore} from "@/stores/auth.js";
import router from "@/router/index.js";

const emit = defineEmits(["update:modelValue"]);

const radius = ref(200);
const authStore = useAuthStore();

watch(radius,(newRadius) => {
  emit("update:modelValue", newRadius);
});

const poiStore = usePoiStore();
const checkInStore = useCheckInStore();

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

function loadCheckedInPersons(poiId) {
  checkInStore.getPersonsPubliclyCheckedInAtPoi(poiId)
}

function closeDialogAndEmptyPoi(isActive) {
  isActive.value = false;
}

function savePOI() {
  checkInStore.checkinAtPoi();
}

const switchOn = ref(false);

const clickedSave = ref(false);

function handleSave(){
  if (authStore.token){
    savePOI();
    clickedSave.value = true;
    setTimeout(() => {
      clickedSave.value = false;
    }, 3000);
  } else {
    if (confirm("Please log in to save a Point of Interest. Click OK to go to the login page.")) {
      router.push("/login");
    }
  }

}



</script>

<template>
  <v-container max-width="600px">
    <v-row class="mt-16 mb-10" justify="center">
      Choose the radius of your Point of Interest
    </v-row>
    <v-row>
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
    <v-row justify="center">
      <v-dialog max-width="500" variant="elevated">
        <template v-slot:activator="{ props: activate }">
          <v-btn @pointerdown="geoQuery(radius), loadCheckedInPersons(poiId)" v-bind="activate" elevation="1" color="primary">Go!</v-btn>
        </template>

        <template v-slot:default="{ isActive }">
          <v-card>
            <v-img :src="poiStore.poi.imageUrl"></v-img>
            <v-card-item>
              <v-card-title>
                <v-text-field variant="underlined" loading v-if="!poiStore.poi.title">Please wait, your Point of Interest is loading...</v-text-field>
                {{ poiStore.poi.title }}
              </v-card-title>
            </v-card-item>
            <v-card-text>
              {{ poiStore.poi.body }}<br><br>
              <strong v-if="poiStore.poi.title"><a target="_blank" :href="poiStore.poi.url">Read More</a></strong>
            </v-card-text>
            <v-divider></v-divider>
            <v-container>
              <row>
                <v-card-title>See who was here</v-card-title>
              </row>
              <v-row>
                <v-col class="v-col-6 v-col-md-2">
                  User 1
                </v-col>
                <v-col class="v-col-6 v-col-md-2">
                  User 2
                </v-col>
                <v-col v-for="person in checkInStore.personsPubliclyCheckedInAtPoi" class="v-col-6 v-col-md-2">
                  {{ person}}
                </v-col>
              </v-row>
            </v-container>
            <v-divider></v-divider>
            <v-switch
                v-model="switchOn"
                color="blue"
                label="public"
                value="orange"
                hide-details
                class="switchButton"
            ></v-switch>
            <v-btn color="blue-lighten-2" class="saveButton" @click="handleSave" ><v-icon >mdi-book</v-icon></v-btn>
            <v-btn display="block" @pointerdown="closeDialogAndEmptyPoi(isActive)">Cancel</v-btn>
            <p v-if="clickedSave" class="updateMessage">{{checkInStore.updatedMessageCheckIn}}</p>
            <p v-if="clickedSave">
              <a>
                <router-link to="/dashboard" class="goToDashboardMessage">Go to Dashboard</router-link>
              </a>
            </p>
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

.switchButton{
  display: flex;
  justify-content: flex-end;
  margin-right: 10px;
}

.updateMessage{
  color: #ff9900;
  font-size: 1.2rem;
  font-weight: normal;
  text-align: center;
  padding: 10px;
}

.goToDashboardMessage{
  font-size: 1.2rem;
  font-weight: bold;
  padding: 10px;
  display: flex;
  justify-content: center;
}
</style>