// let a = 5;
// let b = 15;
// console.log(`Sum:${a+b}`)
//
//
// //Multiplication
// function mul(a,b){
//     return a*b;
// }
// console.log(`Product:${mul(a,b)}`)
//
// //Division
//
// const div=(a,b) => a/b
// console.log(`Division:${div(a,b)}`)

//String function

// var x = "Welcome to Node.js module"
// var y = "For beginners"
// varz = ["Node.js", "Express.js", "Angular"]
//
// console.log(x)
// console.log(y)
//
// console.log("Concat using: "+x+y)


// var to =require("to-case")
//
// console.log(to.upper("hello world"))
// console.log(to.lower("HELLO WORLD"))
// console.log(to.title("hello world"))


//Http module

// const http = require('http');
//
// const host = 'localhost'; // or '127.0.0.1'
// const port = 6969;
//
//
// let server = http.createServer(function (req, res) {
//     res.writeHead(200)
//     res.write("Welcome to the Home Page");
//     res.end();
// });
//
//
// server.listen(port, host, () => {
//     console.log(`Server running at http://${host}:${port}`);
// });


    // let host = "localhost"
    // let http = require('http');
    // let s1 = http.createServer(function (req, res) {
    //     if (req.url === "/") {
    //         res.writeHead(200, {'Content-Type': 'text/plain'});
    //         res.end('Hello World!');
    //     } else if (req.url === "/about") {
    //         res.writeHead(200, {'Content-Type': 'text/plain'});
    //         res.end('About Us');
    //     } else if (req.url === "/products") {
    //         res.writeHead(200, {'Content-Type': 'text/plain'});
    //         res.end('Products Page');
    //     } else {
    //         res.writeHead(200, {'Content-Type': 'text/plain'});
    //         res.end('Not Found!');
    //     }
    // })
    //
    // s1.listen(8484, host)
    // console.log("Listening on " + host);


// const m = require('./nodesample2');
//
// console.log(m.sum(5, 3)); // Output: 8
// console.log(m.sub(5, 3)); // Output: 2


//Url module

// const url=require('url')
//
// let myUrl = "http://example.com/search?q=nodejs&sort=desc&page=2"
//
// let parsedUrl = url.parse(myUrl, true)
//
// console.log("Protocol:", parsedUrl.protocol)
// console.log("Host:", parsedUrl.host)
// console.log("Path:", parsedUrl.pathname)
// console.log("Query:", parsedUrl.query)


// const url = require('url');
// const bu1 = "https://www.google.com/search?client=opera-gx&q=rickroll&sourceid=opera&ie=UTF-8&oe=UTF-8"
// const su1=relaiveurl ="/images";
// const reslove = url.resolve(bu1,su1);
// console.log(reslove);

// let http = require('http');
// const host = "localhost";
// const port  = 3000;
//
// let server = http.createServer((req,res)=>{
//     if(req.url=='/'){
//         res.writeHead(200)
//         res.write("Welcome to Node.js")
//         res.end()
//     }else if(req.url=='/product'){
//         res.writeHead(200)
//         res.write("Product Page")
//         res.end()
//     }else if(req.url=='/about'){
//         res.writeHead(200)
//         res.write("About Page")
//         res.end()
//     }else{
//         res.writeHead(404)
//         res.write("Page not found")
//         res.end()
//     }
// })
//
// server.listen(port, host, ()=>{
//     console.log(`Server running at http://${host}:${port}/`)
// })


// URL module

// const url = require('url')
// const urlString = 'http://localhost.com/user?id1234'
// const parsedUrl = url.parse(urlString)
//
// console.log('protocol:', parsedUrl.protocol)
// console.log('host:', parsedUrl.host)
// console.log('pathname:', parsedUrl.pathname)
// console.log('search:', parsedUrl.search)


// const qstring = require('querystring')
// const urlstring = 'id=1234&name=John&age=25&roll=69'
// const pquery = qstring.parse(urlstring)
// console.log(pquery)


// const query =require('querystring')
// const obj = { id: 1234, name: 'John', age: 25, roll: 69 }
// const squery = query.stringify(obj)
// console.log(squery)

// let query = require('querystring')
// let str = "Welcome to coding with node.js"
// let encodedstr = query.escape(str)
// console.log(encodedstr)
//
// let decodedstr = query.decode(encodedstr)
// console.log(decodedstr)


//Nodejs creating server using routes

const http = require('http');
const url = require('url');

// Create the HTTP server
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;


    if (path === '/') {
        res.writeHead(200);
        res.end('Home Page');
    }

    else if (path === '/about') {
        res.writeHead(200, );
        res.end('About Us');
    }

    else if (path === '/contact') {
        res.writeHead(200, );
        res.end('Contact Us');
    }

    else if (path === '/greet') {
        const name = parsedUrl.query.name || 'Guest';
        res.writeHead(200);
        res.end(`Hello, ${name}!`);
    }
    // 5. Products Route
    else if (path === '/products') {
        res.writeHead(200);
        res.end('Product List');
    }
    // 6. Services Route
    else if (path === '/services') {
        res.writeHead(200);
        res.end('Our Services');
    }

    else if (path === '/help') {
        res.writeHead(200);
        res.end('Help Page');
    }

    else if (path === '/blog') {
        res.writeHead(200);
        res.end('Blog Posts');
    }

    else if (path === '/team') {
        res.writeHead(200);
        res.end('Meet Our Team');
    }

    else {
        res.writeHead(404);
        res.end('404 - Page Not Found');
    }
});


const port = 3000;
server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

