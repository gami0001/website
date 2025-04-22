let point = 0;
let liv = 3;
let speed;
const kniv1 = document.querySelector("#kniv_container");
const sut1 = document.querySelector("#sut_container");
window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("sidenVises");
  startGame();
}

function startGame() {
  console.log("startGame");
  document.querySelector("#time_sprite").classList.add("timer");
  document.querySelector("#time_sprite").addEventListener("animationend", stopSpillet);
  point = 0;
  liv = 3;
  document.querySelector("#liv1").classList.remove("gray");
  document.querySelector("#liv1").classList.remove("gray");
  document.querySelector("#liv1").classList.remove("gray");

  speed = "speed1";

  kniv1.classList.add("fald", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  sut1.classList.add("fald", "pos" + nyRand(6), "delay" + nyRand(6), speed);
  kniv1.addEventListener("mousedown", clickKniv);
  kniv1.addEventListener("animationiteration", knivReset);
  sut1.addEventListener("mousedown", clickSut);
  sut1.addEventListener("animationiteration", sutReset);
}

function clickSut() {
  console.log("clickSut");
  document.querySelector("#sut_container").removeEventListener("mousedown", clickSut);
  sut1.classList.add("frys");
  sut1.firstElementChild.classList.add("forsvind");
  document.querySelector("#liv" + liv).classList.add("gray");
  point--;
  liv--;
  document.querySelector("#point").textContent = "Point: " + point;
  sut1.addEventListener("animationend", sutReset);
  if (liv == 0) {
    console.log("Der er 0 liv tilbage");
    stopSpillet();
  }
}
function clickKniv() {
  console.log("clickKniv");
  document.querySelector("#kniv_container").removeEventListener("mousedown", clickKniv);
  kniv1.classList.add("frys");
  kniv1.firstElementChild.classList.add("forsvind");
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

  kniv1.addEventListener("animationend", knivReset);
}

function knivReset() {
  console.log("knivReset");
  kniv1.classList = "";
  kniv1.firstElementChild.classList = "";
  kniv1.offsetLeft;
  kniv1.classList.add("fald", "pos" + nyRand(6), speed);
  kniv1.addEventListener("mousedown", clickKniv);
}

function sutReset() {
  console.log("sutReset");
  sut1.classList = "";
  sut1.firstElementChild.classList = "";
  sut1.offsetLeft;
  sut1.classList.add("fald", "pos" + nyRand(6), speed);
  sut1.addEventListener("mousedown", clickSut);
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
  kniv1.removeEventListener("mousedown", clickSut);
  kniv1.removeEventListener("animationiteration", knivReset);
  kniv1.removeEventListener("animationend", knivReset);

  if (liv == 0) {
    console.log("Der er 0 liv tilbage");
    gameOver();
  } else if (point >= 5) {
    gameComplete();
  } else {
    gameOver();
  }
}

function gameOver() {
  console.log("gameOver");
}

function gameComplete() {
  console.log("gameComplete");
}
function nyRand(max) {
  return Math.floor(Math.random() * max) + 1;
}
