import Task from "./Task"
import { useState } from "react"
function TaskList(){
    const[tasks,setTasks]=useState([{id:1,title:"Learn React"},
        {id:2,title:"Submit Labs"},
        {id:3, title:"Read a book"}])
    
    function handleDelete(id){
        const updatedTasks=tasks.filter((task)=>task.id!==id)
        setTasks(updatedTasks)

    }
    return (
        <div>
            {tasks.map((task)=>(
                <Task key={task.id} title={task.title} id={task.id} onDelete={handleDelete}/>
            ))}
            
        </div>

    )
}
export default TaskList