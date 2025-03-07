<script setup>
import { useRoute } from "vue-router";
import {computed} from "vue";
import { ref } from 'vue';
import { useCheckInStore } from "@/stores/checkIn.js";
import { usePictureStore } from "@/stores/picture.js";
import { VFileUpload } from 'vuetify/labs/VFileUpload';


const route = useRoute();
const checkInStore = useCheckInStore();
const pictureStore = usePictureStore();

const poiId = computed(() => parseInt(route.params.poiId));

console.log(checkInStore.getCheckinByPoiId(poiId.value));

const checkin = checkInStore.getCheckinByPoiId(poiId);

//Speichern der Notiz:
const newNote = ref('');

//async function notwendig?
async function saveNote(poiId) {
  const checkinNote = newNote.value;
  await checkInStore.saveNote(poiId, checkinNote);
}

/*
const saveNote = (poiId) => {
  const checkinNote = newNote.value;
  checkInStore.saveNote(poiId, checkinNote)
}
 */

//Bild-Upload:
const file = ref(null);
const fileInput = ref(null);

function onFileChanged(event) {
  file.value = event.target.files[0];
}

function submitFileInput(){
  const formData = new FormData();
  formData.append("file", file.value);

  pictureStore.uploadPicture(formData, poiId);
}


</script>

<template>
  <v-container>
    <v-row justify="center" class="mt-7">
      <h1>I WAS HERE</h1>
    </v-row>
    <v-row class="mt-7">
      <v-card class="v-col-12 v-col-md-8">
        <v-card-title>
          {{ checkin.checkinPoi.poiTitle }}
        </v-card-title>
        <v-card-text>
          {{ checkin.checkinPoi.poiBody }}
        </v-card-text>
      </v-card>
      <!-- Nachfolgende Card wird nur angezeigt, wenn poiImageUrl nicht 0: -->
      <v-card class="v-col-12 v-col-md-4" v-if="checkin.checkinPoi.poiImageUrl">
        <v-img max-height="250" :src="checkin.checkinPoi.poiImageUrl"></v-img>
      </v-card>
    </v-row>
    <v-row class="pt-3">
      <v-card class="v-col-12 v-col-md-6">
        <v-textarea v-model="newNote">
          {{ checkin.note }}
        </v-textarea>
        <v-btn @click="saveNote(poiId)">Save / Change</v-btn>
        <div>
          {{ noteToBeDisplayed }}
        </div>
      </v-card>
      <v-card class="v-col-12 v-col-md-6">
        Hier soll das Bild hin bzw. Bild-Upload-Möglichkeit<br>
        Image ID: {{ checkInStore.getCheckinByPoiId(poiId).imageId }}
        <v-form @submit.prevent="submitFileInput">
          <v-file-input label="Upload image" clearable type="file" ref="fileInput" @change="onFileChanged($event)" accept="image/*"></v-file-input>
          <v-btn type="submit">Save</v-btn>
        </v-form>
      </v-card>
    </v-row>

    <v-row justify="center" class="mt-14">
      <h2>SEE WHO ELSE WAS HERE</h2>
    </v-row>
    <v-row>
      <v-col v-for="username in checkInStore.personsPubliclyCheckedInAtPoi">
        {{ username }}
      </v-col>
    </v-row>
    <v-divider></v-divider>
    <v-row justify="center" class="mt-14">
      <h2>ACTIONS</h2>
    </v-row>
    <v-row justify="center">
      <v-btn class="mt-7" to="/dashboard" color="primary" @click="checkInStore.deleteCheckin(poiId)">Delete from
        checklog
      </v-btn>
    </v-row>
    <v-row justify="center">
      <v-btn class="mt-7" to="/dashboard" color="secondary">Return to Dashboard</v-btn>
    </v-row>
    <v-row>
    <v-divider></v-divider>
    </v-row>

    <!--
    <br><br>
    <v-row>
      <br>
      <h3>Hilfsansicht - ZU LÖSCHEN -Gesamter Checkin:</h3>
      {{ poiId }}
      {{ checkInStore.getCheckinByPoiId(poiId) }}

    </v-row>
    -->

  </v-container>


</template>

<style scoped>


</style>