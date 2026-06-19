import { setStorage } from "../storage/localstorage.js";

export function saveCardData({state}){
    setStorage("dataCard",state.cards.data);
}