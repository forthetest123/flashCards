import { renderCardList } from "./renderCardList.js";
import { renderModeShow } from "./renderModeShow.js";
import { renderTestCard } from "./renderTestCard.js";
import { clearUiRenderAction } from "../action/clearStateUiAction.js";

export function renderApp({state,elements}){

    renderModeShow({state , elements});
    clearUiRenderAction({state,elements});

    if(state.ui.showList){
        renderCardList({state , elements})
        return;
    }

    if(state.ui.showTest){
        renderTestCard({state,elements});
        return;
    }
}