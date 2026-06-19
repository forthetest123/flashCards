export function loadStorage(key , defaultValue){
    return JSON.parse(localStorage.getItem(key)) || defaultValue;
}

export function setStorage(key,value){
    localStorage.setItem(key,JSON.stringify(value));
}