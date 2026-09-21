import http from 'http';

const server=http.createServer((req, res) => {
    console.log("hello");
    console.log(req.url);
    if(req.url==='/'){
        res.write("Hello from the server");
        res.end("hello from the home page");
    } else if(req.url==='/about'){
        res.end("hello from the about page");
    }else if(req.url==='/contact'){
        res.end("hello from the contact page");
    }
})
server.listen(3000,"127.0.0.1",()=>{
    console.log("Server is running on port 3000");
});