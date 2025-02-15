import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import axios from 'axios';


export const usePoiStore = defineStore('poi', {
    state: () => ({
        poi: {}
    }),
    actions: {
        loadPoi(lat, lon) {
            axios.get('/api/random', {
              params: {
                lat: lat,
                lon: lon
              }
            })
            .then(result => {
              this.poi = result.data; // Handle the JSON data received from the server
            })
            .catch(error => {
              console.error('Error fetching data:', error);
            });
        },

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




