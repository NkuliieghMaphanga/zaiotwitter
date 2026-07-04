// =========================
// DARK MODE TOGGLE
// =========================

const themeToggle = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";

    } else {

        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }

});

// =========================
// TWEET FEATURE
// =========================

const tweetBtn = document.getElementById("tweet-btn");
const tweetInput = document.getElementById("tweet-input");
const tweetFeed = document.getElementById("tweet-feed");

// =========================
// CHARACTER COUNTER
// =========================

const counter = document.createElement("p");

counter.style.fontSize = "14px";
counter.style.color = "#71767b";
counter.style.marginTop = "10px";

if (tweetInput) {
    tweetInput.parentElement.appendChild(counter);
}

function updateCounter() {

    const count = tweetInput.value.length;

    counter.textContent = `${count}/280`;

    if (count > 280) {
        counter.style.color = "red";
    } else {
        counter.style.color = "#71767b";
    }
}

if (tweetInput) {
    tweetInput.addEventListener("input", updateCounter);
}

// =========================
// SAVE TO LOCAL STORAGE
// =========================

function saveTweets(tweets) {
    localStorage.setItem("tweets", JSON.stringify(tweets));
}

function getTweets() {
    return JSON.parse(localStorage.getItem("tweets")) || [];
}

// =========================
// CREATE TWEET ELEMENT
// =========================

function createTweetElement(tweetText) {

    const tweet = document.createElement("div");

    tweet.classList.add("tweet");

    tweet.innerHTML = `
        <div class="tweet-header">
            <h4>Nonkululeko</h4>
            <span>@Nkulie_Maphanga</span>
        </div>

        <p>${tweetText}</p>

        <div class="tweet-stats">
            <i class="fa-regular fa-comment"></i>
            <i class="fa-solid fa-retweet"></i>
            <i class="fa-regular fa-heart"></i>
            <i class="fa-solid fa-chart-simple"></i>
            <i class="fa-solid fa-trash delete-btn"></i>
        </div>
    `;

    const deleteBtn = tweet.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", () => {

        tweet.remove();

        let tweets = getTweets();

        tweets = tweets.filter(item => item !== tweetText);

        saveTweets(tweets);
    });

    tweetFeed.prepend(tweet);
}

// =========================
// LOAD SAVED TWEETS
// =========================

function loadTweets() {

    const tweets = getTweets();

    tweets.forEach(tweet => {
        createTweetElement(tweet);
    });

}

loadTweets();

// =========================
// POST TWEET
// =========================

function postTweet() {

    const text = tweetInput.value.trim();

    if (text === "") {
        alert("Please write something before posting.");
        return;
    }

    if (text.length > 280) {
        alert("Tweet exceeds 280 characters.");
        return;
    }

    createTweetElement(text);

    const tweets = getTweets();

    tweets.unshift(text);

    saveTweets(tweets);

    tweetInput.value = "";

    updateCounter();
}

// =========================
// BUTTON CLICK
// =========================

if (tweetBtn) {

    tweetBtn.addEventListener("click", postTweet);

}

// =========================
// ENTER KEY POST
// =========================

if (tweetInput) {

    tweetInput.addEventListener("keypress", (e) => {

        if (e.key === "Enter") {
            postTweet();
        }

    });

}

// =========================
// SIMPLE LIKE FEATURE
// =========================

document.addEventListener("click", function(e) {

    if (e.target.classList.contains("fa-heart")) {

        if (e.target.style.color === "red") {
            e.target.style.color = "";
        } else {
            e.target.style.color = "red";
        }

    }

});

// =========================
// WELCOME MESSAGE
// =========================

window.addEventListener("load", () => {

    console.log("Welcome to X Clone 🚀");

});