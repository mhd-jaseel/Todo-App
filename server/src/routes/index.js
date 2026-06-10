const express = require("express");
const router = express.Router();

const createTodoRoute = require("./createTodoRoute");
const getTodosRoute = require("./getTodosRoute");
const updateTodoRoute = require("./updateTodoRoute");
const deleteTodoRoute = require("./deleteTodoRoute");

router.use("/", createTodoRoute);
router.use("/", getTodosRoute);
router.use("/", updateTodoRoute);
router.use("/", deleteTodoRoute);

module.exports = router;