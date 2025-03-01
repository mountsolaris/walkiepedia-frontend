<script setup>
import Map from "@/components/Map.vue";
import POIBtn from "@/components/POIBtn.vue";
import RadiusSetter from "@/components/RadiusSetter.vue";
import {red} from "vuetify/util/colors";
import {ref} from "vue";
import {watch} from "vue";

const radius = ref(200);

</script>

<template>

  <v-container class="containerstyle">
    <v-row justify="center">
      <v-card class="v-col-12" elevation="0">
        <Map class="map" :radius="radius"></Map>
      </v-card>
    </v-row>
  </v-container>
  <v-container class="radiusSetter">
      <RadiusSetter v-model="radius"></RadiusSetter>
  </v-container>

</template>

<style scoped>
.containerstyle {
  width: 100vw;
  padding-top: 20px;
}

.radiusSetter{
  margin-top: -80px;
}
.map{
  border-radius: 10px;
}
</style>
