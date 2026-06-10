import { useState } from "react";
import { createTodo } from "../services/todoService";

function TodoForm({fetchTodos}){
    const [title,setTitle]=useState("");

    const handleSubmit=async()=>{
        if(!title.trim()) return;
        await createTodo({
            title:title,
        });
        await fetchTodos()
        setTitle("")
    }
    return (
        <div className="todo-form">
            <input type="text"
            placeholder="Enter Todo"
            value={title}
            onChange={(e)=>setTitle(e.target.value)} />

            <button onClick={handleSubmit}>Add Todo</button>
        </div>
    )
}
export default TodoForm