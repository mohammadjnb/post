export async function getData(url , page){
    try{
        const skip = (page - 1) * 30;
        url = new URL("https://dummyjson.com/posts");
        url.searchParams.set("skip" , skip);
        url.searchParams.set("limit" , 30);
        const response = await fetch(url);
        if (!response.ok){
            throw new Error(`HTTP ERROR :${response.status}`);
            
        };
    
        const data = await response.json();
        localStorage.setItem("data" , JSON.stringify(data));
        console.log(data)
        return data.posts ;
    }
    catch(error){
        console.error("failed to fetch posts",error);
        return [];
    }
};

function postTagsRender(post ,postTags){
    post.tags.forEach((tag)=>{
            const postTag = document.createElement("p");
            postTags.appendChild(postTag)
            postTag.className = "m-4 post-tag"
            postTag.textContent = `#${tag}`
        });
};

// url reader

export function pageFinder(url2){
    const page = Number(url2.searchParams.get("page")) || 1;
    return page ; 
};

// reaction buttons state changer

function reactionButtonsStateChanger(button){
    if (button.classList.contains("active-button")){
        const buttonPost = document.getElementById(button.id.replace("-detail" , ""));
        button.classList.remove("active-button");
        buttonPost.classList.remove("active-button");
        let buttonNumber = Number(button.querySelector("p").textContent) - 1;
        buttonPost.querySelector("p").textContent = button.querySelector("p").textContent = buttonNumber;
    };
};

// reaction buttons state choser 

function reactionButtonStateChoser (likeID , disLikeID){
    const like = document.getElementById(likeID);
    const disLike = document.getElementById(disLikeID);
    if (like.classList.contains("active-button")){
        const pageDetailLike = document.querySelector("#post-detail .like-button");
        pageDetailLike.classList.add("active-button");
        const likeQuantity = document.getElementById("like-quantity")
        const likeNumber = Number(likeQuantity.textContent) + 1;
        likeQuantity.textContent = likeNumber ;
    }
    else{
        const pageDetailLike = document.querySelector("#post-detail .like-button");
        pageDetailLike.classList.remove("active-button");
    };
    if (disLike.classList.contains("active-button")){
        const pageDetaildisLike = document.querySelector("#post-detail .dislike-button")
        pageDetaildisLike.classList.add("active-button")
        const disLikeQuantity = document.getElementById("dislike-quantity")
        const disLikeNumber = Number(disLikeQuantity.textContent) + 1;
        disLikeQuantity.textContent = disLikeNumber ;
    }
    else{
        const pageDetaildisLike = document.querySelector("#post-detail .dislike-button")
        pageDetaildisLike.classList.remove("active-button")
    };
};

// id matcher function

function idMatcher (id1 , a , b){
    const id =  id1.replace(a , b);
    return id ;
};

// render post card's function 

export async function renderPostCards(url , page){
    const posts = await getData(url , page);
    const htmlContainer = document.querySelector("#posts");
    htmlContainer.innerHTML = "";

    posts.forEach((post) =>{
        const postCard = document.createElement("div")
        htmlContainer.appendChild(postCard)
        postCard.className = "m-16 p-8 post-card"
        
        const postContainer = document.createElement("div");
        const postTitle = document.createElement("h2");
        const postBody = document.createElement("p");
        const postTags = document.createElement("div");
        const postReactions = document.createElement("div");

        postCard.append(postContainer , postReactions);
        postContainer.append(postTitle , postBody , postTags);

        postTitle.textContent = post.title ;
        postBody.textContent = post.body ;
        postBody.id = `${post.id}-post-body`;

        postTitle.className = "m-8 post-title" ;
        postBody.className = "m-8 post-body clamped" ;
        postTags.className = "m-8 post-tags" ;
        postReactions.className = "m-8 post-reaction" ;

        const postLikes = document.createElement("button");
        const postDisLikes = document.createElement("button");
        const postViews = document.createElement("div")
        postReactions.append(postLikes , postDisLikes , postViews);

        postLikes.id = `${post.id}-like-button`;
        postDisLikes.id = `${post.id}-dislike-button`;
        postDisLikes.className = "dislike-button m-8";
        postLikes.className = "like-button m-8";
        postViews.className = "m-8 post-views"

        const likeIcon = document.createElement("img");
        const disLikeIcon = document.createElement("img");
        const likeQuantity = document.createElement("p") ;
        const disLikeQuantity = document.createElement("p");
        const viewIcon = document.createElement("img");
        const viewQuantity = document.createElement("p");

        postViews.append(viewIcon , viewQuantity)
        postLikes.append(likeIcon , likeQuantity);
        postDisLikes.append(disLikeIcon , disLikeQuantity);

        likeIcon.className = "m-4 icon";
        disLikeIcon.className = "m-4 icon";
        likeIcon.src = "./assets/icons/like.svg"
        disLikeIcon.src = "./assets/icons/dislike.svg"
        likeQuantity.className = "m-4";
        likeQuantity.id = `${post.id}-likes`
        disLikeQuantity.className = "m-4";
        disLikeQuantity.id =`${post.id}-dislikes`
        likeQuantity.textContent = post.reactions.likes;
        disLikeQuantity.textContent = post.reactions.dislikes;

        viewIcon.src = "./assets/icons/views.svg";
        viewIcon.className = "icon m-4";
        viewQuantity.className = "m-4 view-quantity";
        viewQuantity.textContent = post.views ;

        postTagsRender(post , postTags)
    });
};

// post finder 

async function postFinder(selector , id){
    const data = JSON.parse(localStorage.getItem("data"))
    const post = data.posts.find((post)=> {
        return post.id + id === selector;
    });
    return post;
};

// post card post detail , like and dislike AEL

export async function postCardAELs(url , url2){
    const postCard = document.querySelector("#posts");
    postCard.addEventListener("click" , async (event)=>{
        const postBody =  event.target.closest(".post-body");
        const like = event.target.closest(".like-button");
        const disLike = event.target.closest(".dislike-button");
        if (postBody){
            const page = pageFinder(url2)
            const post = await postFinder(postBody.id , "-post-body");
            const postDetail = document.getElementById("post-detail");
            postDetail.classList.remove("display-none")
            
            const postTitle = document.getElementById("title");
            const postBodyDetail = document.getElementById("post-body");
            const postTags = document.getElementById("post-tags");
            const likeButton = document.querySelector("#post-detail .like-button");
            const disLikeButton = document.querySelector("#post-detail .dislike-button");
            const likeQuantity = document.getElementById("like-quantity");
            const disLikeQuantity = document.getElementById("dislike-quantity");
            const viewQuantity = document.getElementById("view-quantity")
    
            likeButton.id = `${post.id}-like-button-detail`
            disLikeButton.id = `${post.id}-dislike-button-detail`
            postTitle.textContent = post.title;
            postBodyDetail.textContent = post.body;
            postTags.innerHTML = "";
            postTagsRender(post , postTags);
            likeQuantity.textContent = post.reactions.likes;
            disLikeQuantity.textContent = post.reactions.dislikes;
            viewQuantity.textContent = post.views;
            const likeID = idMatcher(postBody.id , "-post-body" , "-like-button");
            const disLikeID = idMatcher(postBody.id , "-post-body" , "-dislike-button");
            reactionButtonStateChoser(likeID , disLikeID);
        };
        if(like){
            if (like.classList.contains("active-button")){
                const id = like.id.replace("-like-button", "-likes");
                const likeQuantity = document.getElementById(id);
                const quantity = Number(likeQuantity.textContent) - 1;
                likeQuantity.textContent = quantity;
                like.classList.remove("active-button")
                return;
            };
            const disLikeActive = document.getElementById(idMatcher(like.id , "-like-button" , "-dislike-button"))
            if (disLikeActive.classList.contains("active-button")){
                const id = disLikeActive.id.replace("-dislike-button", "-dislikes");
                const disLikeQuantity = document.getElementById(id)
                const quantity = Number(disLikeQuantity.textContent) - 1;
                disLikeQuantity.textContent = quantity;
                disLikeActive.classList.remove("active-button");
            };
            const id = like.id.replace("-like-button", "-likes");
            const likeQuantity = document.getElementById(id);
            const quantity = Number(likeQuantity.textContent) + 1;
            likeQuantity.textContent = quantity;
            like.classList.add("active-button");
        };
        if(disLike){
            if (disLike.classList.contains("active-button")){
                const id = disLike.id.replace("-dislike-button", "-dislikes");
                const disLikeQuantity = document.getElementById(id);
                const quantity = Number(disLikeQuantity.textContent) - 1;
                disLikeQuantity.textContent = quantity;
                disLike.classList.remove("active-button")
                return ;
            };
            const likeActive = document.getElementById(idMatcher(disLike.id , "-dislike-button" , "-like-button"))
            if (likeActive.classList.contains("active-button")){
                const id = likeActive.id.replace("-like-button", "-likes");
                const disLikeQuantity = document.getElementById(id)
                const quantity = Number(disLikeQuantity.textContent) - 1;
                disLikeQuantity.textContent = quantity;
                likeActive.classList.remove("active-button");
            };
            const id = disLike.id.replace("-dislike-button", "-dislikes");
            const disLikeQuantity = document.getElementById(id);
            const quantity = Number(disLikeQuantity.textContent) + 1;
            disLikeQuantity.textContent = quantity;
            disLike.classList.add("active-button");
        };
    });
};

// post detail buttons add event listener

export function postDetailAEL(){
    const postDetail = document.getElementById("post-detail");
    postDetail.addEventListener("click" , (event) =>{
        const like = event.target.closest(".like-button");
        const disLike = event.target.closest(".dislike-button");

        if (like){
            const PostLikeButton = document.getElementById(like.id.replace("-detail" , ""));
            let postLikes = Number(PostLikeButton.querySelector("p").textContent) ;
            const likesInPostCard = PostLikeButton.querySelector("p")
            const likesInPostDetail = like.querySelector("p")
            if (PostLikeButton.classList.contains("active-button")){
                PostLikeButton.classList.remove("active-button");
                like.classList.remove("active-button");
                postLikes = postLikes - 1;
                likesInPostCard.textContent = likesInPostDetail.textContent = postLikes ;
                const disLike = document.getElementById(like.id.replace("like-button-detail" , "dislike-button-detail"));
                reactionButtonsStateChanger(disLike);
            }
            else{
                PostLikeButton.classList.add("active-button");
                like.classList.add("active-button");
                postLikes = postLikes + 1;
                likesInPostCard.textContent = likesInPostDetail.textContent = postLikes ;
                const disLike = document.getElementById(like.id.replace("like-button-detail" , "dislike-button-detail"));
                reactionButtonsStateChanger(disLike);
            }; 
        };
        if (disLike){
            const postDisLikeButton = document.getElementById(disLike.id.replace("-detail" , ""));
            let disLikes = Number(disLike.querySelector("p").textContent);
            if(postDisLikeButton.classList.contains("active-button")){
                postDisLikeButton.classList.remove("active-button");
                disLike.classList.remove("active-button");
                disLikes = disLikes -1 ;
                postDisLikeButton.querySelector("p").textContent = disLike.querySelector("p").textContent = disLikes ;
                const like = document.getElementById(disLike.id.replace("dislike-button-detail" , "like-button-detail"));
                reactionButtonsStateChanger(like);
            }
            else{
                postDisLikeButton.classList.add("active-button");
                disLike.classList.add("active-button");
                disLikes = disLikes + 1 ;
                postDisLikeButton.querySelector("p").textContent = disLike.querySelector("p").textContent = disLikes ;
                const like = document.getElementById(disLike.id.replace("dislike-button-detail" , "like-button-detail"));
                reactionButtonsStateChanger(like);
            };
        };
    });
};