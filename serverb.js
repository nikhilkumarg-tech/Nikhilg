const http = require('http');
const fs = require('fs');  // To read files

// Create server
const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/') {

        // Read HTML file
        fs.readFile('index.html', (err, data) => {

            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);  // Send HTML file content
            }

        });

    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page Not Found');
    }

});

// Start server
server.listen(5000, () => {
    console.log('Server running at http://localhost:3000');
});