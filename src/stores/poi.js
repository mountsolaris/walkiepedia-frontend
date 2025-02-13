import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

const url = '/api/codersbay'; //to be defined

export const usePoiStore = defineStore('poi', {
    state: () => ({
        poi: {}
    }),
    actions: {
        loadPoi() {
            fetch(url)
                .then(response => response.json())
                .then(result => {
                    this.poi = result
                })
                .catch(er => console.log(er))
        }
    }
})


