document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("input");
  const msg = document.getElementById("msg");
  const posts = document.getElementById("posts");
  const addBtn = document.getElementById("addBtn");

  function addPost() {
    if (input.value.trim() === "") {
      msg.innerText = "Post cannot be blank";
      msg.style.color = "red";
      return;
    }

    const post = document.createElement("div");

    post.innerHTML = `
      <p>${input.value}</p>
      <span class="options">
        <i class="fas fa-edit" onclick="editPost(this)"></i>
        <i class="fas fa-trash-alt" onclick="deletePost(this)"></i>
      </span>
    `;

    posts.appendChild(post);

    input.value = "";
    msg.innerText = "";
  }

  // Button click
  addBtn.addEventListener("click", addPost);

  // ✅ ENTER KEY SUPPORT
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addPost();
    }
  });

  // Delete
  window.deletePost = function (el) {
    el.parentElement.parentElement.remove();
  };

  // Edit
  window.editPost = function (el) {
    input.value = el.parentElement.previousElementSibling.innerText;
    el.parentElement.parentElement.remove();
  };
});