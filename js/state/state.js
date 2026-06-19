import { loadStorage } from "../storage/localstorage.js"


export const state = {
    cards:{
            data:loadStorage("dataCard",[]),
        },
}