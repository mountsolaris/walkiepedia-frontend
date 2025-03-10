<script setup>
import {computed, onUnmounted, ref, defineEmits, watch, nextTick} from 'vue';
import { usePoiStore, useCheckInStore } from "@/stores";
import router from "@/router/index.js";

const poiStore = usePoiStore();
const checkInStore = useCheckInStore();
const publicCheckin = ref(false);
const clickedSave = ref(false);
const isExpanded = ref(false);

const poiImageUrl = computed(() =>
    poiStore.poi.imageUrl || (poiStore.poi.imageId > 0
        ? pictureStore.getImage(poiStore.poi.imageId)
        : new URL("/img/Symbolbild.jpg", window.location.origin).href)
);

watch(
    () => poiStore.poi,
    (newValue) => {
      console.log("Watcher ausgelöst", newValue);
    }
);

function saveCheckin() {
  checkInStore.checkinAtPoi(publicCheckin.value);
}


function handleSave() {
  setTimeout(() =>
      {
        if (!isNear.value) {
          alert("You have to be near the Point of Interest to check in!");
          return
        }
        if (isNear.value === true) {
          if (authStore.token) {
            saveCheckin();
            clickedSave.value = true;
          } else if (authStore.token === null) {
            if (confirm("Please log in to save a Point of Interest. Click OK to go to the login page.")) {
              nextTick(() => {
                console.log("Redirecting to login...");
                router.push("/login").catch((error) => {
                  console.error("Navigation error:", error);
                });
              });
            }
          }
        }
      }, 1500
  )
}


async function closeDialogAndEmptyPoi(isActive) {
  await poiStore.emptyPoi();
  isActive.value = false;
}

</script>

<template>

  <v-container max-width="600px">

    <!-- Slide-in Panel von LINKS -->
    <v-navigation-drawer
        v-model="isExpanded"
        temporary
        left
        class="custom-drawer"
        width="500"
    >
      <!-- Ziehbare Lasche (RELATIV zum Drawer) -->
      <div class="drawer-handle" @click="isExpanded = !isExpanded">
        <v-icon>{{ isExpanded ? 'mdi-chevron-left' : 'mdi-chevron-right' }}</v-icon>
      </div>

      <v-card>
        <v-img :src="poiImageUrl"/>
        <v-card-item>
          <v-card-title>
            <v-text-field variant="underlined" loading v-if="!poiStore.poi.title">Please wait, your Point of
              Interest is loading...
            </v-text-field>
            {{ poiStore.poi.title }}
          </v-card-title>
        </v-card-item>
        <v-card-text>
          {{ poiStore.poi.body }}<br><br>
          <strong v-if="poiStore.poi.title"><a target="_blank" :href="poiStore.poi.url">Read More</a></strong>
        </v-card-text>
        <v-switch
            v-model="publicCheckin"
            color="blue"
            label="public"
            hide-details
            class="switchButton"
        ></v-switch>
        <v-btn color="green" @click="handleSave">
          Check-in
        </v-btn>
        <v-btn display="block" @pointerdown="closeDialogAndEmptyPoi(isActive)">Cancel</v-btn>
        <p v-if="clickedSave" class="updateMessage">{{ checkInStore.updatedMessageCheckIn }}</p>
        <p v-if="clickedSave">
          <a>
            <router-link to="/dashboard" class="goToDashboardMessage">Go to Dashboard</router-link>
          </a>
        </p>
      </v-card>

    </v-navigation-drawer>
  </v-container>
</template>

<style scoped>
/* 🔥 Sidebar kommt leicht raus (10px sichtbar) */
.custom-drawer {
  background: white;
  z-index: 1500;
  box-shadow: 4px 0px 10px rgba(0, 0, 0, 0.1);
  position: relative;
  transform: translateX(-10px); /* Immer ein kleines Stück sichtbar */
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

/* Wenn offen, dann ganz sichtbar */
.v-navigation-drawer.v-navigation-drawer--active {
  transform: translateX(0);
}

/* 🏆 Große, runde Lasche, die am Drawer hängt */
.drawer-handle {
  position: absolute;
  top: 50%;
  right: -30px; /* Direkt am Drawer */
  transform: translateY(-50%);
  background: white; /* Gleich wie Drawer */
  color: #1976d2;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  z-index: 1601;
  box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.2); /* 3D-Effekt */
  transition: background 0.3s ease, transform 0.2s ease, box-shadow 0.2s ease;
  border: 2px solid rgba(0, 0, 0, 0.1); /* Leichter Rand für noch mehr 3D-Feeling */
}

/* Hover- und Klick-Effekt */
.drawer-handle:hover {
  background: #f0f0f0;
  transform: translateY(-50%) scale(1.1);
  box-shadow: 5px 5px 12px rgba(0, 0, 0, 0.3);
}

/* Klick-Animation */
.drawer-handle:active {
  transform: translateY(-50%) scale(0.95);
  box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.2);
}
</style>

<style scoped>
/* 🔥 Sidebar jetzt breiter */
.custom-drawer {
  background: white;
  z-index: 1500;
  box-shadow: 2px 0px 10px rgba(0, 0, 0, 0.1);
  position: relative;
}

/* 🏆 Lasche bewegt sich mit dem Drawer */
.drawer-handle {
  position: absolute;
  top: 50%;
  right: -40px; /* Die Lasche steht direkt außerhalb des Drawers */
  transform: translateY(-50%);
  background: #ec15d9;
  color: white;
  padding: 10px;
  border-radius: 0 10px 10px 0;
  cursor: pointer;
  z-index: 1601;
  transition: background 0.3s ease, right 0.3s ease;
}

/* Hover-Effekt */
.drawer-handle:hover {
  background: #1565c0;
}

@media (max-width: 600px) {
  .custom-drawer {
    transform: translateX(-100%) !important; /* Drawer startet außerhalb des Bildschirms */
  }
  .v-navigation-drawer--active {
    transform: translateX(0) !important; /* Wenn geöffnet, sichtbar machen */
  }
}

</style>
