import http from 'http';
//Create a basic http server
const server = http.createServer((req, res) => {
    console.log("hello world");
    const order={
        orderId:10987,
        des:"delhi",
        source:"delhi",
        username:"john",
    
    }
    res.writeHead(200,
        {"Content-Type":"application/json",
        "custom-header":"hello world"
        });

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("welcome froqm the server")

});
server.listen(3000,"127.0.0.1", ()=> {
    console.log("Server is running...");
});
