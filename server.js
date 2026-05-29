const express=require("express")
var cors = require('cors')

const app=express();
require("dotenv").config()
app.use(cors())

const port=process.env.port
const mongoose=require("mongoose")
const {createAccount,login}=require("./controllers/user")
const auth=require("./middleware/auth")


app.use(express.json());
app.post("/signin",createAccount);
app.post("/login",login);

mongoose.connect(process.env.mongo_url)
.then(()=>{
    console.log("db is connected")
app.listen(port,()=>{
console.log(`server is running port number ${port}`);
})


})
