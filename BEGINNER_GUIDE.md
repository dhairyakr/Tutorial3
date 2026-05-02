# 📚 COMPLETE BEGINNER'S GUIDE - Start to Finish

## **WHAT WE ARE DOING?**

We have created **TWO different web servers** to learn how to build web applications in Node.js:

### **Server 1: NODE.JS BUILT-IN (ExNo: 7)**
**Concept:** Build a web server using ONLY Node.js built-in modules (no external libraries)
- Uses: `http`, `fs`, `path`, `url` modules
- Port: **3000**
- Purpose: Manage **USERS** (name, email, id)
- Data stored in: **data.json** file

### **Server 2: EXPRESS.JS (ExNo: 8)**
**Concept:** Build a web server using EXPRESS framework (easier, cleaner code)
- Uses: `express` library + `fs`, `path` modules
- Port: **4000**
- Purpose: Manage **PRODUCTS** (name, price, category, id)
- Data stored in: **products.json** file

---

## 🎯 **BASIC CONCEPT - HOW THEY WORK**

### **What is a Web Server?**
A web server listens for requests from clients (browser, curl, etc.) and sends back responses.

```
Client (You) → Request (What do you want?) → Server (Port 3000 or 4000)
                                                    ↓
                                            [Process the request]
                                            [Find or create data]
                                                    ↓
Server → Response (Here's your answer!) → Client (You receive data)
```

### **Example:**
```
You: "Give me all users please!"
Request goes to: http://localhost:3000/users
Server processes it
Response back: [
  {"id": 1, "name": "Alice", "email": "alice@example.com"},
  {"id": 2, "name": "Bob", "email": "bob@example.com"}
]
```

---

## 📂 **WHAT FILES WE CREATED**

```
Project Folder: /Users/dhairya/Downloads/project 2/

Main Files:
├── ex8_node_builtin.js    ← Server 1 (Pure Node.js, Port 3000)
├── ex8_express.js         ← Server 2 (Express.js, Port 4000)
├── ui_builtin.html        ← Beautiful interface for Server 1
├── ui_express.html        ← Beautiful interface for Server 2
├── data.json              ← Database for Server 1 (Users)
├── products.json          ← Database for Server 2 (Products)
├── package.json           ← Dependencies
└── README.md              ← Full documentation
```

---

## 💾 **SAMPLE DATA WE HAVE**

### **data.json (Users - Server 1)**
```json
[
  {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice.johnson@example.com"
  },
  {
    "id": 2,
    "name": "Bob Smith",
    "email": "bob.smith@example.com"
  },
  {
    "id": 3,
    "name": "Charlie Brown",
    "email": "charlie.brown@example.com"
  }
]
```

### **products.json (Products - Server 2)**
```json
[
  {
    "id": 1001,
    "name": "Laptop",
    "price": 999.99,
    "category": "electronics"
  },
  {
    "id": 1002,
    "name": "Wireless Mouse",
    "price": 29.99,
    "category": "accessories"
  }
]
```

---

## 🚀 **HOW TO RUN THE SERVERS**

### **Step 1: Open Terminal**
Open your terminal and navigate to the project:

```bash
cd "/Users/dhairya/Downloads/project 2"
```

### **Step 2: Start Server 1 (Node.js Built-in)**
```bash
node ex8_node_builtin.js
```

**What you'll see:**
```
Node.js built-in server running at http://localhost:3000
```

### **Step 3: Start Server 2 (Express.js) - In a NEW Terminal**
```bash
# Open a NEW terminal window/tab
node ex8_express.js
```

**What you'll see:**
```
Express server running at http://localhost:4000
```

### **Now Both Servers Are Running!** ✅

---

## 🧪 **HOW TO TEST & EXECUTE**

### **Option 1: Using Your Browser (Easiest)**

#### **For Server 1 (Node.js - Port 3000):**
Open in browser:
```
file:///Users/dhairya/Downloads/project%202/ui_builtin.html
```
You'll see a beautiful interface to:
- View all users
- Add new users
- Delete users

#### **For Server 2 (Express - Port 4000):**
Open in browser:
```
file:///Users/dhairya/Downloads/project%202/ui_express.html
```
You'll see a beautiful interface to:
- View all products
- Add new products
- Update products
- Delete products
- Search products

---

### **Option 2: Using Terminal Commands (curl)**

**What is curl?** It's a tool to send requests to web servers from the terminal.

#### **Testing Server 1 (Node.js, Port 3000):**

**TEST 1: Get Welcome Message**
```bash
curl http://localhost:3000
```
**Response:**
```json
{
  "message": "Welcome to Node.js Built-in API Server",
  "routes": [
    "GET  /",
    "GET  /users",
    "GET  /users?id=1",
    "POST /users",
    "GET  /file-info"
  ]
}
```

**TEST 2: Get All Users**
```bash
curl http://localhost:3000/users
```
**Response:** (array of all users)
```json
[
  {"id": 1, "name": "Alice Johnson", "email": "alice.johnson@example.com"},
  {"id": 2, "name": "Bob Smith", "email": "bob.smith@example.com"},
  {"id": 3, "name": "Charlie Brown", "email": "charlie.brown@example.com"}
]
```

**TEST 3: Get One User by ID**
```bash
curl http://localhost:3000/users?id=1
```
**Response:**
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice.johnson@example.com"
}
```

**TEST 4: Create New User (POST)**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Frank Davis","email":"frank.davis@example.com"}'
```
**What happens:** A new user is created and saved to data.json

**TEST 5: Get File Information**
```bash
curl http://localhost:3000/file-info
```
**Response:** Shows file metadata (size, location, etc.)

---

#### **Testing Server 2 (Express, Port 4000):**

**TEST 1: Get Welcome Message**
```bash
curl http://localhost:4000
```

**TEST 2: Get All Products**
```bash
curl http://localhost:4000/products
```

**TEST 3: Get One Product by ID**
```bash
curl http://localhost:4000/products/1001
```

**TEST 4: Create New Product (POST)**
```bash
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Webcam","price":59.99,"category":"electronics"}'
```

**TEST 5: Update Product Price (PUT)**
```bash
curl -X PUT http://localhost:4000/products/1001 \
  -H "Content-Type: application/json" \
  -d '{"price":899.99}'
```

**TEST 6: Delete Product (DELETE)**
```bash
curl -X DELETE http://localhost:4000/products/1002
```

**TEST 7: Search Products by Name**
```bash
curl "http://localhost:4000/search?name=laptop"
```

**TEST 8: Get File Information**
```bash
curl http://localhost:4000/file-info
```

---

## 🔑 **KEY CONCEPTS EXPLAINED**

### **What's a "Route"?**
A route is like a command. When you say:
- `GET /users` → "Give me all users"
- `GET /users?id=1` → "Give me user with ID 1"
- `POST /users` → "Create a new user"

### **What's HTTP Method?**
- **GET** → "Get data" (read only)
- **POST** → "Create new data"
- **PUT** → "Update existing data"
- **DELETE** → "Remove data"

### **What's a Query String?**
The `?` part in a URL:
```
http://localhost:3000/users?id=1
                             ^^^^
                        Query string
```

### **What's a Route Parameter?**
Part of the URL path:
```
http://localhost:4000/products/1001
                               ^^^^
                          Route parameter
```

### **What's JSON?**
Data format that looks like JavaScript objects:
```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "age": 25
}
```

---

## 📊 **COMPARISON TABLE**

| Feature | Server 1 (Port 3000) | Server 2 (Port 4000) |
|---------|----------------------|----------------------|
| **Library** | Node.js built-in | Express.js |
| **Data Type** | Users | Products |
| **Database** | data.json | products.json |
| **GET All** | `/users` | `/products` |
| **GET One** | `/users?id=1` (query) | `/products/1001` (parameter) |
| **CREATE** | `POST /users` | `POST /products` |
| **UPDATE** | ❌ Not available | `PUT /products/1001` |
| **DELETE** | ❌ Not available | `DELETE /products/1001` |
| **SEARCH** | ❌ Not available | `GET /search?name=...` |

---

## 💡 **STEP-BY-STEP EXAMPLE - COMPLETE WORKFLOW**

### **Scenario: Add a new user and verify it was saved**

#### **Step 1: Make sure Server 1 is running**
```bash
node ex8_node_builtin.js
# Should print: Node.js built-in server running at http://localhost:3000
```

#### **Step 2: Get current users**
```bash
curl http://localhost:3000/users | jq .
# Shows all users before adding
```

#### **Step 3: Add a new user**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Grace Lee","email":"grace.lee@example.com"}'

# Response:
# {
#   "message": "User created",
#   "user": {
#     "id": 1680000000000,
#     "name": "Grace Lee",
#     "email": "grace.lee@example.com"
#   }
# }
```

#### **Step 4: Verify the user was saved**
```bash
curl http://localhost:3000/users | jq .
# Should show Grace Lee in the list now!
```

#### **Step 5: Get just that user by ID**
```bash
curl "http://localhost:3000/users?id=1680000000000"
# Returns only Grace Lee's data
```

#### **Step 6: Check data.json file**
```bash
cat "/Users/dhairya/Downloads/project 2/data.json" | jq .
# Shows the actual JSON file with the new user saved
```

---

## 🎬 **COMPLETE EXECUTION WALKTHROUGH**

### **Entire Process (Copy & Paste):**

```bash
# ============ STEP 1: Navigate to project =============
cd "/Users/dhairya/Downloads/project 2"

# ============ STEP 2: Start Server 1 =============
# Terminal 1
node ex8_node_builtin.js &

# ============ STEP 3: Start Server 2 =============
# Terminal 2
node ex8_express.js &

# ============ STEP 4: Wait 2 seconds for servers to start =============
sleep 2

# ============ STEP 5: Test Server 1 (Port 3000) =============
echo "=== SERVER 1 TESTS ===" 
curl http://localhost:3000
curl http://localhost:3000/users
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com"}'

# ============ STEP 6: Test Server 2 (Port 4000) =============
echo "=== SERVER 2 TESTS ==="
curl http://localhost:4000
curl http://localhost:4000/products
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Product","price":99.99}'

# ============ STEP 7: Use the UI =============
# Open browser and visit:
# http://localhost:3000 (Won't work - need the HTML file)
# So open:
file:///Users/dhairya/Downloads/project%202/ui_builtin.html
file:///Users/dhairya/Downloads/project%202/ui_express.html
```

---

## 🔍 **HOW TO SEE PRETTY JSON OUTPUT**

By default, curl output is hard to read. Use `jq` to make it pretty:

```bash
# Without jq (ugly):
curl http://localhost:3000/users

# With jq (pretty):
curl http://localhost:3000/users | jq .

# Get just names:
curl http://localhost:3000/users | jq '.[].name'

# Pretty print with colors:
curl http://localhost:3000/products | jq --color-output .
```

---

## ✅ **VERIFICATION CHECKLIST**

After running, verify everything works:

- [ ] Can I see "Node.js built-in server running" message?
- [ ] Can I see "Express server running" message?
- [ ] Can I curl http://localhost:3000/users?
- [ ] Can I curl http://localhost:4000/products?
- [ ] Can I open ui_builtin.html in browser?
- [ ] Can I open ui_express.html in browser?
- [ ] Can I see users in the UI?
- [ ] Can I see products in the UI?
- [ ] Can I add a new user via API?
- [ ] Can I add a new product via API?

---

## 🛑 **TROUBLESHOOTING**

### **Problem: "Address already in use"**
It means port 3000 or 4000 is already taken.
```bash
# Kill the process using port 3000
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill the process using port 4000
lsof -i :4000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### **Problem: "curl: command not found"**
You need to install curl:
```bash
# Mac
brew install curl

# Linux
sudo apt-get install curl
```

### **Problem: "jq: command not found"**
You need to install jq:
```bash
# Mac
brew install jq

# Linux
sudo apt-get install jq
```

### **Problem: Servers won't start**
```bash
# Check if Node.js is installed
node --version

# Check syntax
node -c ex8_node_builtin.js
node -c ex8_express.js
```

---

## 🎓 **WHAT EACH MODULE DOES**

### **Server 1 (Node.js Built-in) - The Modules Used:**

1. **http** → Creates a web server that listens on port 3000
2. **fs** → Reads and writes data.json file
3. **path** → Helps work with file paths safely
4. **url** → Parses the URL and query strings

### **Server 2 (Express.js) - The Modules Used:**

1. **express** → Framework that makes routing easy
2. **fs** → Reads and writes products.json file
3. **path** → Helps work with file paths safely

---

## 📈 **Data Flow Diagram**

### **When you GET /users:**
```
You send request
       ↓
Server receives: "Give me /users"
       ↓
Server opens data.json file
       ↓
Server reads JSON data
       ↓
Server sends JSON back to you
       ↓
You see: [{"id":1, "name":"Alice"}, ...]
```

### **When you POST /users:**
```
You send: {"name":"Grace","email":"grace@example.com"}
       ↓
Server receives request
       ↓
Server validates data (name and email must exist)
       ↓
Server reads current data.json
       ↓
Server adds new user to array
       ↓
Server saves updated data to data.json
       ↓
Server sends confirmation back to you
```

---

## 🎯 **QUICK START CHEAT SHEET**

### **In Terminal 1:**
```bash
cd "/Users/dhairya/Downloads/project 2"
node ex8_node_builtin.js
```

### **In Terminal 2:**
```bash
cd "/Users/dhairya/Downloads/project 2"
node ex8_express.js
```

### **In Terminal 3 (Testing):**
```bash
# Test Server 1
curl http://localhost:3000/users | jq .

# Test Server 2
curl http://localhost:4000/products | jq .

# Add user to Server 1
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Your Name","email":"your@email.com"}'

# Add product to Server 2
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Your Product","price":99.99}'
```

### **In Browser:**
```
http://localhost:3000 (won't work - need HTML file)
file:///Users/dhairya/Downloads/project%202/ui_builtin.html

http://localhost:4000 (won't work - need HTML file)
file:///Users/dhairya/Downloads/project%202/ui_express.html
```

---

## ✨ **SUMMARY**

You have created a **complete web application** with:

1. **Two working web servers** running on different ports
2. **Two databases** storing data in JSON files
3. **Two beautiful UIs** for interacting with the servers
4. **CRUD operations** - Create, Read, Update, Delete
5. **Search functionality** - Find products by name
6. **Error handling** - Proper HTTP status codes

This is a **complete learning project** for web development! 🎉

