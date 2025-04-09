window.addEventListener("load", sidenVises);

function sidenVises() {
  console.log("sidenVises");
  //Skjul andre skærme
  //Vis startskærm
  startSpillet();
}

function startSpillet() {
  console.log("startSpillet");
  //Skjul andre skærme
  //Nulstil point og liv
  point = 0;
  //Skriv point og liv ud
  //Start timer -animation
  //Random position og random delay
  //Start flyv -animationer på elementer

  document.querySelector("#kniv_container").classList.add("flyv");

  //Gør kniv klikbar
  document.querySelector("#kniv_container").addEventListener("click", clickKniv);
}
function clickKniv() {
  console.log("clickKniv");
  document.querySelector("#kniv_container").classList.add("frys");
  document.querySelector("#kniv_sprite").classList.add("forsvind");

  //Lyt efter knivFlyvanimation kør en gang
  //Gør sut klikbar
  //Lyt efter sutFlyvanimation kør en gang
}

function clickKniv() {
  console.log("clickKniv");
  //Få 1 point
  //Skriv point ud
  //Afspil lyd sut
  //Start knivForsvind-animation
}

function knivClickReset() {
  console.log("knivClickReset");
  //Vis element igen
  //Ny random position
  //Genstart knivFlyv-animation
}

function knivFlyvReset() {
  console.log("knivFaldReset");
  //Mist et liv
  //Skriv liv ud
  //Vis element igen
  //Ny random position
  //Genstart  fyld-animation

  //Tjek om der er liv tilbage
}

function clickSut() {
  console.log("clickSut");
  //Mist 15 point
  //Skriv point ud
  //Afspil lyd bad
  //Start sutForsvind-animation

  //Lyt efter sutForsvind-animation er færdig
}

function sutClickReset() {
  console.log("sutClickReset");
  //Vis element igen
  //Ny random position
  //Genstart sutFlyv-animation

  //Tjek om der er liv tilbage
}

function sutFlyvReset() {
  console.log("sutFlyvReset");
  //Få 10 point
  //Skriv point ud
  //Vis element igen
  //Ny random position
  //Genstart sutFlyv-animation
}

function stopSpillet() {
  console.log("stopSpillet");
  //Fjern alle animationer
  //Fjern alle eventlisteners
  //Tjek om der er mere end 100point
  //Tjek om der er liv tilbage
}

function gameOver() {
  console.log("gameOver");
  //Vis gameover skærm
  //Gør genstart klikbar
}

function levelComplete() {
  console.log("evelComplete");
  //Vis evelComplete skærm
  //Gør genstart klikbar
}
