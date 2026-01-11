const eventList = document.getElementById("eventList");
const addEventBtn = document.getElementById("addEventBtn");
const warning = document.getElementById("warning");
const searchInput = document.getElementById("searchInput");

document.getElementById("year").textContent = new Date().getFullYear();

let events = [
    {
        name: "Tech Conference",
        date: "2026-02-10",
        description: "Annual technology conference"
    },
    {
        name: "Music Festival",
        date: "2025-01-01",
        description: "Live music and fun"
    }
];

// Display Events
function displayEvents(filteredEvents = events) {
    eventList.innerHTML = "";

    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));

    filteredEvents.forEach((event, index) => {
        const card = document.createElement("div");
        card.classList.add("event-card");

        const today = new Date().toISOString().split("T")[0];
        if (event.date < today) {
            card.classList.add("past");
        }

        card.innerHTML = `
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.description}</p>
            <button onclick="deleteEvent(${index})">Delete</button>
        `;

        eventList.appendChild(card);
    });
}

// Add Event
addEventBtn.addEventListener("click", () => {
    const name = document.getElementById("eventName").value;
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value;

    if (!name || !date || !description) {
        warning.textContent = "All fields are required!";
        return;
    }

    warning.textContent = "";

    events.push({ name, date, description });

    document.getElementById("eventName").value = "";
    document.getElementById("eventDate").value = "";
    document.getElementById("eventDescription").value = "";

    displayEvents();
});

// Delete Event
function deleteEvent(index) {
    events.splice(index, 1);
    displayEvents();
}

// Search Events
searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = events.filter(event =>
        event.name.toLowerCase().includes(value) ||
        event.date.includes(value)
    );
    displayEvents(filtered);
});

displayEvents();  