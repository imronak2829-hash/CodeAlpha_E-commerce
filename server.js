const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const User = require("./models/User");

const app = express();

app.use(express.urlencoded({ extended: true }));

mongoose.connect(
    "mongodb+srv://ecommerceadmin:1234@cluster0.y7u3elo.mongodb.net/ecommerce?retryWrites=true&w=majority"
)
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.use(express.static("public"));

app.get("/", (req,res)=>{
    res.sendFile(path.join(__dirname,"views","home.html"));
});

app.get("/cart", (req,res)=>{
    res.sendFile(path.join(__dirname,"views","cart.html"));
});

app.get("/checkout",(req,res)=>{
    res.sendFile(
        path.join(
            __dirname,
            "views",
            "checkout.html"
        )
    );
});

app.get("/register",(req,res)=>{
    res.sendFile(
        path.join(__dirname,"views","register.html")
    );
});

app.post("/register", async (req, res) => {

    const { name, email, password } = req.body;

    const user = new User({
        name,
        email,
        password
    });

    await user.save();

    res.send("Registration Successful!");
});

app.get("/login",(req,res)=>{
    res.sendFile(path.join(__dirname,"views","login.html"));
});

app.post("/login", async (req,res)=>{

    const { email, password } = req.body;

    const user = await User.findOne({
        email,
        password
    });

    if(user){
        res.send("Login Successful!");
    }else{
        res.send("Invalid Credentials");
    }
});

app.get("/product",(req,res)=>{
    res.sendFile(
        path.join(__dirname,"views","product.html")
    );
});

app.listen(3000,()=>{
    console.log("Server Started");
});
