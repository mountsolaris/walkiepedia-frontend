<script setup>
import {usePictureStore} from "@/stores/picture.js";
import {computed, onMounted, ref} from "vue";

const pictureStore = usePictureStore()

console.log("Existiert getAllImages()?", typeof pictureStore.getAllImages);


const imageUrl = ref('');
const images = pictureStore.pictures
const allImages = ref([])

onMounted(async () => {
  console.log("Starte Bildabruf...");

  const result = await pictureStore.getAllImages();  // Wartet auf die Rückgabe
  console.log("Erhaltene Bilder:", result);

  if (!result || !Array.isArray(result)) {
    console.error("❌ Fehler: Kein Array zurückgegeben!", result);
    return;
  }

  allImages.value = result;  // Daten korrekt befüllen
  console.log("✅ Bilder in allImages:", allImages.value);  // Debugging
});
</script>

<template>
  <v-card elevation="1" class="v-col-12 v-col-md-6" rounded="lg">
    <h2>Gallery</h2>

    <!-- Überprüfen, ob es Bilder gibt -->
    <v-carousel v-if="allImages.length > 0">
      <v-carousel-item
          v-for="(image, index) in allImages"
          :key="index"
          :src="image.url"
          cover
      >
      </v-carousel-item>
    </v-carousel>

    <!-- Fallback, wenn keine Bilder vorhanden sind -->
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