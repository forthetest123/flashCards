
export const elements = {

    cards:{
            formCard : document.querySelector("#formCard"),
            submitAddCard : document.querySelector("#submitAddCard"),
            questionInput : document.querySelector("#question"),
            answerInput : document.querySelector("#answer"),
    },

    search:{
        inputSearchCard : document.querySelector("#inputSearchCard"),
    },

    ui:{
        list :{
            divShowListCard : document.querySelector("#divShowListCard"),
        },
    },

    modal:{
        delete:{
            divBgModalDelete : document.querySelector(".div-bg-modal-delete"),
            btnOkModalDelete : document.querySelector(".btn-ok-modal-delete"),
            btnCancelModalDelete : document.querySelector(".btn-cancel-modal-delete"),
        },
        edit:{
            divBgModalEdit : document.querySelector(".div-bg-modal-edit"),
            inputQuest : document.querySelector(".input-quest-modal-edit"),
            inputAnswer : document.querySelector(".input-answer-modal-edit"),
            btnOkModalEdit : document.querySelector(".btn-ok-modal-edit"),
            btnCancelModalEdit : document.querySelector(".btn-cancel-modal-edit"),
        },
    },
    
}