const Todo=require("../models/Todo");
const getTodosController=async(req,res)=>{
    try{
        const todos=await Todo.find();
        res.status(200).json(todos);

    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

module.exports=getTodosController