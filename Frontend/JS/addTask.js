async function addTask(){
    const task_text = document.getElementById("taskInput").value;             // we writes this inside function as we want latest value whenever user types if we write it outside functoin it will executes whenever we load web but will have " " <- this same value
    const response = await fetch("https://forge-production-ba3fde52.up.railway.app/Forge/Task",
        {method : "POST",
            
            headers : {
                "Content-Type" : "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            },

            body : JSON.stringify({                                    // even though we s have send JSON object  express converts it into string form that is why we again convert it int js text 

                task_text : task_text
            })
        }
    )

    if (!response.ok) {
    console.log("Failed to add task");
    return;
    }

    const data = await response.json();                                 
    console.log(data)


    getTask();
document.getElementById("taskInput").value = "";             // input will not have previous traces of tasks
}
const taskForm = document.getElementById("taskform");

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();
    addTask();
});











