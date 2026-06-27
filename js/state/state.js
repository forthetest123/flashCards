import { loadStorage } from "../storage/localstorage.js"
import { elements } from "../domHTML/elements.js"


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
    },
    study:{
        currentCardId:null,
        orderCardIndex:0,
        showAnswer:false,
        dataTest:[],
    },
    mode:{
        showMode:"add",
        btnModeLast: elements.mode.btnAddCard,
    },
    ui:{
        showList:true,
        showTest:false,
    },
}