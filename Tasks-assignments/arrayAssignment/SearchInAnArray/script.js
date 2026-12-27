let collection = ["Audi", "BMW", "Mercedes", "Honda"];

let inputEl = document.querySelector("#inputEl");
let searchedEl = document.querySelector("#searchedEl");

function searchBtn() {
    searchValue = inputEl.value 
    if(collection.includes(searchValue)){
        searchedEl.textContent = searchValue
    }else{
        searchedEl.textContent = "Element Not Found"
    }
}