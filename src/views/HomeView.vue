<script setup>
import Map from "@/components/Map.vue";
</script>

<template>

  <v-container class="containerstyle">
    <v-row>
      <v-col class="v-col-12" align="center">
        <Map></Map>
      </v-col>
    </v-row>
  </v-container>
  <v-container>
    <v-row>
      <v-col align="center">
        <v-btn>Kreiere POI</v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.containerstyle {
  width: 100vw;
}
</style>
