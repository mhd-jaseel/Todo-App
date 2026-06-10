const express=require("express");

const router=express.Router();
const deleteTodocontroller=require("../controllers/deleteTodoController")

router.delete("/:id",deleteTodocontroller);
module.exports=router