<script setup>
import { usePoiStore, useAuthStore } from "@/stores";
import { ref, computed, onMounted } from "vue";

const poiStore = usePoiStore();
const authStore = useAuthStore();

const itemsPerPage = 15;
const currentPage = ref(1);
const searchQuery = ref("");

// POI-Daten abrufen
onMounted(() => {
  poiStore.getAllPois();
});

// Gefilterte Liste basierend auf Suchbegriff
const filteredPois = computed(() => {
  if (!searchQuery.value) {
    return poiStore.pois;
  }
  return poiStore.pois.filter(poi =>
      poi.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      poi.body.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

// Paginierung anwenden
const paginatedPois = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  return filteredPois.value.slice(start, start + itemsPerPage);
});

// POI löschen
function deletePoi(poiId) {
  poiStore.deletePoi(poiId);
}
</script>

<template>
  <v-container fluid v-if="authStore.role === 'Administrator'">
    <v-row justify="center">
      <v-col cols="12" md="8" lg="6">
        <v-card elevation="0">
          <h1>POI-Verwaltung</h1>

          <!-- Suchfeld -->
          <v-text-field
              v-model="searchQuery"
              label="Suche nach Titel oder Inhalt"
              variant="outlined"
              clearable
              prepend-inner-icon="mdi-magnify"
          ></v-text-field>

          <v-responsive>
            <v-table class="custom-table">
              <thead>
              <tr>
                <td>ID</td>
                <td>Titel</td>
                <td>Inhalt</td>
                <td>URL</td>
                <td></td>
              </tr>
              </thead>
              <tbody>
              <tr v-if="paginatedPois.length === 0">
                <td colspan="5" class="text-center">Keine POIs gefunden.</td>
              </tr>
              <tr v-for="poi in paginatedPois" :key="poi.poiId">
                <td>{{ poi.poiid }}</td>
                <td>{{ poi.title }}</td>
                <td>{{ poi.body }}</td>
                <td>
                  <a :href="poi.url" target="_blank">{{ poi.url }}</a>
                </td>
                <td class="button-container">
                  <v-btn color="orange-darken-3" @click="deletePoi(poi.poiId)">
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </td>
              </tr>
              </tbody>
            </v-table>
          </v-responsive>

          <!-- Pagination -->
          <v-pagination
              v-model="currentPage"
              :length="Math.max(1, Math.ceil(filteredPois.length / itemsPerPage))"
              rounded="circle"
          ></v-pagination>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.custom-table td {
  padding: 1px 1px !important;
}

.button-container {
  display: flex;
  justify-content: flex-end;
}
</style>
