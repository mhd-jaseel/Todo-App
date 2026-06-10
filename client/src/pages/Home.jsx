import { useEffect,useState } from "react";
import { getTodos,deleteTodo,updateTodo } from "../services/todoService";
import TodoForm from "../components/TodoForm"
import TodoList from "../components/TodoList";
import "../styles/todo.css"



function Home() {
    const [todos,setTodos]=useState([]);


    const fetchTodos = async () => {
      const data = await getTodos();
      setTodos(data);
    };
    const handleDelete=async(id)=>{
        await deleteTodo(id);
        await fetchTodos()
    };
  const handleUpdate=async(id,data)=>{
      await updateTodo(id,data)
      await fetchTodos()
  }

    

  useEffect(() => {
   fetchTodos();
 }, []);
  
  return (
    <div className="todo-container">
      <h1 className="todo-title">Todo App</h1>

      <TodoForm fetchTodos={fetchTodos}/>
      <div className="todo-list-container">
      <TodoList
       todos={todos}
       handleDelete={handleDelete}
       handleUpdate={handleUpdate}/>
       </div>

  
    </div>
  );
}

export default Home;