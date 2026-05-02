/**
 * Ex No: 8 (Part 1) - Node.js Web Server using Built-in APIs Only
 * Demonstrates: http, fs, path, url modules — no Express
 */

const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data.json");

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]), "utf8");
}

function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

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

const server = http.createServer(async (req, res) => {
  // Parse URL using the built-in URL module
  const baseURL = `http://${req.headers.host}`;
  const parsedURL = new URL(req.url, baseURL);
  const pathname = parsedURL.pathname;
  const method = req.method;

  console.log(`[${method}] ${pathname}`);

  // Route: GET /
  if (method === "GET" && pathname === "/") {
    sendJSON(res, 200, {
      message: "Welcome to Node.js Built-in API Server",
      routes: [
        "GET  /",
        "GET  /users",
        "GET  /users?id=1",
        "POST /users",
        "GET  /file-info",
      ],
    });

  // Route: GET /users  or  GET /users?id=<n>
  } else if (method === "GET" && pathname === "/users") {
    const id = parsedURL.searchParams.get("id");
    const users = readData();

    if (id) {
      const user = users.find((u) => u.id === parseInt(id));
      user
        ? sendJSON(res, 200, user)
        : sendJSON(res, 404, { error: "User not found" });
    } else {
      sendJSON(res, 200, users);
    }

  // Route: POST /users
  } else if (method === "POST" && pathname === "/users") {
    try {
      const body = await parseBody(req);
      if (!body.name || !body.email) {
        return sendJSON(res, 400, { error: "name and email are required" });
      }
      const users = readData();
      const newUser = { id: Date.now(), name: body.name, email: body.email };
      users.push(newUser);
      writeData(users);
      sendJSON(res, 201, { message: "User created", user: newUser });
    } catch {
      sendJSON(res, 400, { error: "Invalid request body" });
    }

  // Route: GET /file-info  — demonstrates path & fs usage
  } else if (method === "GET" && pathname === "/file-info") {
    const filePath = DATA_FILE;
    const stats = fs.statSync(filePath);
    sendJSON(res, 200, {
      file: path.basename(filePath),
      directory: path.dirname(filePath),
      extension: path.extname(filePath),
      sizeBytes: stats.size,
      lastModified: stats.mtime,
    });

  } else {
    sendJSON(res, 404, { error: "Route not found" });
  }
});

server.listen(PORT, () => {
  console.log(`Node.js built-in server running at http://localhost:${PORT}`);
});
