import {defineStore} from "pinia";

export const useGeoStore = defineStore('geo', {
    state: () => ({
        latitude: null,
        longitude: null,
        fallback: false,
    }),
    actions: {
        generateFallbackCoordinates() {
            if (this.fallback === false) {
                const minLat = 48.11;
                const maxLat = 48.32;
                const minLon = 16.17;
                const maxLon = 16.58;
                this.latitude = Number((Math.random() * (maxLat - minLat) + minLat).toFixed(6));
                this.longitude = Number((Math.random() * (maxLon - minLon) + minLon).toFixed(6));
                this.fallback = true;
            }
            return {latitude: this.latitude, longitude: this.longitude};
        },

        resetFallback() {
            this.fallback = false;
            this.latitude = null;
            this.longitude = null;
        }
    }
});