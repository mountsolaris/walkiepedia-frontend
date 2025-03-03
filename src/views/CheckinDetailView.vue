<script setup>
import { useRoute } from "vue-router";
import {computed} from "vue";
import { useCheckInStore } from "@/stores/checkIn.js";


const route = useRoute();
const checkInStore = useCheckInStore();


const poiId = computed(() => parseInt(route.params.poiId));


</script>

<template>
Checkin-Detail-View für POI mit der ID {{ poiId }}

  <v-container>
    <v-row>
      <v-card>
        <v-card-title>
          {{ checkInStore.getCheckinByPoiId(poiId).checkinPoi.poiTitle }}
        </v-card-title>
        <v-card-text>
          {{ checkInStore.getCheckinByPoiId(poiId).checkinPoi.poiBody }}
        </v-card-text>
      </v-card>
    </v-row>
  </v-container>

  <div>
    {{ poiId }}
    {{ checkInStore.getCheckinByPoiId(poiId) }}
  </div>



</template>

<style scoped>

</style>