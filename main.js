const days = document.getElementById("days");
let currentDate = new Date(2025, 6);

const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");

function renderMonth() {
    days.innerHTML = "";

    const dateTitle = document.getElementById("date");
    const monthName = currentDate.toLocaleString("default", { month: "long" });
    dateTitle.textContent = `${monthName} ${currentDate.getFullYear()}`;

    const lastDayOfMonth = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        0
    );
    const numberOfDays = lastDayOfMonth.getDate();

    let firstDayOfMonth = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        1
    ).getDay();
    if (firstDayOfMonth === 0) firstDayOfMonth = 7;

    for (let i = 0; i < firstDayOfMonth - 1; i++) {
        const emptyDay = document.createElement("li");
        emptyDay.classList.add("empty");
        days.appendChild(emptyDay);
    }

    for (let i = 1; i <= numberOfDays; i++) {
        const day = document.createElement("li");
        day.classList.add("day");
        day.textContent = i;
        days.appendChild(day);
    }
}

function nextMonth() {
    currentDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        1
    );
    renderMonth();
}

function prevMonth() {
    currentDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - 1,
        1
    );
    renderMonth();
}

nextButton.addEventListener("click", nextMonth);
prevButton.addEventListener("click", prevMonth);

renderMonth(); 




