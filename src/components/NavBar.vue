<script setup>
import { ref, computed } from "vue";
import { useAuthStore } from "@/stores/auth.js";
import { useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { useDisplay } from "vuetify"; // 📢 Für Responsive-Design

const store = useAuthStore();
const router = useRouter();
const menu = ref(false); // Steuert das Mobile-Dropdown-Menü
const { mdAndUp } = useDisplay(); // Prüft, ob Desktop-Ansicht aktiv ist

const logout = () => {
  store.logout();
  router.push("/");
};

const { isLoggedIn, isAdmin } = storeToRefs(store);

// Menüeinträge definieren
const menuItems = computed(() =>
    [
      { text: "Home", route: "/", show: true },
      { text: "Einstellungen", route: "/preferences", show: isLoggedIn.value },
      { text: "Orte", route: "/pois", show: isLoggedIn.value },
      { text: "Dashboard", route: "/dashboard", show: isLoggedIn.value },
      { text: "Admin", route: "/admin", show: isLoggedIn.value && isAdmin.value }, // Nur für Admins sichtbar
      { text: "Login", route: "/login", show: !isLoggedIn.value },
      { text: "Registrieren", route: "/register", show: !isLoggedIn.value },
      { text: "Über Walkipedia", route: "/about", show: true },
      { text: "Logout", action: logout, show: isLoggedIn.value },
    ].filter((item) => item.show)
);
</script>

<template>
  <v-app-bar elevation="3">
    <v-app-bar-title>
      <RouterLink to="/">
        <img id="logo" src="../assets/img/walkiepedia-logo-neu-klein.png" />
      </RouterLink>
    </v-app-bar-title>

<!--    <div>-->
<!--      <p>isLoggedIn: {{ isLoggedIn }}</p>-->
<!--      <p>isAdmin: {{ isAdmin }}</p>-->
<!--    </div>-->
    <v-spacer></v-spacer>

    <!-- Desktop Navigation (nur wenn mdAndUp true ist) -->
    <v-toolbar-items v-if="mdAndUp">
      <v-btn
          v-for="item in menuItems"
          :key="item.text"
          @click="item.action ? item.action() : router.push(item.route)"
      >
        {{ item.text }}
      </v-btn>
    </v-toolbar-items>

    <!-- Mobile Navigation (nur wenn mdAndUp false ist) -->
    <v-menu v-if="!mdAndUp" v-model="menu">
      <template v-slot:activator="{ props }">
        <v-btn v-bind="props" icon>
          <v-icon>mdi-menu</v-icon>
        </v-btn>
      </template>

      <v-list>
        <v-list-item
            v-for="item in menuItems"
            :key="item.text"
            @click="item.action ? item.action() : router.push(item.route)"
        >
          {{ item.text }}
        </v-list-item>
      </v-list>
    </v-menu>
  </v-app-bar>
</template>

<style scoped>

.radiusSetter {
  font-size: 16px;
  font-weight: bold;
  color: #ffffff;
}

#logo {
  width: 15vw; /* Das Logo nimmt 15% der Viewport-Breite ein */
  height: auto;
  margin-top: 15px;
  margin-bottom: 15px;
}

@media (max-width: 600px) {
  #logo {
    width: 25vw; /* Auf kleineren Bildschirmen wird das Logo noch kleiner */
  }
}



</style>