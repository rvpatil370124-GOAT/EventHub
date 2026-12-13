"use strict";

const fs = require("fs");
const path = require("path");
const http = require("http");

const PORT = 3000;
const HOST = "127.0.0.1";

const eventsFilePath = path.join(__dirname, "data", "events.json");
const summaryFilePath = path.join(__dirname, "data", "summary.txt");

const eventData = fs.readFileSync(eventsFilePath, "utf-8");

// Convert JSON into JavaScript objects
const events = JSON.parse(eventData);

// Calculate the total number of events
const totalEvents = events.length;
console.log("Total no. of events:", totalEvents);

// Calculate the total available seats
const totalAvailableSeats = events.reduce(
  (total, event) => total + event.availableSeats,
  0,
);
console.log("Total Available Seats:", totalAvailableSeats);

// Find free and paid events
let freeEvents = 0;
let paidEvents = 0;

for (const event of events) {
  if (event.price === 0) {
    freeEvents++;
  } else if (event.price > 0) {
    paidEvents++;
  }
}

let hackathonsCount = 0;
let workshopsCount = 0;
let competitionsCount = 0;
let seminarsCount = 0;

// Count events by category
for (const event of events) {
  if (event.category === "Hackathon") {
    hackathonsCount++;
  } else if (event.category === "Workshop") {
    workshopsCount++;
  } else if (event.category === "Competition") {
    competitionsCount++;
  } else if (event.category === "Seminars") {
    seminarsCount++;
  }
}

const summary = `========== EVENTHUB SUMMARY ==========

Total Events: ${totalEvents}
Free Events: ${freeEvents}
Paid Events: ${paidEvents}
Total Available Seats: ${totalAvailableSeats}

Category-wise Summary:
Hackathons: ${hackathonsCount}
Workshops: ${workshopsCount}
Competitions: ${competitionsCount}
Seminars: ${seminarsCount}

======================================`;

const stats = {
  "Total Events": totalEvents,
  "Free Events": freeEvents,
  "Paid Events": paidEvents,
  "Total Available Seats": totalAvailableSeats,
  hackathons: hackathonsCount,
  workshops: workshopsCount,
  competitions: competitionsCount,
  seminars: seminarsCount,
};

fs.writeFile(summaryFilePath, summary, "utf-8", (error) => {
  if (error) {
    console.error("Error:", error);
  }
});

const server = http.createServer((req, res) => {
  const pathName = req.url;

  if (pathName === "/") {
    res.end("Welcome to EventHub");
  } else if (pathName === "/about") {
    res.end("About EventHub");
  } else if (pathName === "/api/events") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    res.end(eventData);
  } else if (pathName === "/api/hackathons") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const hackathonData = events.filter((e) => e.category === "Hackathon");
    //Converts JavaScript array into JSON text, which HTTP can send
    res.end(JSON.stringify(hackathonData));
  } else if (pathName === "/api/workshops") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const workshopData = events.filter((e) => e.category === "Workshop");
    res.end(JSON.stringify(workshopData));
  } else if (pathName === "/api/competitions") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const competitionData = events.filter((e) => e.category === "Competition");
    res.end(JSON.stringify(competitionData));
  } else if (pathName === "/api/seminars") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const seminarData = events.filter((e) => e.category === "Seminars");
    res.end(JSON.stringify(seminarData));
  } else if (pathName === "/api/free-events") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const freeEventsList = events.filter((e) => e.price === 0);
    res.end(JSON.stringify(freeEventsList));
  } else if (pathName === "/api/paid-events") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const paidEventsList = events.filter((e) => e.price > 0);
    res.end(JSON.stringify(paidEventsList));
  } else if (pathName === "/api/stats") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    res.end(JSON.stringify(stats));
  } else {
    res.writeHead(404, {
      "Content-type": "text/html",
    });
    res.end("<h1>Page not found</h1>");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
