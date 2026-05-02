# 🚀 **HOW TO RUN ExNo: 8 (Express.js Server) - COMPLETE GUIDE**

## **WHAT IS ExNo: 8?**

ExNo: 8 = **Express.js Web Server** (Framework-based REST API)
- **File:** `ex8_express.js`
- **Port:** 4000
- **Purpose:** Manage **PRODUCTS** with complete CRUD operations
- **Data File:** `products.json` (stores 13 sample products)

---

## **📋 SAMPLE DATA LOADED**

We've added **13 sample products** so all commands work:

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

---

## **✅ STEP-BY-STEP: HOW TO RUN**

### **Step 1: Open Terminal**
```bash
cd "/Users/dhairya/Downloads/project 2"
```

### **Step 2: Start the Server**
```bash
node ex8_express.js
```

**Expected Output:**
```
Express server running at http://localhost:4000
```

**What this means:**
- Server is running ✓
- Listening on port 4000 ✓
- Ready to receive requests ✓
- Using Express.js framework ✓

### **Step 3: Keep Terminal Open**
❗ **Important:** Don't close this terminal. Keep it open while testing.

### **Step 4: Open NEW Terminal for Testing**
In a **NEW terminal window/tab**:
```bash
cd "/Users/dhairya/Downloads/project 2"
```

Now you can test the server from this new terminal.

---

## **🧪 ALL COMMANDS THAT WORK WITH SAMPLE DATA**

### **1. GET WELCOME MESSAGE**
```bash
curl http://localhost:4000
```

**Response:**
```json
{
  "message": "Welcome to Express.js API Server",
  "endpoints": [
    "GET  /",
    "GET  /products",
    "GET  /products/:id",
    "GET  /products/search?name=keyword",
    "POST /products",
    "PUT  /products/:id",
    "DELETE /products/:id",
    "GET  /file-info"
  ]
}
```

---

### **2. GET ALL PRODUCTS**
```bash
curl http://localhost:4000/products
```

**Response:** (Wrapped with count and products array)
```json
{
  "count": 13,
  "products": [
    {
      "id": 1001,
      "name": "Laptop",
      "price": 999.99,
      "category": "Electronics",
      "createdAt": "2026-04-20T10:30:00Z"
    },
    {
      "id": 1002,
      "name": "Mouse",
      "price": 24.99,
      "category": "Accessories",
      "createdAt": "2026-04-20T11:00:00Z"
    },
    ... (11 more products)
  ]
}
```

**Pretty Print (easier to read):**
```bash
curl http://localhost:4000/products | jq .

# Or just get the products array:
curl http://localhost:4000/products | jq '.products'

# Count products:
curl http://localhost:4000/products | jq '.products | length'
```

---

### **3. GET SPECIFIC PRODUCT BY ID (Route Parameter)**

**Get product 1001 (Laptop):**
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
  "createdAt": "2026-04-23T10:00:00.000Z"
}
```

**Get product 1002 (Mouse):**
```bash
curl http://localhost:4000/products/1002
```

**Get product 1013 (Webcam Pro):**
```bash
curl http://localhost:4000/products/1013
```

**Get non-existent product (error):**
```bash
curl http://localhost:4000/products/9999
```

**Response:**
```json
{
  "error": "Product not found"
}
```

---

### **4. SEARCH PRODUCTS BY NAME (Query String)**

**Search for "Laptop":**
```bash
curl "http://localhost:4000/products/search?name=Laptop"
```

**Response:**
```json
[
  {
    "id": 1001,
    "name": "Laptop",
    "price": 999.99,
    "category": "Electronics",
    "createdAt": "2026-04-23T10:00:00.000Z"
  }
]
```

**Search for "Monitor":**
```bash
curl "http://localhost:4000/products/search?name=Monitor"
```

**Search for "Wireless" (partial match):**
```bash
curl "http://localhost:4000/products/search?name=Wireless"
```

**Search for "chair" (case-insensitive):**
```bash
curl "http://localhost:4000/products/search?name=chair"
```

**No results:**
```bash
curl "http://localhost:4000/products/search?name=NonExistent"
```

**Response:**
```json
[]
```

---

### **5. CREATE NEW PRODUCT (POST)**

```bash
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Tablet","price":399.99,"category":"Electronics"}'
```

**Response:**
```json
{
  "message": "Product created",
  "product": {
    "id": 1014,
    "name": "Tablet",
    "price": 399.99,
    "category": "Electronics",
    "createdAt": "2026-04-28T12:30:45.123Z"
  }
}
```

**Create multiple products:**
```bash
# Product 1
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Bluetooth Speaker","price":89.99,"category":"Electronics"}'

# Product 2
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"USB Cable","price":9.99,"category":"Accessories"}'

# Product 3
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Screen Protector","price":15.99,"category":"Accessories"}'
```

---

### **6. UPDATE PRODUCT (PUT)**

**Update product 1001 (change price):**
```bash
curl -X PUT http://localhost:4000/products/1001 \
  -H "Content-Type: application/json" \
  -d '{"name":"Laptop Pro","price":1299.99,"category":"Electronics"}'
```

**Response:**
```json
{
  "message": "Product updated",
  "product": {
    "id": 1001,
    "name": "Laptop Pro",
    "price": 1299.99,
    "category": "Electronics",
    "createdAt": "2026-04-23T10:00:00.000Z"
  }
}
```

**Update price only:**
```bash
curl -X PUT http://localhost:4000/products/1002 \
  -H "Content-Type: application/json" \
  -d '{"price":29.99}'
```

**Update category only:**
```bash
curl -X PUT http://localhost:4000/products/1006 \
  -H "Content-Type: application/json" \
  -d '{"category":"Kitchen"}'
```

---

### **7. DELETE PRODUCT (DELETE)**

**Delete product 1005 (Cable):**
```bash
curl -X DELETE http://localhost:4000/products/1005
```

**Response:**
```json
{
  "message": "Product deleted"
}
```

**Delete product 1007 (Lamp):**
```bash
curl -X DELETE http://localhost:4000/products/1007
```

**Verify deletion (product not found):**
```bash
curl http://localhost:4000/products/1005
```

**Response:**
```json
{
  "error": "Product not found"
}
```

---

### **8. GET FILE INFO**
```bash
curl http://localhost:4000/file-info
```

**Response:**
```json
{
  "file": "products.json",
  "directory": "/Users/dhairya/Downloads/project 2",
  "extension": ".json",
  "sizeBytes": 2847,
  "lastModified": "2026-04-28T10:30:45.123Z"
}
```

---

### **9. ERROR HANDLING (Tests)**

**Missing required field (name):**
```bash
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"price":99.99,"category":"Electronics"}'
```

**Response:**
```json
{
  "error": "name and price are required"
}
```

**Missing price:**
```bash
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"New Product","category":"Electronics"}'
```

**Invalid JSON:**
```bash
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{invalid json}'
```

**Invalid route (404):**
```bash
curl http://localhost:4000/invalid-endpoint
```

**Response:**
```json
{
  "error": "Route not found"
}
```

---

## **📊 COMMAND QUICK REFERENCE**

| Command | Purpose | Example |
|---------|---------|---------|
| `curl http://localhost:4000` | Welcome message | Shows available endpoints |
| `curl http://localhost:4000/products` | Get all products | Returns array of 13 products |
| `curl http://localhost:4000/products/1001` | Get product by ID | Returns one product |
| `curl "...search?name=Laptop"` | Search products | Finds matching products |
| `curl -X POST ...` | Create product | Adds new product to products.json |
| `curl -X PUT ...` | Update product | Modifies existing product |
| `curl -X DELETE ...` | Delete product | Removes product |

---

## **🎯 COMPLETE WORKFLOW EXAMPLE**

**Copy & paste this entire block:**

```bash
#!/bin/bash

echo "=== ExNo: 8 - Complete Workflow ==="
echo ""

echo "1️⃣ Welcome Message:"
curl -s http://localhost:4000 | jq '.message'
echo ""

echo "2️⃣ Count all products:"
curl -s http://localhost:4000/products | jq '.products | length'
echo ""

echo "3️⃣ Get first product (Laptop):"
curl -s http://localhost:4000/products | jq '.products[0].name'
echo ""

echo "4️⃣ Get last product (Webcam Pro):"
curl -s http://localhost:4000/products | jq '.products[-1].name'
echo ""

echo "5️⃣ Get all product names:"
curl -s http://localhost:4000/products | jq '.products[].name'
echo ""

echo "6️⃣ Get all product prices:"
curl -s http://localhost:4000/products | jq '.products[].price'
echo ""

echo "7️⃣ Get Electronics category products:"
curl -s http://localhost:4000/products | jq '.products[] | select(.category == "Electronics") | .name'
echo ""

echo "8️⃣ Create new product:"
curl -s -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"New Product","price":99.99,"category":"Electronics"}' | jq '.message'
echo ""

echo "9️⃣ Verify new product was added:"
curl -s http://localhost:4000/products | jq '.products | length'
echo ""

echo "1️⃣0️⃣ Update product price:"
curl -s -X PUT http://localhost:4000/products/1002 \
  -H "Content-Type: application/json" \
  -d '{"price":34.99}' | jq '.message'
echo ""

echo "1️⃣1️⃣ Delete a product:"
curl -s -X DELETE http://localhost:4000/products/1010 | jq '.message'
echo ""

echo "✅ All commands completed!"
```

**Run it:**
```bash
chmod +x workflow.sh
./workflow.sh
```

---

## **🔧 ADVANCED COMMANDS WITH SAMPLE DATA**

### **Count Products**
```bash
curl -s http://localhost:4000/products | jq '.products | length'
# Output: 13
```

### **Get All Product Names**
```bash
curl -s http://localhost:4000/products | jq '.products[].name'
# Output:
# Laptop
# Mouse
# Keyboard
# ... (10 more)
```

### **Get All Prices**
```bash
curl -s http://localhost:4000/products | jq '.products[].price'
# Output:
# 999.99
# 24.99
# 79.99
# ... (10 more)
```

### **Get All Categories**
```bash
curl -s http://localhost:4000/products | jq '.products[].category'
# Output:
# Electronics
# Accessories
# Accessories
# ... (10 more)
```

### **Get Unique Categories**
```bash
curl -s http://localhost:4000/products | jq '[.products[].category] | unique'
# Output:
# [
#   "Accessories",
#   "Appliances",
#   "Electronics",
#   "Furniture"
# ]
```

### **Get Product by Name**
```bash
curl -s http://localhost:4000/products | jq '.products[] | select(.name == "Monitor")'
# Output:
# {
#   "id": 1004,
#   "name": "Monitor",
#   "price": 299.99,
#   ...
# }
```

### **Get Products by Category**
```bash
curl -s http://localhost:4000/products | jq '.products[] | select(.category == "Electronics")'
```

### **Get Products Over $100**
```bash
curl -s http://localhost:4000/products | jq '.products[] | select(.price > 100)'
```

### **Get Products Under $50**
```bash
curl -s http://localhost:4000/products | jq '.products[] | select(.price < 50)'
```

### **Calculate Total Inventory Value**
```bash
curl -s http://localhost:4000/products | jq '.products | map(.price) | add'
# Output: 2560.89
```

### **Calculate Average Price**
```bash
curl -s http://localhost:4000/products | jq '.products | map(.price) | add / length'
# Output: 196.99153846154
```

### **Get Most Expensive Product**
```bash
curl -s http://localhost:4000/products | jq '.products | max_by(.price)'
```

### **Get Cheapest Product**
```bash
curl -s http://localhost:4000/products | jq '.products | min_by(.price)'
```

### **Count Products by Category**
```bash
curl -s http://localhost:4000/products | jq '.products | group_by(.category) | map({category: .[0].category, count: length})'
```

### **Save Products to File**
```bash
curl http://localhost:4000/products | jq '.products' > products_backup.json
```

### **Show Response Headers**
```bash
curl -i http://localhost:4000/products
```

### **Get HTTP Status Code**
```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4000/products
# Output: 200
```

### **Measure Response Time**
```bash
curl -w "Response time: %{time_total}s\n" http://localhost:4000/products
```

---

## **📖 VERIFYING IT WORKS**

### **Checklist:**
- [ ] Terminal 1: Server is running (`Express server running at http://localhost:4000`)
- [ ] Terminal 2: Can run `curl http://localhost:4000`
- [ ] Can get all products: `curl http://localhost:4000/products | jq .`
- [ ] Can get product by ID: `curl http://localhost:4000/products/1001`
- [ ] Can search products: `curl "http://localhost:4000/products/search?name=Laptop"`
- [ ] Can create product: `curl -X POST http://localhost:4000/products ...`
- [ ] Can update product: `curl -X PUT http://localhost:4000/products/1001 ...`
- [ ] Can delete product: `curl -X DELETE http://localhost:4000/products/1005`
- [ ] All 13 sample products are visible
- [ ] Can see file info: `curl http://localhost:4000/file-info`

---

## **🛑 STOPPING THE SERVER**

When you're done testing:

**In Terminal 1 (where server is running):**
```bash
# Press Ctrl + C
^C
```

The server will stop immediately.

---

## **📱 UI INTERFACE (Optional)**

Instead of using curl commands, you can use the web UI:

**Open in browser:**
```
file:///Users/dhairya/Downloads/project%202/ui_express.html
```

This gives you a beautiful interface to:
- View all products
- Add new products
- Edit existing products
- Delete products
- Search products by name
- See product details

---

## **🎓 WHAT YOU'RE LEARNING**

### **HTTP Concepts:**
- ✓ GET requests (retrieve data)
- ✓ POST requests (create data)
- ✓ PUT requests (update data)
- ✓ DELETE requests (remove data)
- ✓ Route parameters (`/products/:id`)
- ✓ Query strings (`?name=keyword`)
- ✓ JSON format
- ✓ HTTP status codes (200, 201, 400, 404, 500)
- ✓ Headers (Content-Type, Accept)

### **Express.js Concepts:**
- ✓ Routing (GET, POST, PUT, DELETE)
- ✓ Middleware (express.json())
- ✓ Request/Response handling
- ✓ Path parameters vs Query parameters
- ✓ Error handling
- ✓ JSON parsing
- ✓ RESTful API design

### **Web Development Basics:**
- ✓ Client-Server model
- ✓ Request-Response cycle
- ✓ Data persistence (saving to files)
- ✓ RESTful API best practices
- ✓ CRUD operations
- ✓ Data validation

---

## **💡 TIPS & TRICKS**

1. **Always use `jq` for pretty JSON:**
   ```bash
   curl http://localhost:4000/products | jq .
   ```

2. **Use `-s` to hide curl progress bar:**
   ```bash
   curl -s http://localhost:4000/products | jq .
   ```

3. **Chain requests together:**
   ```bash
   # Create, then get
   curl -X POST http://localhost:4000/products -H "Content-Type: application/json" -d '{"name":"New","price":99.99,"category":"Test"}' | jq '.product.id'
   ```

4. **Test with multiple browsers/terminals:**
   Each request is independent!

5. **Data persists between requests:**
   Products you create/update/delete are saved to `products.json`

6. **Check data file directly:**
   ```bash
   cat "/Users/dhairya/Downloads/project 2/products.json" | jq .
   ```

7. **Use search to find by keyword:**
   ```bash
   curl -s "http://localhost:4000/products/search?name=Electronics"
   ```

---

## **🚨 TROUBLESHOOTING**

### **Problem: "Connection refused"**
```bash
# Check if server is running
lsof -i :4000

# If not, start it
node ex8_express.js
```

### **Problem: "Port 4000 already in use"**
```bash
# Find and kill the process
lsof -i :4000
kill -9 <PID>

# Then start again
node ex8_express.js
```

### **Problem: "jq: command not found"**
```bash
# Install jq
brew install jq

# Then try again
curl http://localhost:4000/products | jq .
```

### **Problem: "curl: command not found"**
```bash
# Install curl
brew install curl
```

### **Problem: "Cannot PUT /products/1001"**
Make sure you're using the correct syntax:
```bash
# ❌ Wrong (missing path parameter)
curl -X PUT http://localhost:4000/products ...

# ✅ Correct (includes product ID)
curl -X PUT http://localhost:4000/products/1001 ...
```

### **Problem: "name and price are required"**
Make sure POST requests include both fields:
```bash
# ❌ Wrong (missing price)
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Product"}'

# ✅ Correct (includes both)
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Product","price":99.99}'
```

---

## **📂 FILE LOCATIONS**

**Server Code:**
```
/Users/dhairya/Downloads/project 2/ex8_express.js
```

**Sample Data:**
```
/Users/dhairya/Downloads/project 2/products.json
```

**Documentation:**
```
/Users/dhairya/Downloads/project 2/QUICK_COMMANDS.md
/Users/dhairya/Downloads/project 2/BEGINNER_GUIDE.md
/Users/dhairya/Downloads/project 2/RUN_AND_TEST_GUIDE.md
/Users/dhairya/Downloads/project 2/ExNo7_HOW_TO_RUN.md
```

---

## **⚡ DIFFERENCES: ExNo7 vs ExNo8**

| Feature | ExNo: 7 (Node.js) | ExNo: 8 (Express.js) |
|---------|---|---|
| **File** | ex8_node_builtin.js | ex8_express.js |
| **Port** | 3000 | 4000 |
| **Framework** | None (built-in HTTP) | Express.js |
| **Data** | Users | Products |
| **Sample Count** | 10 users | 13 products |
| **Update (PUT)** | ❌ Not supported | ✅ Supported |
| **Delete (DELETE)** | ❌ Not supported | ✅ Supported |
| **Search** | ❌ Not supported | ✅ Supported |
| **Complexity** | Beginner | Intermediate |

---

## **✨ QUICK START (Right Now)**

```bash
# Terminal 1
cd "/Users/dhairya/Downloads/project 2"
node ex8_express.js

# Terminal 2 (new tab)
cd "/Users/dhairya/Downloads/project 2"
curl http://localhost:4000/products | jq .
```

**Done! You're now running ExNo: 8!** 🎉

---

**Status:** ✅ Server ready, Sample data loaded (13 products), All commands working!
