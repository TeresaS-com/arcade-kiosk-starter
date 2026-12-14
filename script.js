// // Arcade Kiosk
// // YOUR CODE goes below. Run it by opening index.html in Chrome, then open the Console (F12).

console.log("Connected!");

const player = {
    name: "Pixel Pat",
    tickets: 120,
    isPlaying: true
};

console.log(player);
console.log(player.name);

console.log(document.title);
console.log(document.body);

const tickets = document.getElementById("tickets")
console.log(tickets);
console.log(typeof tickets);
console.log(tickets.textContent);
console.log(tickets.tagName);

console.dir(tickets);

const statusBadge = document.querySelector(".status");
const pageTitle = document.querySelector("h1");
const topPrize = document.querySelector(".prize");
console.log(topPrize.textContent);

// document.getElementById("ticket").textContent
// document.getElementById("tickets")
// document.querySelector(".status")


console.log(`=== Kiosk Report ===`);
console.log(`Page: ${document.title}`);
console.log(`Player: ${document.getElementById("player-name").textContent}`);
console.log(`Tickets: ${document.getElementById("tickets").textContent}`);
console.log(`Status: ${document.querySelector(".status").textContent}`);
console.log(`Top prize: ${document.querySelector(".prize").textContent}`);
// if (coupon ===true) {
//     console.log(`coupon: True`)
// } else {
//     console.error(`Missing #coupon. Check the HTML`)
// }


// day 2
console.log(pageTitle);
pageTitle.textContent = "My Arcade";

// const tickets = document.getElementById("tickets")
// tickets.textContext = "150";

console.log(typeof tickets.textContext);
console.log(tickets.textContent + 10);
console.log(Number(tickets.textContent) + 10);

tickets.textContent = Number(tickets.textContent) + 30;

statusBadge.textContent = "<strong>VIP</strong>";
statusBadge.innerHTML = "<strong>VIP</strong>";

console.log(statusBadge.textContent);
console.log(statusBadge.innerHTML);

// tickets.textContent = ("150");
// getElementById("ticket").textContent = "5";
// const tickets = 
// document.getElementById("tickets");
// // tickets.textcontent = "999";
// tickets.textCont

tickets.textContent = Number(tickets.textContent) + 50;

const prizeUnlocked = tickets.textContent;
if (prizeUnlocked >= 200) {
    statusBadge.textContent = "Prize Unlocked!";
    topPrize.innerHTML = "<s>Giant Panda Plush</s> SOLD OUT";
} else {
    statusBadge.textContent = "Keep Playing!";
}

//day 3

// pageTitle.style.color = "#00ffbb";
// pageTitle.style.backgroundColor = "#000000";

tickets.classList.add("highlight");
console.log(tickets.classList.contains("highlight"));
tickets.classList.remove("highlight");
console.log(tickets.classList.contains("highlight"));

const theme = "light";
if (theme === "light") {
    document.body.classList.add("light");
} else {
    document.body.classList.remove("light");
}

// document.body.classList.remove("light");

const header = document.querySelector(".kiosk-header");
const badge = document.createElement("p");
console.log(badge);
badge.textContent = `Theme: ${theme}`;
badge.classList.add("theme-badge");
header.append(badge);

const newPrize = document.createElement("li");
newPrize.textContent = "Mystery Box";
newPrize.classList.add("prize");

const prizeList = document.getElementById("prize-list");
prizeList.append(newPrize);

tickets.setAttribute("title", "Tickets you can spend");
console.log(tickets.getAttribute("id"));

const banner = document.getElementById("bonus-banner");
console.log(banner.hasAttribute("hidden"));
banner.removeAttribute("hidden");
console.log(banner.hasAttribute("hidden"));

const themeButton = document.createElement("button");
themeButton.textContent = "Switch Theme";
themeButton.classList.add("theme-button");
header.append(themeButton);
themeButton.setAttribute("disabled", "", "title", "clicking comes nect week");

// pageTitle.style.backgroundColor = "red";
// document.body.classList.add(".light");
// document.querySelector("kiosk-header")
// header.append(badge);
// banner.removeAttribute(hidden);

const monopoly = document.createElement("li");
monopoly.textContent = "Monoploly";
monopoly.classList.add("Monopoly");
monopoly.setAttribute("title", "Price: 500 tickets");
prizeList.append(monopoly);

const katana = document.createElement("li");
katana.textContent = "Katana";
katana.classList.add("Katana", "highlight");
katana.setAttribute("title", "Price: 1000 tickets");
prizeList.append(katana);

// Day 4

function sayHi () {
    console.log("Clicked!");
} 
pageTitle.addEventListener("click", sayHi);

themeButton.removeAttribute("disabled");
themeButton.setAttribute("title", "Switch light and dark");

function switchTheme() {
    document.body.classList.toggle("light");
}

function switchTheme () {
    document.body.classList.toggle("light");
if (document.body.classList.contains("light")) {
    badge.textContent = "Theme: light"
} else {
    badge.textContent = "Theme: dark"
}
}

themeButton.addEventListener("click", switchTheme);

function glowOn() {
    tickets.classList.add("highlight");
}

function glowOff() {
    tickets.classList.remove("highlight");
}
tickets.addEventListener("mouseover", glowOn);
tickets.addEventListener("mouseout", glowOff);

function hideBanner () {
    banner.setAttribute("hidden", "");
}

banner.addEventListener("dblclick", hideBanner);

// themeButton.addEventListener

const playerCard = document.querySelector(".player-card");
const ticketMachine = document.createElement

// week 2 day 1

const requestForm = document.getElementById("request-form");
const nameInput = document.getElementById("request-name");
const prizeInput = document.getElementById("request-prize");
const requestList = document.getElementById("request-list");

console.log(nameInput.value);

const requestBoard = document.createElement("li");
function sendRequest(event) {
    event.preventDefault();
    console.log("Request sent!");
    requestBoard.textContent = `${nameInput.value} wants the ${prizeInput.value}`;
    requestForm.classList.add("requestBoard");
    requestList.append(requestBoard);

    nameInput.value = "";
}
requestForm.addEventListener("submit", sendRequest);

