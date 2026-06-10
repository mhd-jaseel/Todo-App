const Todo = require("../models/Todo");

const creteTodoController= async (req ,res)=>{
    try{
        const{title}=req.body;
        const newTodo=await Todo.create({
            title,
        })

        res.status(201).json(newTodo)
    }catch(error){
        res.status(500).json({
            message:error.message,
        })
    }
}
module.exports=creteTodoController