const siteBody = document.querySelector("body");
siteBody.innerHTML =
  "<div id='landing'><h2>HI</h2>" +
  "<button id='toLib'>Lets get reading!</button></div>" +
  "<br/> <div id='logins'><button id='guest'>login as guest</button>" +
  "<button id='userAccount'>login as user</button></div>";

document.getElementById("logins").style.display = "none";

siteBody.addEventListener("click", (element) => {
  if ((element.id = document.getElementById("toLib"))) {
    // do a water descending animation and hide this div
    document.getElementById("landing").style.display = "none";
    document.getElementById("logins").style.display = "block";
  }
});
