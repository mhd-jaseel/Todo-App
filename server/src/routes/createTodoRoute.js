const express=require("express")
const router=express.Router();
const creteTodoController=require("../controllers/createTodoController")
router.post("/",creteTodoController)

module.exports=router;