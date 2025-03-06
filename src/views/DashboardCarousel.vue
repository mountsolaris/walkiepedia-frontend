<script setup>
import {usePictureStore} from "@/stores/picture.js";
import {computed, onMounted, ref} from "vue";

const pictureStore = usePictureStore()

const imageUrl = ref('');
const images = pictureStore.pictures

onMounted(async () => {
  console.log(imageUrl.value)
  imageUrl.value = await pictureStore.getImage(1);
  console.log(imageUrl.value)
})


</script>

<template>
  <v-card elevation="1" class="v-col-12 v-col-md-6" rounded="lg">
    <h2>Gallery</h2>
    <v-carousel v-for="image in images" >
      <v-carousel-item
          :src=image
          cover
      ></v-carousel-item>
    </v-carousel>
  </v-card>
</template>

<style scoped>

</style>