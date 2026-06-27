import { randomCardsAction } from "../action/randomCardsAction.js";
import { testCardsEvents } from "../events/testCardsEvents.js";
import { renderApp } from "./renderApp.js"

export function renderTestCard({state,elements}){
        
    if(state.study.dataTest.length === 0){
        console.log("No cards test")
        elements.ui.test.divTest.textContent = "No Cards Test";
        return;
    }
    
    elements.ui.test.divTest.replaceChildren();
    
    const divCardBg = document.createElement("div");
    const divScore = document.createElement("div");
    const divCardContent = document.createElement("div");
    const divBtn = document.createElement("div");

    const divCard = document.createElement("div");
    const h1Score = document.createElement("h1");
    const h1Card = document.createElement("h1");
    const btnNext = document.createElement("button");

    divCardBg.classList.add("div-card-bg");
    divScore.classList.add("div-score");
    h1Score.classList.add("h1-score");
    divCardContent.classList.add("div-card-content");
    divBtn.classList.add("div-btn");
    divCard.classList.add("div-card");
    h1Card.classList.add("h1-card");
    btnNext.classList.add("btn-next");

    if(state.study.orderCardIndex === state.study.dataTest.length - 1){
        console.log("in")
        btnNext.disabled = true;
    }

    if(state.study.showAnswer){
        h1Card.textContent = `Answer :\n${state.study.dataTest[state.study.orderCardIndex].answer}`;
    }else{
        h1Card.textContent = `Question :\n${state.study.dataTest[state.study.orderCardIndex].question}`;
    }

    btnNext.textContent = "NEXT-CARD";

    h1Score.textContent = `Total - Cards : ${state.study.orderCardIndex + 1} / ${state.study.dataTest.length}`;

    divCard.appendChild(h1Card);
    divScore.appendChild(h1Score);
    divCardContent.appendChild(divCard);
    divBtn.appendChild(btnNext)

    divCardBg.appendChild(divScore);
    divCardBg.appendChild(divCardContent);
    divCardBg.appendChild(divBtn);




    elements.ui.test.divTest.appendChild(divCardBg)

    testCardsEvents({state , elements , renderApp});

}