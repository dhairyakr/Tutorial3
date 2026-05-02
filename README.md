# 📚 Web Development Examples - Complete Guide

## **ExNo: 7 & 8 — Node.js Web Development Project**
**Date:** 22-04-2025

---

## 📋 TABLE OF CONTENTS
1. [Project Overview](#project-overview)
2. [Files Created](#files-created)
3. [How to Setup](#how-to-setup)
4. [How to Run](#how-to-run)
5. [How to Verify](#how-to-verify)
6. [Sample Data](#sample-data)
7. [All Test Commands](#all-test-commands)
8. [API Documentation](#api-documentation)

---

## 🎯 PROJECT OVERVIEW

### **ExNo: 7 — Node.js Built-in Web Server**
- **File:** `ex8_node_builtin.js`
- **Port:** 3000
- **Purpose:** Demonstrate HTTP, FS, Path, and URL modules WITHOUT Express
- **Data:** User management (data.json)
- **Key Learning:** Understanding how Node.js handles HTTP requests natively

### **ExNo: 8 — Express.js Web Server**
- **File:** `ex8_express.js`
- **Port:** 4000
- **Purpose:** Demonstrate Express.js framework with REST API design
- **Data:** Product management (products.json)
- **Key Learning:** Clean routing, middleware, error handling with Express

### **UI:**
- `ui_builtin.html` → Beautiful UI for Node.js server (Port 3000)
- `ui_express.html` → Beautiful UI for Express server (Port 4000)

---

## 📁 FILES CREATED

```
/Users/dhairya/Downloads/project 2/
├── ex8_node_builtin.js        ← Node.js server (Pure built-in modules)
├── ex8_express.js             ← Express.js server (Framework-based)
├── ui_builtin.html            ← UI for Node.js server
├── ui_express.html            ← UI for Express server
├── data.json                  ← User data (5 users)
├── products.json              ← Product data (7 products)
├── package.json               ← Dependencies
└── README.md                  ← This file
```

---

## ⚡ HOW TO SETUP

### **Step 1: Navigate to project directory**
```bash
cd "/Users/dhairya/Downloads/project 2"
```

### **Step 2: Install dependencies**
```bash
npm install
```
*Note: Only Express is required; Node.js built-in modules are already available*

### **Step 3: Verify setup**
```bash
ls -la
cat package.json
```

---

## 🚀 HOW TO RUN

### **Option 1: Start both servers in background**
```bash
# Terminal 1 - Node.js Built-in Server
node ex8_node_builtin.js

# Terminal 2 - Express Server (in new terminal)
node ex8_express.js
```

### **Option 2: Start both simultaneously**
```bash
node ex8_node_builtin.js & node ex8_express.js &
```

### **Option 3: Start with logging**
```bash
# With timestamp
node ex8_node_builtin.js > builtin.log 2>&1 &
node ex8_express.js > express.log 2>&1 &

# Check logs
tail -f builtin.log
tail -f express.log
```

---

## ✅ HOW TO VERIFY

### **Method 1: Check if servers are running**
```bash
# Check running processes
ps aux | grep "node ex8"

# Check listening ports
lsof -i :3000
lsof -i :4000
```

### **Method 2: Test with curl**
```bash
# Node.js server (Port 3000)
curl http://localhost:3000

# Express server (Port 4000)
curl http://localhost:4000
```

### **Method 3: Check response status codes**
```bash
curl -s -o /dev/null -w "Port 3000: %{http_code}\n" http://localhost:3000
curl -s -o /dev/null -w "Port 4000: %{http_code}\n" http://localhost:4000
```

### **Method 4: Open in Browser (UI)**
```
Built-in UI:  file:///Users/dhairya/Downloads/project%202/ui_builtin.html
Express UI:   file:///Users/dhairya/Downloads/project%202/ui_express.html
```

### **Method 5: View server logs**
```bash
# If started with logging
tail -f builtin.log
tail -f express.log
```

---

## 📊 SAMPLE DATA

### **Node.js Server (data.json) — 5 Users**
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice.johnson@example.com"
}
{
  "id": 2,
  "name": "Bob Smith",
  "email": "bob.smith@example.com"
}
{
  "id": 3,
  "name": "Charlie Brown",
  "email": "charlie.brown@example.com"
}
{
  "id": 4,
  "name": "Diana Prince",
  "email": "diana.prince@example.com"
}
{
  "id": 5,
  "name": "Eve Wilson",
  "email": "eve.wilson@example.com"
}
```

### **Express Server (products.json) — 7 Products**
```json
{
  "id": 1001,
  "name": "Laptop",
  "price": 999.99,
  "category": "electronics"
}
{
  "id": 1002,
  "name": "Wireless Mouse",
  "price": 29.99,
  "category": "accessories"
}
{
  "id": 1003,
  "name": "Mechanical Keyboard",
  "price": 89.99,
  "category": "accessories"
}
{
  "id": 1004,
  "name": "4K Monitor",
  "price": 499.99,
  "category": "electronics"
}
{
  "id": 1005,
  "name": "USB-C Cable",
  "price": 12.99,
  "category": "accessories"
}
{
  "id": 1006,
  "name": "Coffee Maker",
  "price": 79.99,
  "category": "appliances"
}
{
  "id": 1007,
  "name": "Desk Lamp",
  "price": 34.99,
  "category": "furniture"
}
```

---

## 🧪 ALL TEST COMMANDS

### **SECTION A: NODE.JS BUILT-IN SERVER (Port 3000)**

#### **A1. Basic Information**
```bash
# Get welcome message & available routes
curl http://localhost:3000

# Pretty print
curl http://localhost:3000 | jq .
```

#### **A2. View Users**
```bash
# Get all users
curl http://localhost:3000/users

# Get all users (pretty)
curl http://localhost:3000/users | jq .

# Count users
curl -s http://localhost:3000/users | jq 'length'
```

#### **A3. Query String Tests (Get by ID)**
```bash
# Get user ID 1 (Alice)
curl http://localhost:3000/users?id=1

# Get user ID 2 (Bob)
curl http://localhost:3000/users?id=2

# Get user ID 3 (Charlie)
curl http://localhost:3000/users?id=3

# Get user ID 999 (not found)
curl http://localhost:3000/users?id=999
```

#### **A4. Create New Users (POST)**
```bash
# Create Frank Davis
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Frank Davis","email":"frank.davis@example.com"}'

# Create Grace Lee
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Grace Lee","email":"grace.lee@example.com"}'

# Create Henry Parker
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Henry Parker","email":"henry.parker@example.com"}'

# Create multiple at once
for name in "Iris King" "Jack Turner" "Karen White"; do
  email=$(echo $name | tr ' ' '.' | tr '[:upper:]' '[:lower:]')@example.com
  curl -X POST http://localhost:3000/users \
    -H "Content-Type: application/json" \
    -d "{\"name\":\"$name\",\"email\":\"$email\"}"
done
```

#### **A5. Error Handling Tests**
```bash
# Missing email (should fail)
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Invalid User"}'

# Missing name (should fail)
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email":"invalid@example.com"}'

# Invalid JSON
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{invalid json}'

# Invalid route (404)
curl http://localhost:3000/invalid-route
```

#### **A6. File System & Path Tests**
```bash
# Get file info (demonstrates fs & path modules)
curl http://localhost:3000/file-info

# Pretty print
curl http://localhost:3000/file-info | jq .
```

#### **A7. Advanced Tests**
```bash
# Show response headers
curl -i http://localhost:3000/users

# Get status code only
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/users

# Measure response time
curl -w "Time: %{time_total}s\n" http://localhost:3000/users

# Save to file
curl http://localhost:3000/users > users_backup.json

# View with verbose output
curl -v http://localhost:3000/users
```

---

### **SECTION B: EXPRESS.JS SERVER (Port 4000)**

#### **B1. Basic Information**
```bash
# Get welcome message & available routes
curl http://localhost:4000

# Pretty print
curl http://localhost:4000 | jq .
```

#### **B2. View Products**
```bash
# Get all products
curl http://localhost:4000/products

# Get all products (pretty)
curl http://localhost:4000/products | jq .

# Count products
curl -s http://localhost:4000/products | jq 'length'

# Get product prices
curl -s http://localhost:4000/products | jq '.[].price'
```

#### **B3. GET by Route Parameter**
```bash
# Get Laptop (ID: 1001)
curl http://localhost:4000/products/1001

# Get Wireless Mouse (ID: 1002)
curl http://localhost:4000/products/1002

# Get Mechanical Keyboard (ID: 1003)
curl http://localhost:4000/products/1003

# Get 4K Monitor (ID: 1004)
curl http://localhost:4000/products/1004

# Get USB-C Cable (ID: 1005)
curl http://localhost:4000/products/1005

# Get Coffee Maker (ID: 1006)
curl http://localhost:4000/products/1006

# Get Desk Lamp (ID: 1007)
curl http://localhost:4000/products/1007

# Product not found (404)
curl http://localhost:4000/products/9999
```

#### **B4. Create New Products (POST)**
```bash
# Create Webcam
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Webcam","price":59.99,"category":"electronics"}'

# Create Desk Chair
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Desk Chair","price":199.99,"category":"furniture"}'

# Create Wireless Headphones
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Wireless Headphones","price":129.99,"category":"electronics"}'

# Create without category (defaults to 'general')
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Generic Item","price":19.99}'

# Create USB Hub
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"USB Hub","price":39.99,"category":"accessories"}'
```

#### **B5. Update Products (PUT)**
```bash
# Update Laptop price to $899.99
curl -X PUT http://localhost:4000/products/1001 \
  -H "Content-Type: application/json" \
  -d '{"price":899.99}'

# Update Wireless Mouse price to $24.99
curl -X PUT http://localhost:4000/products/1002 \
  -H "Content-Type: application/json" \
  -d '{"price":24.99}'

# Update Keyboard name and category
curl -X PUT http://localhost:4000/products/1003 \
  -H "Content-Type: application/json" \
  -d '{"name":"Premium Mechanical Keyboard","category":"premium"}'

# Update Monitor with multiple fields
curl -X PUT http://localhost:4000/products/1004 \
  -H "Content-Type: application/json" \
  -d '{"price":449.99,"category":"premium-electronics"}'

# Update non-existent product (404)
curl -X PUT http://localhost:4000/products/9999 \
  -H "Content-Type: application/json" \
  -d '{"price":50.00}'

# Verify update
curl http://localhost:4000/products/1001 | jq '.price'
```

#### **B6. Delete Products (DELETE)**
```bash
# Delete USB-C Cable (ID: 1005)
curl -X DELETE http://localhost:4000/products/1005

# Delete Coffee Maker (ID: 1006)
curl -X DELETE http://localhost:4000/products/1006

# Try to delete already deleted item (404)
curl -X DELETE http://localhost:4000/products/1005

# Delete non-existent product (404)
curl -X DELETE http://localhost:4000/products/9999

# Verify deletions - list all products
curl -s http://localhost:4000/products | jq 'length'
```

#### **B7. Search by Name (Query String)**
```bash
# Search for "Laptop"
curl http://localhost:4000/search?name=laptop

# Search for "Mouse"
curl http://localhost:4000/search?name=mouse

# Search for "Keyboard"
curl http://localhost:4000/search?name=keyboard

# Search for "Monitor"
curl http://localhost:4000/search?name=monitor

# Search for "Cable"
curl http://localhost:4000/search?name=cable

# Case-insensitive search
curl http://localhost:4000/search?name=WIRELESS

# Partial match
curl http://localhost:4000/search?name=desk

# Search with no results
curl http://localhost:4000/search?name=nonexistent

# Search without parameter (error)
curl http://localhost:4000/search
```

#### **B8. Error Handling Tests**
```bash
# Missing required field (name)
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"price":99.99}'

# Missing required field (price)
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product"}'

# Invalid JSON
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{invalid json}'

# Invalid route (404)
curl http://localhost:4000/invalid-route

# Invalid method
curl -X PATCH http://localhost:4000/products/1001
```

#### **B9. File System & Path Tests**
```bash
# Get file info
curl http://localhost:4000/file-info

# Pretty print
curl http://localhost:4000/file-info | jq .
```

#### **B10. Advanced Tests**
```bash
# Show response headers
curl -i http://localhost:4000/products

# Get status code only
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4000/products

# Measure response time
curl -w "Time: %{time_total}s\n" http://localhost:4000/products

# Save to file
curl http://localhost:4000/products > products_backup.json

# Verbose output
curl -v http://localhost:4000/products

# Batch operations
curl -s http://localhost:4000/products | jq '.[] | {id, name, price}'
```

---

## 📖 API DOCUMENTATION

### **Node.js Built-in API (Port 3000)**

| Method | Endpoint | Parameters | Example | Returns |
|--------|----------|-----------|---------|---------|
| GET | `/` | - | `curl http://localhost:3000` | Welcome message + routes |
| GET | `/users` | - | `curl http://localhost:3000/users` | Array of all users |
| GET | `/users` | `?id=1` | `curl http://localhost:3000/users?id=1` | Single user or 404 |
| POST | `/users` | JSON body | `curl -X POST ... -d '{"name":"..","email":".."}'` | Created user or 400 |
| GET | `/file-info` | - | `curl http://localhost:3000/file-info` | File metadata |

**Request Body (POST):**
```json
{
  "name": "string (required)",
  "email": "string (required)"
}
```

**Response (200):**
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice.johnson@example.com"
}
```

---

### **Express.js API (Port 4000)**

| Method | Endpoint | Parameters | Example | Returns |
|--------|----------|-----------|---------|---------|
| GET | `/` | - | `curl http://localhost:4000` | Welcome message + routes |
| GET | `/products` | - | `curl http://localhost:4000/products` | Array of all products |
| GET | `/products/:id` | Route param | `curl http://localhost:4000/products/1001` | Single product or 404 |
| POST | `/products` | JSON body | `curl -X POST ... -d '{"name":.., "price":..'` | Created product or 400 |
| PUT | `/products/:id` | Route param + body | `curl -X PUT .../1001 -d '{"price":99}'` | Updated product or 404 |
| DELETE | `/products/:id` | Route param | `curl -X DELETE .../1001` | Deleted message or 404 |
| GET | `/search` | `?name=term` | `curl http://localhost:4000/search?name=laptop` | Search results |
| GET | `/file-info` | - | `curl http://localhost:4000/file-info` | File metadata |

**Request Body (POST):**
```json
{
  "name": "string (required)",
  "price": "number (required)",
  "category": "string (optional, defaults to 'general')"
}
```

**Request Body (PUT):**
```json
{
  "name": "string (optional)",
  "price": "number (optional)",
  "category": "string (optional)"
}
```

**Response (200 - POST):**
```json
{
  "id": 1001,
  "name": "Laptop",
  "price": 999.99,
  "category": "electronics",
  "createdAt": "2026-04-20T10:30:00Z"
}
```

---

## 💡 KEY LEARNING POINTS

### **ExNo: 7 — Node.js Built-in (What We Learn)**
✅ **HTTP Module** - Creating HTTP server without framework
✅ **URL Module** - Parsing URL and query strings
✅ **FS Module** - Reading and writing files
✅ **Path Module** - Working with file paths
✅ **Manual Routing** - Implementing routes with if/else logic
✅ **JSON Handling** - Parse request body and manage data
✅ **Data Persistence** - Storing data in JSON files

### **ExNo: 8 — Express.js (What We Learn)**
✅ **Express Framework** - Clean routing syntax
✅ **Route Parameters** - `:id` vs query strings
✅ **Middleware** - JSON parsing, logging, error handling
✅ **HTTP Methods** - GET, POST, PUT, DELETE (REST)
✅ **Request/Response Objects** - req.params, req.query, req.body
✅ **Status Codes** - 200, 201, 400, 404, 500
✅ **Error Handling** - Try/catch and error middleware
✅ **Integration** - Combining Express with fs/path modules

---

## 🧪 COMPLETE TEST SCRIPT

**Save as `test-everything.sh`:**

```bash
#!/bin/bash

echo "========================================="
echo "COMPLETE APPLICATION TEST SUITE"
echo "========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test function
test_endpoint() {
  local method=$1
  local url=$2
  local data=$3
  local description=$4
  
  echo -e "${BLUE}→ $description${NC}"
  if [ -z "$data" ]; then
    curl -s -X $method "$url" | jq .
  else
    curl -s -X $method "$url" \
      -H "Content-Type: application/json" \
      -d "$data" | jq .
  fi
  echo ""
}

echo -e "${BLUE}=== NODE.JS BUILT-IN SERVER (Port 3000) ===${NC}"
echo ""

test_endpoint "GET" "http://localhost:3000" "" "1. Welcome Message"
test_endpoint "GET" "http://localhost:3000/users" "" "2. Get All Users"
test_endpoint "GET" "http://localhost:3000/users?id=1" "" "3. Get User by ID"
test_endpoint "POST" "http://localhost:3000/users" '{"name":"Test User","email":"test@example.com"}' "4. Create New User"
test_endpoint "GET" "http://localhost:3000/file-info" "" "5. File Info"

echo ""
echo -e "${BLUE}=== EXPRESS.JS SERVER (Port 4000) ===${NC}"
echo ""

test_endpoint "GET" "http://localhost:4000" "" "1. Welcome Message"
test_endpoint "GET" "http://localhost:4000/products" "" "2. Get All Products"
test_endpoint "GET" "http://localhost:4000/products/1001" "" "3. Get Product by ID"
test_endpoint "POST" "http://localhost:4000/products" '{"name":"Test Product","price":99.99}' "4. Create New Product"
test_endpoint "PUT" "http://localhost:4000/products/1001" '{"price":899.99}' "5. Update Product"
test_endpoint "GET" "http://localhost:4000/search?name=laptop" "" "6. Search Products"
test_endpoint "GET" "http://localhost:4000/file-info" "" "7. File Info"

echo -e "${GREEN}✅ All tests completed!${NC}"
```

**Run it:**
```bash
chmod +x test-everything.sh
./test-everything.sh
```

---

## 🎯 QUICK VERIFICATION CHECKLIST

- [ ] Both servers running on ports 3000 and 4000
- [ ] Data files loaded (data.json and products.json)
- [ ] UI files accessible (ui_builtin.html and ui_express.html)
- [ ] All GET endpoints returning 200
- [ ] POST endpoints creating new records
- [ ] PUT endpoint updating products
- [ ] DELETE endpoint removing products
- [ ] Search functionality working
- [ ] Error handling returning proper status codes

---

## 📞 TROUBLESHOOTING

### **Port already in use**
```bash
# Find process using port
lsof -i :3000
lsof -i :4000

# Kill process
kill -9 <PID>
```

### **Servers not responding**
```bash
# Check if running
ps aux | grep "node ex8"

# Check logs
tail -f builtin.log
tail -f express.log
```

### **Data not persisting**
```bash
# Check JSON files
cat data.json
cat products.json

# Reset data
echo "[]" > data.json
cat data.json
```

---

## ✨ SUMMARY

You now have a **complete Node.js web development learning project** with:

✅ **ExNo: 7** - Pure Node.js HTTP server (no framework)
✅ **ExNo: 8** - Express.js REST API server
✅ **Sample Data** - Pre-loaded with realistic data
✅ **Beautiful UIs** - Interactive HTML interfaces
✅ **Complete Testing Guide** - 100+ curl commands
✅ **Error Handling** - Proper HTTP status codes
✅ **File Persistence** - JSON file storage

**Perfect for learning web development fundamentals!** 🚀

---

Created: 22-04-2025
Last Updated: 22-04-2025
