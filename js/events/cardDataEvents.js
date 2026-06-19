import { addCardData } from "../action/cardDataAction.js"

export function eventCardData({state,elements,renderApp}){

    elements.cards.formCard.addEventListener("submit",(event)=>{
        event.preventDefault();
        
        addCardData({state , elements , renderApp});
    })
}