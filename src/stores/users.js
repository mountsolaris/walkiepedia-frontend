import { defineStore } from "pinia";

//const url = '/api/....'

export const useUsersStore = defineStore('users', {
    state: () => ({
        users: [
        {
        id: 1,
        name: "Jim",
        email: "jim@i.at"
        },
        {
        id: 2,
        name: "John",
        email: "john@ny.com"
        },
        {
                id: 3,
                name: "Ella",
                email: "ell@a.com"
                }
        ]
    }),
    actions: {
        getUserById(id) {
            return this.users.find(user => user.id === parseInt(id));
        }

    }
    })