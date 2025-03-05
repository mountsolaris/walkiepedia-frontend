<script setup>
import { ref } from 'vue';

const isExpanded = ref(false);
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
        <!-- Inhalt hier einfügen -->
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
