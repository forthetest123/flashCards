import { loadStorage } from "../storage/localstorage.js"


export const state = {
    cards:{
            data:loadStorage("dataCard",[]),
        },
    list:{
            deleteId:null,
            editId:null,
        },
    search:{
        search:"",
        data:[],
    }
}