async function Update_task(task_id, updated_task){

    const response = await fetch(`https://forge-production-ba3fde52.up.railway.app/Forge/Task/${task_id}`,
        {
            method : "PATCH",
            headers : {
                "Content-Type" : "application/json",
                "Authorization" : `Bearer ${localStorage.getItem("token")}`
            },
            body : JSON.stringify({
                task_text : updated_task
            
            })
        }
    )

if(!response.ok){
    console.log("failed to update task")
    return;                                                //stops  function if the backend return any error
}
const data = await response.json()
console.log(data)
getTask()
}
