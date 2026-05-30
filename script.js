// Exercise 1 : Setup
console.log("Welcome to the Community Portal");
window.onload = () => {
    alert("Page Loaded Successfully");
};
// Exercise 2 : Variables & Operators
const portalName = "Community Event Portal";
const currentDate = "2026-06-01";
let totalSeats = 100;
console.log(`${portalName} - ${currentDate}`);
totalSeats--;
console.log("Remaining Seats:", totalSeats);
// Exercise 3 : Conditionals, Loops, Error Handling
const events = [
    {
        id: 1,
        name: "Music Fest",
        category: "Music",
        seats: 50
    },
    {
        id: 2,
        name: "Workshop",
        category: "Workshop",
        seats: 0
    },
    {
        id: 3,
        name: "Dance Night",
        category: "Music",
        seats: 25
    }];
events.forEach(event => {
    if (event.seats > 0) {
        console.log(event.name);
    }
});
try {
    let registration = true;
    if (!registration) {
        throw "Registration Failed";
    }
}
catch (error) {
    console.log(error);
}
// Exercise 4 : Functions & Closures
function addEvent(name, category, seats) {
    events.push({id: events.length + 1,name,category,seats});
}
function registerUser(eventId) {
    let event = events.find(e => e.id === eventId);
    if (event && event.seats > 0) {
        event.seats--;
    }
}
function filterEventsByCategory(category) {
    return events.filter(
        event => event.category === category
    );
}
function registrationTracker() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}
const track = registrationTracker();
console.log(track());
console.log(track());
// Exercise 5 : Objects & Prototypes
class Event {
    constructor(name, seats) {
        this.name = name;
        this.seats = seats;
    }
}
Event.prototype.checkAvailability = function () {
    return this.seats > 0;
};
let e1 = new Event("Coding Workshop", 20);
console.log(e1.checkAvailability());
console.log(
    Object.entries(e1)
);
// Exercise 6 : Arrays
events.push({id: 4,name: "Food Festival",category: "Food",seats: 40});
let musicEvents =
    events.filter(
        event => event.category === "Music"
    );
console.log(musicEvents);
let displayCards =events.map(event => `Event : ${event.name}`);
console.log(displayCards);
// Exercise 7 : DOM Manipulation
function loadEvents() {
    let container =
        document.getElementById(
            "eventsContainer"
        );
    container.innerHTML = "";
    events.forEach(event => {
        let card =document.createElement("div");
        card.className ="event-card";
        card.innerHTML = `<h3>${event.name}</h3><p>Category: ${event.category}</p><p>Seats:${event.seats}</p>
        <button onclick="registerAndUpdate(${event.id})">Register</button>`;
        container.appendChild(card);
    });
}
function registerAndUpdate(id) {
    registerUser(id);
    loadEvents();
}
// Exercise 8 : Event Handling
function filterCategory() {
    let category =document.getElementById("categoryFilter").value;
    if (category === "All") {
        loadEvents();
        return;
    }
    let filtered =filterEventsByCategory(category);
    let container =document.getElementById("eventsContainer");
    container.innerHTML = "";
    filtered.forEach(event => {container.innerHTML += `<div class='event-card'><h3>${event.name}</h3></div>`;
    });
}
document.getElementById("searchBox").addEventListener("keydown",function () {
            console.log("Searching...");
        });


// Exercise 9 : Async JS

function fetchEventsPromise() {
    return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve(events);
            }, 2000);
        });
}
fetchEventsPromise().then(data => {
        console.log("Promise Data",data);
    })
    .catch(error => {console.log(error);});
async function fetchEventsAsync() {
    try {
        let data =await fetchEventsPromise();
        console.log("Async Data",data);
    }
    catch (error) {
        console.log(error);
    }
}
fetchEventsAsync();

// Exercise 10 : ES6 Features

function greet(
    name = "Guest"
) {
    console.log(`Hello ${name}`);
}
greet();
const {name,category} = events[0];
console.log(name,category);
let clonedEvents =[ ...events];
console.log(clonedEvents);

// Exercise 11 : Forms

document.getElementById("registerForm").addEventListener("submit",function (event) {
            event.preventDefault();
            let form =event.target;
            let username =form.elements["username"].value;
            let email =form.elements["email"].value;
            if (username === "" ||email === "") {
                document.getElementById("message").innerText ="Fill all fields";
                return;
            }
            document.getElementById("message").innerText ="Registration Successful";
        }
    );

// Exercise 12 : Fetch API


function sendRegistration() {
    let userData = {
        name: "John",
        email: "john@gmail.com"
    };
    fetch("https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",
            headers: {
                "Content-Type":
                    "application/json"
            },
            body: JSON.stringify(
                userData
            )
        }
    )
        .then(response =>response.json())
        .then(data =>console.log(data))
        .catch(error =>console.log(error));
}

// Exercise 13 : Debugging
console.log("Debug Start");
console.log(events);
console.log("Debug Ends");
// Exercise 14 : jQuery
$("#registerBtn")
    .click(function () {
        $(".event-card").fadeOut(500).fadeIn(500);
    });
console.log("Framework Benefit:");
console.log("React/Vue provide reusable components and easier state management.");