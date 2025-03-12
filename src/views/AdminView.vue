<script setup>
  import {useAuthStore} from "@/stores/auth.js";
  import { useRouter } from "vue-router";
  import router from "@/router/index.js";
  import CreateNewUser from "@/components/CreateNewUser.vue";

  const authStore = useAuthStore();

    authStore.users = [];
    authStore.getAllUsers();

    function deleteUser(userId) {
      authStore.deleteUser(userId);
    }

    function editUser(userId) {
      router.push(`/users/${userId}`);
    }

</script>
<template>
  <v-container fluid class="pa-4">
    <v-row justify="center">
      <v-col cols="12" md="8" lg="6">
        <v-card elevation="2">
          <v-card-title class="headline primary--text">
            Administration
          </v-card-title>
          <v-card-text>
            <v-simple-table class="custom-table">
              <thead>
              <tr>
                <th style="width: 10%;">ID</th>
                <th style="width: 40%;">Name</th>
                <th style="width: 40%;">E-Mail</th>
                <th style="width: 10%;"></th>
              </tr>
              </thead>
              <tbody>
              <tr v-for="user in authStore.users" :key="user.userId">
                <td>{{ user.userId }}</td>
                <td>{{ user.username }}</td>
                <td>{{ user.email }}</td>
                <td class="button-container">
                  <v-btn color="blue lighten-2" :to="'/users/' + user.userId" @click="editUser(user.userId)" class="ma-2">
                    <v-icon>mdi-pencil</v-icon>
                  </v-btn>
                  <v-btn color="orange darken-3" @click="deleteUser(user.userId)" class="ma-2">
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </td>
              </tr>
              </tbody>
            </v-simple-table>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
  <create-new-user/>
</template>


<style scoped>
.custom-table td{
  padding: 1px 1px !important;
}

.button-spacing{
  margin-right: 10px;
}

.button-container{
  display: flex;
  justify-content: flex-end;
}
</style>