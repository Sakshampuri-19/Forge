
async function delete_task(task_id){
    
    const response = await fetch(`https://forge-production-ba3fde52.up.railway.app/Forge/Task/${task_id}`,         //when we will create del button we will  attach corresponding task id to each delete button as id is alwasy incresing so when we click ..
        {
            method : "DELETE",

            headers : {
                "Content-Type" : "application/json",
                "Authorization" : `Bearer ${localStorage.getItem("token")}`
            },
            
        }

        
    )



 if (!response.ok) {
    const error = await response.text();
    console.log("Backend error:", error);
    return;
}

 const data = await response.json();
console.log(data)

getTask()


}
