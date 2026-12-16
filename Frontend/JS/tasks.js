

async function getTask(){

    const response = await fetch("https://forge-production-ba3fde52.up.railway.app/Forge/user",
        {
            method : "GET",

            headers : {
                "Authorization" : `Bearer ${localStorage.getItem("token")}`
            }

            
            
        }
    )

if (!response.ok){
    console.log("Failed to load tasks")
    return;
}

const data = await response.json()         //converting json object we got from backend to Javascript data 
console.log(data)


//displaying tasks

const taskList = document.getElementById("task_list");

taskList.innerHTML =""   // what if we called getTask( ) twice we willget all task twice that why



data.tasks.forEach(function(task){
    const taskRow = document.createElement("div")
                                                         // ##Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

                                                   // ##Task text
    const task_text = document.createElement("span");
    task_text.textContent = task.task_text
    taskRow.classList.add("taskItem")

    //# task deletion
    
        const deleteButton = document.createElement("button");
        deleteButton.classList.add("deleditButton");
        deleteButton.innerHTML = '<i class="fa-solid fa-trash"></i>';

        deleteButton.addEventListener("click", function() {
            delete_task(task.task_id);
        });

        // Edit button
        const editButton = document.createElement("button");
        editButton.classList.add("deleditButton");
        editButton.innerHTML = '<i class="fa-solid fa-pen"></i>';

        editButton.addEventListener("click", function() {
            

            const editInput = document.createElement("input");
            editInput.type = "text";
            editInput.value = task_text.textContent;

            taskRow.replaceChild(editInput, task_text);

            const saveButton = document.createElement("button");

            saveButton.innerHTML='<i class="fa-solid fa-floppy-disk"></i>';            

            saveButton.addEventListener("click", function() {

                const updated_task = editInput.value;

                if (updated_task === "") {
                    alert("Task cannot be empty");
                    return;
                }

                Update_task(task.task_id, updated_task);

            });

            taskRow.append(saveButton);

        });

        // Append elements
        taskRow.append(checkbox);
        taskRow.append(task_text);
        taskRow.append(deleteButton);
        taskRow.append(editButton);

        taskList.append(taskRow);

    });
}