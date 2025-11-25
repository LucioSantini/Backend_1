import http from "http"

const server = http.createServer((req, res) =>{
    res.setHeader("content-Type", "text/plain");

    if (req.method === "GET" && req.url === "/"){
        res.end("hola mundo");
    }
});

server.listen( 8080, () => {
    console.log("Servidor iniciado en el puerto 8080")
} ); 