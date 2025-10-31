let pagination = document.querySelectorAll(".pagination");
let pag1 = document.querySelector("#pagination1");
let pag2 = document.querySelector("#pagination2");
let pag3 = document.querySelector("#pagination3");
let pag4 = document.querySelector("#pagination4");
let arrow_left = document.querySelector("#arrow-left");
let arrow_right = document.querySelector("#arrow-right");
let current_pagination = 1;

pag1.className = "pagination-selected";
pag1.addEventListener("click",()=>{
    current_pagination = 1;
    ColorPagination();
    pag1.className = "pagination-selected";
})
pag2.addEventListener("click",()=>{
    current_pagination = 2;
    ColorPagination();
    pag2.className = "pagination-selected";
})
pag3.addEventListener("click",()=>{
    current_pagination = 3;
    ColorPagination();
    pag3.className = "pagination-selected";
})
pag4.addEventListener("click",()=>{
    current_pagination = 4;
    ColorPagination();
    pag4.className = "pagination-selected";
})

arrow_left.addEventListener("click",()=>{
    current_pagination = (current_pagination - 1 <= 0)? 4: current_pagination - 1;
    ShowPagination();
})
arrow_right.addEventListener("click",()=>{
    current_pagination = (current_pagination + 1 > 4)? 1: current_pagination + 1;
    ShowPagination();
})

function ColorPagination(){
    pagination.forEach(element => {
        element.className = "pagination";
    });
}


function ShowPagination(){
    ColorPagination()
    switch(current_pagination){
        case 1:pag1.className = "pagination-selected";
        break;
        case 2:pag2.className = "pagination-selected";
        break;
        case 3:pag3.className = "pagination-selected";
        break;
        case 4:pag4.className = "pagination-selected";
        break;
    }
}

let pags = document.querySelectorAll(".pag");
let pag_1 = document.querySelector("#pag1");
let pag_2 = document.querySelector("#pag2");
let pag_3 = document.querySelector("#pag3");
let pag_4 = document.querySelector("#pag4");
let arrow_left1 = document.querySelector("#arrow-left1");
let arrow_right1 = document.querySelector("#arrow-right1");
let current_pag = 1;

pag_1.className = "pagination-selected";
pag_1.addEventListener("click",()=>{
    ColorPag();
    pag_1.className = "pagination-selected";
})
pag_2.addEventListener("click",()=>{
    ColorPag();
    pag_2.className = "pagination-selected";
})
pag_3.addEventListener("click",()=>{
    ColorPag();
    pag_3.className = "pagination-selected";
})
pag_4.addEventListener("click",()=>{
    ColorPag();
    pag_4.className = "pagination-selected";
})

arrow_left1.addEventListener("click",()=>{
    current_pagination = (current_pagination - 1 <= 0)? 4: current_pagination - 1;
    ShowPag();
})
arrow_right1.addEventListener("click",()=>{
    current_pagination = (current_pagination + 1 > 4)? 1: current_pagination + 1;
    ShowPag();
})

function ColorPag(){
    pags.forEach(element => {
        element.className = "pag";
    });
}

function ShowPag(){
    ColorPag()
    switch(current_pagination){
        case 1:pag_1.className = "pagination-selected";
        break;
        case 2:pag_2.className = "pagination-selected";
        break;
        case 3:pag_3.className = "pagination-selected";
        break;
        case 4:pag_4.className = "pagination-selected";
        break;
    }
}
