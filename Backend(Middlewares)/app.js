const express = require("express");
const app = express();

////Middlewares

// app.use( (req , res , next) => {
//   console.log("Hi, I am 1st middleware");
//   next();
// });

// app.use( (req , res , next) => {
//   console.log("Hi, I am 2nd middleware");
//   next();
// });

// utility middlware(logger type)

// app.use("/api" , (req , res , next) =>{
//     let {token} = req.query;
//     if (token === "giveaccess"){
//         next();
//     }
//     res.send("ACCESS DENIED!")
// });

//pure middleware ko ek fuction me store kar diya jaha jarurat ho check katare raho 
const checktoken =(req , res , next) =>{
    let {token} = req.query;
    if (token === "giveaccess"){
        next();
    }
    res.send("ACCESS DENIED!")
    // throw new Error("ACCESS DENIED!");
};

app.get("/api" ,checktoken, (req ,res)=>{
  res.send("data");
});



app.get("/", (req , res) =>{
  res.send(" Hi, i am root.")
});

app.get("/random" , () => {
    console.log("I am random page");
});

// app.use((req , res , next) =>{
//     req.time = new Date(Date.now()).toString();
//     console.log(req.method, req.hostname , req.path , req.time);
//     next();
// });

//404
app.use((req,res)=>{
    res.send("Page not found !");
});

app.listen(8080, () =>{
  console.log("server is listening port 8080")
});