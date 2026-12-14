# EventHub

EventHub is an event and hackathon management platform developed progressively through project-based learning alongside Jonas Schmedtmann's Node.js, Express and MongoDB bootcamp.

## Project Objective

Build a complete backend application independently by applying newly learned concepts at each development stage.

## Current Version — V0.3

### Implemented Features

- Native Node.js HTTP server
- Synchronous and asynchronous file handling
- JSON data processing
- Dynamic event statistics and summary generation
- HTTP routing and status codes
- Eight JSON API endpoints
- Dynamic HTML templating
- Server-side rendering
- Individual event detail pages
- URL query parameter parsing
- Event ID validation
- Dynamic free and paid event price formatting
- Reusable custom CommonJS module
- Responsive HTML and CSS templates

## Technologies Used

- JavaScript
- Node.js
- HTML5
- CSS3
- JSON
- Git and GitHub

## Project Structure

```text
EventHub/
├── data/
│   ├── events.json
│   └── summary.txt
├── templates/
│   ├── template-overview.html
│   ├── template-card.html
│   └── template-event.html
├── modules/
│   └── replaceTemplate.js
├── index.js
├── README.md
└── .gitignore
```

The summary.txt file is automatically generated when the application starts.

## Running Locally

Ensure Node.js is installed on your system.

Run the following command from the project directory:

```bash
node index.js
```

Open the application in your browser:

http://127.0.0.1:3000

## Application Routes

| Route         | Description                 |
| ------------- | --------------------------- |
| `/`           | Homepage and event overview |
| `/overview`   | Event overview              |
| `/events`     | All event cards             |
| `/event?id=1` | Individual event details    |

## API Endpoints

All endpoints return JSON responses.

| Method | Endpoint            | Description               |
| ------ | ------------------- | ------------------------- |
| GET    | `/api/events`       | Retrieve all events       |
| GET    | `/api/hackathons`   | Retrieve hackathons       |
| GET    | `/api/workshops`    | Retrieve workshops        |
| GET    | `/api/competitions` | Retrieve competitions     |
| GET    | `/api/seminars`     | Retrieve seminars         |
| GET    | `/api/free-events`  | Retrieve free events      |
| GET    | `/api/paid-events`  | Retrieve paid events      |
| GET    | `/api/stats`        | Retrieve event statistics |

## Error Handling

- 200 — Successful response
- 400 — Invalid or missing event ID
- 404 — Event or route not found

## Development Roadmap

- [x] Node.js fundamentals
- [x] Core modules
- [x] Synchronous and asynchronous file handling
- [x] HTTP server and routing
- [x] Simple JSON API
- [x] Dynamic HTML templating
- [x] Server-side rendering
- [x] URL query parameters
- [x] Input validation
- [x] Custom modules
- [ ] NPM and package management
- [ ] Advanced asynchronous programming
- [ ] Express.js integration
- [ ] REST API and CRUD operations
- [ ] MVC architecture
- [ ] MongoDB and Mongoose
- [ ] Centralized error handling
- [ ] Authentication and authorization
- [ ] Event registrations
- [ ] User reviews
- [ ] Payment integration
- [ ] Email notifications
- [ ] File uploading
- [ ] Production deployment

## Version History

| Version | Development Milestone                                           |
| ------- | --------------------------------------------------------------- |
| V0.1    | Node.js fundamentals, file handling, routing and JSON APIs      |
| V0.2    | Dynamic HTML templating and individual event pages              |
| V0.3    | Custom modules, input validation and improved code organization |

## Learning Approach

The backend is developed independently by implementing concepts learned throughout the course. AI assistance is used for frontend templates, conceptual explanations, debugging and code reviews.

The project will gradually evolve into a complete backend-powered event management platform.

## Project Status

Currently under active development.
