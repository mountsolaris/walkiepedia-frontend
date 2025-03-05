import {defineStore} from "pinia";
import axios from "axios";

export const usePictureStore = defineStore('picture', {
    state: () => ({
        pictures: [],
    }),
    actions:{
        uploadPicture(formdata, poiId){
            axios.post( "/api/uploads/images/" + poiId, formdata, {
                headers: { "Content-Type": "multipart/form-data" },
            })
                .then((response) => {
                    console.log("Upload erfolgreich:", response.data);
                })
                .catch((error) => {
                    console.error("Upload fehlgeschlagen:", error);
                });
        }
    }
})