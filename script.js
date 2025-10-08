import { posts } from './data.js'

const postsContainer = document.getElementById('posts-container');
const storiesContainer = document.getElementById('stories-container');
const loadMoreBtn = document.getElementById('load-more-btn')
const loadMoreContainer = document.getElementById('load-more-container')
const skeletonContainer = document.getElementById('skeleton-container')
const commentModal = document.getElementById('comment-modal')
const modalCommentsList = document.getElementById('modal-comments-list')
const modalCloseBtn = document.getElementById('modal-close-btn')

let currentPostIndex = 0;
const POSTS_PER_LOAD = 2;

function renderStories() {
    const storiesHtmlArray = posts.map(post => {
        return `
            <div class="story">
                <img src="${post.avatar}" alt="Story from ${post.name}" />
                <p>${post.username}</p>
            </div>
        `;
    });
    storiesContainer.innerHTML = storiesHtmlArray.join('');
}

function renderPosts() {
    const postsToRender = posts.slice(currentPostIndex, currentPostIndex + POSTS_PER_LOAD);

    const postsHtmlArray = postsToRender.map((post) => {
            return `
                <section class="post" id="post-${post.id}">
                    <div class="post-header">
                        <img src="${post.avatar}" alt="Avatar of ${post.name}"/>
                        <div class="info">
                            <p class="name">${post.name}</p>
                            <p class="location">${post.location}</p>
                        </div>
                    </div>
                    <div class="post-image-container">
                        <img class="post-image" src="${post.post}" alt="Post by ${post.name}" data-post-id="${post.id}" />
                        <svg class="like-heart-animation-icon hidden" xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 48 48" id="like-heart-${post.id}"><path fill="#F44336" d="M34 9c-4.2 0-7.9 2.1-10 5.4C21.9 11.1 18.2 9 14 9C7.4 9 2 14.4 2 21c0 11.9 22 24 22 24s22-12 22-24c0-6.6-5.4-12-12-12z"/></svg>
                    </div> 
                    <div class="post-actions-content">
                        <div class="post-actions">
                    
                            <svg class="like-icon ${post.isLiked ? 'liked' : ''}" viewBox="0 0 24 24" data-like-icon-id="${post.id}"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>

                            <svg class="comment-icon" viewBox="0 0 24 24" data-comment-icon-id="${post.id}"><path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>

                            <svg class="share-icon" xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 16 16"><path fill="#000000" d="M16 7.9L10 3v3H8c-8 0-8 8-8 8s1-4 7.8-4H10v2.9l6-5z"/></svg>
                        </div>

                        <p class="likes-count" id="likes-count-${post.id}">${post.likes.toLocaleString()} likes</p>

                        <p class="post-comment">
                            <span class="username">${post.username}</span> ${post.comment}
                        </p>

                    </div>
                </section>
            `;  
    });

    postsContainer.innerHTML += postsHtmlArray.join('');
    currentPostIndex += POSTS_PER_LOAD;

    if (currentPostIndex >= posts.length) {
        loadMoreContainer.classList.add('hidden');
    }
}

function showSkeletonLoader() {
    let skeletonHtml = `
    <div class="skeleton> 
        <div class="skeleton-header">
            <div class="skeleton-avatar skeleton"></div>
            <div class="skeleton-info">
                <div class="skeleton-line skeleton-line-1 skeleton"></div>
                <div class="skeleton-line skeleton-line-2 skeleton"></div>
            </div>
        </div>
        <div class="skeleton-image skeleton"></div>
    </div>
    `; 

    skeletonContainer.innerHTML = skeletonHtml.repeat(POSTS_PER_LOAD);
    loadMoreContainer.classList.add('hidden');
}

function hideSkeletonLoader() {
    skeletonContainer.innerHTML = '';
    if (currentPostIndex < posts.length) {
        loadMoreContainer.classList.remove('hidden');
    }
}

document.addEventListener('click', (e) => {
    const likeIcon = e.target.closest('[data-like-icon-id]')
    if (likeIcon) {
        const postId = likeIcon.dataset.likeIconId;
        toggleLike(postId);
        return;
    }

    const commentIcon = e.target.closest('[data-comment-icon-id]');
    if (commentIcon) {
        const postId = commentIcon.dataset.commentIconId;
        openCommentsModal(postId);
        return;
    }
});

postsContainer.addEventListener('dblclick', (e) => {
    const postImage = e.target.closest('[data-post-id]');
    if (postImage) {
        const id = postImage.dataset.postId;
        likePost(id);
    }
});

loadMoreBtn.addEventListener('click', () => {
    showSkeletonLoader();
    setTimeout(() => {
        hideSkeletonLoader();
        renderPosts();
    }, 1000);
});



modalCloseBtn.addEventListener('click', closeCommentsModal);
commentModal.addEventListener('click', (e) => {
    closeCommentsModal();
});

 
function likePost(postId) {
    const post = posts.find(p => p.id === parseInt(postId));
    if (!post) return;

    if (!post.isLiked) {
        post.likes++;
        post.isLiked = true;
        updatePostDisplay(postId);
    }

    const heartAnimation = document.getElementById(`like-heart-${postId}`);
    if (heartAnimation) {
        heartAnimation.classList.remove('hidden');
        heartAnimation.classList.add('like-heart-animation');
        setTimeout(() => {
            heartAnimation.classList.add('hidden');
            heartAnimation.classList.remove('like-heart-animation');
        }, 600);
    }   
}
 
function toggleLike(postId) {
    const post = posts.find(p => p.id === parseInt(postId));
    if (!post) return;

    post.isLiked = !post.isLiked;
    post.isLiked ? post.likes++ : post.likes--;
    updatePostDisplay(postId); 
}

function openCommentsModal(postId) {
    const post = posts.find(p => p.id === parseInt(postId));
    if (!post) return;
    const commentsHtmlArray = post.allComments.map(comment => {
        return `
            <li><span class="username">${comment.username}</span> ${comment.text}</li>`;
        }).join('');

        modalCommentsList.innerHTML = commentsHtmlArray;
        commentModal.classList.add('visible');
}

function closeCommentsModal() {
    commentModal.classList.remove('visible');
    setTimeout(() => {
        modalCommentsList.innerHTML = '';
    }, 300);
}

function updatePostDisplay(postId) {
    const post = posts.find(p => p.id === parseInt(postId));
    if (!post) return;

    const likesCount = document.getElementById(`likes-count-${postId}`);
    const likeIcon = document.querySelector(`[data-like-icon-id="${postId}"]`);

    if (likesCount && likeIcon) {
    likesCount.textContent = `${post.likes.toLocaleString()} likes`;
    likeIcon.classList.toggle('liked', post.isLiked);
    };
}

function init() {
    renderStories();
    renderPosts();
}
init();


