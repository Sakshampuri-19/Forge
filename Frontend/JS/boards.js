//page opens and user is not using andy boarrd iey
let currentBoardId = null;


// opening and closing boards overlay

const boards = document.getElementById("boardsTab");
const boardsOverlay = document.getElementById("boardsOverlay");
const closeBoard = document.getElementById("closeBoards");

boards.addEventListener("click", function(event) {

    // for no new tab to open
    event.preventDefault();

    boardsOverlay.hidden = false;

    getBoards();

});

closeBoard.addEventListener("click", function() {

    boardsOverlay.hidden = true;

});


                // functionality to new board

const newBoard = document.getElementById("newBoardBtn");
const newBoardOverlay = document.getElementById("newBoardOverlay");
const closeNewBoard = document.getElementById("closeNewBoard");

newBoard.addEventListener("click", function() {

    newBoardOverlay.hidden = false;

});

closeNewBoard.addEventListener("click", function() {

    newBoardOverlay.hidden = true;

});


// creating a new board

const newBoardForm = document.getElementById("newBoardForm");
const Board_Name = document.getElementById("boardName");

newBoardForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = Board_Name.value.trim();

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            "https://forge-production-ba3fde52.up.railway.app/Forge/create-board",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                body: JSON.stringify({
                    Board_Name: name
                })
            }
        );

        const data = await response.json();

        if(response.ok) {

            alert(data.message);

            newBoardOverlay.hidden = true;

            // clearing input
            newBoardForm.reset();

            getBoards();

        } else {

            alert(data.message);

        }

    } catch(error) {

        console.log("Error creating board:", error);

        alert("Something went wrong. Please try again.");

    }

});


// getting all boards

async function getBoards() {

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            "https://forge-production-ba3fde52.up.railway.app/Forge/Board",
            {
                method: "GET",

                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        const boardsList = document.getElementById("boardsList");

        const boardsCount = document.getElementById("boardsCount");

        // clearing previous boards

        boardsList.innerHTML = "";

        if(!response.ok) {

            alert(data.message);

            return;

        }

        boardsCount.textContent = data.boards.length;

        // going through every board

        data.boards.forEach(function(board) {

            const boardCard = document.createElement("div");

            boardCard.classList.add("board-card");

            boardCard.innerHTML = `
                <h3>${board.board_name}</h3>
                <p>Collaborative Board</p>
                <button class="delete-board-btn">Delete Board</button>
            `;

            // opening selected board

            boardCard.addEventListener("click", function() {

                openBoard(board);

            });

            boardsList.appendChild(boardCard);

            const deleteBoardBtn = boardCard.querySelector(".delete-board-btn");

            deleteBoardBtn.addEventListener("click", function(event) {

            event.stopPropagation();    

            deleteBoard(board.id);

});

        });

    } catch(error) {

        console.log("Error loading boards:", error);

    }

}


// opening selected board

function openBoard(board) {

    const boardWorkspace = document.getElementById("boardWorkspace");

    const currentBoardName = document.getElementById("currentBoardName");

    // hiding boards list

    boardsOverlay.hidden = true;

    // showing selected board

    boardWorkspace.hidden = false;

    currentBoardName.textContent = board.board_name;

    // storing selected board ID

    currentBoardId = board.id;

    getBoardTasks();

}


// going back to boards

const backToBoards = document.getElementById("backToBoards");

backToBoards.addEventListener("click", function() {

    document.getElementById("boardWorkspace").hidden = true;

    boardsOverlay.hidden = false;

    getBoards();

});


// getting tasks of selected board

async function getBoardTasks() {

    const token = localStorage.getItem("token");

    const boardTaskList = document.getElementById("boardTaskList");

    try {

        const response = await fetch(
            `https://forge-production-ba3fde52.up.railway.app/Forge/board/${currentBoardId}/tasks`,
            {
                method: "GET",

                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if(!response.ok) {

            alert(data.message);

            return;

        }

        console.log("Board Tasks:", data.tasks);

        // clearing previous tasks

        boardTaskList.innerHTML = "";

        // doing this for every task

        data.tasks.forEach(function(task) {

            const taskDiv = document.createElement("div");

            taskDiv.classList.add("task");
  

            const taskText = document.createElement("span");

            taskText.textContent = task.task_text;


            if(task.is_completed === true) {

                taskDiv.classList.add("completed");      //this complete isn't that complete this is css line through complete
                         }

            // complete and undo button

            const completeBtn = document.createElement("button");

            if(task.is_completed === true) {

                completeBtn.textContent = "Undo";

            } else {

                completeBtn.textContent = "Complete";

            }

            completeBtn.addEventListener("click", function() {

                completeBoardTask(task);

            });

            // delete button

            const deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Delete";

            deleteBtn.addEventListener("click", function() {

                deleteBoardTask(task.id);

            });

            taskDiv.appendChild(taskText);

            taskDiv.appendChild(completeBtn);

            taskDiv.appendChild(deleteBtn);

            boardTaskList.appendChild(taskDiv);

        });

    } catch(error) {

        console.log("Error loading board tasks:", error);

    }

}


// adding a task to board

const boardTaskForm = document.getElementById("boardTaskForm");

boardTaskForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const taskInput = document.getElementById("boardTaskInput");

    const taskText = taskInput.value.trim();

    const token = localStorage.getItem("token");

    if(taskText === "") {

        return;

    }

    try {

        const response = await fetch(
            `https://forge-production-ba3fde52.up.railway.app/Forge/board/${currentBoardId}/task`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                body: JSON.stringify({
                    task_text: taskText
                })
            }
        );

        const data = await response.json();

        if(response.ok) {

            boardTaskForm.reset();

            getBoardTasks();

        } else {

            alert(data.message);

        }

    } catch(error) {

        console.log("Error adding task:", error);

    }

});


// deleting a board task

async function deleteBoardTask(task_id) {

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            `https://forge-production-ba3fde52.up.railway.app/Forge/boards/${currentBoardId}/tasks/${task_id}`,
            {
                method: "DELETE",

                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if(response.ok) {

            // refreshing tasks

            getBoardTasks();

        } else {

            alert(data.message);

        }

    } catch(error) {

        console.log("Error deleting task:", error);

    }

}


// completeg and undo a board task

async function completeBoardTask(task) {

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            `https://forge-production-ba3fde52.up.railway.app/Forge/boards/${currentBoardId}/tasks/${task.id}`,
            {
                method: "PATCH",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                body: JSON.stringify({

                    // sending both values because backend requires both

                    task_text: task.task_text,

                    // changing true to false and false to true

                    is_completed: !task.is_completed

                })

            }
        );

        const data = await response.json();

        if(response.ok) {

            // refreshing tasks

            getBoardTasks();

        } else {

            alert(data.message);

        }

    } catch(error) {

        console.log("Error updating task:", error);

    }

}


// invitation system


const inviteBtn = document.getElementById("openInviteBtn");

const inviteOverlay = document.getElementById("inviteOverlay");

const generateInviteSection = document.querySelector(".generate-invite");
const acceptInviteSection = document.querySelector(".accept-invite");

const closeInvite = document.getElementById("closeInvite");

const inviteMemberBtn = document.getElementById("inviteMemberBtn");

const inviteForm = document.getElementById("inviteForm");

const inviteToken = document.getElementById("inviteToken");


// opening invite overlay

// OPEN INVITE — JOIN AN EXISTING BOARD

inviteBtn.addEventListener("click", function(event) {

    event.preventDefault();

    generateInviteSection.hidden = true;
    acceptInviteSection.hidden = false;

    inviteOverlay.hidden = false;

});

// INVITE MEMBER — GENERATE AN INVITATION

inviteMemberBtn.addEventListener("click", function() {

    acceptInviteSection.hidden = true;
    generateInviteSection.hidden = false;

    // Clear previous invitation
    inviteEmail.value = "";
    generatedInviteToken.value = "";
    generatedInviteSection.hidden = true;

    inviteOverlay.hidden = false;

});

// closing invite overlay

closeInvite.addEventListener("click", function() {

    inviteOverlay.hidden = true;

});


// generating invitation

const generateInviteBtn = document.getElementById("generateInviteBtn");

const inviteEmail = document.getElementById("inviteEmail");

const generatedInviteSection = document.getElementById("generatedInviteSection");

const generatedInviteToken = document.getElementById("generatedInviteToken");

const copyInviteBtn = document.getElementById("copyInviteBtn");


generateInviteBtn.addEventListener("click", async function() {

    const token = localStorage.getItem("token");

    const email = inviteEmail.value.trim();


    // Clear previous invitation
    generatedInviteToken.value = "";
    generatedInviteSection.hidden = true;

    if(currentBoardId === null) {
        alert("Please open a board first.");
        return;
    }

    if(!email) {
        alert("Please enter an email address.");
        return;
    }

    try {

        const response = await fetch(
            `https://forge-production-ba3fde52.up.railway.app/Forge/board/${currentBoardId}/invite`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                body: JSON.stringify({
                    email: email
                })
            }
        );

        const data = await response.json();

        if(response.ok) {

            console.log("Invitation response:", data);

            generatedInviteToken.value = data.invitation_link;

            generatedInviteSection.hidden = false;

        } else {

            alert(data.message);

        }

    } catch(error) {

        console.log("Invitation Error:", error);

    }

});


// copying invitation token

copyInviteBtn.addEventListener("click", async function() {

    try {

        await navigator.clipboard.writeText(generatedInviteToken.value);

        alert("Invitation token copied!");

    } catch(error) {

        console.log("Copy Error:", error);

        alert("Unable to copy token.");

    }

});


// accepting invitation and joining board

inviteForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const token = localStorage.getItem("token");

    let invitationToken = inviteToken.value.trim();

    // If the user pasted the complete URL, extract the token
    if(invitationToken.includes("?token=")) {

        const url = new URL(invitationToken);

        invitationToken = url.searchParams.get("token");

    }

    if(!invitationToken) {

        alert("Please enter an invitation token.");

        return;

    }

    try {

        const response = await fetch(
            "https://forge-production-ba3fde52.up.railway.app/Forge/boards/accept-invitation",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },



  
                body: JSON.stringify({
                    token: invitationToken
                })

            }
        );

        const data = await response.json();

        if(response.ok) {

            alert(data.message);

            inviteForm.reset();

            inviteOverlay.hidden = true;

            getBoards();

        } else {

            alert(data.message);

        }

    } catch(error) {

        console.log("Join Board Error:", error);

    }

});


// deleting a board

async function deleteBoard(board_id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this board?"
    );

    if(!confirmDelete) {
        return;
    }

    const token = localStorage.getItem("token");

    try {

        const response = await fetch(
            `https://forge-production-ba3fde52.up.railway.app/Forge/delete-board/${board_id}`,
            {
                method: "DELETE",

                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if(response.ok) {

            alert(data.message);

            getBoards();

        } else {

            alert(data.message);

        }

    } catch(error) {

        console.log("Error deleting board:", error);

        alert("Something went wrong.");

    }

}