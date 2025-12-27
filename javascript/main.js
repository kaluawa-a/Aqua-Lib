//import siteBody from "../utils/constants.js";
const siteBody = document.querySelector("body");
siteBody.innerHTML =
  "<div id='landing'><h2>Welcome to Aqua-Lib</h2>" +
  "<button id='toLib'>Lets get reading!</button></div>" +
  "<br/>" +
  "<div id='logins'>" +
  "<a href='./library.html'><button id='guest'>login as guest</button></a>" +
  "<a href='./choose_user.html'><button id='userAccount'>login as user</button></a></div>";

document.getElementById("logins").style.display = "none";

siteBody.addEventListener("click", (element) => {
  if (element.target.id === "toLib") {
    // do a water descending animation and hide this div
    document.getElementById("landing").style.display = "none";
    document.getElementById("logins").style.display = "block";
  }
  if (element.target.id === "guest") {
    localStorage.setItem("currentUser", null);
  }
});
