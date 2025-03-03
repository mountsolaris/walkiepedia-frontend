import {defineStore} from "pinia";
import axios from "axios";

export const usePictureStore = defineStore('picture', {
    state: () => ({
        pictures: [],
    }),
    actions:{
        uploadPicture(endpoint, formdata){
            axios.post(endpoint, formdata, {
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