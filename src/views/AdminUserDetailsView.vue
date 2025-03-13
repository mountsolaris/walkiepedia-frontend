<script setup>
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from "@/stores/auth.js";

const store = useAuthStore();
const route = useRoute();

const userId = Number(route.params.userId);
const user = computed(() => store.users.find((u) => u.userId === userId));

const username = ref('');
const email = ref('');
const password = ref('');  // ✅ NEU: Passwortfeld
const role = ref('USER');  // ✅ NEU: Rolle Dropdown mit Default-Wert

watch(user, (newUser) => {
  if (newUser) {
    username.value = newUser.username;
    email.value = newUser.email;
    role.value = newUser.role || 'USER';  // Standardwert setzen, falls undefined
  }
}, { immediate: true });

const editUser = () => {
  const updatedUser = {
    userId: userId,
    username: username.value,
    email: email.value,
    role: role.value,
  };

  // ✅ Nur ein Passwort übergeben, wenn der User eines setzt (keine leeren Werte senden)
  if (password.value) {
    updatedUser.password = password.value;
  }

  store.editUser(userId, updatedUser);
};
</script>

<template>
  <v-container class="pa-4">
    <v-form ref="form" @submit.prevent="editUser">
      <v-row justify="center">
        <v-col cols="12" md="6">
          <v-card elevation="2">
            <v-card-title class="headline primary--text">
              Edit User ID {{ userId }}
            </v-card-title>
            <v-card-text>
              <v-text-field
                  label="Name"
                  v-model="username"
                  outlined
                  dense
              />
              <v-text-field
                  label="E-Mail-Adresse"
                  v-model="email"
                  outlined
                  dense
              />
              <v-text-field
                  label="Passwort (optional)"
                  v-model="password"
                  type="password"
                  outlined
                  dense
                  placeholder="Neues Passwort eingeben"
              />
              <v-select
                  v-model="role"
                  :items="['USER', 'ADMIN']"
                  label="Rolle"
                  outlined
                  dense
              />
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn type="submit" color="primary" class="ma-2">
                Save
              </v-btn>
            </v-card-actions>
          </v-card>
          <p class="mt-4 text-center">{{ store.updatedMessage }}</p>
        </v-col>
      </v-row>
    </v-form>
  </v-container>
</template>

<style scoped>
/* Optional: Styling kann hier angepasst werden */
</style>
