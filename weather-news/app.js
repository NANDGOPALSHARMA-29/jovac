const weatherDiv = document.getElementById("weather");
const cityInput = document.getElementById("city-input");
const getWeatherBtn = document.getElementById("get-weather");
const tempPara = document.getElementById("temp");

const newsDiv = document.getElementById("news");
const newsContainer = document.getElementById("news-container");



const API_KEY = "ca16881b4d68226fcd2f7b712a0bfa84";
const NEWS_API = "432df6223dd52b9701402631066655b0";

getWeatherBtn.addEventListener('click',async ()=>{
    const city = cityInput.value.trim();
    try{
        const data = await fetchWeather(city);
        displayWeather(data);
        const news_data = await fetchNews(city);
        displayNews(news_data);
    }catch(error){
        showError();
    }

});

async function fetchWeather(city){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&APPID=${API_KEY}`;
    const response = await fetch(url);
    if(!response.ok){
        throw new Error("City Not Found");
    }
    const data = await response.json();
    return data;
}

function displayWeather(data){
    const {main} = data;
    tempPara.textContent = `Temperature : ${main.temp}`;
}

async function fetchNews(city){
    const news_url =`https://gnews.io/api/v4/search?q=${city}&lang=en&max=5&apikey=${NEWS_API}`;

    const response = await fetch(news_url);
    if(!response.ok){
        throw new Error("News Not Found");
    }
    const data = await response.json();
    return data.articles;
}


function displayNews(articles){
    newsContainer.innerHTML = "";
    articles.forEach((article)=>{
        const div = document.createElement("div");
        div.innerHTML = `<a href="${article.url}">${article.title}</a>`;
        newsContainer.appendChild(div);
    });
}

function showError(){

}



