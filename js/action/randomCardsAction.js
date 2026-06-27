

export function randomCardsAction({state,elements}){

    if(state.cards.data.length === 0){
        return;
    }

    state.study.dataTest = [];

    const cards = [...state.cards.data];

    for(let i=0;i<state.cards.data.length;i++){
        
        const randomIndex =
        Math.floor(
            Math.random() *
            cards.length
        );

        const item = cards.splice(randomIndex) 

        
        state.study.dataTest.push(...item);
    }

}