# ⚡ QUICK COMMAND REFERENCE CARD

## 🚀 How to START

### Start Node.js Server (Port 3000)
```bash
node ex8_node_builtin.js
```

### Start Express Server (Port 4000)
```bash
node ex8_express.js
```

### Start BOTH in background
```bash
node ex8_node_builtin.js & node ex8_express.js &
```

---

## 🧪 SERVER 1 TESTS (Port 3000) - Users Management

### Get All Users
```bash
curl http://localhost:3000/users | jq .
```

### Get User by ID (Query String)
```bash
curl "http://localhost:3000/users?id=1" | jq .
curl "http://localhost:3000/users?id=2" | jq .
```

### Create New User (POST)
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com"}' | jq .
```

### Get File Info
```bash
curl http://localhost:3000/file-info | jq .
```

---

## 🧪 SERVER 2 TESTS (Port 4000) - Products Management

### Get All Products
```bash
curl http://localhost:4000/products | jq .
```

### Get Product by ID (Route Parameter)
```bash
curl http://localhost:4000/products/1001 | jq .
curl http://localhost:4000/products/1002 | jq .
```

### Create New Product (POST)
```bash
curl -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Webcam","price":59.99,"category":"electronics"}' | jq .
```

### Update Product Price (PUT)
```bash
curl -X PUT http://localhost:4000/products/1001 \
  -H "Content-Type: application/json" \
  -d '{"price":799.99}' | jq .
```

### Delete Product (DELETE)
```bash
curl -X DELETE http://localhost:4000/products/1001 | jq .
```

### Search Products (Query String)
```bash
curl "http://localhost:4000/search?name=laptop" | jq .
curl "http://localhost:4000/search?name=keyboard" | jq .
```

### Get File Info
```bash
curl http://localhost:4000/file-info | jq .
```

---

## 🔍 MONITORING

### Check if Port 3000 is Running
```bash
lsof -i :3000
```

### Check if Port 4000 is Running
```bash
lsof -i :4000
```

### List All Node Processes
```bash
ps aux | grep node
```

### Kill All Node Processes
```bash
pkill node
```

---

## 💾 DATA VIEWING

### View Users Data File
```bash
cat "/Users/dhairya/Downloads/project 2/data.json" | jq .
```

### View Products Data File
```bash
cat "/Users/dhairya/Downloads/project 2/products.json" | jq .
```

### Count Users
```bash
curl -s http://localhost:3000/users | jq 'length'
```

### Count Products
```bash
curl -s http://localhost:4000/products | jq '.count'
```

---

## 🎨 OPEN UI IN BROWSER

### UI for Server 1 (Port 3000)
```
file:///Users/dhairya/Downloads/project%202/ui_builtin.html
```

### UI for Server 2 (Port 4000)
```
file:///Users/dhairya/Downloads/project%202/ui_express.html
```

---

## 📚 READ GUIDES

### Complete Beginner's Guide
```bash
cat "/Users/dhairya/Downloads/project 2/BEGINNER_GUIDE.md" | less
```

### Run & Test Guide (100+ commands)
```bash
cat "/Users/dhairya/Downloads/project 2/RUN_AND_TEST_GUIDE.md" | less
```

### Full Documentation
```bash
cat "/Users/dhairya/Downloads/project 2/README.md" | less
```

---

## ✅ VERIFICATION CHECKLIST

- [ ] Can run: `node ex8_node_builtin.js` without errors?
- [ ] Can run: `node ex8_express.js` without errors?
- [ ] Can curl: `curl http://localhost:3000`?
- [ ] Can curl: `curl http://localhost:4000`?
- [ ] Can create user: `curl -X POST http://localhost:3000/users ...`?
- [ ] Can create product: `curl -X POST http://localhost:4000/products ...`?
- [ ] Can search products: `curl http://localhost:4000/search?name=...`?
- [ ] Can open UI files in browser?
- [ ] Data persists after creating new items?

---

## 🎯 COMPLETE WORKFLOW EXAMPLE

```bash
# 1. Start both servers
node ex8_node_builtin.js &
node ex8_express.js &
sleep 2

# 2. Check Server 1
curl -s http://localhost:3000/users | jq '.[0:2]'

# 3. Check Server 2
curl -s http://localhost:4000/products | jq '.products[0:2]'

# 4. Add new user
curl -s -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"New User","email":"new@example.com"}' | jq .

# 5. Add new product
curl -s -X POST http://localhost:4000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"New Product","price":99.99}' | jq .

# 6. Search products
curl -s "http://localhost:4000/search?name=laptop" | jq .

# 7. Update product
curl -s -X PUT http://localhost:4000/products/1001 \
  -H "Content-Type: application/json" \
  -d '{"price":699.99}' | jq .

# 8. Delete product
curl -s -X DELETE http://localhost:4000/products/1776922075663 | jq .
```

---

## 🛠️ TROUBLESHOOTING

### Port already in use
```bash
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9
lsof -i :4000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### Remove all servers
```bash
pkill -f "node ex8"
```

### Check server logs (if running with logging)
```bash
tail -f builtin.log
tail -f express.log
```

### Reset data files
```bash
echo "[]" > "/Users/dhairya/Downloads/project 2/data.json"
echo "[]" > "/Users/dhairya/Downloads/project 2/products.json"
```

---

## 📖 DOCUMENT LOCATIONS

```
Project Folder: /Users/dhairya/Downloads/project 2/

Code Files:
├── ex8_node_builtin.js     (Port 3000 server)
├── ex8_express.js          (Port 4000 server)

UI Files:
├── ui_builtin.html         (Interface for Port 3000)
├── ui_express.html         (Interface for Port 4000)

Data Files:
├── data.json               (Users database)
├── products.json           (Products database)

Documentation:
├── BEGINNER_GUIDE.md       (Beginner's guide)
├── RUN_AND_TEST_GUIDE.md   (This file - 100+ commands)
├── README.md               (Complete documentation)
└── QUICK_COMMANDS.md       (This quick reference)
```

---

## 💡 TIPS

1. **Always use `jq`** to pretty-print JSON:
   ```bash
   curl ... | jq .
   ```

2. **Use `-s` flag** to hide curl progress:
   ```bash
   curl -s http://localhost:3000/users | jq .
   ```

3. **Save responses** to files:
   ```bash
   curl http://localhost:3000/users > users.json
   ```

4. **Check just one field**:
   ```bash
   curl -s http://localhost:4000/products/1001 | jq '.price'
   ```

5. **Count items**:
   ```bash
   curl -s http://localhost:3000/users | jq 'length'
   curl -s http://localhost:4000/products | jq '.count'
   ```

---

**Ready to run and test? Start with:**
```bash
node ex8_node_builtin.js &
node ex8_express.js &
curl http://localhost:3000/users | jq .
```

Good luck! 🚀
