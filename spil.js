window.addEventListener("load", sidenVises);

let point = 0;
let liv = 3;
let speed;

const kniv1 = document.querySelector("#kniv_container");
const sut1 = document.querySelector("#sut_container");
const bamse = document.querySelector("#bamse_container");
const cigaret = document.querySelector("#cigaret_container");
const vin = document.querySelector("#vin_container");
const klodser = document.querySelector("#klodser_container");

function sidenVises() {
  console.log("sidenVises");
  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#howTo").classList.add("hide");
  document.querySelector("#start").classList.remove("hide");

  document.querySelector("#start_knap").addEventListener("click", howTo);
}

function howTo() {
  console.log("howTo");

  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#start").classList.add("hide");
  document.querySelector("#howTo").classList.remove("hide");

  document.querySelector("#spil_knap").addEventListener("click", startGame);
}

function startGame() {
  console.log("startGame");

  document.querySelector("#game_over").classList.add("hide");
  document.querySelector("#level_complete").classList.add("hide");
  document.querySelector("#start").classList.add("hide");
  document.querySelector("#howTo").classList.add("hide");

  document.querySelector("#time_sprite").classList.add("timer");
  document.querySelector("#time_sprite").addEventListener("animationend", stopSpillet);
  document.querySelector("#liv1").classList.remove("gray");
  document.querySelector("#liv2").classList.remove("gray");
  document.querySelector("#liv3").classList.remove("gray");
  liv = 3;
  point = 0;
  document.querySelector("#point").textContent = "Point: " + point;

  speed = "speed1";

  bamse.classList.add("fald", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  kniv1.classList.add("fald", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  sut1.classList.add("fald", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  cigaret.classList.add("fald", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  vin.classList.add("fald", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  klodser.classList.add("fald", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  bamse.addEventListener("mousedown", clickBamse);
  bamse.addEventListener("animationiteration", bamseReset);
  kniv1.addEventListener("mousedown", clickKniv);
  kniv1.addEventListener("animationiteration", knivReset);
  sut1.addEventListener("mousedown", clickSut);
  sut1.addEventListener("animationiteration", sutReset);
  cigaret.addEventListener("mousedown", clickCigaret);
  cigaret.addEventListener("animationiteration", cigaretReset);
  vin.addEventListener("mousedown", clickVin);
  vin.addEventListener("animationiteration", vinReset);
  klodser.addEventListener("mousedown", clickKlodser);
  klodser.addEventListener("animationiteration", klodserReset);
}

function clickBamse() {
  console.log("clickBamse");
  this.removeEventListener("mousedown", clickBamse);
  this.classList.add("frys");
  this.firstElementChild.classList.add("forsvind");
  document.querySelector("#waa").play();
  document.querySelector("#liv" + liv).classList.add("gray");
  point--;
  liv--;
  document.querySelector("#point").textContent = "Point: " + point;
  this.addEventListener("animationend", bamseReset);

  if (liv == 0) {
    console.log("Der er 0 liv tilbage");
    stopSpillet();
  }
}
function clickSut() {
  console.log("clickSut");
  this.removeEventListener("mousedown", clickSut);
  this.classList.add("frys");
  this.firstElementChild.classList.add("forsvind");
  document.querySelector("#waa").play();
  document.querySelector("#liv" + liv).classList.add("gray");
  point--;
  liv--;
  document.querySelector("#point").textContent = "Point: " + point;
  this.addEventListener("animationend", sutReset);

  if (liv == 0) {
    console.log("Der er 0 liv tilbage");
    stopSpillet();
  }
}

function clickKlodser() {
  console.log("clickKlodser");
  this.removeEventListener("mousedown", clickKlodser);
  this.classList.add("frys");
  this.firstElementChild.classList.add("forsvind");
  document.querySelector("#waa").play();
  document.querySelector("#liv" + liv).classList.add("gray");
  point--;
  liv--;
  document.querySelector("#point").textContent = "Point: " + point;
  this.addEventListener("animationend", klodserReset);

  if (liv == 0) {
    console.log("Der er 0 liv tilbage");
    stopSpillet();
  }
}

function clickKniv() {
  console.log("clickKniv");
  this.removeEventListener("mousedown", clickKniv);
  this.classList.add("frys");
  this.firstElementChild.classList.add("forsvind");
  document.querySelector("#yay").play();
  point++;
  document.querySelector("#point").textContent = "Point: " + point;

  if (point >= 2) {
    console.log("speed 2 point");
    speed = "speed2";
  }

  if (point >= 6) {
    console.log("speed 3 point");
    speed = "speed3";
  }

  this.addEventListener("animationend", knivReset);
}

function clickCigaret() {
  console.log("clickCigaret");
  this.removeEventListener("mousedown", clickCigaret);
  this.classList.add("frys");
  this.firstElementChild.classList.add("forsvind");
  document.querySelector("#yay").play();
  point++;
  document.querySelector("#point").textContent = "Point: " + point;

  if (point >= 2) {
    console.log("speed 2 point");
    speed = "speed2";
  }

  if (point >= 6) {
    console.log("speed 3 point");
    speed = "speed3";
  }

  this.addEventListener("animationend", cigaretReset);
}

function clickVin() {
  console.log("clickVin");
  this.removeEventListener("mousedown", clickVin);
  this.classList.add("frys");
  this.firstElementChild.classList.add("forsvind");
  document.querySelector("#yay").play();
  point++;
  document.querySelector("#point").textContent = "Point: " + point;

  if (point >= 2) {
    console.log("speed 2 point");
    speed = "speed2";
  }

  if (point >= 6) {
    console.log("speed 3 point");
    speed = "speed3";
  }

  this.addEventListener("animationend", vinReset);
}

function knivReset() {
  console.log("knivReset");
  this.classList = "";
  this.firstElementChild.classList = "";
  this.offsetLeft;
  this.classList.add("fald", "pos" + nyRand(6), speed);
  this.addEventListener("mousedown", clickKniv);
}

function cigaretReset() {
  console.log("cigaretReset");
  this.classList = "";
  this.firstElementChild.classList = "";
  this.offsetLeft;
  this.classList.add("fald", "pos" + nyRand(6), speed);
  this.addEventListener("mousedown", clickCigaret);
}

function sutReset() {
  console.log("sutReset");
  this.classList = "";
  this.firstElementChild.classList = "";
  this.offsetLeft;
  this.classList.add("fald", "pos" + nyRand(6), speed);
  this.addEventListener("mousedown", clickSut);
}

function bamseReset() {
  console.log("sutReset");
  this.classList = "";
  this.firstElementChild.classList = "";
  this.offsetLeft;
  this.classList.add("fald", "pos" + nyRand(6), speed);
  this.addEventListener("mousedown", clickBamse);
}

function klodserReset() {
  console.log("klodserReset");
  this.classList = "";
  this.firstElementChild.classList = "";
  this.offsetLeft;
  this.classList.add("fald", "pos" + nyRand(6), speed);
  this.addEventListener("mousedown", clickKlodser);
}

function vinReset() {
  console.log("vinReset");
  this.classList = "";
  this.firstElementChild.classList = "";
  this.offsetLeft;
  this.classList.add("fald", "pos" + nyRand(6), speed);
  this.addEventListener("mousedown", clickVin);
}

function stopSpillet() {
  console.log("stopSpillet");

  document.querySelector("#time_sprite").classList.remove("timer");
  document.querySelector("#time_sprite").removeEventListener("animationend", stopSpillet);

  sut1.classList = "";
  sut1.firstElementChild.classList = "";
  sut1.removeEventListener("mousedown", clickSut);
  sut1.removeEventListener("animationiteration", sutReset);
  sut1.removeEventListener("animationend", sutReset);

  kniv1.classList = "";
  kniv1.firstElementChild.classList = "";
  kniv1.removeEventListener("mousedown", clickKniv);
  kniv1.removeEventListener("animationiteration", knivReset);
  kniv1.removeEventListener("animationend", knivReset);

  bamse.classList = "";
  bamse.firstElementChild.classList = "";
  bamse.removeEventListener("mousedown", clickBamse);
  bamse.removeEventListener("animationiteration", bamseReset);
  bamse.removeEventListener("animationend", bamseReset);

  klodser.classList = "";
  klodser.firstElementChild.classList = "";
  klodser.removeEventListener("mousedown", clickKlodser);
  klodser.removeEventListener("animationiteration", klodserReset);
  klodser.removeEventListener("animationend", klodserReset);

  cigaret.classList = "";
  cigaret.firstElementChild.classList = "";
  cigaret.removeEventListener("mousedown", clickCigaret);
  cigaret.removeEventListener("animationiteration", cigaretReset);
  cigaret.removeEventListener("animationend", cigaretReset);

  vin.classList = "";
  vin.firstElementChild.classList = "";
  vin.removeEventListener("mousedown", clickVin);
  vin.removeEventListener("animationiteration", vinReset);
  vin.removeEventListener("animationend", vinReset);

  if (liv == 0) {
    console.log("Der er 0 liv tilbage");
    gameOver();
  } else if (point >= 15) {
    gameComplete();
  } else {
    gameOver();
  }
}

function gameOver() {
  console.log("gameOver");

  document.querySelector("#game_over").classList.remove("hide");

  document.querySelector("#bruh").play();
  if (liv <= 0) {
    document.querySelector("#game_over_tekst").textContent = "Du tabte fordi du mistede alle dine liv! Babys forældre er meget sure på dig";
  } else {
    document.querySelector("#game_over_tekst").textContent = "Du tabte fordi du ikke fik nok point, du fik " + point + " point";
  }
  document.querySelector("#gameover_knap").addEventListener("click", startGame);
}

function gameComplete() {
  console.log("gameComplete");

  document.querySelector("#level_complete").classList.remove("hide");

  document.querySelector("#letsgo").play();

  document.querySelector("#levelcomplete_knap").addEventListener("click", startGame);
}
function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
