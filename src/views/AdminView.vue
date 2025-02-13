<script setup>
  import { useUsersStore } from "@/stores/users.js";
  const usersStore = useUsersStore();

</script>

<template>
  <main>
    <v-container>
      <v-row>
        <v-col>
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
                <td></td>
                <td> {{ user}}</td>
              <td></td>
              <v-btn color="secondary">User bearbeiten</v-btn>
              <v-btn color="warning">User löschen</v-btn>
            </tr>
            </tbody>
          </v-table>
        </v-col>
      </v-row>
    </v-container>

  </main>
</template>

<style scoped>

</style>