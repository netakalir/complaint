import express from "express";
import configRoutes from "./routs/configRouts.js"

const app = express()
app.use(express.json()) // enable server to parse request body
app.use(express.urlencoded({extended:true}))
app.use((req, res, next) => {
    console.log(req.method);
    next()
})


configRoutes(app)
app.use(express.static("./public"))
app.get("/",()=>{
    console.log("hello");
})
app.listen(3005, () => { // start the server
    console.log("listening on port 3005");
})