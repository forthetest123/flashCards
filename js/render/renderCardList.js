import { searchCardData } from "../action/searchCardDataAction.js";

export function renderCardList({state,elements}){
    
    if(state.cards.data.length === 0){

        elements.ui.list.divShowListCard.textContent = "NO CARD!"
        return;
    }

    elements.ui.list.divShowListCard.replaceChildren();

    let divAllCard = document.createElement("div");

    let data = [...state.cards.data];

    data = searchCardData({state,elements},data);

    data.forEach(data => {
        const div = document.createElement("div");
        const pQuest = document.createElement("p");
        const pAnswer = document.createElement("p");
        const btnDelete = document.createElement("button");
        const btnEdit = document.createElement("button");

        div.classList.add("card-list");
        pQuest.classList.add("p-quest");
        pAnswer.classList.add("p-answer");
        btnDelete.classList.add("btn-delete-card");
        btnEdit.classList.add("btn-edit-card");

        pQuest.textContent = data.question;
        pAnswer.textContent = data.answer;
        btnDelete.textContent = "Delete";
        btnEdit.textContent = "Edit";

        btnDelete.dataset.id = data.id;
        btnDelete.dataset.type = "delete";

        btnEdit.dataset.id = data.id;
        btnEdit.dataset.type = "edit";

        div.appendChild(pQuest);
        div.appendChild(pAnswer);
        div.appendChild(btnDelete);
        div.appendChild(btnEdit);

        divAllCard.appendChild(div);
    });

    elements.ui.list.divShowListCard.appendChild(divAllCard)
}