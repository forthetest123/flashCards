import { saveCardData } from "../services/saveCardData.js";

export function deleteCardData({state,elements,renderApp},idCard){

    state.cards.data = state.cards.data.filter((data)=>{
        return data.id !== idCard;
    })

    saveCardData({state});
    renderApp({state,elements});
}

