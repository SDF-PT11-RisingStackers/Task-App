
function Task({title,onDelete,id}){
    return (
        <>
            <ul>
                <li>{title}</li>
                <button onClick={()=>onDelete(id)}>Delete</button>

            </ul>
        </>
    )
}
export default Task