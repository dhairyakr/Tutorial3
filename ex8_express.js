/**
 * Ex No: 8 - Express.js Web Server
 * Date  : 22-04-2025
 * Aim   : Demonstrate how to handle various APIs using Express.js along with
 *         Node.js modules like fs, path, and HTTP methods (GET, POST, PUT, DELETE).
 *
 * Modules / features used:
 *   • express — routing, middleware, request/response handling
 *   • fs      — read/write a JSON data file on disk
 *   • path    — construct and inspect file paths safely
 *   • HTTP methods — GET, POST, PUT, DELETE
 */

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 4000;
const DATA_FILE = path.join(__dirname, "products.json");

// ─── Initialize data file if it doesn't exist ────────────────────────────────
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2), "utf8");
  console.log("Created products.json");
}

// ─── Utility functions (fs module usage) ──────────────────────────────────────

/** Read the JSON data file and return parsed array */
function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

/** Write data array back to the JSON file */
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}

// ─── Middleware ───────────────────────────────────────────────────────────────

// Parse incoming JSON bodies
app.use(express.json());

// Simple request logger middleware
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.path}`);
  next();
});

// ─── Routes ──────────────────────────────────────────────────────────────────

// ── GET / — Welcome page with list of all available routes ──
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Express.js API Server (Ex No: 8)",
    availableRoutes: [
      "GET    /               — this welcome page",
      "GET    /products       — list all products",
      "GET    /products/:id   — get one product by id (route param)",
      "POST   /products       — create a new product (send JSON body)",
      "PUT    /products/:id   — update a product",
      "DELETE /products/:id   — delete a product",
      "GET    /file-info      — file system & path module demo",
      "GET    /search?name=x  — search products by name (query string)",
    ],
  });
});

// ── GET /products — List all products (fs.readFileSync) ──
app.get("/products", (req, res) => {
  const products = readData();
  res.json({ count: products.length, products });
});

// ── GET /products/:id — Get one product by id (Express route params) ──
app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = readData().find((p) => p.id === id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// ── POST /products — Create a product (HTTP POST + fs.writeFileSync) ──
app.post("/products", (req, res) => {
  const { name, price, category } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({ error: "name and price are required" });
  }
  const products = readData();
  const newProduct = {
    id: Date.now(),
    name,
    price: parseFloat(price),
    category: category || "general",
    createdAt: new Date().toISOString(),
  };
  products.push(newProduct);
  writeData(products);
  res.status(201).json({ message: "Product created", product: newProduct });
});

// ── PUT /products/:id — Update a product (HTTP PUT) ──
app.put("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const products = readData();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return res.status(404).json({ error: "Product not found" });

  products[index] = { ...products[index], ...req.body, id };
  writeData(products);
  res.json({ message: "Product updated", product: products[index] });
});

// ── DELETE /products/:id — Delete a product (HTTP DELETE) ──
app.delete("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const products = readData();
  const filtered = products.filter((p) => p.id !== id);
  if (filtered.length === products.length) {
    return res.status(404).json({ error: "Product not found" });
  }
  writeData(filtered);
  res.json({ message: "Product deleted" });
});

// ── GET /file-info — Demonstrates path & fs module usage ──
app.get("/file-info", (req, res) => {
  const stats = fs.statSync(DATA_FILE);
  res.json({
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
});

// ── GET /search?name=<term> — Search products (Express query string) ──
app.get("/search", (req, res) => {
  const { name } = req.query;
  if (!name) return res.status(400).json({ error: "Query param 'name' required" });
  const results = readData().filter((p) =>
    p.name.toLowerCase().includes(name.toLowerCase())
  );
  res.json({ query: name, count: results.length, results });
});

// ─── 404 handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ─── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  Ex No: 8 — Express.js API Server`);
  console.log(`  Running at http://localhost:${PORT}\n`);
});
