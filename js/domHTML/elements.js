
export const elements = {

    cards:{
        sectionForm : document.querySelector("#sectionForm"),
        formCard : document.querySelector("#formCard"),
        submitAddCard : document.querySelector("#submitAddCard"),
        questionInput : document.querySelector("#question"),
        answerInput : document.querySelector("#answer"),
            
    },

    list:{
        sectionListCard : document.querySelector("#sectionListCard"),
    },

    search:{
        sectionSearch : document.querySelector("#sectionSearch"),
        inputSearchCard : document.querySelector("#inputSearchCard"),
    },

    test:{
        sectionTest : document.querySelector("#sectionTest"),
    },

    ui:{
        list :{
            divShowListCard : document.querySelector("#divShowListCard"),
        },
        test:{
            divTest : document.querySelector("#divTest"),
        }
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
    mode:{
        navSelectMode : document.querySelector("#navSelectMode"),
        btnAddCard : document.querySelector("#addCard"),
        btnSearchCard: document.querySelector("#searchCard"),
        btnTestCard : document.querySelector("#testCard"),
    }
    
}