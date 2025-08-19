
// File: assets/js/app.js

// Google Apps Script Web App API URL
const API_URL = "https://script.google.com/macros/s/AKfycbxrKEgTVusr5tKqjkO006HODUmJxgFnOpysoZIyAYkWbuD2bGuWPnqiQaBlB-QLNE48/exec";

async function loadNews() {
    try {
        const response = await fetch(API_URL);
        const newsData = await response.json();

        const nationalContainer = document.getElementById("national-news");
        const internationalContainer = document.getElementById("international-news");
        const sportsContainer = document.getElementById("sports-news");
        const popularContainer = document.querySelector(".popular-news");

        newsData.forEach(news => {
            const card = createNewsCard(news);

            if (news.category === "জাতীয়" && nationalContainer) {
                nationalContainer.appendChild(card);
            } else if (news.category === "আন্তর্জাতিক" && internationalContainer) {
                internationalContainer.appendChild(card);
            } else if (news.category === "খেলা" && sportsContainer) {
                sportsContainer.appendChild(card);
            }

            if (popularContainer && popularContainer.querySelectorAll(".popular-item").length < 5) {
                const popularItem = document.createElement("div");
                popularItem.classList.add("popular-item");
                popularItem.innerHTML = `
                    <div class="popular-img">
                        <img src="${news.image}" alt="${news.title}">
                    </div>
                    <div class="popular-content">
                        <h4 class="popular-title">${news.title}</h4>
                        <p class="popular-date">${news.date}</p>
                    </div>
                `;
                popularItem.addEventListener("click", () => {
                    openNewsDetail(news.id);
                });
                popularContainer.appendChild(popularItem);
            }
        });
    } catch (error) {
        console.error("Error loading news:", error);
    }
}

function createNewsCard(news) {
    const card = document.createElement("div");
    card.classList.add("news-card");
    card.innerHTML = `
        <div class="news-img">
            <img src="${news.image}" alt="${news.title}">
        </div>
        <div class="news-content">
            <span class="news-category">${news.category}</span>
            <h3 class="news-title">${news.title}</h3>
            <p class="news-excerpt">${news.content}</p>
            <div class="news-meta">
                <span>${news.date}</span>
                <span>আরও পড়ুন</span>
            </div>
        </div>
    `;
    card.addEventListener("click", () => {
        openNewsDetail(news.id);
    });
    return card;
}

function openNewsDetail(id) {
    window.location.href = `news.html?id=${id}`;
}

async function loadNewsDetail() {
    try {
        const params = new URLSearchParams(window.location.search);
        const newsId = params.get("id");

        if (!newsId) return;

        const response = await fetch(API_URL);
        const newsData = await response.json();
        const news = newsData.find(item => item.id == newsId);

        if (news) {
            document.getElementById("news-title").textContent = news.title;
            document.getElementById("news-category").textContent = news.category;
            document.getElementById("news-date").textContent = news.date;
            document.getElementById("news-image").src = news.image;
            document.getElementById("news-content").textContent = news.content;
        }
    } catch (error) {
        console.error("Error loading news detail:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("national-news")) {
        loadNews();
    }
    if (document.getElementById("news-title")) {
        loadNewsDetail();
    }
});
