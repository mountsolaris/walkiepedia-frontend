<script setup>
import { computed } from 'vue';
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import {useAuthStore} from "@/stores/auth.js";
import { RouterLink } from 'vue-router';
import {watch} from "vue";

const store = useAuthStore();
const route = useRoute();

const userId = Number(route.params.userId);

const user = computed(() => store.users.find((u) => u.userId === userId));

const username = ref('');
const email = ref('');

watch(user, (newUser) => {
  if (newUser) {
    username.value = newUser.username;
    email.value = newUser.email;
  }
}, { immediate: true });

const editUser = () => {
  const updatedUser = {
    userId: userId,
    username: username.value,
    email: email.value,
  };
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

 </style>