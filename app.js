let time = document.getElementById("time");
let timeFormat = document.getElementById("time-format");
let dayName = document.getElementById("day-name");
let todayDate = document.getElementById("today-date");

let format12Btn = document.getElementById("format-12h");
let format24Btn = document.getElementById("format-24h");

let Format = 12; 


format12Btn.addEventListener("click", () => {
    Format = 12;
    format12Btn.style.background = "green";
    format12Btn.style.color = "white";

    format24Btn.style.background = "#2c3e50";
    format24Btn.style.color = "white";
});

format24Btn.addEventListener("click", () => {
    Format = 24;
    format24Btn.style.background = "green";
    format24Btn.style.color = "white";

    format12Btn.style.background = "#3498db";
    format12Btn.style.color = "white";
});

document.addEventListener("DOMContentLoaded", () => {
    showTime();
    setInterval(showTime, 1000);
});

function showTime() {
    let date = new Date();

    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    let today = date.getDate();
    let day = date.getDay();
    let month = date.getMonth();
    let year = date.getFullYear();

    const monthList = ["January", "February", "March", "April", "May", "June",
                       "July", "August", "September", "October", "November", "December"];

    const dayList = ["Sunday", "Monday", "Tuesday", "Wednesday",
                     "Thursday", "Friday", "Saturday"];

    let Day = dayList[day];
    let Month = monthList[month];

    if (Format === 12) {
        let prepend = (hours >= 12) ? "PM" : "AM";
        hours = (hours % 12) || 12; 

        hours = (hours < 10) ? `0${hours}` : hours;
        minutes = (minutes < 10) ? `0${minutes}` : minutes;
        seconds = (seconds < 10) ? `0${seconds}` : seconds;

        time.innerText = `${hours} : ${minutes} : ${seconds}`;
        timeFormat.innerText = prepend;

    } else if (Format === 24) {
        hours = (hours < 10) ? `0${hours}` : hours;
        minutes = (minutes < 10) ? `0${minutes}` : minutes;
        seconds = (seconds < 10) ? `0${seconds}` : seconds;

        time.innerText = `${hours} : ${minutes} : ${seconds}`;
        timeFormat.innerText = "";
    }

    dayName.innerText = Day;
    todayDate.innerText = `${today} ${Month} ${year}`;
}