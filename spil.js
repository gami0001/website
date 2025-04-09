let point = 0;
let liv = 3;
const kniv1 = document.querySelector("#kniv_container");
const sut1 = document.querySelector("#sut_container");
window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("sidenVises");
  point = 0;
  liv = 3;
  kniv1.classList.add("flyv", "pos" + nyRand(6));
  sut1.classList.add("flyv", "pos" + nyRand(6));
  kniv1.addEventListener("mousedown", clickKniv);
  kniv1.addEventListener("animationiteration", knivReset);
  sut1.addEventListener("mousedown", clickSut);
  sut1.addEventListener("animationiteration", sutReset);
}

function clickSut() {
  console.log("clickSut");
  sut1.classList.add("frys");
  document.querySelector("#sut_sprite").classList.add("forsvind");
  point--;
  liv--;
  document.querySelector("#point").textContent = "Point: " + point;
  document.querySelector("#liv").textContent = "Liv: " + liv;
  sut1.addEventListener("animationend", sutReset);
}
function clickKniv() {
  console.log("clickKniv");
  kniv1.classList.add("frys");
  document.querySelector("#kniv_sprite").classList.add("forsvind");
  point++;
  document.querySelector("#point").textContent = "Point: " + point;
  kniv1.addEventListener("animationend", knivReset);
}

function knivReset() {
  console.log("knivReset");
  kniv1.classList = "";
  document.querySelector("#kniv_sprite").classList = "";
  kniv1.offsetLeft;
  kniv1.classList.add("flyv", "pos" + nyRand(6));
}

function sutReset() {
  console.log("sutReset");
  sut1.classList = "";
  document.querySelector("#sut_sprite").classList = "";
  sut1.offsetLeft;
  sut1.classList.add("flyv", "pos" + nyRand(6));
}

function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
