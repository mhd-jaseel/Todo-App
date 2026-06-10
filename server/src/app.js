const express =require("express")
const cors =require("cors");
const todoRoutes=require("./routes")

const app =express()


app.use(cors())
app.use(express.json())

//route
app.use("/api/todos",todoRoutes)
app.get("/",(req,res)=>{
    res.send("api is running")
})

module.exports=app