import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import axios from 'axios';
import api from '@/services/api.js';


export const usePoiStore = defineStore('poi', {
    state: () => ({
        poi: {},
        checkins: [],
        updatedMessagePOI: ""
    }),
    actions: {
        loadPoi(lat, lon, radius = 200) {
            axios.get('/api/random', {
                params: {
                    lat: lat,
                    lon: lon,
                    radius: radius
                }
            })
                .then(result => {
                    this.poi = result.data;
                })
                .catch(error => {
                    console.error('Error fetching data:', error);
                });
        },
        savePoi() {
            console.log('Saving:', this.poi);
            api.post('/api/checkin', {
                latitude: this.poi.latitude,
                longitude: this.poi.longitude,
                note: "Checked in at " + this.poi.title,
                visible: true
            },
        )
                .then(result => {
                    console.log('Saved:', result.data);
                    result.data = this.poi;
                    this.updatedMessagePOI = "Saved!";
                })
                .catch(error => {
                    console.error('Error saving data:', error);
                });
        },
        loadPoiUser(){
            api.get('/api/checkin/user')
                .then(result => {
                    this.checkins = result.data;
                })
                .catch(error => {
                    console.error('Error fetching data:', error);
                });
        }
    }
})



/*
ALT:
fetch('/api/codersbay')
                .then(response => response.json())
                .then(result => {
                    this.poi = result
                })
                .catch(er => console.log(er))
                */




