const http = require("http");

const server = http.createServer((req, res) => {
    if (req.method === "POST" && req.url === "/count") {
        let bytes = 0;
        let chunks = 0;

        req.on("data", (chunk) => {
            chunks++;
            bytes += chunk.length;
        });

        req.on("end", () => {
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ bytes, chunks }));
        });

        req.on("error", () => {
            res.statusCode = 500;
            res.end("Error");
        });

        return;
    }

    res.statusCode = 404;
    res.end("Not found");
});

const PORT = process.argv[2] || 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});