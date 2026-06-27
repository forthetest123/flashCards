

export function testCardsEvents({state,elements,renderApp}){
    document.querySelector(".div-card").addEventListener("click",()=>{
        state.study.showAnswer = !state.study.showAnswer;
        renderApp({state,elements});
    });

    document.querySelector(".btn-next").addEventListener("click",()=>{
        state.study.orderCardIndex += 1;
        state.study.showAnswer = false;
        renderApp({state,elements});
    });
}