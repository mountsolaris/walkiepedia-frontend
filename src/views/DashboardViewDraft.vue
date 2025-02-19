<script setup>
import Map from '@/components/Map.vue';
import POIBtn from "@/components/POIBtn.vue";
import { VFileUpload } from 'vuetify/labs/VFileUpload';

</script>

<template>
<v-container>
  <v-row>
    <h1>User Dashboard Draft</h1>
  </v-row>
  <v-row justify="center">
    <v-card class="v-col-12 v-col-md-8" elevation="0">
      <Map></Map>
      <POIBtn></POIBtn>

    </v-card>
    <v-card class="v-col-12 v-col-md-4" elevation="0">
      <v-textarea variant="solo" auto-grow label="Notizen" class="fieldheight" placeholder="Das ist eine Textarea für Notizen des Users."></v-textarea>
      <v-btn block>Speichern</v-btn>
    </v-card>
  </v-row>
</v-container>
  <v-container>
    <v-row>
      <v-card elevation="1" class="v-col-12 v-col-md-6">
        <h2>Meine besuchten Points of Interest</h2>
        <v-list activatable="activatable">
          <v-list-item>POI 1</v-list-item>
          <v-list-item>POI 2</v-list-item>
          <v-list-item>POI 3</v-list-item>
        </v-list>
      </v-card>
      <v-card elevation="1" class="v-col-12 v-col-md-6">
        <h2>Fotos</h2>
        <v-file-upload></v-file-upload>
      </v-card>
    </v-row>

  </v-container>
</template>

<style scoped>
.fieldheight {
  height: 90%;
}


</style>