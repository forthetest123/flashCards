

export function setStateMode({state , elements}){ // button 

    let currentModeBtn = state.mode.btnModeLast;
    
    currentModeBtn.disabled = false;

    if(state.mode.showMode === "add"){
        state.mode.btnModeLast = elements.mode.btnAddCard;
    }else if(state.mode.showMode === "search"){
        state.mode.btnModeLast = elements.mode.btnSearchCard
    }else if(state.mode.showMode === "test"){
        state.mode.btnModeLast = elements.mode.btnTestCard
    }

    currentModeBtn = state.mode.btnModeLast;

    currentModeBtn.disabled = true;
}