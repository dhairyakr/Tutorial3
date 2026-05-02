# 🚀 **HOW TO RUN ex7_node_builtin.js - QUICK START GUIDE**

## **WHAT IS ex7_node_builtin.js?**

**ex7_node_builtin.js** = A Node.js Web Server using **only built-in modules**
- **Port:** 3000
- **Purpose:** Handle HTTP requests without Express.js
- **Data Storage:** `data.json` (JSON file with users)
- **Built-in Modules:** http, fs, path, url (NO external frameworks)

---

## **📖 REQUIREMENTS MET**

This file demonstrates:
> "Give a simple Node.js-based web development example that demonstrates how to handle various built-in APIs (modules) in Node.js — like HTTP, File System (fs), Path, and URL — without Express.js, to show how Node alone can manage web requests."

---

## **✅ QUICK START**

### **Step 1: Open Terminal**
```bash
cd "/Users/dhairya/Downloads/project 2"
```

### **Step 2: Start the Server**
```bash
node ex7_node_builtin.js
```

**Expected Output:**
```
Server running on port 3000
Server listening at http://localhost:3000
```

### **Step 3: Keep Terminal Open**
❗ Don't close this terminal while testing.

### **Step 4: Open Another Terminal to Test**
```bash
cd "/Users/dhairya/Downloads/project 2"
```

---

## **🧪 TEST THESE COMMANDS**

### **1. Welcome Message**
```bash
curl http://localhost:3000
```

### **2. Get All Users**
```bash
curl http://localhost:3000/users | jq .
```

### **3. Get Specific User**
```bash
curl "http://localhost:3000/users?id=1"
```

### **4. Create New User**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com"}'
```

### **5. Get File Information**
```bash
curl http://localhost:3000/file-info
```

---

## **🔑 KEY BUILT-IN MODULES USED**

| Module | What It Does | Used For |
|--------|-------------|----------|
| **http** | Create web server | Listening on port 3000 |
| **fs** | File operations | Reading/writing data.json |
| **path** | Path manipulation | Safe file path handling |
| **url** | Parse URLs | Extract query strings |
| **JSON** | Data format | Storing/retrieving data |

---

## **🛑 STOP THE SERVER**

When done, press **Ctrl + C** in the terminal where the server is running.

---

## **📚 LEARN MORE**

For complete documentation, see:
- **ExNo7_HOW_TO_RUN.md** — Detailed guide with all commands
- **LEARNING_GUIDE.md** — Understand how this works vs Express

---

## **💡 KEY CONCEPTS DEMONSTRATED**

✅ **HTTP Server** — Built from scratch with Node.js http module  
✅ **URL Parsing** — Extract paths and query strings  
✅ **File System** — Read/write JSON data files  
✅ **Manual Routing** — Handle different endpoints with if/else  
✅ **Request Parsing** — Read POST body data  
✅ **JSON Handling** — Serialize/deserialize data  
✅ **Error Handling** — Return appropriate responses  

---

## **🚨 TROUBLESHOOTING**

**Port 3000 already in use?**
```bash
lsof -i :3000
kill -9 <PID>
```

**jq not found?**
```bash
brew install jq
```

**Can't connect?**
```bash
# Make sure server is running in another terminal
ps aux | grep "node ex7_node_builtin.js"
```

---

**Ready to go!** 🎉 Start the server and run the test commands above.
