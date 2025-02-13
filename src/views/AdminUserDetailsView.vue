<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useUsersStore } from "@/stores/users.js";
import { RouterLink } from 'vue-router';

const route = useRoute();

const id = computed(() => parseInt(route.params.id));
const usersStore = useUsersStore();

</script>

 <template>
    <v-container>
        <v-row justify="center">
            <v-card elevation="1">
                <v-card-title>User mit ID {{ id }} bearbeiten: </v-card-title>
                <v-card-text>
                    <v-form>
                        <v-text-field hint="Name"> {{ usersStore.getUserById(id).name }} </v-text-field><br>
                        <v-text-field hint="E-Mail-Addresse"> {{ usersStore.getUserById(id).email }} </v-text-field>
                        <v-btn type="submit" color="blue-lighten-2">Änderungen speichern</v-btn>
                    </v-form>
                </v-card-text>
            </v-card>
        </v-row>
    </v-container>
 </template>

 <style scoped>

 </style>