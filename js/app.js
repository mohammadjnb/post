// data and variabels

let server = "https://dummyjson.com/posts";
let url = new URL(window.location.href)

// function's

import {renderPostCards , postCardAELs , pageFinder , postDetailAEL} from "./utils.js";

// url set and get params

(function (){
    let page = pageFinder(url);
    url.searchParams.set("page", page);
    history.replaceState({} , "" , url);
}());


// rendering post cards
(function (){
    const page = pageFinder(url)
    renderPostCards(server , page);
    const pageCount = document.getElementById("page-count");
    pageCount.textContent = page ;
}());

// post card buttons add event listener

postCardAELs(server , url);

// post detail close button

{
    const closeButton = document.getElementById("close-button");
    closeButton.addEventListener("click" , ()=>{
        const postDetail = document.getElementById("post-detail");
        postDetail.classList.add("display-none");
        const postTags = document.getElementById("post-tags");
        postTags.innerHTML = "";
    });
}

// page buttons

{   
    let page = pageFinder(url);
    const pageChanger = document.getElementById("page-changer");
    pageChanger.addEventListener("click" , (event)=>{
        const pageButton = event.target.closest(".page-button");
        const pageCount = document.getElementById("page-count");
        const data = JSON.parse(localStorage.getItem("data"));
        const totalPage = Math.ceil(data.total/30);
        if (!pageButton) return;
        const postDetail = document.getElementById("post-detail"); 
        const postSection = document.getElementById("posts");
        if (!postDetail.classList.contains("display-none")){
            postDetail.classList.add("display-none")
        };
        if(pageButton.id === "ex-page"){
            if (page === 1) return;
            page = page - 1;
        };
        if(pageButton.id === "next-page"){
            if (totalPage <= page){
                return;
            }
            else{
                page = page + 1;
            }
        };
        postSection.innerHTML = "";
        pageCount.textContent = page ;
        renderPostCards(server , page);
        url.searchParams.set("page", page);
        history.replaceState({} , "" , url);
    });
}

// post detail section add event listener

postDetailAEL()