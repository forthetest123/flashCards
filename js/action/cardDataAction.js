import { saveCardData } from "../services/saveCardData.js";

export function addCardData({state,elements,renderApp}){

    if(!elements.cards.questionInput.value || !elements.cards.answerInput.value){
        return console.log("input q , a = null");
    }
    const data = {
        id : crypto.randomUUID(),
        question : elements.cards.questionInput.value.trim(),
        answer : elements.cards.answerInput.value.trim(),
        time : Date.now(),
    }

    state.cards.data.push(data);

    saveCardData({state});
    renderApp({state,elements})
}

