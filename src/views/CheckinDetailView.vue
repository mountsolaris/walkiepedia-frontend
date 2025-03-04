<script setup>
import { useRoute } from "vue-router";
import {computed} from "vue";
import { useCheckInStore } from "@/stores/checkIn.js";
import { usePictureStore } from "@/stores/picture.js";
import { VFileUpload } from 'vuetify/labs/VFileUpload';


const route = useRoute();
const checkInStore = useCheckInStore();


const poiId = computed(() => parseInt(route.params.poiId));

</script>

<template>
  <v-container>
    <v-row justify="center">
      <h1>I WAS HERE</h1>
    </v-row>
    <v-row class="mt-3">
      <v-card class="v-col-12 v-col-md-8">
        <v-card-title>
          {{ checkInStore.getCheckinByPoiId(poiId).checkinPoi.poiTitle }}
        </v-card-title>
        <v-card-text>
          {{ checkInStore.getCheckinByPoiId(poiId).checkinPoi.poiBody }}
        </v-card-text>
      </v-card>
      <!-- Nachfolgende Card wird nur angezeigt, wenn poiImageUrl nicht 0: -->
      <v-card class="v-col-12 v-col-md-4" v-if="checkInStore.getCheckinByPoiId(poiId).checkinPoi.poiImageUrl">
        <v-img max-height="250" :src="checkInStore.getCheckinByPoiId(poiId).checkinPoi.poiImageUrl"></v-img>
      </v-card>
    </v-row>
    <v-row class="pt-3">
      <v-card class="v-col-12 v-col-md-6">
        <v-textarea label="My notes on the Point of Interest">
        {{ checkInStore.getCheckinByPoiId(poiId).note }}
        </v-textarea>
        <v-btn>Save</v-btn>
      </v-card>
      <v-card class="v-col-12 v-col-md-6">
        Hier soll das Bild hin bzw. Bild-Upload-Möglichkeit<br>
        Image ID: {{ checkInStore.getCheckinByPoiId(poiId).imageId }}
        <v-file-input label="Upload image" clearable icon="mdi-cursor-pointer"></v-file-input>
      </v-card>
    </v-row>
    <v-row justify="center">
      <v-btn class="mt-7" to="/dashboard" color="primary" @click="checkInStore.deleteCheckin(poiId)">Delete from checklog</v-btn>
    </v-row>
    <v-row justify="center">
      <v-btn class="mt-7" to="/dashboard" color="secondary">Return to Dashboard</v-btn>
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