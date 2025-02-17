<script setup>
import Map from '@/components/Map.vue';
import POIBtn from "@/components/POIBtn.vue";

</script>

<template>
<h1>User Dashboard Draft</h1>

<v-container>
  <v-row justify="center">
      <v-col cols="12" md="8">
      <Map></Map>
        <POIBtn></POIBtn>
      </v-col>
    <v-col cols="12" md="4">
      <v-textarea variant="solo" auto-grow label="Notizen" class="fullheight" placeholder="Das ist eine Textarea für Notizen des Users."></v-textarea>
      <v-btn>Speichern</v-btn>
    </v-col>
  </v-row>
</v-container>
  <v-container>
    <v-row>
      <v-sheet>
        <v-list activatable="true">

        </v-list>
      </v-sheet>
    </v-row>

  </v-container>
</template>


<style scoped>
.fullheight {
  height: 100%;
}

</style>