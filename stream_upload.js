const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
    if (req.method === "POST" && req.url === "/upload") {
        const filePath = path.join(process.cwd(), "upload.txt");
        const writeStream = fs.createWriteStream(filePath);

        req.pipe(writeStream);

        writeStream.on("finish", () => {
            res.statusCode = 200;
            res.end("OK");
        });

        writeStream.on("error", () => {
            res.statusCode = 500;
            res.end("Error");
        });

        return;
    }

    res.statusCode = 404;
    res.end("Not found");
});

const PORT = process.argv[2] || 3000;

server.listen(PORT);