import Header from "./Header" 
import react from "react"
import TaskList from "./TaskList"
import { useState } from "react"
function App(){
  const [count,SetCount]=useState(0)

  
  function handleClick(){
    SetCount(count+1)
  }
  return (
    <>
    <Header/>
    <TaskList/>
    <p>Count:{count}</p>
    <button onClick={handleClick}>Add 1</button>
   
    </>
  )
}
export default App