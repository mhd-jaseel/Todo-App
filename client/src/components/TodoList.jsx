import TodoItem from "./TodoItem";

function TodoList({todos,handleDelete,handleUpdate}){
    
    return(
        <ul>
            {todos.map((todo)=>(
                
               <TodoItem key={todo._id}
               todo={todo}
               handleDelete={handleDelete}
               handleUpdate={handleUpdate}/>
            ))}
        </ul>
    )
}
export default TodoList