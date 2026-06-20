import { state } from "./state/state.js";
import { elements } from "./domHTML/elements.js";

import { eventCardData } from "./events/cardDataEvents.js";
import { eventListCardData } from "./events/cardListDataEvent.js";
import { eventSearchData } from "./events/searchListDataEvents.js";
// import { eventModalCardList } from "./events/modalEvents.js";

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

// eventModalCardList({
//     state,
//     elements,
//     renderApp,
// })


// console.log(crypto.randomUUID())
renderApp({state , elements})


