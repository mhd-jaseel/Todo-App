const Todo =require("../models/Todo");
const updateTodocontroller=async(req,res)=>{
    try{
        const{id}=req.params;
        const updateTodo=await Todo.findByIdAndUpdate(
            id,
            req.body,
            {new:true}
        );
        res.status(200).json(updateTodo)
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}
module.exports=updateTodocontroller;