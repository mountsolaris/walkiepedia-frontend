<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import {useAuthStore} from "@/stores/auth.js";
import { RouterLink } from 'vue-router';

const store = useAuthStore();
const route = useRoute();

console.log(store.user);
console.log(route.params.userId);
const userId = route.params.userId;
const user = store.user.find((u) => String(u.userId) === route.params.userId);
console.log(user)

const username = computed(() => user ? user.username : '');
const email = computed(() => user ? user.email : '');

</script>

 <template>
    <v-container>
        <v-row justify="center">
            <v-card elevation="1">
                <v-card-title>User mit ID {{ userId }} bearbeiten: </v-card-title>
                <v-card-text>
                    <v-form>
                        <v-text-field hint="Name" v-model="username" /><br>
                        <v-text-field hint="E-Mail-Addresse" v-model="email"/>
                        <v-btn type="submit" color="blue-lighten-2">Änderungen speichern</v-btn>
                    </v-form>
                </v-card-text>
            </v-card>
        </v-row>
    </v-container>
 </template>

 <style scoped>

 </style>