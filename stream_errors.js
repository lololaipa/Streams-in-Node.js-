const http = require("http");
const fs = require("fs");
const url = require("url");
const path = require("path");

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    if (req.method === "GET" && parsedUrl.pathname === "/missing-file") {
        const fileName = parsedUrl.query.fileName;

        if (!fileName) {
            res.statusCode = 400;
            return res.end("Missing fileName");
        }

        const filePath = path.join(process.cwd(), fileName);

        const readStream = fs.createReadStream(filePath);

        readStream.on("error", () => {
            res.statusCode = 500;
            res.end("Internal Server Error");
        });

        res.statusCode = 200;
        readStream.pipe(res);

        return;
    }

    res.statusCode = 404;
    res.end("Not found");
});

const PORT = process.argv[2] || 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});