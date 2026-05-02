# 🚀 COMPLETE RUN & TEST GUIDE - ALL COMMANDS

## **TABLE OF CONTENTS**
1. [Prerequisites](#prerequisites)
2. [Setup](#setup)
3. [How to RUN](#how-to-run)
4. [How to TEST](#how-to-test)
5. [All Commands Reference](#all-commands-reference)

---

## **PREREQUISITES**

Before running, make sure you have:

```bash
# Check Node.js is installed
node --version
# Should show: v25.9.0 (or any version)

# Check npm is installed
npm --version
# Should show: 10.5.0 (or any version)

# Check curl is installed
curl --version
# Should show: curl version

# Optional: Check jq for pretty JSON
jq --version
# Should show: jq-1.7.1
```

If any are missing:
```bash
# Install Node.js (includes npm)
# Visit: https://nodejs.org/

# Install curl (Mac)
brew install curl

# Install jq (Mac)
brew install jq
```

---

## **SETUP**

### **Step 1: Navigate to Project**
```bash
cd "/Users/dhairya/Downloads/project 2"
```

### **Step 2: Install Dependencies**
```bash
npm install
```

**Note:** Only Express.js needs to be installed. Node.js built-in modules are already available.

### **Step 3: Verify Installation**
```bash
# Check if Express is installed
npm list express

# Check package.json
cat package.json
```

---

## **HOW TO RUN**

### **OPTION 1: Run Servers Separately (Recommended for Learning)**

#### **Server 1 - Node.js Built-in (Port 3000)**
Open Terminal 1:
```bash
cd "/Users/dhairya/Downloads/project 2"
cd "/Users/dhairya/Downloads/project 2"
```

**Expected Output:**
```
[GET] /
Node.js built-in server running at http://localhost:3000
```

#### **Server 2 - Express.js (Port 4000)**
Open Terminal 2 (New Terminal):
```bash
cd "/Users/dhairya/Downloads/project 2"
node ex8_express.js
```

**Expected Output:**
```
[GET] /
Express server running at http://localhost:4000
```

### **OPTION 2: Run Both in Background (Quick Start)**

```bash
cd "/Users/dhairya/Downloads/project 2"

# Start both servers in background
node ex8_node_builtin.js &
node ex8_express.js &

# Wait for them to start
sleep 2

# Verify both are running
ps aux | grep "node ex8"
```

### **OPTION 3: Run with Logging**

```bash
cd "/Users/dhairya/Downloads/project 2"

# Start with output logged to files
node ex8_node_builtin.js > builtin.log 2>&1 &
node ex8_express.js > express.log 2>&1 &

sleep 2

# Watch logs in real-time
tail -f builtin.log
# or
tail -f express.log
```

---

## **HOW TO TEST**

### **VERIFICATION: Check Servers Are Running**

#### **Method 1: Check if ports are listening**
```bash
# Check port 3000
lsof -i :3000

# Check port 4000
lsof -i :4000
```

**Expected Output:**
```
COMMAND   PID USER   FD TYPE             DEVICE SIZE/OFF NODE NAME
node    53458 user   21u IPv4 0x1234567  0t0       TCP localhost:3000→*:* (LISTEN)
```

#### **Method 2: Test with curl**
```bash
# Test Server 1
curl http://localhost:3000

# Test Server 2
curl http://localhost:4000
```

**Expected Output:**
```json
{
  "message": "Welcome to Node.js Built-in API Server",
  "routes": [...]
}
```

#### **Method 3: Check status codes**
```bash
# Show HTTP status code only
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000
# Should show: 200

curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4000
# Should show: 200
```

---

## **ALL COMMANDS REFERENCE**

---

# **SECTION A: SERVER 1 (Node.js Built-in - Port 3000)**

## **Basic Commands**

### **1. Welcome & Routes**
```bash
curl http://localhost:3000
```

**Pretty Print:**
```bash
curl http://localhost:3000 | jq .
```

**With verbose output:**
```bash
curl -v http://localhost:3000
```

---

### **2. Get All Users**
```bash
curl http://localhost:3000/users
```

**Pretty Print:**
```bash
curl http://localhost:3000/users | jq .
```

**Count users:**
```bash
curl -s http://localhost:3000/users | jq 'length'
```

**Get just names:**
```bash
curl -s http://localhost:3000/users | jq '.[].name'
```

**Get just emails:**
```bash
curl -s http://localhost:3000/users | jq '.[].email'
```

**Save to file:**
```bash
curl http://localhost:3000/users > users_export.json
```

---

### **3. Get User by ID (Query String)**

```bash
# Get user ID 1
curl "http://localhost:3000/users?id=1"

# Get user ID 2
curl "http://localhost:3000/users?id=2"

# Get user ID 3
curl "http://localhost:3000/users?id=3"

# Get user ID 4
curl "http://localhost:3000/users?id=4"

# Get user ID 5
curl "http://localhost:3000/users?id=5"

# Get non-existent user (returns 404)
curl "http://localhost:3000/users?id=999"
```

**Pretty Print:**
```bash
curl -s "http://localhost:3000/users?id=1" | jq .
```

---

### **4. Create New User (POST)**

```bash
# Basic creation
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john.doe@example.com"}'
```

**Create multiple users:**
```bash
# User 1
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Frank Davis","email":"frank.davis@example.com"}'

# User 2
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Grace Lee","email":"grace.lee@example.com"}'

# User 3
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Henry Parker","email":"henry.parker@example.com"}'

# User 4
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Iris King","email":"iris.king@example.com"}'

# User 5
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Jack Turner","email":"jack.turner@example.com"}'
```

**Pretty Print Response:**
```bash
curl -s -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com"}' | jq .
```

---

### **5. Error Handling Tests**

```bash
# Missing email (should fail)
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"No Email User"}'

# Missing name (should fail)
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email":"no.name@example.com"}'

# Invalid JSON (should fail)
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{invalid json}'

# Invalid route (404)
curl http://localhost:3000/invalid-route

# Wrong method (405 or 404)
curl -X DELETE http://localhost:3000/users
```

---

### **6. File Info**

```bash
curl http://localhost:3000/file-info
```

**Pretty Print:**
```bash
curl http://localhost:3000/file-info | jq .
```

**Get just file size:**
```bash
curl -s http://localhost:3000/file-info | jq '.sizeBytes'
```

---

### **7. Advanced Tests**

**Show headers:**
```bash
curl -i http://localhost:3000/users
```

**Get status code only:**
```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/users
```

**Measure response time:**
```bash
curl -w "Total time: %{time_total}s\n" http://localhost:3000/users
```

**Verbose debug output:**
```bash
curl -v http://localhost:3000/users
```

**Follow redirects:**
```bash
curl -L http://localhost:3000/users
```

**Custom headers:**
```bash
curl -H "X-Custom-Header: MyValue" http://localhost:3000/users
```

**Get response metadata:**
```bash
curl -s -D - http://localhost:3000/users -o /dev/null
```

---

### **8. Batch Operations**

**Get all data and process:**
```bash
# Get total users
curl -s http://localhost:3000/users | jq 'length'

# Get average ID
curl -s http://localhost:3000/users | jq 'map(.id) | add / length'

# Get user by name
curl -s http://localhost:3000/users | jq '.[] | select(.name == "Alice Johnson")'

# Get all emails
curl -s http://localhost:3000/users | jq -r '.[].email'
```

---

---

# **SECTION B: SERVER 2 (Express.js - Port 4000)**

## **Basic Commands**

### **1. Welcome & Routes**
```bash
curl http://localhost:4000
```

**Pretty Print:**
```bash
curl http://localhost:4000 | jq .
```

---

### **2. Get All Products**
```bash
curl http://localhost:4000/products
```

**Pretty Print:**
```bash
curl http://localhost:4000/products | jq .
```

**Count products:**
```bash
curl -s http://localhost:4000/products | jq '.products | length'
```

**Get product names:**
```bash
curl -s http://localhost:4000/products | jq '.products[].name'
```

**Get product prices:**
```bash
curl -s http://localhost:4000/products | jq '.products[].price'
```

**Save to file:**
```bash
curl http://localhost:4000/products > products_export.json
```

---

### **3. Get Product by ID (Route Parameter)**

```bash
# Get product 1001 (Laptop)
curl http://localhost:4000/products/1001

# Get product 1002 (Wireless Mouse)
curl http://localhost:4000/products/1002

# Get product 1003 (Mechanical Keyboard)
curl http://localhost:4000/products/1003

# Get product 1004 (4K Monitor)
curl http://localhost:4000/products/1004

# Get product 1005 (USB-C Cable)
curl http://localhost:4000/products/1005

# Get product 1006 (Coffee Maker)
curl http://localhost:4000/products/1006

# Get product 1007 (Desk Lamp)
curl http://localhost:4000/products/1007

# Get non-existent product (404)
curl http://localhost:4000/products/9999
```

**Pretty Print:**
```bash
curl -s http://localhost:4000/products/1001 | jq .
```

---

### **4. Create New Product (POST)**

```bash
# Basic creation
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Webcam","price":59.99,"category":"electronics"}'
```

**Create multiple products:**
```bash
# Product 1
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Desk Chair","price":199.99,"category":"furniture"}'

# Product 2
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Wireless Headphones","price":129.99,"category":"electronics"}'

# Product 3
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"USB Hub","price":39.99,"category":"accessories"}'

# Product 4 (auto-category 'general')
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Generic Item","price":19.99}'

# Product 5
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Phone Stand","price":15.99,"category":"accessories"}'
```

**Pretty Print Response:**
```bash
curl -s -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","price":99.99}' | jq .
```

---

### **5. Update Product (PUT)**

```bash
# Update Laptop price
curl -X PUT http://localhost:4000/products/1001 \
  -H "Content-Type: application/json" \
  -d '{"price":899.99}'

# Update Mouse price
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
```

**Verify update:**
```bash
curl -s http://localhost:4000/products/1001 | jq '.price'
```

---

### **6. Delete Product (DELETE)**

```bash
# Delete product 1005 (USB-C Cable)
curl -X DELETE http://localhost:4000/products/1005

# Delete product 1006 (Coffee Maker)
curl -X DELETE http://localhost:4000/products/1006

# Delete product 1007 (Desk Lamp)
curl -X DELETE http://localhost:4000/products/1007

# Try to delete already deleted item (404)
curl -X DELETE http://localhost:4000/products/1005

# Delete non-existent product (404)
curl -X DELETE http://localhost:4000/products/9999
```

**Verify deletion:**
```bash
# Count products before and after
curl -s http://localhost:4000/products | jq '.products | length'
```

---

### **7. Search Products (Query String)**

```bash
# Search for "Laptop"
curl "http://localhost:4000/search?name=laptop"

# Search for "Mouse"
curl "http://localhost:4000/search?name=mouse"

# Search for "Keyboard"
curl "http://localhost:4000/search?name=keyboard"

# Search for "Monitor"
curl "http://localhost:4000/search?name=monitor"

# Search for "Cable"
curl "http://localhost:4000/search?name=cable"

# Case-insensitive search
curl "http://localhost:4000/search?name=WIRELESS"

# Partial match
curl "http://localhost:4000/search?name=desk"

# No results
curl "http://localhost:4000/search?name=nonexistent"
```

**Pretty Print:**
```bash
curl -s "http://localhost:4000/search?name=laptop" | jq .
```

**Get count only:**
```bash
curl -s "http://localhost:4000/search?name=keyboard" | jq '.count'
```

---

### **8. Error Handling Tests**

```bash
# Missing name (should fail)
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"price":99.99}'

# Missing price (should fail)
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"No Price"}'

# Invalid JSON
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{invalid json}'

# Invalid route (404)
curl http://localhost:4000/invalid-route

# Search without parameter
curl http://localhost:4000/search

# Wrong HTTP method
curl -X PATCH http://localhost:4000/products/1001
```

---

### **9. File Info**

```bash
curl http://localhost:4000/file-info
```

**Pretty Print:**
```bash
curl http://localhost:4000/file-info | jq .
```

---

### **10. Advanced Tests**

**Show headers:**
```bash
curl -i http://localhost:4000/products
```

**Status code only:**
```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4000/products
```

**Response time:**
```bash
curl -w "Total time: %{time_total}s\n" http://localhost:4000/products
```

**Verbose:**
```bash
curl -v http://localhost:4000/products
```

**Batch processing:**
```bash
# Get all product names and prices
curl -s http://localhost:4000/products | jq '.products[] | {name, price}'

# Get average price
curl -s http://localhost:4000/products | jq '.products | map(.price) | add / length'

# Find cheapest product
curl -s http://localhost:4000/products | jq '.products | min_by(.price)'

# Find most expensive product
curl -s http://localhost:4000/products | jq '.products | max_by(.price)'
```

---

---

# **SECTION C: COMPLETE WORKFLOW EXAMPLES**

## **Example 1: Full User Workflow (Server 1)**

```bash
# Step 1: Check current users
echo "=== Current Users ==="
curl -s http://localhost:3000/users | jq '.[] | {id, name}'

# Step 2: Get specific user
echo -e "\n=== Get User #2 ==="
curl -s "http://localhost:3000/users?id=2" | jq .

# Step 3: Add new user
echo -e "\n=== Create New User ==="
curl -s -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"New User","email":"new@example.com"}' | jq .

# Step 4: Verify user was added
echo -e "\n=== All Users After Creation ==="
curl -s http://localhost:3000/users | jq '.[] | {id, name}'

# Step 5: Check file info
echo -e "\n=== File Info ==="
curl -s http://localhost:3000/file-info | jq .
```

---

## **Example 2: Full Product Workflow (Server 2)**

```bash
# Step 1: View all products
echo "=== All Products ==="
curl -s http://localhost:4000/products | jq '.products[] | {id, name, price}'

# Step 2: Get specific product
echo -e "\n=== Get Product 1001 ==="
curl -s http://localhost:4000/products/1001 | jq .

# Step 3: Create new product
echo -e "\n=== Create New Product ==="
NEW_ID=$(curl -s -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","price":49.99}' | jq '.product.id')
echo "Created product with ID: $NEW_ID"

# Step 4: Update the product
echo -e "\n=== Update Product Price ==="
curl -s -X PUT http://localhost:4000/products/1001 \
  -H "Content-Type: application/json" \
  -d '{"price":799.99}' | jq .

# Step 5: Search products
echo -e "\n=== Search for Laptop ==="
curl -s "http://localhost:4000/search?name=laptop" | jq .

# Step 6: Delete a product
echo -e "\n=== Delete Product 1005 ==="
curl -s -X DELETE http://localhost:4000/products/1005 | jq .

# Step 7: Verify deletion
echo -e "\n=== Count Products After Deletion ==="
curl -s http://localhost:4000/products | jq '.products | length'
```

---

# **SECTION D: MONITORING & DEBUGGING**

## **Monitor Server Logs**

```bash
# If running with logging
tail -f builtin.log

# or
tail -f express.log

# Show last 50 lines
tail -n 50 builtin.log

# Watch for errors
tail -f express.log | grep -i error
```

---

## **Check Running Processes**

```bash
# List all Node.js processes
ps aux | grep node

# Check specific process
ps aux | grep ex8

# Count running Node processes
ps aux | grep node | wc -l
```

---

## **Kill Servers**

```bash
# Kill by process ID
kill 12345

# Kill all Node processes
pkill node

# Kill specific server
pkill -f "ex8_node_builtin"
pkill -f "ex8_express"
```

---

## **Monitor Network Activity**

```bash
# Monitor port 3000
lsof -i :3000 -u

# Monitor port 4000
lsof -i :4000 -u

# Monitor both in real-time
watch -n 1 'lsof -i :3000,:4000'
```

---

# **SECTION E: AUTOMATED TEST SCRIPT**

Save as `test-all-commands.sh`:

```bash
#!/bin/bash

echo "========================================="
echo "AUTOMATED TEST SUITE"
echo "========================================="

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

sleep_sec=0.5

echo -e "\n${BLUE}=== SERVER 1 TESTS (Port 3000) ===${NC}\n"

echo -e "${GREEN}1. Welcome${NC}"
curl -s http://localhost:3000 | jq -r '.message'
sleep $sleep_sec

echo -e "\n${GREEN}2. Get All Users${NC}"
curl -s http://localhost:3000/users | jq 'length'
sleep $sleep_sec

echo -e "\n${GREEN}3. Get User #1${NC}"
curl -s "http://localhost:3000/users?id=1" | jq '.name'
sleep $sleep_sec

echo -e "\n${GREEN}4. Create User${NC}"
curl -s -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"AutoTest","email":"autotest@example.com"}' | jq '.message'
sleep $sleep_sec

echo -e "\n${GREEN}5. File Info${NC}"
curl -s http://localhost:3000/file-info | jq '.file'
sleep $sleep_sec

echo -e "\n${BLUE}=== SERVER 2 TESTS (Port 4000) ===${NC}\n"

echo -e "${GREEN}1. Welcome${NC}"
curl -s http://localhost:4000 | jq -r '.message'
sleep $sleep_sec

echo -e "\n${GREEN}2. Get All Products${NC}"
curl -s http://localhost:4000/products | jq '.count'
sleep $sleep_sec

echo -e "\n${GREEN}3. Get Product 1001${NC}"
curl -s http://localhost:4000/products/1001 | jq '.name'
sleep $sleep_sec

echo -e "\n${GREEN}4. Create Product${NC}"
curl -s -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"AutoTest","price":99.99}' | jq '.message'
sleep $sleep_sec

echo -e "\n${GREEN}5. Update Product${NC}"
curl -s -X PUT http://localhost:4000/products/1001 \
  -H "Content-Type: application/json" \
  -d '{"price":799.99}' | jq '.message'
sleep $sleep_sec

echo -e "\n${GREEN}6. Search Products${NC}"
curl -s "http://localhost:4000/search?name=keyboard" | jq '.count'
sleep $sleep_sec

echo -e "\n${GREEN}7. File Info${NC}"
curl -s http://localhost:4000/file-info | jq '.file'
sleep $sleep_sec

echo -e "\n========================================="
echo -e "${GREEN}✅ ALL TESTS COMPLETED${NC}"
echo "========================================="
```

**Run it:**
```bash
chmod +x test-all-commands.sh
./test-all-commands.sh
```

---

# **SECTION F: QUICK REFERENCE CHEAT SHEET**

## **Start Servers**
```bash
node ex8_node_builtin.js &
node ex8_express.js &
```

## **Server 1 Quick Commands**
```bash
curl http://localhost:3000/users                          # Get all
curl "http://localhost:3000/users?id=1"                   # Get one
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"name":"X","email":"y"}' # Create
```

## **Server 2 Quick Commands**
```bash
curl http://localhost:4000/products                       # Get all
curl http://localhost:4000/products/1001                  # Get one
curl -X POST http://localhost:4000/products -H "Content-Type: application/json" -d '{"name":"X","price":99}' # Create
curl -X PUT http://localhost:4000/products/1001 -H "Content-Type: application/json" -d '{"price":99}' # Update
curl -X DELETE http://localhost:4000/products/1001        # Delete
curl "http://localhost:4000/search?name=laptop"           # Search
```

## **Pretty Print**
```bash
curl http://localhost:3000/users | jq .
curl http://localhost:4000/products | jq .
```

## **Check Status**
```bash
lsof -i :3000
lsof -i :4000
```

## **Kill All**
```bash
pkill -f "ex8_"
```

---

## **✅ COMPREHENSIVE TESTING CHECKLIST**

- [ ] Both servers start without errors
- [ ] Port 3000 is listening
- [ ] Port 4000 is listening
- [ ] GET / returns welcome message for both
- [ ] GET /users returns array of users
- [ ] GET /users?id=1 returns single user
- [ ] POST /users creates new user
- [ ] GET /file-info returns file metadata
- [ ] GET /products returns array of products
- [ ] GET /products/1001 returns single product
- [ ] POST /products creates new product
- [ ] PUT /products/1001 updates product
- [ ] DELETE /products/1001 deletes product
- [ ] GET /search?name=laptop finds products
- [ ] Error handling returns proper status codes
- [ ] Data persists in JSON files
- [ ] UI files load in browser

---

Done! You now have **EVERY command** needed to run and test the complete application! 🎉
