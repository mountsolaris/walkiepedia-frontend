<script setup>
import Map from "@/components/Map.vue";
import POIBtn from "@/components/POIBtn.vue";
import RadiusSetter from "@/components/RadiusSetter.vue";


</script>

<template>

  <v-container class="containerstyle">
    <v-row justify="center">
      <v-card class="v-col-12" elevation="0">
        <Map class="map"></Map>
      </v-card>
    </v-row>
  </v-container>
  <v-container>
    <v-row justify="center">
      <POIBtn/>
    </v-row>

      <RadiusSetter></RadiusSetter>

  </v-container>

</template>

<style scoped>
.containerstyle {
  width: 100vw;
  padding-top: 20px;
}

.map{
  border-radius: 10px;
}
</style>
