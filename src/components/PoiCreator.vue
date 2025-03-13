<script setup>
import {onMounted, computed, reactive, ref} from 'vue';
import {usePoiStore} from '@/stores/poi';
import { usePictureStore } from "@/stores/index.js";

const poiStore = usePoiStore();
const pictureStore = usePictureStore();
const snackbar = ref(false);
const snackbarMessage = ref('');

// 🆕 `reactive()` statt `ref({})`
const form = reactive({
  title: '',
  body: '',
  latitude: null,
  longitude: null,
  url: '',
  file: null // Bilddatei
});

// Holt die aktuelle Geolocation
onMounted(() => {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
        (position) => {
          form.latitude = parseFloat(position.coords.latitude.toFixed(5));
          form.longitude = parseFloat(position.coords.longitude.toFixed(5));
        },
        (error) => {
          console.error('Fehler beim Abrufen der Position:', error);
          snackbarMessage.value = 'Fehler beim Laden der Position';
          snackbar.value = true;
        }
    );
  } else {
    snackbarMessage.value = 'Geolocation wird nicht unterstützt';
    snackbar.value = true;
  }
});

const urlError = ref('');
const validateUrl = () => {
  if (form.url && !form.url.startsWith('www.')) {
    urlError.value = 'URL muss mit "www." beginnen';
  } else {
    urlError.value = '';
  }
};

// Automatische Korrektur der URL mit https://
const formattedUrl = computed(() => {
  if (form.url && form.url.startsWith('www.')) {
    return `https://${form.url}`;
  }
  return form.url;
});

// Speichert die hochgeladene Datei
const handleFileUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    form.file = file;
  }
};

// Sendet das Formular an den `PoiStore`
const submitForm = () => {
  console.log("🚀 submitForm() wurde aufgerufen");
  validateUrl();
  if (urlError.value) {
    snackbarMessage.value = 'Bitte Fehler korrigieren!';
    snackbar.value = true;
    return;
  }

  // URL automatisch mit https:// versehen
  form.url = formattedUrl.value;
  let createdPoi = null;
  poiStore.createPoi(form)
      .then((poiResponse) => {
        snackbarMessage.value = 'POI erfolgreich erstellt!';
        snackbar.value = true;
        console.log(form)

        if (!poiResponse || !poiResponse.poiId) {
          console.error("❌ Fehler: POI wurde erstellt, aber ID fehlt.");
          return;
        }
        createdPoi = poiResponse; // **Hier setzen wir `createdPoi`**
        console.log("📤 Starte Bild-Upload für POI:", createdPoi.poiId);


        // 📷 Falls ein Bild vorhanden ist, senden wir es über den `pictureStore`
        if (form.file) {
          console.log("📷 Bild wird hochgeladen für POI-ID:", createdPoi.poiId);
          pictureStore.uploadPoiImage(createdPoi.poiId, form.file)
              .then(() => {
                snackbarMessage.value = "Bild erfolgreich hochgeladen!";
                snackbar.value = true;
              })
              .catch(() => {
                snackbarMessage.value = "Bild-Upload fehlgeschlagen!";
                snackbar.value = true;
              });
        }


      })
      .catch(error => {
        snackbarMessage.value = 'Fehler beim Erstellen des POI!';
        snackbar.value = true;
        console.error('Fehler:', error);
      });
};

</script>

<template>
  <v-container>
    <v-card class="pa-6 mx-auto" max-width="500">
      <v-card-title>Neuer Eintrag</v-card-title>
      <v-card-text>
        <v-form @submit.prevent="submitForm">
          <v-text-field v-model="form.title" label="Titel" required outlined></v-text-field>

          <v-textarea v-model="form.body" label="Beschreibung" required outlined></v-textarea>

          <v-text-field v-model="form.latitude" label="Breitengrad" readonly outlined></v-text-field>

          <v-text-field v-model="form.longitude" label="Längengrad" readonly outlined></v-text-field>

          <v-text-field v-model="form.url" label="URL (optional)" outlined></v-text-field>

          <!-- Datei-Upload -->
          <v-file-input
              label="Bild hochladen (optional)"
              accept="image/*"
              @change="handleFileUpload"
              outlined
          ></v-file-input>

          <v-btn type="submit" color="primary" block class="mt-4">Absenden</v-btn>
        </v-form>
      </v-card-text>
    </v-card>

    <!-- Snackbar für Feedback -->
    <v-snackbar v-model="snackbar" timeout="3000" color="success">
      {{ snackbarMessage }}
    </v-snackbar>
  </v-container>
</template>
