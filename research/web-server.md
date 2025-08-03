# 🌐 Web Server Core Concepts

## 📌 What is a Web Server?

A **web server** is a software that:
- Accepts HTTP requests from clients (typically browsers)
- Processes the request
- Sends back HTTP responses (e.g., HTML, JSON, files)

Common examples: Apache, Nginx, and in development — Node.js with Express.js.

---

## 🔄 How HTTP Requests and Responses Work

1. **Client** sends an HTTP request (e.g., GET /about)
2. **Server** receives the request via a specific port (e.g., 3000)
3. Server **processes** the request (logic, DB query, etc.)
4. Server sends an HTTP **response** with:
   - A status code (e.g., 200 OK, 404 Not Found)
   - A content-type (e.g., text/html, application/json)
   - Body (HTML page, JSON, etc.)

---

## ⚙️ Example with Node.js (Low-Level)

```js
const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {
    if (req.url === '/') {
        fs.readFile('index.html', (err, data) => {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
}).listen(3001);
