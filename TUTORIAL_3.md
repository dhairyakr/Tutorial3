# 📚 Tutorial 3: Web Servers in Node.js - Complete Guide

## Table of Contents
1. [Introduction](#introduction)
2. [Experiment 7: Node.js Built-in APIs](#experiment-7-nodejs-built-in-apis)
3. [Experiment 8: Express.js Framework](#experiment-8-expressjs-framework)
4. [Side-by-Side Comparison](#side-by-side-comparison)
5. [Quick Start Guide](#quick-start-guide)
6. [Complete Command Reference](#complete-command-reference)

---

## Introduction

This tutorial covers **two experiments** that teach you how to build web servers using Node.js:

| Aspect | Experiment 7 | Experiment 8 |
|--------|--------------|--------------|
| **Approach** | Built-in modules only | Express.js framework |
| **Port** | 3000 | 4000 |
| **Data Type** | Users | Products |
| **File** | ex7_node_builtin.js | ex8_express.js |
| **Purpose** | Learn fundamentals | Learn frameworks |

### **Why Learn Both?**
- **Experiment 7** teaches you HOW web servers work under the hood
- **Experiment 8** teaches you how to build them FASTER with frameworks

---

## Experiment 7: Node.js Built-in APIs

### **What is Experiment 7?**

A Node.js web server built using **only Node.js built-in modules** — no external frameworks. This demonstrates the core concepts of web development.

**File:** `ex7_node_builtin.js`
**Port:** 3000
**Purpose:** Manage USERS (name, email, id)
**Data Storage:** `data.json`

### **Built-in Modules Used**

| Module | Purpose | Used For |
|--------|---------|----------|
| **http** | Create web server | Listening and handling requests |
| **fs** | File system operations | Reading/writing data.json |
| **path** | Path manipulation | Safe file path handling |
| **url** | URL parsing | Extracting query parameters |
| **JSON** | Data format | Storing and retrieving data |

### **How It Works**

```
┌─────────────┐
│   Client    │
│  (Your PC)  │
└──────┬──────┘
       │ HTTP Request
       ▼
┌──────────────────────────────┐
│   Node.js Server (Port 3000) │
│  ┌──────────────────────────┐│
│  │ 1. Parse URL & Method   ││
│  │ 2. Read/Write data.json ││
│  │ 3. Process request      ││
│  │ 4. Send JSON response   ││
│  └──────────────────────────┘│
└──────┬───────────────────────┘
       │ HTTP Response (JSON)
       ▼
┌─────────────┐
│   Client    │
│ (receives   │
│  data)      │
└─────────────┘
```

### **Routes Available**

#### **1. GET / (Welcome)**
```bash
curl http://localhost:3000
```

**Response:**
```json
{
  "message": "Welcome to Node.js Built-in API Server (Ex No: 7)",
  "availableRoutes": [
    "GET  /           — this welcome page",
    "GET  /users      — list all users",
    "GET  /users?id=1 — get a single user by id",
    "POST /users      — create a new user",
    "GET  /file-info  — file system & path module demo"
  ]
}
```

#### **2. GET /users (List All Users)**
```bash
curl http://localhost:3000/users
```

**Response:**
```json
{
  "count": 2,
  "users": [
    {
      "id": 1234567890,
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "createdAt": "2025-04-12T10:30:00.000Z"
    },
    {
      "id": 1234567891,
      "name": "Bob Smith",
      "email": "bob@example.com",
      "createdAt": "2025-04-12T10:35:00.000Z"
    }
  ]
}
```

#### **3. GET /users?id=<id> (Get Specific User)**
```bash
curl "http://localhost:3000/users?id=1234567890"
```

**Response:**
```json
{
  "id": 1234567890,
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "createdAt": "2025-04-12T10:30:00.000Z"
}
```

#### **4. POST /users (Create New User)**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Charlie Brown","email":"charlie@example.com"}'
```

**Response:**
```json
{
  "message": "User created",
  "user": {
    "id": 1713001000000,
    "name": "Charlie Brown",
    "email": "charlie@example.com",
    "createdAt": "2025-04-14T08:43:20.000Z"
  }
}
```

#### **5. GET /file-info (File Info Demo)**
```bash
curl http://localhost:3000/file-info
```

**Response:**
```json
{
  "path.basename": "data.json",
  "path.dirname": "/Users/dhairya/Downloads/project 2",
  "path.extname": ".json",
  "path.resolve": "/Users/dhairya/Downloads/project 2/data.json",
  "fs.statSync": {
    "sizeBytes": 256,
    "lastModified": "2025-04-14T08:43:20.123Z",
    "isFile": true,
    "isDirectory": false
  }
}
```

### **Code Highlights from Experiment 7**

**Parsing Query Strings (URL Module):**
```javascript
const baseURL = `http://${req.headers.host}`;
const parsedURL = new URL(req.url, baseURL);
const id = parsedURL.searchParams.get("id"); // Extract query parameter
```

**Reading JSON File (fs Module):**
```javascript
function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}
```

**Writing JSON File (fs Module):**
```javascript
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}
```

**Sending JSON Response (http Module):**
```javascript
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data, null, 2));
}
```

---

## Experiment 8: Express.js Framework

### **What is Experiment 8?**

A Node.js web server built using the **Express.js framework** — a popular, easy-to-use framework that handles routing and middleware automatically.

**File:** `ex8_express.js`
**Port:** 4000
**Purpose:** Manage PRODUCTS (name, price, category, id)
**Data Storage:** `products.json`
**Sample Data:** 13 pre-loaded products

### **Advantages of Express.js**

| Feature | Benefit |
|---------|---------|
| **Routing** | Cleaner, easier route definition |
| **Middleware** | Automatic request/response processing |
| **Error Handling** | Built-in error management |
| **Route Parameters** | Clean syntax for dynamic routes |
| **JSON Parsing** | Automatic parsing with `express.json()` |

### **How Express Works**

```
┌─────────────┐
│   Client    │
│  (Browser)  │
└──────┬──────┘
       │ HTTP Request
       ▼
┌──────────────────────────────────────────┐
│   Express.js Server (Port 4000)          │
│  ┌────────────────────────────────────┐  │
│  │ 1. Middleware (auto JSON parse)   │  │
│  │ 2. Match route pattern            │  │
│  │ 3. Execute handler function       │  │
│  │ 4. Send response (auto-converts)  │  │
│  └────────────────────────────────────┘  │
└──────┬───────────────────────────────────┘
       │ HTTP Response (JSON)
       ▼
┌─────────────┐
│   Client    │
│ (receives   │
│  data)      │
└─────────────┘
```

### **Sample Product Data**

13 sample products are pre-loaded:

| ID | Name | Price | Category |
|---|---|---|---|
| 1001 | Laptop | $999.99 | Electronics |
| 1002 | Mouse | $24.99 | Accessories |
| 1003 | Keyboard | $79.99 | Accessories |
| 1004 | Monitor | $299.99 | Electronics |
| 1005 | Cable | $12.99 | Accessories |
| 1006 | Coffee Maker | $89.99 | Appliances |
| 1007 | Lamp | $49.99 | Furniture |
| 1008 | Wireless Headphones | $149.99 | Electronics |
| 1009 | USB Hub | $34.99 | Accessories |
| 1010 | Phone Stand | $19.99 | Accessories |
| 1011 | Desk Chair | $249.99 | Furniture |
| 1012 | Monitor Stand | $59.99 | Furniture |
| 1013 | Webcam Pro | $129.99 | Electronics |

### **Routes Available**

#### **1. GET / (Welcome)**
```bash
curl http://localhost:4000
```

**Response:**
```json
{
  "message": "Welcome to the Express.js API Server (Ex No: 8)",
  "availableRoutes": [
    "GET    /               — this welcome page",
    "GET    /products       — list all products",
    "GET    /products/:id   — get one product by id",
    "POST   /products       — create a new product",
    "PUT    /products/:id   — update a product",
    "DELETE /products/:id   — delete a product",
    "GET    /file-info      — file system & path module demo",
    "GET    /search?name=x  — search products by name"
  ]
}
```

#### **2. GET /products (List All)**
```bash
curl http://localhost:4000/products
```

#### **3. GET /products/:id (Get One Product)**
```bash
curl http://localhost:4000/products/1001
```

**Response:**
```json
{
  "id": 1001,
  "name": "Laptop",
  "price": 999.99,
  "category": "Electronics",
  "createdAt": "2025-04-22T12:00:00.000Z"
}
```

#### **4. POST /products (Create Product)**
```bash
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"USB Cable","price":14.99,"category":"Accessories"}'
```

**Response:**
```json
{
  "message": "Product created",
  "product": {
    "id": 1713001000000,
    "name": "USB Cable",
    "price": 14.99,
    "category": "Accessories",
    "createdAt": "2025-04-14T08:43:20.000Z"
  }
}
```

#### **5. PUT /products/:id (Update Product)**
```bash
curl -X PUT http://localhost:4000/products/1001 \
  -H "Content-Type: application/json" \
  -d '{"price":899.99}'
```

**Response:**
```json
{
  "message": "Product updated",
  "product": {
    "id": 1001,
    "name": "Laptop",
    "price": 899.99,
    "category": "Electronics",
    "createdAt": "2025-04-22T12:00:00.000Z"
  }
}
```

#### **6. DELETE /products/:id (Delete Product)**
```bash
curl -X DELETE http://localhost:4000/products/1002
```

**Response:**
```json
{
  "message": "Product deleted"
}
```

#### **7. GET /search?name=<term> (Search Products)**
```bash
curl "http://localhost:4000/search?name=laptop"
```

**Response:**
```json
[
  {
    "id": 1001,
    "name": "Laptop",
    "price": 999.99,
    "category": "Electronics"
  }
]
```

#### **8. GET /file-info (File Info Demo)**
```bash
curl http://localhost:4000/file-info
```

### **Code Highlights from Experiment 8**

**Setting up Express Middleware:**
```javascript
const app = express();
app.use(express.json()); // Auto-parse JSON bodies
app.use((req, res, next) => {
  console.log(`[${req.method}] ${req.path}`);
  next();
});
```

**Defining Routes (Cleaner Syntax):**
```javascript
// GET route
app.get("/products", (req, res) => {
  const products = readData();
  res.json({ count: products.length, products });
});

// POST route
app.post("/products", (req, res) => {
  const { name, price, category } = req.body; // Auto-parsed!
  // ... create product
  res.status(201).json({ message: "Product created", product: newProduct });
});

// Dynamic route parameter
app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = readData().find((p) => p.id === id);
  res.json(product);
});
```

**HTTP Methods (CRUD Operations):**
```javascript
app.get()    // Read - GET data
app.post()   // Create - POST new data
app.put()    // Update - PUT existing data
app.delete() // Delete - DELETE data
```

---

## Side-by-Side Comparison

### **Architecture Comparison**

| Aspect | Experiment 7 (Built-in) | Experiment 8 (Express) |
|--------|--------------------------|------------------------|
| **Server Creation** | `http.createServer()` | `express()` |
| **Port** | 3000 | 4000 |
| **Routing** | Manual if/else statements | `app.get()`, `app.post()`, etc. |
| **Route Parameters** | URL parsing with `url` module | `req.params.id` |
| **Query Strings** | `parsedURL.searchParams.get()` | `req.query.name` |
| **JSON Parsing** | Manual with Promise | Automatic with `express.json()` |
| **Response** | `res.writeHead()` + `res.end()` | `res.json()` |
| **Middleware** | Manual request handling | Built-in middleware system |
| **Error Handling** | Manual try-catch | Express error middleware |

### **Routing Comparison**

**Experiment 7 - Manual Routing:**
```javascript
if (method === "GET" && pathname === "/users") {
  // Handle GET /users
} else if (method === "POST" && pathname === "/users") {
  // Handle POST /users
} else if (method === "GET" && pathname === "/users") {
  // Handle GET /users?id=...
}
```

**Experiment 8 - Express Routing:**
```javascript
app.get("/products", (req, res) => { /* ... */ });
app.post("/products", (req, res) => { /* ... */ });
app.get("/products/:id", (req, res) => { /* ... */ });
app.put("/products/:id", (req, res) => { /* ... */ });
app.delete("/products/:id", (req, res) => { /* ... */ });
```

### **Data Management**

Both use the same `fs` module pattern:

```javascript
// Read
function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

// Write
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
}
```

---

## Quick Start Guide

### **Running Experiment 7**

```bash
# 1. Navigate to project folder
cd "/Users/dhairya/Downloads/project 2"

# 2. Start the server
node ex7_node_builtin.js

# Expected output:
#   Ex No: 7 — Node.js Built-in API Server
#   Running at http://localhost:3000

# 3. In another terminal, test it:
curl http://localhost:3000/users
```

### **Running Experiment 8**

```bash
# 1. Navigate to project folder
cd "/Users/dhairya/Downloads/project 2"

# 2. Start the server
node ex8_express.js

# Expected output:
#   Express server running at http://localhost:4000

# 3. In another terminal, test it:
curl http://localhost:4000/products
```

### **Running Both Simultaneously**

```bash
# Terminal 1: Run Experiment 7
cd "/Users/dhairya/Downloads/project 2"
node ex7_node_builtin.js

# Terminal 2: Run Experiment 8
cd "/Users/dhairya/Downloads/project 2"
node ex8_express.js

# Terminal 3: Test both
curl http://localhost:3000  # Experiment 7
curl http://localhost:4000  # Experiment 8
```

### **Stopping Servers**

Press **Ctrl + C** in the terminal where the server is running.

---

## Complete Command Reference

### **Experiment 7 (Port 3000) - Users API**

| Action | Command |
|--------|---------|
| **Welcome** | `curl http://localhost:3000` |
| **List Users** | `curl http://localhost:3000/users` |
| **Get User #1** | `curl "http://localhost:3000/users?id=1"` |
| **Create User** | `curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"name":"John","email":"john@example.com"}'` |
| **File Info** | `curl http://localhost:3000/file-info` |

**Pretty print JSON (with jq):**
```bash
curl http://localhost:3000/users | jq .
```

### **Experiment 8 (Port 4000) - Products API**

| Action | Command |
|--------|---------|
| **Welcome** | `curl http://localhost:4000` |
| **List Products** | `curl http://localhost:4000/products` |
| **Get Product 1001** | `curl http://localhost:4000/products/1001` |
| **Create Product** | `curl -X POST http://localhost:4000/products -H "Content-Type: application/json" -d '{"name":"New Item","price":19.99,"category":"Misc"}'` |
| **Update Product 1001** | `curl -X PUT http://localhost:4000/products/1001 -H "Content-Type: application/json" -d '{"price":89.99}'` |
| **Delete Product 1002** | `curl -X DELETE http://localhost:4000/products/1002` |
| **Search "Laptop"** | `curl "http://localhost:4000/search?name=laptop"` |
| **File Info** | `curl http://localhost:4000/file-info` |

**Pretty print JSON:**
```bash
curl http://localhost:4000/products | jq .
```

---

## Key Concepts Summary

### **What You Learned**

#### **From Experiment 7 (Built-in APIs)**
✅ How HTTP servers work at a fundamental level
✅ How to parse URLs and query strings
✅ How to read/write files with the `fs` module
✅ How to manipulate file paths safely with the `path` module
✅ How to handle JSON data in Node.js
✅ Manual request routing and response handling

#### **From Experiment 8 (Express.js)**
✅ How frameworks simplify web development
✅ How to define clean, RESTful routes
✅ How to handle HTTP methods (GET, POST, PUT, DELETE)
✅ How middleware works
✅ How to use route parameters (`:id`)
✅ How to use query strings (`?name=value`)
✅ CRUD operations (Create, Read, Update, Delete)

### **Node.js Modules Used**

| Module | Use Case |
|--------|----------|
| **http** | Core web server (Ex 7) |
| **fs** | File system operations (both) |
| **path** | Safe path handling (both) |
| **url** | URL parsing (Ex 7) |
| **express** | Web framework (Ex 8) |

### **JSON Data Storage**

Both experiments use simple JSON file storage:

**Experiment 7 (data.json):**
```json
[
  {
    "id": 1,
    "name": "Alice",
    "email": "alice@example.com",
    "createdAt": "2025-04-12T10:30:00.000Z"
  }
]
```

**Experiment 8 (products.json):**
```json
[
  {
    "id": 1001,
    "name": "Laptop",
    "price": 999.99,
    "category": "Electronics",
    "createdAt": "2025-04-22T12:00:00.000Z"
  }
]
```

---

## Next Steps

1. **Run both experiments** and test all endpoints
2. **Study the code** to understand the differences
3. **Modify the code** - add new routes or fields
4. **Experiment with data** - create, update, delete entries
5. **Build your own API** using either approach

---

## Troubleshooting

### **Port Already in Use**

If you get "Address already in use" error:

```bash
# Kill the process using that port (macOS/Linux)
lsof -i :3000  # or :4000
kill -9 <PID>

# Or change the port in the .js file
# const PORT = 3001; // instead of 3000
```

### **Module Not Found**

Install dependencies:
```bash
npm install
```

### **Data File Issues**

If `data.json` or `products.json` is corrupted, delete it and restart the server:
```bash
rm data.json products.json
node ex7_node_builtin.js  # will auto-create new data.json
```

---

## Files Reference

| File | Purpose |
|------|---------|
| **ex7_node_builtin.js** | Experiment 7 server code |
| **ex8_express.js** | Experiment 8 server code |
| **data.json** | Experiment 7 data storage |
| **products.json** | Experiment 8 data storage |
| **package.json** | Project dependencies |
| **TUTORIAL_3.md** | This document |

---

**Created:** May 2, 2026  
**Status:** Complete  
**Difficulty:** Beginner to Intermediate

