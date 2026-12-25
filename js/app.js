// data and variabels

let url = "https://dummyjson.com/posts";

// function's

import {renderPostCards , postCardAELs} from "./utils.js";

// rendering post cards

renderPostCards(url , 1);

// post card buttons add event listener

postCardAELs(url)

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
    const pageChanger = document.getElementById("page-changer");
    let page = 1;
    pageChanger.addEventListener("click" , (event)=>{
        const pageButton = event.target.closest(".page-button");
        const pageCount = document.getElementById("page-count");
        if (!pageButton) return;
        const postSection = document.getElementById("posts");
        if(pageButton.id === "ex-page"){
            if (page === 1) return;
            page = page - 1;
        };
        if(pageButton.id === "next-page"){
            page = page + 1;
        };
        postSection.innerHTML = "";
        pageCount.textContent = page ;
        renderPostCards(url , page);
    });
}