<script setup>
import {usePictureStore} from "@/stores/picture.js";
import {computed, onMounted, ref} from "vue";

const pictureStore = usePictureStore()


const imageUrl = ref('');
const images = pictureStore.pictures
const allImages = ref([])

onMounted(async () => {

  const result = await pictureStore.getAllImages();

  if (!result || !Array.isArray(result)) {
    return;
  }

  allImages.value = result;
});
</script>

<template>
  <v-card elevation="1" class="v-col-12 v-col-md-6" rounded="lg">
    <h2>Gallerie</h2>

    <v-carousel v-if="allImages.length > 0">
      <v-carousel-item
          v-for="(image, index) in allImages"
          :key="index"
          :src="image.url"
          cover
      >
      </v-carousel-item>
    </v-carousel>

    <p v-else>Keine Bilder verfügbar</p>
  </v-card>
</template>

<style scoped>
@media (max-width: 600px) {
  v-carousel-item img{
    object-fit: contain;
    width: 100%;
    height: auto;
  }

}
</style>