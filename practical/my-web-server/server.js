const http = require('http');
const fs = require('fs');
const port = 3001;

const server = http.createServer(function(req, res) {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    fs.readFile('index.html', function(error, data) {
        if (error) {
            console.log("❌ Error reading file:", error);
            res.writeHead(404);
            res.write('File not found');
        } else {
            console.log("✅ index.html loaded successfully");
            res.write(data);
        }
        res.end();
    });
});

server.listen(port, function(error) {
    if (error) {
        console.log('Something went wrong:', error);
    } else {
        console.log('Server is listening on port ' + port);
    }
});
