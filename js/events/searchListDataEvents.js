export function eventSearchData({state,elements,renderApp}){
    elements.search.inputSearchCard.addEventListener("input",(event)=>{

        // if(event.target.value.trim() === "") return;

        state.search.search = event.target.value.trim();

        renderApp({state,elements});

    })
}