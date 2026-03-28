const container = document.querySelector(".container");
const loading = document.getElementById("loading");

fetch("https://api.github.com/users")
  .then((res) => res.json())
  .then((users) => {
    loading.style.display = "none";
    for (let i = 0; i < 10; i++) {
      let card = `<div class="card">
  <img src="${users[i].avatar_url}" alt="" class="avatar" />
  <h3>${users[i].login}</h3>
  <a href="${users[i].html_url}">View Profile</a>
</div>`;

      container.innerHTML += card;
    }
  })
  .catch((err) => {
    loading.style.display = "block";
    console.error(err);
  });
