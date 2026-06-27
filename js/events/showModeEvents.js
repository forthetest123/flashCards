import { setStateMode } from "../action/modeAction.js";
import { clearStateUiAction } from "../action/clearStateUiAction.js";
import { randomCardsAction } from "../action/randomCardsAction.js";

export function eventShowMode({state,elements,renderApp}){
    elements.mode.navSelectMode.addEventListener("click",(event)=>{
        const idMode = event.target.id;

        if(idMode === "addCard"){
            state.mode.showMode = "add";
            state.search.search = "";
            clearStateUiAction({state,elements},"add");
        }else if(idMode === "searchCard"){
            state.mode.showMode = "search";
            clearStateUiAction({state,elements},"search");
        }else if(idMode === "testCard"){
            state.mode.showMode = "test";
            state.study.orderCardIndex = 0;
            state.study.showAnswer = false;
            randomCardsAction({state,elements});
            clearStateUiAction({state,elements},"test");
        }else{
            return;
        }

        renderApp({state,elements});
    });

}