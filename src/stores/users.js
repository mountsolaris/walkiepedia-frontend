import { defineStore } from "pinia";

//const url = '/api/....'

export const useUsersStore = defineStore('users', {
    state: () => ({
        users: ["Jim", "John"]
    })
    }

    )