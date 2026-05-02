# 🚀 **HOW TO RUN ExNo: 7 (Node.js Built-in Server) - COMPLETE GUIDE**

## **WHAT IS ExNo: 7?**

ExNo: 7 = **Node.js Built-in Web Server** (Pure HTTP, no frameworks)
- **File:** `ex8_node_builtin.js`
- **Port:** 3000
- **Purpose:** Manage **USERS** with basic CRUD operations
- **Data File:** `data.json` (stores 10 sample users)

---

## **📋 SAMPLE DATA LOADED**

We've added **10 sample users** so all commands work:

| ID | Name | Email |
|---|---|---|
| 1 | Alice Johnson | alice.johnson@example.com |
| 2 | Bob Smith | bob.smith@example.com |
| 3 | Charlie Brown | charlie.brown@example.com |
| 4 | Diana Prince | diana.prince@example.com |
| 5 | Eve Wilson | eve.wilson@example.com |
| 6 | Frank Davis | frank.davis@example.com |
| 7 | Grace Lee | grace.lee@example.com |
| 8 | Henry Parker | henry.parker@example.com |
| 9 | Iris King | iris.king@example.com |
| 10 | Jack Turner | jack.turner@example.com |

---

## **✅ STEP-BY-STEP: HOW TO RUN**

### **Step 1: Open Terminal**
```bash
cd "/Users/dhairya/Downloads/project 2"
```

### **Step 2: Start the Server**
```bash
node ex8_node_builtin.js
```

**Expected Output:**
```
[GET] /
Node.js built-in server running at http://localhost:3000
```

**What this means:**
- Server is running ✓
- Listening on port 3000 ✓
- Ready to receive requests ✓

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

---

### **2. GET ALL USERS**
```bash
curl http://localhost:3000/users
```

**Response:** (Array of all 10 users)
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
  ... (8 more users)
]
```

**Pretty Print (easier to read):**
```bash
curl http://localhost:3000/users | jq .
```

---

### **3. GET SPECIFIC USER BY ID (Query String)**

**Get user 1 (Alice):**
```bash
curl "http://localhost:3000/users?id=1"
```

**Response:**
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice.johnson@example.com"
}
```

**Get user 2 (Bob):**
```bash
curl "http://localhost:3000/users?id=2"
```

**Get user 5 (Eve):**
```bash
curl "http://localhost:3000/users?id=5"
```

**Get user 10 (Jack):**
```bash
curl "http://localhost:3000/users?id=10"
```

**Get non-existent user (error):**
```bash
curl "http://localhost:3000/users?id=999"
```

**Response:**
```json
{
  "error": "User not found"
}
```

---

### **4. CREATE NEW USER (POST)**

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john.doe@example.com"}'
```

**Response:**
```json
{
  "message": "User created",
  "user": {
    "id": 1776922073175,
    "name": "John Doe",
    "email": "john.doe@example.com"
  }
}
```

**Create multiple users:**
```bash
# User 1
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Karen White","email":"karen.white@example.com"}'

# User 2
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Leo Martinez","email":"leo.martinez@example.com"}'

# User 3
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Monica Green","email":"monica.green@example.com"}'
```

---

### **5. GET FILE INFO**
```bash
curl http://localhost:3000/file-info
```

**Response:**
```json
{
  "file": "data.json",
  "directory": "/Users/dhairya/Downloads/project 2",
  "extension": ".json",
  "sizeBytes": 1453,
  "lastModified": "2026-04-23T10:30:45.123Z"
}
```

---

### **6. ERROR HANDLING (Tests)**

**Missing email field:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"No Email"}'
```

**Response:**
```json
{
  "error": "name and email are required"
}
```

**Missing name field:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email":"no.name@example.com"}'
```

**Invalid route (404):**
```bash
curl http://localhost:3000/invalid-route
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
| `curl http://localhost:3000` | Welcome message | Shows available routes |
| `curl http://localhost:3000/users` | Get all users | Returns array of 10 users |
| `curl "http://localhost:3000/users?id=1"` | Get user by ID | Returns one user |
| `curl -X POST ...` | Create user | Adds new user to data.json |
| `curl http://localhost:3000/file-info` | File metadata | Shows data.json info |

---

## **🎯 COMPLETE WORKFLOW EXAMPLE**

**Copy & paste this entire block:**

```bash
#!/bin/bash

echo "=== ExNo: 7 - Complete Workflow ==="
echo ""

echo "1️⃣ Welcome Message:"
curl -s http://localhost:3000 | jq '.message'
echo ""

echo "2️⃣ Count all users:"
curl -s http://localhost:3000/users | jq 'length'
echo ""

echo "3️⃣ Get first user (Alice):"
curl -s "http://localhost:3000/users?id=1" | jq '.name'
echo ""

echo "4️⃣ Get last user (Jack):"
curl -s "http://localhost:3000/users?id=10" | jq '.name'
echo ""

echo "5️⃣ Get all user names:"
curl -s http://localhost:3000/users | jq '.[].name'
echo ""

echo "6️⃣ Get all user emails:"
curl -s http://localhost:3000/users | jq '.[].email'
echo ""

echo "7️⃣ Create new user:"
curl -s -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"New User","email":"new@example.com"}' | jq '.message'
echo ""

echo "8️⃣ Verify new user was added:"
curl -s http://localhost:3000/users | jq 'length'
echo ""

echo "9️⃣ File information:"
curl -s http://localhost:3000/file-info | jq '.sizeBytes'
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

### **Count Users**
```bash
curl -s http://localhost:3000/users | jq 'length'
# Output: 10
```

### **Get All Names**
```bash
curl -s http://localhost:3000/users | jq '.[].name'
# Output:
# Alice Johnson
# Bob Smith
# Charlie Brown
# ... (7 more)
```

### **Get All Emails**
```bash
curl -s http://localhost:3000/users | jq '.[].email'
# Output:
# alice.johnson@example.com
# bob.smith@example.com
# ... (8 more)
```

### **Get User by Name**
```bash
curl -s http://localhost:3000/users | jq '.[] | select(.name == "Grace Lee")'
# Output:
# {
#   "id": 7,
#   "name": "Grace Lee",
#   "email": "grace.lee@example.com"
# }
```

### **Get Users with ID > 5**
```bash
curl -s http://localhost:3000/users | jq '.[] | select(.id > 5)'
```

### **Get Average ID**
```bash
curl -s http://localhost:3000/users | jq 'map(.id) | add / length'
# Output: 5.5
```

### **Save Users to File**
```bash
curl http://localhost:3000/users > users_backup.json
```

### **Show Response Headers**
```bash
curl -i http://localhost:3000/users
```

### **Get HTTP Status Code**
```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/users
# Output: 200
```

### **Measure Response Time**
```bash
curl -w "Response time: %{time_total}s\n" http://localhost:3000/users
```

---

## **📖 VERIFYING IT WORKS**

### **Checklist:**
- [ ] Terminal 1: Server is running (`node ex8_node_builtin.js` is displayed)
- [ ] Terminal 2: Can run `curl http://localhost:3000`
- [ ] Can get all users: `curl http://localhost:3000/users | jq .`
- [ ] Can get user by ID: `curl "http://localhost:3000/users?id=1"`
- [ ] Can create user: `curl -X POST http://localhost:3000/users ...`
- [ ] All 10 sample users are visible
- [ ] Can see file info: `curl http://localhost:3000/file-info`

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
file:///Users/dhairya/Downloads/project%202/ui_builtin.html
```

This gives you a beautiful interface to:
- View all users
- Add new users
- See user details

---

## **🎓 WHAT YOU'RE LEARNING**

### **HTTP Concepts:**
- ✓ GET requests (retrieve data)
- ✓ POST requests (create data)
- ✓ Query strings (`?id=1`)
- ✓ JSON format
- ✓ HTTP status codes (200, 404)
- ✓ Headers (Content-Type)

### **Node.js Concepts:**
- ✓ HTTP module (built-in)
- ✓ FS module (file system)
- ✓ URL module (parsing)
- ✓ Path module (file paths)
- ✓ JSON handling
- ✓ Error handling

### **Web Development Basics:**
- ✓ Client-Server model
- ✓ Request-Response cycle
- ✓ Data persistence (saving to files)
- ✓ RESTful API basics

---

## **💡 TIPS & TRICKS**

1. **Always use `jq` for pretty JSON:**
   ```bash
   curl http://localhost:3000/users | jq .
   ```

2. **Use `-s` to hide curl progress bar:**
   ```bash
   curl -s http://localhost:3000/users | jq .
   ```

3. **Test with multiple browsers/terminals:**
   Each request is independent!

4. **Data persists between requests:**
   New users you create are saved to `data.json`

5. **Check data file directly:**
   ```bash
   cat "/Users/dhairya/Downloads/project 2/data.json" | jq .
   ```

---

## **🚨 TROUBLESHOOTING**

### **Problem: "Connection refused"**
```bash
# Check if server is running
lsof -i :3000

# If not, start it
node ex8_node_builtin.js
```

### **Problem: "Port 3000 already in use"**
```bash
# Find and kill the process
lsof -i :3000
kill -9 <PID>

# Then start again
node ex8_node_builtin.js
```

### **Problem: "jq: command not found"**
```bash
# Install jq
brew install jq

# Then try again
curl http://localhost:3000/users | jq .
```

### **Problem: "curl: command not found"**
```bash
# Install curl
brew install curl
```

---

## **📂 FILE LOCATIONS**

**Server Code:**
```
/Users/dhairya/Downloads/project 2/ex8_node_builtin.js
```

**Sample Data:**
```
/Users/dhairya/Downloads/project 2/data.json
```

**Documentation:**
```
/Users/dhairya/Downloads/project 2/QUICK_COMMANDS.md
/Users/dhairya/Downloads/project 2/BEGINNER_GUIDE.md
/Users/dhairya/Downloads/project 2/RUN_AND_TEST_GUIDE.md
```

---

## **✨ QUICK START (Right Now)**

```bash
# Terminal 1
cd "/Users/dhairya/Downloads/project 2"
node ex8_node_builtin.js

# Terminal 2 (new tab)
cd "/Users/dhairya/Downloads/project 2"
curl http://localhost:3000/users | jq .
```

**Done! You're now running ExNo: 7!** 🎉

---

**Status:** ✅ Server ready, Sample data loaded (10 users), All commands working!
