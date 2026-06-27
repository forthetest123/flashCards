import { renderModalDelete , renderModalEdit } from "../render/renderModal.js";
import { deleteCardData , editCardData} from "../action/cardDataListAction.js";

export function eventListCardData({state,elements,renderApp}){
    elements.ui.list.divShowListCard.addEventListener("click",(event)=>{
            // event.preventDefault();

            const idCard = event.target.dataset.id;
            const type = event.target.dataset.type;

            if(type === "delete"){
                state.list.deleteId = idCard;
                renderModalDelete({state,elements,renderApp});
                return;
            }else if(type === "edit"){
                state.list.editId = idCard;
                renderModalEdit({state,elements,renderApp});
                return;
            }

            const idCardModalDelete = event.target.dataset.idModalDelete;
            const typeModalDelete = event.target.dataset.typeModalDelete;

            if(typeModalDelete === "modalDelete"){
                deleteCardData({state,elements,renderApp});
                return;
            }else if(typeModalDelete === "modalDeleteCancel"){
                state.list.deleteId = null;
                renderApp({state,elements})
                return;
            }

            const idCardModalEdit = event.target.dataset.idModalEdit;
            const typeModalEdit = event.target.dataset.typeModalEdit;

            if(typeModalEdit === "modalEdit"){
                editCardData({state,elements,renderApp});
                return;
            }else if(typeModalEdit === "modalEditCancel"){
                state.list.editId = null;
                renderApp({state,elements});
                return;
            }
        })
}