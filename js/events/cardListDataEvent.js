import { deleteCardData } from "../action/cardDataListAction.js";

export function eventListCardData({state,elements,renderApp}){
    elements.ui.list.divShowListCard.addEventListener("click",(event)=>{
            const idCard = event.target.dataset.id;

            deleteCardData({state,elements,renderApp},idCard)
        })
}