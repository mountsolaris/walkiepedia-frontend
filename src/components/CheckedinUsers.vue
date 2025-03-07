<script setup>
import {computed, watch} from "vue";
import {useCheckInStore} from "@/stores/checkIn.js";

const props = defineProps({
  poiId: Number
})

const checkinStore = useCheckInStore();

watch(
    () => props.poiId,
    async (id) => {
      if (id) {
        await checkinStore.getCheckinByPoiId(id)
      }
    }
    // , {immediate: true} // nur falls Parent sofort die ID hat
);

const usernames = computed(() => checkinStore.checkins?.map(item => item.username) || [])

</script>

<template>
<h4>Hier waren vor dir:</h4>
  <!-- Das Element, um die Namen/Daten anzuzeigen, kann geändert werden -->
  <ul>
    <li v-for="name in usernames" :key="name">{{ name }}</li>
  </ul>

</template>

<style scoped>

</style>