
let stage = 1;
let photos = 0;
let stars = 0;
let holding = 0;
let timer;
let busy = false;


function get(id) {
    return document.getElementById(id);
}

const room = get("room");
const darkness = get("darkness");
const popup = get("popup");
const heart = get("heart");
const fill = get("fill");

// bgm

const bgm = get("bgm");
bgm.volume = 0.3;
bgm.playbackRate = 0.8;

// bell

const bell = get("bell");
bell.volume = 0.1;

function finishGift() {

    bell.currentTime = 0;
    bell.play();

    setTimeout(function() {
        bell.pause();
    }, 2000);

    popup.hidden = true;

// flashlight

function moveLight(event) {
    let position = room.getBoundingClientRect();

    darkness.style.setProperty("--x", event.clientX - position.left + "px");
    darkness.style.setProperty("--y", event.clientY - position.top + "px");
}

room.addEventListener("pointermove", moveLight);
room.addEventListener("pointerdown", moveLight);

// card

const cards = ["memories", "fireplace", "love"];

const cardTitles = [
    "A Gift of Memories",
    "A Gift of Warmth",
    "A Gift of Love"
];

const cardTexts = [
    "Collect the three memories.",
    "Light the fireplace.",
    "Hold the heart for three seconds."
];

// open gift

function openGift(number) {

    if (number !== stage || busy) return;

    if (bgm.paused) {
        bgm.play().catch(function(error) {
            console.log(error);
        });
    }

    busy = true;

    if (number < 4) {
        cards.forEach(id => get(id).hidden = true);

        popup.hidden = false;
        get(cards[number - 1]).hidden = false;

        get("cardTitle").textContent = cardTitles[number - 1];
        get("cardText").textContent = cardTexts[number - 1];
    } else {
        get("title").textContent = "Collect the Stars";
        get("hint").textContent = "Collect three golden stars.";

        document.querySelectorAll(".star").forEach(star => star.hidden = false);
    }
}

// next stage

function finishGift() {

    bell.currentTime = 0;

    bell.play().catch(function(error) {
        console.log(error);
    });

    popup.hidden = true;
    get("gift" + stage).disabled = true;
    get("progress").textContent = stage + " / 4 gifts opened";

    stage++;
    busy = false;

    get("background").src = "images/room" + stage + ".jpg";
    darkness.style.opacity = (5 - stage) * 0.15;

    const titles = [
        "Unwrap December",
        "A Little Warmth",
        "A Little Love",
        "A Little Hope",
        "Make a Wish"
    ];

    get("title").textContent = titles[stage - 1];

    if (stage < 5) {
        get("gift" + stage).disabled = false;
        get("hint").textContent = "Open the next gift.";
    } else {
        get("wish").hidden = false;
        get("hint").textContent = "You brought Christmas to life.";
    }
}

// complete a card

function completeCard(message) {
    get("cardText").textContent = message;
    setTimeout(finishGift, 1500);
}

// gift 1, collect photographs

function collectPhoto(photo) {
    photo.classList.add("collected");
    photo.disabled = true;
    photos++;

    get("cardText").textContent = photos + " / 3 memories collected";

    if (photos === 3) {
        completeCard("Memories are gifts that last forever.");
    }
}

// gift 2, light fireplace

function lightFire() {
    get("fire").textContent = "🔥";
    get("fire").classList.add("lit");
    get("fire").disabled = true;

    completeCard("A little warmth makes all the difference.");
}

// gift 3, hold the heart

function startHolding() {

    if (timer || holding >= 100) return;

    heart.classList.add("holding");

    timer = setInterval(function() {
        holding++;
        fill.style.width = holding + "%";

        if (holding >= 100) {
            stopHolding();
            heart.disabled = true;
            completeCard("Love grows when you give it time.");
        }
    }, 30);
}

function stopHolding() {
    clearInterval(timer);
    timer = null;
    heart.classList.remove("holding");

    if (holding < 100) {
        holding = 0;
        fill.style.width = "0%";
    }
}

heart.addEventListener("pointerdown", startHolding);

["pointerup", "pointerleave", "pointercancel"].forEach(event => {
    heart.addEventListener(event, stopHolding);
});

heart.addEventListener("keydown", event => {
    if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        startHolding();
    }
});

heart.addEventListener("keyup", stopHolding);
heart.addEventListener("blur", stopHolding);

// gift 4, collect stars

function collectStar(star) {
    star.hidden = true;
    stars++;

    get("hint").textContent = stars + " / 3 stars collected";

    if (stars === 3) finishGift();
}

// christmas wish

function makeWish() {
    let wish = get("wishInput").value;

    if (wish.trim() === "") return;

    get("wish").hidden = true;
    get("title").textContent = "Merry Christmas!";
    get("hint").textContent = "May your wish come true: " + wish;
}
