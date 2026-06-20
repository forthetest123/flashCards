
export function searchCardData({state,elements},data){
    if(!state.search.search){
        return data;
    }

    state.search.data = state.cards.data.filter((card)=>{
        return card.question
            .toLowerCase()
            .includes(
                state.search.search.toLowerCase()
            )
    });

    return [...state.search.data];
}