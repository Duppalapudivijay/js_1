
function updateClock() {
    let now = new Date();

    // Time
    let hrs = now.getHours().toString().padStart(2, "0");
    let mins = now.getMinutes().toString().padStart(2, "0");
    let secs = now.getSeconds().toString().padStart(2, "0");

    document.getElementById("hours").textContent = hrs;
    document.getElementById("minutes").textContent = mins;
    document.getElementById("seconds").textContent = secs;

    // Date (Day - Month - Year)
    let day = now.getDate().toString().padStart(2, "0");

    // Month names
    const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL",
                    "AUG","SEP","OCT","NOV","DEC"];

    let month = months[now.getMonth()];
    let year = now.getFullYear();

    // Change the date (Example: 14-NOV-2025)
    document.getElementById("currentDate").innerHTML = `<b>${day}-${month}-${year}</b>`;
}

// Update every 1 second
setInterval(updateClock, 1000);

// Load immediately
updateClock();
