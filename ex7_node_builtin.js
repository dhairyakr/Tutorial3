/**
 * Ex No: 7 - Node.js Web Server using Built-in APIs Only
 * Date  : 12-04-2025
 * Aim   : Demonstrate how to handle HTTP, File System (fs), Path, and URL
 *         modules in Node.js without Express.js to manage web requests.
 *
 * Built-in modules used:
 *   • http  — create the server and handle requests/responses
 *   • fs    — read/write a JSON data file on disk
 *   • path  — construct and inspect file paths safely
 *   • url   — parse incoming request URLs and query strings
 */

const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data.json");

// ─── Helper: Initialize data file if it doesn't exist ─────────────────────────
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), "utf8");
  console.log("Created data.json");
}

// ─── Utility functions ────────────────────────────────────────────────────────

/** Read the JSON data file and return parsed array */
function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

/** Write data array back to the JSON file */
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

/** Send a JSON response with the given status code */
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data, null, 2));
}

/** Parse the request body as JSON (returns a Promise) */
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });
}

// ─── Create HTTP Server ───────────────────────────────────────────────────────

const server = http.createServer(async (req, res) => {
  // ── URL module: parse the incoming request URL ──
  const baseURL = `http://${req.headers.host}`;
  const parsedURL = new URL(req.url, baseURL);
  const pathname = parsedURL.pathname;
  const method = req.method;

  console.log(`[${method}] ${pathname}`);

  // ────────────────────────────────────────────────────────────────────────────
  // Route: GET /
  // Purpose: Welcome message + list of available routes
  // ────────────────────────────────────────────────────────────────────────────
  if (method === "GET" && pathname === "/") {
    sendJSON(res, 200, {
      message: "Welcome to Node.js Built-in API Server (Ex No: 7)",
      availableRoutes: [
        "GET  /           — this welcome page",
        "GET  /users      — list all users",
        "GET  /users?id=1 — get a single user by id (URL query string)",
        "POST /users      — create a new user (send JSON body)",
        "GET  /file-info  — file system & path module demo",
      ],
    });

  // ────────────────────────────────────────────────────────────────────────────
  // Route: GET /users  or  GET /users?id=<n>
  // Demonstrates: URL query-string parsing (url module) + fs read
  // ────────────────────────────────────────────────────────────────────────────
  } else if (method === "GET" && pathname === "/users") {
    const id = parsedURL.searchParams.get("id"); // URL module demo
    const users = readData(); // fs module demo

    if (id) {
      const user = users.find((u) => u.id === parseInt(id));
      user
        ? sendJSON(res, 200, user)
        : sendJSON(res, 404, { error: "User not found" });
    } else {
      sendJSON(res, 200, { count: users.length, users });
    }

  // ────────────────────────────────────────────────────────────────────────────
  // Route: POST /users
  // Demonstrates: reading request body via http module + fs write
  // ────────────────────────────────────────────────────────────────────────────
  } else if (method === "POST" && pathname === "/users") {
    try {
      const body = await parseBody(req);
      if (!body.name || !body.email) {
        return sendJSON(res, 400, { error: "name and email are required" });
      }
      const users = readData();
      const newUser = {
        id: Date.now(),
        name: body.name,
        email: body.email,
        createdAt: new Date().toISOString(),
      };
      users.push(newUser);
      writeData(users); // fs module demo
      sendJSON(res, 201, { message: "User created", user: newUser });
    } catch {
      sendJSON(res, 400, { error: "Invalid request body" });
    }

  // ────────────────────────────────────────────────────────────────────────────
  // Route: GET /file-info
  // Demonstrates: path module (basename, dirname, extname, resolve)
  //               fs module   (statSync for size, modified date, etc.)
  // ────────────────────────────────────────────────────────────────────────────
  } else if (method === "GET" && pathname === "/file-info") {
    const stats = fs.statSync(DATA_FILE);
    sendJSON(res, 200, {
      "path.basename": path.basename(DATA_FILE),
      "path.dirname": path.dirname(DATA_FILE),
      "path.extname": path.extname(DATA_FILE),
      "path.resolve": path.resolve(DATA_FILE),
      "fs.statSync": {
        sizeBytes: stats.size,
        lastModified: stats.mtime,
        isFile: stats.isFile(),
        isDirectory: stats.isDirectory(),
      },
    });

  // ────────────────────────────────────────────────────────────────────────────
  // 404 — catch-all for unknown routes
  // ────────────────────────────────────────────────────────────────────────────
  } else {
    sendJSON(res, 404, { error: "Route not found" });
  }
});

// ─── Start Server ─────────────────────────────────────────────────────────────
server.listen(PORT, () => {
  console.log(`\n  Ex No: 7 — Node.js Built-in API Server`);
  console.log(`  Running at http://localhost:${PORT}\n`);
});
