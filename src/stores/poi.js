import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import axios from 'axios';


export const usePoiStore = defineStore('poi', {
    state: () => ({
        poi: { lat: null, lon: null, title: '' },
    }),
    actions: {
        loadPoi(lat, lon, radius=200) {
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
        emptyPoi() {
            this.poi.latitude = 0.0;
            this.poi.longitude = 0.0;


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




