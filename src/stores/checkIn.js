import api from "@/services/api.js";
import { defineStore } from 'pinia';
import {usePoiStore} from "@/stores/poi.js";

export const useCheckInStore = defineStore('checkIn', {
  state:() =>({
    checkIns: [],
    updatedMessageCheckIn: ""
  }),
    actions:{
        savePoi() {
            const poiStore = usePoiStore(); // Move it here
            console.log('Saving:', poiStore.poi);
            api.post('/api/checkin', {
                    latitude: poiStore.poi.latitude,
                    longitude: poiStore.poi.longitude,
                    note: "Checked in at " + poiStore.poi.title,
                    visible: true
                },
            )
                .then(result => {
                    console.log('Saved:', result.data);
                    result.data = this.checkIns;
                    this.updatedMessageCheckIn = "Saved!";
                })
                .catch(error => {
                    console.error('Error saving data:', error);
                });
        },
        loadPoiUser(){
            api.get('/api/checkin/user')
                .then(result => {
                    this.checkins = result.data;
                    console.log(this.checkins)
                })
                .catch(error => {
                    console.error('Error fetching data:', error);
                });
        }
    }
})

