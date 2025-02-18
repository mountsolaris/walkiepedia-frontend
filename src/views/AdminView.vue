<script setup>
  import { useUsersStore } from "@/stores/users.js";
  import {useAuthStore} from "@/stores/auth.js";
  import { useRouter } from "vue-router";
  import router from "@/router/index.js";

  const usersStore = useUsersStore();
  const authStore = useAuthStore();

    authStore.getAllUsers();

    function deleteUser(userId) {
      console.log(userId);
      authStore.deleteUser(userId);
    }

    function editUser(userId) {
      console.log(userId);
      router.push({ name: 'userDetails', params: { userId } })
    }


</script>

<template>
  <main>
    <v-container>
      <v-row justify="center">
        <v-card pa="3" elevation="0">
          <h1>User-Verwaltung</h1>
          <v-table>
            <thead>
            <tr>
              <td>ID</td>
              <td>Name</td>
              <td>E-Mail</td>
            </tr>
            </thead>
            <tbody>
            <tr v-for="user in authStore.user">
                <td> {{ user.userId }}</td>
                <td> {{ user.username }}</td>
              <td> {{ user.email }}</td>
              <td><v-btn color="blue-lighten-2" :to="'/users/' + user.id" @click="editUser(user.userId)">User bearbeiten</v-btn></td>
              <td><v-btn color="orange-darken-3" @click="deleteUser(user.userId)">User löschen</v-btn></td>
            </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-row>
    </v-container>
  </main>
</template>

<style scoped>

</style>