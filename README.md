# Tasks CRUD API

A RESTful API built with pure Node.js (no frameworks) for managing tasks, developed as a challenge from [Rocketseat's Node.js course](https://www.rocketseat.com.br/).

## About the Challenge

The goal was to build a task management API from scratch using only Node.js native modules — no Express, no Fastify. The challenge covers CRUD operations, file-based persistence, query string filtering, and CSV bulk import via a standalone script.

## Tech Stack

- **Node.js** — HTTP server using the native `node:http` module
- **ESModules** — `"type": "module"` throughout
- **csv-parse** — async iterator-based CSV parsing for bulk import
- **JSON file** — `db.json` used as a lightweight persistent storage

## Project Structure

```
src/
├── server.js                   # HTTP server entry point
├── routes.js                   # Route definitions and handlers
├── database.js                 # File-based JSON persistence layer
├── middlewares/
│   └── json.js                 # Parses JSON request body
└── utils/
    ├── build-route-paths.js    # Regex builder for route matching with params/query
    └── extract-query-params.js # Parses query string into an object
import-csv.js                   # Script to bulk-import tasks from a CSV file
tasks.csv                       # Sample CSV file
```

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/tasks` | Create a new task |
| `GET` | `/tasks` | List all tasks (supports `?search=` filter) |
| `PUT` | `/tasks/:id` | Update `title` and/or `description` of a task |
| `DELETE` | `/tasks/:id` | Remove a task |
| `PATCH` | `/tasks/:id/complete` | Toggle task completion status |

### Task schema

```json
{
  "id": "uuid",
  "title": "string",
  "description": "string",
  "completed_at": "ISO date | null",
  "created_at": "ISO date",
  "updated_at": "ISO date"
}
```

## How to Run

**Requirements:** Node.js 18+

```bash
# Install dependencies
npm install

# Start the development server (with --watch for auto-reload)
npm run dev
```

The server starts on `http://localhost:3333`.

## CSV Import

To bulk-insert tasks from a CSV file, run the import script while the server is running:

```bash
node import-csv.js
```

The expected CSV format:

```csv
title,description
Task 01,Description of Task 01
Task 02,Description of Task 02
```
