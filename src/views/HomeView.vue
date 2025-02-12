<script setup>
import Map from "@/components/Map.vue";
import { usePoiStore } from "@/stores/poi.js";

const poiStore = usePoiStore();

</script>

<template>

  <v-container class="containerstyle">
    <v-row justify="center">
      <v-card class="v-col-12" elevation="0">
        <Map></Map>
      </v-card>
    </v-row>
  </v-container>

  <v-container>
  <v-row justify="center">
  <v-dialog max-width="500" variant="elevated">
    <template v-slot:activator="{ props: hugo }">
        <v-btn v-bind="hugo">Kreiere POI</v-btn>
    </template>
    <template v-slot:default="{ isActive }">
        <v-card>
            <v-img cover src="../assets/img/Symbolbild.jpg"></v-img>
            <v-card-item>
            <v-card-title>
                {{ poiStore.poi.title }}
            </v-card-title>
            <v-card-subtitle>
                Falls wir keinen Subtitle brauchen "v-card-subtitle" löschen.
            </v-card-subtitle>
             </v-card-item>
            <v-card-text>
                {{ poiStore.poi.text }}<br>
                <strong><a target="_blank" href="https://de.wikipedia.org/wiki/Wien">Mehr lesen</a></strong>
            </v-card-text>
            <v-btn display="block" @click="isActive.value=false">Schließen</v-btn>
        </v-card>
    </template>
  </v-dialog>
  </v-row>
  </v-container>

</template>

<style scoped>
.containerstyle {
  width: 100vw;
}
</style>
