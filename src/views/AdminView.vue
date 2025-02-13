<script setup>
  import { useUsersStore } from "@/stores/users.js";
  const usersStore = useUsersStore();

</script>

<template>
  <main>
    <v-container>
      <v-row justify="center">
        <v-card pa="3" elevation="1">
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
            <tr v-for="user in usersStore.users">
                <td> {{ user.id }}</td>
                <td> {{ user.name }}</td>
              <td> {{ user.email }}</td>
              <td><v-btn color="blue-lighten-2" :to="'/users/' + user.id">User bearbeiten</v-btn></td>
              <td><v-btn color="orange-darken-3">User löschen</v-btn></td>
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