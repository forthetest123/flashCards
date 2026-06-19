
export function renderCardList({state,elements}){
    
    if(state.cards.data.length === 0){

        elements.ui.list.divShowListCard.textContent = "NO CARD!"
        return;
    }

    elements.ui.list.divShowListCard.replaceChildren();

    let divAllCard = document.createElement("div");

    state.cards.data.forEach(data => {
        const div = document.createElement("div");
        const pQuest = document.createElement("p");
        const pAnswer = document.createElement("p");
        const btnDelete = document.createElement("button");

        div.classList.add("card-list");
        pQuest.classList.add("p-quest");
        pAnswer.classList.add("p-answer");
        btnDelete.classList.add("btn-delete-card");

        pQuest.textContent = data.question;
        pAnswer.textContent = data.answer;
        btnDelete.textContent = "Delete";

        btnDelete.dataset.id = data.id;

        div.appendChild(pQuest);
        div.appendChild(pAnswer);
        div.appendChild(btnDelete);

        divAllCard.appendChild(div);
    });

    elements.ui.list.divShowListCard.appendChild(divAllCard)
}