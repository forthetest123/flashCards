import { state } from "./state/state.js";
import { elements } from "./domHTML/elements.js";

import { eventCardData } from "./events/cardDataEvents.js";
import { eventListCardData } from "./events/cardListDataEvent.js";
import { eventSearchData } from "./events/searchListDataEvents.js";
import { eventShowMode } from "./events/showModeEvents.js";


import { renderApp } from "./render/renderApp.js";

eventCardData({
    state,
    elements,
    renderApp,
});

eventListCardData({
    state,
    elements,
    renderApp,
});

eventSearchData({
    state,
    elements,
    renderApp,
})

eventShowMode({
    state,
    elements,
    renderApp,
})


renderApp({state , elements})


// import { clearStateUiAction } from "./action/clearStateUiAction.js";

// clearStateUiAction({state,elements})

