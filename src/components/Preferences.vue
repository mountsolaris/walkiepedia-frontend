<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { usePictureStore } from "@/stores/picture.js";

// ✅ User-Store initialisieren
const userStore = useAuthStore();
const pictureStore = usePictureStore();

// ✅ Computed-Werte für User-Daten
const userId = computed(() => userStore.user?.userId);
const userGreeting = computed(() => userStore.user?.username ? `Hallo, ${userStore.user.username}!` : "Hallo!");
const avatarPlaceholder = computed(() => userStore.user?.profileImage || "https://picsum.photos/150");
const previewUrl = computed(() => selectedFile.value ? URL.createObjectURL(selectedFile.value) : null);

// ✅ Dialog-Variablen
const isDialogOpen = ref(false);
const editField = ref('');
const editValue = ref('');

// ✅ File-Upload Variablen
const selectedFile = ref(null);

// ✅ OnMounted-Logik (korrekt nach userStore-Deklaration)
onMounted(async () => {
  if (!userStore.user || !userStore.user.username) {
    await userStore.fetchCurrentUser();
  }
});

// ✅ Dialog öffnen
const openDialog = (field, value) => {
  editField.value = field;
  editValue.value = value || '';
  isDialogOpen.value = true;
};

// ✅ User-Änderungen speichern
const saveChanges = async () => {
  if (!userStore.user?.userId) {
    console.error("User-ID nicht verfügbar.");
    return;
  }

  const updatedUser = {
    userId: userStore.user.userId,
    username: editField.value === "username" ? editValue.value : userStore.user.username,
    email: editField.value === "email" ? editValue.value : userStore.user.email,
    password: editField.value === "password" ? editValue.value : userStore.user.password,
    role: userStore.user.role,
  };

  try {
    await userStore.editUser(userStore.user.userId, updatedUser);
    isDialogOpen.value = false;
  } catch (error) {
    console.error("Fehler beim Speichern:", error);
  }
};

// ✅ File wird bei Auswahl gespeichert
const handleFileUpload = (event) => {
  selectedFile.value = event.target.files[0];
};

// ✅ API-Call für Bild-Upload
const uploadImage = async () => {
  if (!selectedFile.value) {
    console.error("Keine Datei ausgewählt.");
    return;
  }

  const formData = new FormData();
  formData.append('file', selectedFile.value);

  try {
    await pictureStore.updateUserImage(formData);
    await userStore.fetchCurrentUser();
    console.log("Upload erfolgreich!");
  } catch (error) {
    console.error("Upload fehlgeschlagen:", error);
  }
};

</script>

<template>
  <v-container>
    <v-card class="mx-auto pa-4" max-width="500">
      <v-card-title class="text-h5">{{ userIdGreeting }}</v-card-title>
      <v-card-text>
        <v-row justify="center">
          <v-avatar size="150">
            <v-img :src="avatarPlaceholder"></v-img>
            <v-btn icon small class="avatar-edit" @click="openDialog('avatar', avatarPlaceholder)">
              <v-icon>mdi-pencil</v-icon>
            </v-btn>
          </v-avatar>
        </v-row>

        <v-list class="mt-4">
          <v-list-item>
            <v-list-item-title>Username</v-list-item-title>
            <v-list-item-subtitle>{{ userStore.user.username || 'Nicht gesetzt' }}</v-list-item-subtitle>
            <template v-slot:append>
              <v-icon @click="openDialog('username', userStore.user.username)">mdi-pencil</v-icon>
            </template>
          </v-list-item>

          <v-list-item>
            <v-list-item-title>E-Mail</v-list-item-title>
            <v-list-item-subtitle>{{ userStore.user.email || 'Nicht gesetzt' }}</v-list-item-subtitle>
            <template v-slot:append>
              <v-icon @click="openDialog('email', userStore.user.email)">mdi-pencil</v-icon>
            </template>
          </v-list-item>

          <v-list-item>
            <v-list-item-title>Passwort</v-list-item-title>
            <v-list-item-subtitle>●●●●●●●●</v-list-item-subtitle>
            <template v-slot:append>
              <v-icon @click="openDialog('password', '')">mdi-pencil</v-icon>
            </template>
          </v-list-item>
        </v-list>
      </v-card-text>
    </v-card>

    <!-- Bearbeitungsdialog -->
    <v-dialog v-model="isDialogOpen" max-width="400">
      <v-card>
        <v-card-title v-if="editField === 'avatar'">Avatar ändern</v-card-title>
        <v-card-title v-else>Ändere {{ editField }}</v-card-title>

        <v-card-text>
          <v-text-field
              v-if="editField !== 'avatar'"
              v-model="editValue"
              label="Neuer Wert"
              outlined
          ></v-text-field>

          <div v-else>
            <v-file-input
                label="Neuen Avatar hochladen"
                accept="image/*"
                @change="handleFileUpload"
                outlined
            ></v-file-input>
            <v-img
                v-if="previewUrl"
                :src="previewUrl"
                max-height="150"
                class="mx-auto mt-3"
            ></v-img>
          </div>
        </v-card-text>

        <v-card-actions>
          <v-btn @click="isDialogOpen = false">Abbrechen</v-btn>
          <v-btn color="primary" @click="editField === 'avatar' ? uploadImage() : saveChanges()">Speichern</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </v-container>
</template>

<style scoped>
.avatar-edit {
  position: absolute;
  bottom: 0;
  right: 0;
  background-color: white;
  border-radius: 50%;
}
</style>
