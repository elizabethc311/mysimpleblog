let posts = [];
let editId = null;

// DOM elements
const postForm = document.getElementById("postForm");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const titleError = document.getElementById("titleError");
const contentError = document.getElementById("contentError");
const postsList = document.getElementById("postsList");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

// Load posts when page starts
window.addEventListener("load", () => {
const savedPosts = localStorage.getItem("posts");
if (savedPosts) {
posts = JSON.parse(savedPosts);
}
displayPosts();
});

// Save posts to localStorage
function savePosts() {
localStorage.setItem("posts", JSON.stringify(posts));
}

// Display posts on the page
function displayPosts() {
postsList.innerHTML = "";

if (posts.length === 0) {
postsList.innerHTML = "<p>No posts yet!</p>";
return;
}

posts.forEach(post => {
const postDiv = document.createElement("div");
postDiv.classList.add("post");

const titleEl = document.createElement("h3");
titleEl.textContent = post.title;

const contentEl = document.createElement("p");
contentEl.textContent = post.content;

const editBtn = document.createElement("button");
editBtn.textContent = "Edit";
editBtn.onclick = () => startEdit(post.id);

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.onclick = () => deletePost(post.id);

postDiv.appendChild(titleEl);
postDiv.appendChild(contentEl);
postDiv.appendChild(editBtn);
postDiv.appendChild(deleteBtn);

postsList.appendChild(postDiv);
});
}

// Handle form submit
postForm.addEventListener("submit", function (e) {
e.preventDefault();

const title = titleInput.value.trim();
const content = contentInput.value.trim();

// Reset error messages
titleError.textContent = "";
contentError.textContent = "";

// Validation
if (!title) {
titleError.textContent = "Title is required.";
}
if (!content) {
contentError.textContent = "Content is required.";
}
if (!title || !content) return;

if (editId) {
// Update existing post
const post = posts.find(p => p.id === editId);
post.title = title;
post.content = content;
editId = null;
saveBtn.textContent = "Add Post";
cancelBtn.style.display = "none";
} else {
// Create new post
const newPost = {
id: Date.now(),
title: title,
content: content
};
posts.push(newPost);
}

savePosts();
displayPosts();
postForm.reset();
});

// Edit post
function startEdit(id) {
const post = posts.find(p => p.id === id);
if (!post) return;

titleInput.value = post.title;
contentInput.value = post.content;
editId = id;
saveBtn.textContent = "Update Post";
cancelBtn.style.display = "inline";
}

// Cancel edit
cancelBtn.addEventListener("click", () => {
postForm.reset();
editId = null;
saveBtn.textContent = "Add Post";
cancelBtn.style.display = "none";
});

// Delete post
function deletePost(id) {
posts = posts.filter(p => p.id !== id);
savePosts();
displayPosts();
}