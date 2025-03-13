<script setup>
import Map from "@/components/Map.vue";
import RadiusSetter from "@/components/RadiusSetter.vue";
import {ref, onMounted} from "vue";
import {Vue3Lottie} from "vue3-lottie";
import animationData from "@/assets/img/animation-pointer-new.json";

const options = {
  animationData,
  loop: true,
  autoplay: true,
};

const radius = ref(200);

const showOverlay = ref(false);

onMounted(() => {
  if (!localStorage.getItem("visited")) {
    showOverlay.value = true;
  }
});

const hideOverlay = () => {
  localStorage.setItem("visited", "true");
  showOverlay.value = false;
};

</script>

<template>

    <v-dialog v-model="showOverlay" persistent max-width="400">
      <v-card>
        <v-card-title>Willkommen bei Walkiepedia!</v-card-title>
        <v-card-text>Walkiepedia zeigt dir auf Knopfdruck einen zufälligen POI - Point of Interest - auf der Karte an.
        Du kannst dir den Wikipedia-Artikel dazu durchlesen...<br/>
        ...oder du marschierst einfach hin.<br/>
        Wenn du nahe genug bist, check dich ein und zeig anderen, dass du da warst!
        Los geht's!</v-card-text>
        <Vue3Lottie v-bind="options" class="lottie"/>
        <v-card-actions>
          <v-spacer />
          <v-btn color="primary" @click="hideOverlay">Verstanden</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>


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

.lottie {
  max-width: 120px;
  max-height: auto;
}
</style>
