import { fetchEmAll } from "../services/character-api.js";
//import siteBody from "../utils/constants.js";

// all of this is from my "choose your fighter" assignment
const siteBody = document.querySelector("body");
let currentUser = {};
siteBody.innerHTML += `<form
        id="select"
        action="./library.html"
        method="post"
        target="_self"
      ></form>`;
const formBody = document.querySelector("form");
const pokemon = [
  "tinkaton",
  "farfetchd",
  "litten",
  "mudkip",
  "espurr",
  "comfey",
];
const getUsers = pokemon.map((name) => fetchEmAll(name));
const pokemonUsers = await Promise.all(getUsers);
pokemonUsers.forEach((pokemon, index) => {
  console.log(pokemon);
  formBody.innerHTML += `<div class="character" id="char-${index}">
            <div><img class="avatar" src="${pokemon.sprites.front_default}"/></div>
            <p>${pokemon.name}</p>
            <input type="hidden" name="avatarSrc-${index}" />
            <input type="hidden" name="name-${index}" />
          </div>`;
});
pokemonUsers.forEach((pokemon, index) => {
  document.querySelector(`input[name="avatarSrc-${index}"]`).value =
    pokemon.sprites.front_default;
  document.querySelector(`input[name="name-${index}"]`).value = pokemon.name;
});
const settingUser = (characterIndex) => {
  currentUser = pokemonUsers[characterIndex];
  localStorage.clear();
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
};
const readingAs = (chosenIndex) => {
  settingUser(chosenIndex);
};
formBody.innerHTML += `<input
          id="userStart"
          type="submit"
          class="start-btn"
        />`;
function checkSelected() {
  document.querySelectorAll(".character").forEach((profile) => {
    if (profile.classList.contains("selected")) {
      profile.classList.remove("selected");
    }
  });
}
function saveUser() {
  pokemonUsers.forEach((pokemon, index) => {
    const selectedUser = document.querySelector(".selected");
    if (selectedUser.classList.contains("selected")) {
      if (selectedUser.id == `char-${index}`) {
        readingAs(index);
        console.log(currentUser.name || "none");
      }
    }
  });
}
document.querySelectorAll(".character").forEach((profile) => {
  profile.addEventListener("click", () => {
    checkSelected();
    profile.classList.add("selected");
    console.log("selected!");
    saveUser();
  });
});

formBody.addEventListener("submit", (event) => {
  const isSelected = document.querySelector(".character.selected");

  if (!isSelected) {
    event.preventDefault();
    alert("Please pick a user profile!!");
  }
});
