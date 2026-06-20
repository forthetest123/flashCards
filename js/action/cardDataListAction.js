import { saveCardData } from "../services/saveCardData.js";

export function deleteCardData({state,elements,renderApp}){

    if(!state.list.deleteId) return;

    state.cards.data = state.cards.data.filter((data)=>{
        return data.id !== state.list.deleteId;
    })

    saveCardData({state});
    renderApp({state,elements});
}

export function editCardData({state,elements,renderApp}){

    if(!state.list.editId) return;

    // console.log(elements.modal.edit.inputQuest.value)
    if(!elements.modal.edit.inputQuest.value.trim() || !elements.modal.edit.inputAnswer.value.trim()){
        return console.log("null");
    }

    state.cards.data = state.cards.data.map((card)=>{
        if(card.id === state.list.editId){
            card.question = elements.modal.edit.inputQuest.value.trim();
            card.answer = elements.modal.edit.inputAnswer.value.trim();       
        }
        return card;
    })

    saveCardData({state});
    renderApp({state,elements});

}

