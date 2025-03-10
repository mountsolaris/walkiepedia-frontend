import {defineStore} from "pinia";
import axios from "axios";
import api from '@/services/api.js';

export const usePictureStore = defineStore('picture', {
    state: () => ({
        pictures: [],
    }),
    actions:{
        uploadPicture(formdata, poiId){
            console.log("Upload Picture: " + formdata)
            api.post( "/api/images/checkin/" + poiId, formdata, {
                headers: { "Content-Type": "multipart/form-data" },
            })
                .then((response) => {
                    console.log("Upload erfolgreich:", response.data);
                    console.log("Picturestore: " + this.pictures)
                    window.location.reload();
                    return response.data;
                })
                .catch((error) => {
                    console.error("Upload fehlgeschlagen:", error);
                });
        },
        async getAllImages() {
            try {
                const response = await api.get("/api/images/user");
                console.log("Bilder:", response.data);  // Debugging

                // Falls das Antwortobjekt eine Liste enthält, zurückgeben
                return Array.isArray(response.data) ? response.data : [];
            } catch (error) {
                console.error("Dingsbums:", error);
                return [];  // Fehlerfall, zurückgeben eines leeren Arrays
            }
        }
    }
})