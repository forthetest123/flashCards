
export function clearStateUiAction({state,elements},value){
    const stateUI = state.ui;

    for (const key in stateUI) {
        state.ui[key] = false;
    }
    if(value === "add"){
        state.ui.showList = true;
    }else if(value === "search"){
        state.ui.showList = true;
    }else if(value === "test"){
        state.ui.showTest = true;
    }else{
        return Error("clear-state-ui-ERROR");
    }
}

export function clearUiRenderAction({state,elements}){

    elements.cards.sectionForm.classList.add("display-none");
    elements.search.sectionSearch.classList.add("display-none");
    elements.list.sectionListCard.classList.add("display-none");
    elements.test.sectionTest.classList.add("display-none");

    if(state.mode.showMode === "add"){
        elements.cards.sectionForm.classList.remove("display-none");
        elements.list.sectionListCard.classList.remove("display-none");
    }else if(state.mode.showMode === "search"){
        elements.search.sectionSearch.classList.remove("display-none");
        elements.list.sectionListCard.classList.remove("display-none");
    }else if(state.mode.showMode === "test"){
        elements.test.sectionTest.classList.remove("display-none");
    }else{
        return;
    }
}