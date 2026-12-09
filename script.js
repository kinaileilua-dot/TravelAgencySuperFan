console.log("JavaScript is linked and ready to go!");

var mainBg = document.getElementById("main-bg");
var destBadge = document.getElementById("dest-badge");
var destTitle = document.getElementById("dest-title");
var destText = document.getElementById("dest-text");
var destSeason = document.getElementById("dest-season");
var destCurrency = document.getElementById("dest-currency");
var destFlight = document.getElementById("dest-flight");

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

  destBadge.textContent = "🌸 East Asia • Cultural & Scenic";
  destTitle.textContent = "Kyoto & Tokyo, Japan";
  destText.textContent =
    "Experience breathtaking cherry blossoms, historic temples, Mount Fuji views, and world-famous cuisine across Japan.";
  destSeason.textContent = "Mar–May";
  destCurrency.textContent = "JPY (¥)";
  destFlight.textContent = "11h 45m";

  japanSound.play();
}

function showItaly() {
  stopAllSounds();
  clearActiveBoxes();
  boxItaly.classList.add("active-box");
  stampItaly.classList.add("stamp-unlocked");

  mainBg.src = "Images/italy.png";
  triggerImageFade();

  destBadge.textContent = "🍝 Europe • Historic & Coastal";
  destTitle.textContent = "Northern Italy";
  destText.textContent =
    "Stroll across historic stone bridges, explore scenic mountain towns, and enjoy authentic Italian food by the water.";
  destSeason.textContent = "Apr–Jun";
  destCurrency.textContent = "EUR (€)";
  destFlight.textContent = "12h 10m";

  italySound.play();
}

function showEgypt() {
  stopAllSounds();
  clearActiveBoxes();
  boxEgypt.classList.add("active-box");
  stampEgypt.classList.add("stamp-unlocked");

  mainBg.src = "Images/egypt.png";
  triggerImageFade();

  destBadge.textContent = "🐪 North Africa • Ancient Wonders";
  destTitle.textContent = "Giza, Egypt";
  destText.textContent =
    "Journey through golden desert sands and witness the ancient Great Pyramids at sunset on a guided camel tour.";
  destSeason.textContent = "Oct–Apr";
  destCurrency.textContent = "EGP (E£)";
  destFlight.textContent = "15h 30m";

  egyptSound.play();
}

function showHawaii() {
  stopAllSounds();
  clearActiveBoxes();
  boxHawaii.classList.add("active-box");
  stampHawaii.classList.add("stamp-unlocked");

  mainBg.src = "Images/hawaii.png";
  triggerImageFade();

  destBadge.textContent = "🌴 Pacific Islands • Beach & Relaxation";
  destTitle.textContent = "Tropical Hawaii";
  destText.textContent =
    "Unwind on warm sandy beaches, watch golden ocean sunsets, and relax beneath swaying palm trees.";
  destSeason.textContent = "Apr–Oct";
  destCurrency.textContent = "USD ($)";
  destFlight.textContent = "5h 45m";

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

  destBadge.textContent = "✈️ Start Your Adventure";
  destTitle.textContent = "Kinai's Travel Agency";
  destText.textContent =
    "Explore wonderful places around the world! Click any destination below to view details and plan your trip.";
  destSeason.textContent = "Year-Round";
  destCurrency.textContent = "USD ($)";
  destFlight.textContent = "LAX Hub";
}
