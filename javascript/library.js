import {
  searchMangaByName,
  searchMangaById,
  displayTopManga,
} from "../services/manga_api.js";
//import siteBody from "../utils/constants.js";
const savedUser = JSON.parse(localStorage.getItem("currentUser"));
console.log(savedUser);
const siteBody = document.querySelector("body");

siteBody.innerHTML = `<div id="searchBar">
                            <input type="text" id='mangaSearch'placeholder="Search for manga...">
                            <button id='searchButton'>Search</button>
                            <div id="mangaContainer"></div>
                        </div>`;
const searchBtn = document.getElementById("searchButton");
const searchInput = document.getElementById("mangaSearch");

const container = document.getElementById("mangaContainer");

//this doesnt work for some reason
searchBtn.addEventListener("click", async () => {
  const query = searchInput.value.trim();

  if (query !== "") {
    container.innerHTML = "<p class='loading-text'>Searching ...</p>";

    try {
      const results = await searchMangaByName(query);
      container.innerHTML = "";

      if (results.length === 0) {
        container.innerHTML = "<p>No manga found in these waters :(</p>";
        return;
      }
      results.forEach((manga) => {
        container.innerHTML += `
          <div class="card">
            <img src="${manga.image}" alt="${manga.id}"/>
            <strong>${manga.title}</strong>
          </div>`;
      });
    } catch (error) {
      console.error("Search failed:", error);
      container.innerHTML = "<p>The tide is out. Search failed.</p>";
    }
  }
});

const mangaHome = await displayTopManga();
mangaHome.forEach((manga) => {
  siteBody.innerHTML += `
                <div class="card">
                    <img src="${manga.image}" alt="${manga.id}"/>
                    <strong>${manga.title}</strong>
                </div>`;
});

let userName = "Guest";
let userProfile = "https://img.icons8.com/ios/50/94d2bd/user-male-circle.png";

if (savedUser) {
  userName = `${savedUser.name}`;
  userProfile = `${savedUser.sprites.front_default}`;
}
siteBody.innerHTML += `<div class="sidebar">
    <div id="recents">
        <img src="https://img.icons8.com/ios/50/94d2bd/time-machine.png" alt="clock"/>
        <span>Recent Reads</span>
    </div>
    <div id="user">
        <img src=${userProfile} alt="user-icon"/>
        <span>${userName}</span>
    </div>
    <a href='./index.html'><button id="logout">
        <span>Surface (Exit)</span>
    </button></a>
    
</div>`;

siteBody.addEventListener("click", async (element) => {
  const card = element.target.closest(".card");
  if (card) {
    // to animate the ripple
    const ripple = document.createElement("span");
    ripple.classList.add("ripple");
    card.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
    const mangaId = card.querySelector("img").getAttribute("alt");
    const selectedManga = await searchMangaById(mangaId);
    const selectedMangaData = selectedManga[0];
    siteBody.innerHTML += `<div class="popup">
                                    <img class="close" src="" alt="close popup"/>
                                    <img src="${selectedMangaData.image}" alt="${selectedMangaData.id}"/>
                                    <strong>${selectedMangaData.title}</strong>
                                    <strong>${selectedMangaData.description}</strong>
                                </div>`;
  }
});
//to close the thing
siteBody.addEventListener("click", (event) => {
  if (
    event.target.classList.contains("popup") ||
    event.target.classList.contains("close")
  ) {
    const popupElement = document.querySelector(".popup");

    if (popupElement) {
      popupElement.classList.add("popup-exit");
      //more animation stuff
      setTimeout(() => {
        popupElement.remove();
      }, 300);
    }
  }
});
