const http = require("http");
const fs = require("fs");
const url = require("url");
const path = require("path");

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    if (req.method === "GET" && parsedUrl.pathname === "/file") {
        const fileName = parsedUrl.query.fileName;

        if (!fileName) {
            res.statusCode = 400;
            res.end("Missing fileName");
            return;
        }
        const filePath = path.join(process.cwd(), fileName);
        const stream = fs.createReadStream(filePath, { encoding: "utf-8" });

        stream.on("error", () => {
            res.statusCode = 400;
            res.end("File not found");
        });

        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain; charset=utf-8");
        stream.pipe(res);
        return;
    }

    res.statusCode = 404;
    res.end("Not found");
});

const PORT = process.argv[2] || 3000;

server.listen(PORT, () => {
    console.log("Server running");
});