"use strict";

const fs = require("fs");
const path = require("path");
const http = require("http");
const url = require("url");

const slugify = require("slugify");

const replaceTemplate = require("./modules/replaceTemplate");

const PORT = 3000;
const HOST = "127.0.0.1";

const eventsFilePath = path.join(__dirname, "data", "events.json");
const summaryFilePath = path.join(__dirname, "data", "summary.txt");

const overviewTemplateFilePath = path.join(
  __dirname,
  "templates",
  "template-overview.html",
);

const cardTemplateFilePath = path.join(
  __dirname,
  "templates",
  "template-card.html",
);

const eventTemplateFilePath = path.join(
  __dirname,
  "templates",
  "template-event.html",
);

const eventData = fs.readFileSync(eventsFilePath, "utf-8");

// Reading templates files
const templateOverview = fs.readFileSync(overviewTemplateFilePath, "utf-8");
const templateCard = fs.readFileSync(cardTemplateFilePath, "utf-8");
const templateEvent = fs.readFileSync(eventTemplateFilePath, "utf-8");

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
  totalEvents,
  freeEvents,
  paidEvents,
  totalAvailableSeats,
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

const slugs = events.map((el) =>
  slugify(el.name, {
    lower: true,
  }),
);
console.log(slugs);

const server = http.createServer((req, res) => {
  const { query, pathname } = url.parse(req.url, true);

  if (pathname === "/" || pathname === "/overview" || pathname === "/events") {
    res.writeHead(200, {
      "Content-type": "text/html; charset=utf-8",
    });
    const cardsHtml = events
      .map((el) => replaceTemplate(templateCard, el))
      .join("");
    const output = templateOverview.replace("{%EVENT_CARDS%}", cardsHtml);
    res.end(output);

    // event pages
  } else if (pathname === "/event") {
    const id = Number(query.id);

    if (
      typeof query.id !== "string" ||
      query.id.trim() === "" ||
      !Number.isSafeInteger(id) ||
      id < 0
    ) {
      res.writeHead(400, {
        "Content-type": "text/html; charset=utf-8",
      });
      res.end("<h1>Invalid Event ID</h1>");
      return;
    }

    // Find the event by its unique ID
    const event = events.find((e) => e.id === id);

    if (!event) {
      res.writeHead(404, {
        "Content-type": "text/html; charset=utf-8",
      });
      res.end("<h1>Page not found</h1>");
      return;
    }

    res.writeHead(200, {
      "Content-type": "text/html; charset=utf-8",
    });
    const output = replaceTemplate(templateEvent, event);
    res.end(output);
  } else if (pathname === "/api/events") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    res.end(eventData);
  } else if (pathname === "/api/hackathons") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const hackathonData = events.filter((e) => e.category === "Hackathon");
    //Converts JavaScript array into JSON text, which HTTP can send
    res.end(JSON.stringify(hackathonData));
  } else if (pathname === "/api/workshops") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const workshopData = events.filter((e) => e.category === "Workshop");
    res.end(JSON.stringify(workshopData));
  } else if (pathname === "/api/competitions") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const competitionData = events.filter((e) => e.category === "Competition");
    res.end(JSON.stringify(competitionData));
  } else if (pathname === "/api/seminars") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const seminarData = events.filter((e) => e.category === "Seminars");
    res.end(JSON.stringify(seminarData));
  } else if (pathname === "/api/free-events") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const freeEventsList = events.filter((e) => e.price === 0);
    res.end(JSON.stringify(freeEventsList));
  } else if (pathname === "/api/paid-events") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    const paidEventsList = events.filter((e) => e.price > 0);
    res.end(JSON.stringify(paidEventsList));
  } else if (pathname === "/api/stats") {
    res.writeHead(200, {
      "Content-type": "application/json",
    });
    res.end(JSON.stringify(stats));
  } else {
    res.writeHead(404, {
      "Content-type": "text/html; charset=utf-8",
    });
    res.end("<h1>Page not found</h1>");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
