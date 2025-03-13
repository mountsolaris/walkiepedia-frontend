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
            return api.get('/api/pois')
                .then(response => {
                    if (response.status === 204) {
                        console.log("Keine POIs gefunden.");
                        this.pois = []; // Falls 204 zurückkommt, setzen wir eine leere Liste
                    } else {
                        this.pois = response.data;
                    }
                })
                .catch(error => {
                    console.error("Fehler beim Abrufen der POIs:", error);
                });
        },

        async deletePoi(poiId) {
            this.errorMessage = null;
            try {
                const response = await api.delete(`/api/poi/${poiId}`);

                if (response.status === 200 || response.status === 204) {
                    console.log(`✅ POI mit ID ${poiId} erfolgreich gelöscht`);

                    // Lokale Liste aktualisieren (falls POIs im Store gehalten werden)
                    this.pois = this.pois.filter(poi => poi.poiId !== poiId);

                    return true;
                } else {
                    console.warn(`❌ Unerwarteter Status beim Löschen: ${response.status}`);
                    this.errorMessage = "Fehler beim Löschen des POIs.";
                    return false;
                }
            } catch (error) {
                console.error(`❌ Fehler beim Löschen von POI ${poiId}:`, error);

                if (error.response) {
                    this.errorMessage = error.response.data.message || "Fehler beim Löschen des POIs!";
                } else {
                    this.errorMessage = "Netzwerkfehler oder Server nicht erreichbar!";
                }
                return false;
            }
        }


    }
})