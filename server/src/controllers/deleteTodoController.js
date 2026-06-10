const Todo=require("../models/Todo");
const deleteTodocontroller=async(req,res)=>{
    try{
        const{id}=req.params;
        await Todo.findByIdAndDelete(id);
        res.status(200).json({
            message:"Todo deleted successefully "
        })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}
module.exports=deleteTodocontroller