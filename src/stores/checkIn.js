import api from "@/services/api.js";
import axios from "axios";
import { defineStore } from 'pinia';
import {usePoiStore} from "@/stores/poi.js";



export const useCheckInStore = defineStore('checkIn', {
    state: () => ({
        checkins: [],
        personsPubliclyCheckedInAtPoi: [],
        updatedMessageCheckIn: ""
    }),
    actions:{
        checkinAtPoi() {
            const poiStore = usePoiStore(); // Move it here
            console.log('Saving:', poiStore.poi);
            api.post('/api/checkin', {
                    latitude: poiStore.poi.latitude,
                    longitude: poiStore.poi.longitude,
                    note: "Checked in at " + poiStore.poi.title,
                    visible: true,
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
        saveNote(poiId, checkinNote) {
            api.patch(`/api/checkin/${poiId}`, {
                checkinNote: checkinNote
            })
                .then(result => console.log(result))
                .catch(error => console.log(error))
            },
            getCheckinsByUser(){
            api.get('/api/checkin/user')
                .then(result => {
                    this.checkins = result.data;
                    console.log(this.checkins)
                })
                .catch(error => {
                    console.error('Error fetching data:', error);
                });
        },
        getCheckinByPoiId(poiId){
            return this.checkins.find(checkin => checkin.checkinPoi.poiId === poiId);
        },
        deleteCheckin(poiId) {
            api.delete(`/api/checkin/${poiId}`)
                .then(result => {
                    this.checkins = this.checkins.filter(item => item.checkinPoi.poiId !== poiId);
                })
                .catch(error => {
                    console.error('Error deleting checkin:', error);
                })
        },
        getPersonsPubliclyCheckedInAtPoi(poiId) {
            axios.get(`/api/checkin/${poiId}`)
                .then(result => {
                    for (let item of result.data) {
                        this.personsPubliclyCheckedInAtPoi = item.username;  //stimmt das so oder in Array pushen?
                        console.log(this.personsPubliclyCheckedInAtPoi);
                    }
                })
            .catch(error => console.log(error))

        }


    }
})


/*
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
 */
