const express=require("express");
const router= express.Router();
const updateTodocontroller=require("../controllers/updateTodoController")
router.put("/:id",updateTodocontroller);
module.exports=router