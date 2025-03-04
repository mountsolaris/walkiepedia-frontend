<script setup>
import { useRoute } from "vue-router";
import {computed} from "vue";
import { useCheckInStore } from "@/stores/checkIn.js";


const route = useRoute();
const checkInStore = useCheckInStore();


const poiId = computed(() => parseInt(route.params.poiId));

</script>

<template>


  <v-container>
    <v-row>
      <v-card class="v-col-12 v-col-md-8">
        <v-card-title>
          {{ checkInStore.getCheckinByPoiId(poiId).checkinPoi.poiTitle }}
        </v-card-title>
        <v-card-text>
          {{ checkInStore.getCheckinByPoiId(poiId).checkinPoi.poiBody }}
        </v-card-text>
      </v-card>
      <v-card class="v-col-12 v-col-md-4">
        <v-img :src="checkInStore.getCheckinByPoiId(poiId).checkinPoi.poiImageUrl"></v-img>
      </v-card>
    </v-row>
    <v-row>
      <v-card class="v-col-12 v-col-md-6">
        <v-textarea label="My notes on the Point of Interest">
        {{ checkInStore.getCheckinByPoiId(poiId).note }}
        </v-textarea>
        <v-btn>Save</v-btn>
      </v-card>
      <v-card class="v-col-12 v-col-md-6">
        Hier soll das Bild hin bzw. Bild-Upload-Möglichkeit<br>
        Image ID:
        {{ checkInStore.getCheckinByPoiId(poiId).imageId }}
      </v-card>
    </v-row>
    <v-row>
      <v-card class="mt-5 v-col-12" elevation="0">
      <v-btn block to="/dashboard">Return to Dashboard</v-btn>
      </v-card>
    </v-row>
    <v-row>
      <br>
      <h3>Hilfsansicht - ZU LÖSCHEN -Gesamter Checkin:</h3>
      {{ poiId }}
      {{ checkInStore.getCheckinByPoiId(poiId) }}

    </v-row>
  </v-container>


</template>

<style scoped>

</style>