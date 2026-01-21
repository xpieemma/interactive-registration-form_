let posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
let editMode = false;
let currentEditId = null;




// selecting elements
const blogForm = document.getElementById("blogForm");
const titleInput= document.getElementById("title");
const contentInput = document.getElementById("content");
const postsContainer = document.getElementById("postsContainer");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");


const saveToStorage = () => localStorage.setItem("blogPosts", JSON.stringify(posts));

const renderPosts = () =>{
    postsContainer.innerHTML = "";

    if (posts.length === 0){
        postsContainer.innerHTML = "<p> No posts yet. Write your first one above!</p>"
        return;
    }
    const sortedPosts = [...posts].sort((a,b) => b.timestamp - a.timestamp);
   
    sortedPosts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className ='post-card';
        postElement.innerHTML = `
        <h3> ${post.title}</h3>
        <div class ="post-meta"> Posted on: ${new Date(post.timestamp).toLocaleString()} </div>
        <p>${post.content}</p>
        <div class ="post-actions">
        <button class="edit-btn" onclick="prepareEdit('${post.id}')">Edit</button>
                <button class="delete-btn" onclick="deletePost('${post.id}')">Delete</button>
            </div>`;
            postsContainer.appendChild(postElement);
    });
};

blogForm.addEventListener('submit', (e) => {
    e.preventDefault();

    //validation
     titleError = document.getElementById("titleError");
    if (!titleInput.value.trim()) {
        titleError.textContent ="Title is required.";
        return;
    } 
     contentError = document.getElementById("contentError");
    if(!contentInput.value.trim()){
        contentError.textContent = "Content is required"
        return;
    }
titleError.textContent = "";

    if (editMode){
        // to update
        posts = posts.map( post => post.id === currentEditId ? {
            ...post,
            title : titleInput.value,
            content: contentInput.value,
            timestamp: Date.now()

        } : post);
        exitEditMode();
    }else{
        // to create new post
        const newPost = {
            id :Date.now().toString(),
            title: titleInput.value,
            content: contentInput.value,
            timestamp: Date.now()
        };
        posts.push(newPost);
    }
    saveToStorage();
    renderPosts();
    blogForm.reset();
});

function deletePost (id) {
    if (confirm("Are you sure you want to delete this post?")) {
        posts = posts.filter(post => post.id !== id);
        saveToStorage();
        renderPosts();
    }
}

function prepareEdit(id) {
    const post = posts.find(p => p.id === id);
    if (!post) return;
    titleInput.value = post.title;
    contentInput.value = post.content;
    
    editMode = true;
    currentEditId = id;
    
    formTitle.textContent = "Edit Post";
    submitBtn.textContent = "Update Post";
    cancelBtn.classList.remove('hidden');

    window.scrollTo({top: 0, behavior: 'smooth'});
}



const exitEditMode = () => {
editMode = false;
currentEditId = null;
blogForm.reset();
formTitle.textContent = "Create New Post";
submitBtn.textContent = "Publish Post";
cancelBtn.classList.add('hidden');
};

cancelBtn.addEventListener("click", exitEditMode);

renderPosts();