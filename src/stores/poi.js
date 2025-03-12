import {ref, computed} from 'vue';
import {defineStore} from 'pinia';
import {usePictureStore} from "@/stores/picture.js";
import axios from 'axios';
import api from '@/services/api.js';


export const usePoiStore = defineStore('poi', {
    state: () => ({
        poi: {},
        pois: [],
        drawer: false,
    }),
    actions: {
        loadPoi(lat, lon, radius = 200) {
            return axios.get('/api/random', {
                params: {
                    lat: lat,
                    lon: lon,
                    radius: radius
                }
            })
                .then(result => {
                    this.poi = result.data;
                    console.log(this.poi)
                })
                .catch(error => {
                    console.error('Error fetching data:', error);
                });
        },

        emptyPoi() {
            this.poi = {};
        },

        createPoi({title, body, latitude, longitude, url, file}) {
            return api.post('/api/poi', {title, body, latitude, longitude, url}, {
                headers: {'Content-Type': 'application/json'}
            })
                .then(response => {
                    console.log('POI erstellt:', response.data);
                    const poiId = response.data.id; // ID des POI

                    // Falls ein Bild existiert, an den PictureStore weitergeben
                    if (file) {
                        const pictureStore = usePictureStore()
                        pictureStore.uploadPicture(file, poiId);
                    }

                    return response.data; // POI zurückgeben
                })
                .catch(error => {
                    console.error('Fehler beim Erstellen des POI:', error);
                    throw error;
                });
        },

        getAllPois() {
            api.get("api/poi").then(
                response => {
                    this.pois = response.data;
                })
                .catch(error => {
                    console.log("Error");
                })
        }

    }
})