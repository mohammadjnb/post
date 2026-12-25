// data and variabels

const url = "https://dummyjson.com/posts";

// function's

import {renderPostCards , postCardAELs} from "./utils.js";

// rendering post cards

renderPostCards(url);

// clamped post body add event listener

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