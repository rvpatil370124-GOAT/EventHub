"use strict";

// - Import the fs module.
const fs = require("fs");
const path = require("path");
const http = require("http");

// - Read events.json Asynchronously.
fs.readFile(
  path.join(__dirname, "data", "events.json"),
  "utf-8",
  (err, eventData) => {
    if (err) {
      console.log("Could not read events:", err);
      return;
    }

    let obj;
    try {
      obj = JSON.parse(eventData);
    } catch (parseErr) {
      console.error("Could not parse events.json:", parseErr);
      return;
    }

    // - Calculate the total number of events.
    console.log("\nTotal Events : " + obj.length);

    // - Calculate the total available seats.
    const totalAvailableSeats = obj.reduce(
      (sum, event) => sum + event.availableSeats,
      0,
    );
    console.log("Total Available Seats : " + totalAvailableSeats);

    // - Find all free events.
    let freeEventCount = 0;
    let paidEventCount = 0;
    let HackathonCount = 0;
    let WorkshopCount = 0;
    let CompetitionCount = 0;
    let SeminarsCount = 0;

    console.log("\nFree Events Lists : ");
    for (let i = 0; i < obj.length; i++) {
      if (obj[i].price === 0) {
        freeEventCount++;
        console.log(obj[i].name);
      } else if (obj[i].price > 0) {
        paidEventCount++;
      }
    }

    for (let i = 0; i < obj.length; i++) {
      if (obj[i].category === "Hackathon") {
        HackathonCount++;
      } else if (obj[i].category === "Workshop") {
        WorkshopCount++;
      } else if (obj[i].category === "Competition") {
        CompetitionCount++;
      } else if (obj[i].category === "Seminars") {
        SeminarsCount++;
      }
    }

    const summaryData = `========== EVENTHUB SUMMARY ==========

Total Events: ${obj.length}
Free Events: ${freeEventCount}
Paid Events: ${paidEventCount}
Total Available Seats: ${totalAvailableSeats}

Category-wise Summary:
Hackathons: ${HackathonCount}
Workshops: ${WorkshopCount}
Competitions: ${CompetitionCount}
Seminars: ${SeminarsCount}

======================================`;

    fs.writeFile(
      path.join(__dirname, "data", "summary.txt"),
      summaryData,
      "utf-8",
      (writeErr) => {
        if (writeErr) {
          console.error("Could not write summary:", writeErr);
          return;
        }
        console.log("File Written Successfully.");
      },
    );
  },
);

const server = http.createServer((req, res) => {
  const pathName = req.url;
  console.log(pathName);

  if (pathName === "/") {
    res.end("Welcome to EventHub");
  } else if (pathName === "/about") {
    res.end("About EventHub");
  } else if (pathName === "/events") {
    res.end("All event names");
  } else if (pathName === "/hackathons") {
    res.end("Only hackathon names");
  } else if (pathName === "/workshops") {
    res.end("Only workshop names");
  } else if (pathName === "/free-events") {
    res.end("Only free events");
  } else if (pathName === "/paid-events") {
    res.end("Only paid events");
  } else if (pathName === "/contact") {
    res.end("Contact information");
  } else {
    res.writeHead(404, {
      "Content-Type": "text/html",
    });
    res.end("<h1>Page not found!</h1>");
  }
});

server.listen(3000, "127.0.0.1", () => {
  console.log("Listening to the port 3000 ...");
});
