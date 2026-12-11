console.log("JavaScript is linked and ready to go!");

var mainBg = document.getElementById("main-bg");
var destTitle = document.getElementById("dest-title");
var destText = document.getElementById("dest-text");

var stampJapan = document.getElementById("stamp-japan");
var stampItaly = document.getElementById("stamp-italy");
var stampEgypt = document.getElementById("stamp-egypt");
var stampHawaii = document.getElementById("stamp-hawaii");

var boxJapan = document.getElementById("box-japan");
var boxItaly = document.getElementById("box-italy");
var boxEgypt = document.getElementById("box-egypt");
var boxHawaii = document.getElementById("box-hawaii");

var japanSound = document.getElementById("japan-sound");
var italySound = document.getElementById("italy-sound");
var egyptSound = document.getElementById("egypt-sound");
var hawaiiSound = document.getElementById("hawaii-sound");

function triggerImageFade() {
  mainBg.classList.remove("fade-in");
  void mainBg.offsetWidth;
  mainBg.classList.add("fade-in");
}

function stopAllSounds() {
  japanSound.pause();
  japanSound.currentTime = 0;
  italySound.pause();
  italySound.currentTime = 0;
  egyptSound.pause();
  egyptSound.currentTime = 0;
  hawaiiSound.pause();
  hawaiiSound.currentTime = 0;
}

function clearActiveBoxes() {
  boxJapan.classList.remove("active-box");
  boxItaly.classList.remove("active-box");
  boxEgypt.classList.remove("active-box");
  boxHawaii.classList.remove("active-box");
}

function showJapan() {
  stopAllSounds();
  clearActiveBoxes();
  boxJapan.classList.add("active-box");
  stampJapan.classList.add("stamp-unlocked");

  mainBg.src = "Images/japan.png";
  triggerImageFade();

  destTitle.textContent = "Tokyo & Kyoto, Japan";
  destText.textContent =
    "Visit historic temples, see Mount Fuji and the cherry blossoms, and try authentic Japanese food.";

  japanSound.play();
}

function showItaly() {
  stopAllSounds();
  clearActiveBoxes();
  boxItaly.classList.add("active-box");
  stampItaly.classList.add("stamp-unlocked");

  mainBg.src = "Images/italy.png";
  triggerImageFade();

  destTitle.textContent = "Northern Italy";
  destText.textContent =
    "Walk through scenic mountain towns, explore historic bridges, and enjoy amazing pasta by the river.";

  italySound.play();
}

function showEgypt() {
  stopAllSounds();
  clearActiveBoxes();
  boxEgypt.classList.add("active-box");
  stampEgypt.classList.add("stamp-unlocked");

  mainBg.src = "Images/egypt.png";
  triggerImageFade();

  destTitle.textContent = "Giza, Egypt";
  destText.textContent =
    "Take a camel ride through the desert and see the Great Pyramids up close at sunset.";

  egyptSound.play();
}

function showHawaii() {
  stopAllSounds();
  clearActiveBoxes();
  boxHawaii.classList.add("active-box");
  stampHawaii.classList.add("stamp-unlocked");

  mainBg.src = "Images/hawaii.png";
  triggerImageFade();

  destTitle.textContent = "Tropical Hawaii";
  destText.textContent =
    "Relax on warm sandy beaches, watch ocean sunsets, and enjoy island life under the palm trees.";

  hawaiiSound.play();
}

function resetAll() {
  stopAllSounds();
  clearActiveBoxes();

  stampJapan.classList.remove("stamp-unlocked");
  stampItaly.classList.remove("stamp-unlocked");
  stampEgypt.classList.remove("stamp-unlocked");
  stampHawaii.classList.remove("stamp-unlocked");

  mainBg.src = "Images/office.png";
  triggerImageFade();

  destTitle.textContent = "Kinai's Travel Agency";
  destText.textContent =
    "Explore wonderful places around the world! Click any destination below to view details and plan your trip.";
}
