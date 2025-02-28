<script setup>
import {usePoiStore} from "@/stores/poi.js";
import {onMounted, ref, watch} from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";

const poiStore = usePoiStore();
const map = ref(null);
const userLocation = ref({ latitude: null, longitude: null });
const url = "https://maps.wikimedia.org/osm-intl/{z}/{x}/{y}.png";

poiStore.loadPoiUser();

onMounted(() => {
  console.log("🚀 Map wird initialisiert...");
  map.value = L.map("map").setView([48.184606, 16.420382], 15);

  L.tileLayer(url, {
    attribution: "&copy; Wikimedia contributors",
  }).addTo(map.value);

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        (position) => {
          userLocation.value.latitude = position.coords.latitude;
          userLocation.value.longitude = position.coords.longitude;
          console.log(`📍 Nutzerposition: lat=${userLocation.value.latitude}, lon=${userLocation.value.longitude}`);
          map.value.setView([userLocation.value.latitude, userLocation.value.longitude], 15);
          L.marker([userLocation.value.latitude, userLocation.value.longitude])
              .addTo(map.value)
              .bindPopup("Ihr Standort")
              .openPopup();
        },
        (error) => {
          console.error("Fehler beim Abrufen der Position:", error.code, error.message);
        }
    );
  } else {
    console.error("Geolocation wird nicht unterstützt");
  }
});

watch(
    () => poiStore.poi,
    () => {
      console.log("Watcher ausgelöst", poiStore.poi);

      if (!map.value) return; // Stelle sicher, dass die Karte existiert

      // POI-Marker für jeden geladenen POI setzen
      poiStore.poi.forEach((poi) => {
        L.marker([poi.poi.latitude, poi.poi.longitude])
            .addTo(map.value)
            .bindPopup(poi.poi.title)
            .openPopup();
      });
    },
    { deep: true }
);
// Store for file
const file = ref(null);

// Trigger file input programmatically when button is clicked
const triggerFileInput = () => {
  const fileInput = $refs.fileInput;
  fileInput?.$el.querySelector('input').click();
};
</script>

<template>
  <!--Test-->
  <v-container>
    <v-row class="title">
      <h1>Dashboard</h1>
    </v-row>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <div id="map" class="mapstyle"></div>
        <POIBtn></POIBtn>
      </v-col>
    </v-row>
  </v-container>
  <v-container>
    <v-row>
      <v-card elevation="1" class="v-col-12 v-col-md-6" id="POIDashboard">
        <h2>My visited Points of Interest</h2>
          <v-list activatable="activatable">
            <v-list>
              <v-list-item v-for="user in poiStore.poi">
                <v-row>
                  <v-col>
                    {{ user.poi.title }}
                  </v-col>
                  <v-col cols="auto" class="text-right">
                    <v-btn color="orange-darken-3" @click="deleteUser(user.userId)">
                      <v-icon>mdi-delete</v-icon>
                    </v-btn>
                    <v-btn color="primary" @click="triggerFileInput" class="ml-1">
                      <v-icon>mdi-camera</v-icon>
                    </v-btn>
                    <v-file-input
                        ref="fileInput"
                        v-model="file"
                        class="d-none"
                        accept="image/*"
                        label="Choose an image"
                    />
                  </v-col>
                </v-row>
              </v-list-item>
            </v-list>

          </v-list>
      </v-card>
      <v-card elevation="1" class="v-col-12 v-col-md-6">
        <h2>Gallery</h2>
        <v-carousel>
          <v-carousel-item
              src="https://www.sacher.com/de/wp-content/uploads/sites/2/2023/01/original-sacher-torte-3-scaled-e1675171233668.jpg"
              cover
          ></v-carousel-item>

          <v-carousel-item
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Wien_-_Museumsquartier.JPG/2560px-Wien_-_Museumsquartier.JPG"
              cover
          ></v-carousel-item>

          <v-carousel-item
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Wien_-_Stephansdom_%281%29.JPG/1024px-Wien_-_Stephansdom_%281%29.JPG"
              cover
          ></v-carousel-item>
        </v-carousel>
      </v-card>
    </v-row>

  </v-container>
</template>


<style scoped>


.fieldheight {
  height: 90%;
}

.title h1{
  display: flex;
  justify-content: center;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 20px;
  margin-top: 20px;
}

#POIDashboard h2{
  margin-bottom: 20px;
}

.container{
display: flex;
  justify-content: flex-end;
  width: 100%;
}

.text-right{
  display: flex;
  justify-content: flex-end;
}

.mapstyle {
  height: 500px;  /* oder eine andere Höhe, die dir passt */
  width: 100%;
  border-radius: 20px;
}
.d-none {
  display: none;
}
</style>