export function renderModalDelete({state,elements}){

    const data = state.cards.data.find((data)=>{
        return data.id === state.list.deleteId;
    })

    const divBg = document.createElement("div");
    const divContent = document.createElement("div");
    const pText = document.createElement("p");
    const btnOk = document.createElement("button");
    const btnCancel = document.createElement("button");

    divBg.classList.add("div-bg-modal-delete");
    divContent.classList.add("div-content-modal-delete");
    pText.classList.add("p-text-modal-delete");
    btnOk.classList.add("btn-ok-modal-delete");
    btnCancel.classList.add("btn-cancel-modal-delete");

    btnOk.dataset.idModalDelete = state.list.deleteId;
    btnOk.dataset.typeModalDelete = "modalDelete";

    btnCancel.dataset.typeModalDelete = "modalDeleteCancel";

    pText.textContent = `Delete \n Question: ${data.question} \n Answer: ${data.answer}`;
    btnOk.textContent = "OK";
    btnCancel.textContent = "CANCEL";

    divContent.appendChild(pText);
    divContent.appendChild(btnOk);
    divContent.appendChild(btnCancel);

    divBg.appendChild(divContent);

    elements.ui.list.divShowListCard.appendChild(divBg)
}

export function renderModalEdit({state,elements}){

    const data = state.cards.data.find((data)=>{
        return data.id === state.list.editId;
    })

    const divBg = document.createElement("div");
    const divContent = document.createElement("div");
    // const form = document.createElement("form");
    const inputQuest = document.createElement("input");
    const inputAnswer = document.createElement("input");
    const btnOk = document.createElement("button");
    const btnCancel = document.createElement("button");

    divBg.classList.add("div-bg-modal-edit");
    divContent.classList.add("div-content-modal-edit");
    // form.id = "formModalEdit";
    inputQuest.classList.add("input-quest-modal-edit");
    inputAnswer.classList.add("input-answer-modal-edit");
    btnOk.classList.add("btn-ok-modal-edit");
    btnCancel.classList.add("btn-cancel-modal-edit");

    btnOk.dataset.idModalEdit = state.list.editId;
    btnOk.dataset.typeModalEdit = "modalEdit";

    btnCancel.dataset.typeModalEdit = "modalEditCancel";

    inputQuest.type = "text";
    inputAnswer.type = "text";

    inputQuest.placeholder = "New Question";
    inputAnswer.placeholder = "New Answer";

    inputQuest.required = true;
    inputAnswer.required = true;

    btnOk.textContent = "OK";
    btnCancel.textContent = "CANCEL";

    elements.modal.edit.inputQuest = inputQuest;
    elements.modal.edit.inputAnswer = inputAnswer;

    // btnOk.type = "submit";

    divContent.appendChild(inputQuest);
    divContent.appendChild(inputAnswer);
    divContent.appendChild(btnOk);
    divContent.appendChild(btnCancel);

    // divContent.append(form);

    divBg.appendChild(divContent);

    elements.ui.list.divShowListCard.appendChild(divBg)
}