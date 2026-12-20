// will open |close our boards

const boards = document.getElementById("boardsTab")
const boardsOverlay = document.getElementById("boardsOverlay")
const closeBoard   = document.getElementById("closeBoards")

boards.addEventListener("click",function(event){

    //for no new tab to open
    event.preventDefault()
    boardsOverlay.hidden = false
})

closeBoard.addEventListener("click",function(event){
    
   
    boardsOverlay.hidden = true
})


//functionality to new Board

const newBoard = document.getElementById("newBoardBtn")
const newBoardOverlay = document.getElementById("newBoardOverlay")
const closeNewBoard = document.getElementById("closeNewBoard")


newBoard.addEventListener("click",function(){

    //here we are not going to use event because there is no anchor tag so no other website will be opening that's why
    newBoardOverlay.hidden = false
})

closeNewBoard.addEventListener("click",function(){


    newBoardOverlay.hidden =true
})



//functionality to openinvite

const inviteBtn = document.getElementById("openInviteBtn")
const inviteOverlay = document.getElementById("inviteOverlay")
const closeInvite = document.getElementById("closeInvite")

inviteBtn.addEventListener("click",function(event){
     
    event.preventDefault()
    inviteOverlay.hidden = false
})

closeInvite.addEventListener("click",function(){
    
    inviteOverlay.hidden = true
})


//opening and closing done now lets connect the content inside each overlay
// 1 create board content

//this will let us know whether form is submitted or not 
const newBoardForm = document.getElementById("newBoardForm")
const Board_Name = document.getElementById("boardName")



newBoardForm.addEventListener("submit", async function(event){
    
    event.preventDefault()
    const name = Board_Name.value.trim()
    const token = localStorage.getItem("token");

    try {

        // Sending teh request to backend
        const response = await fetch("https://forge-production-ba3fde52.up.railway.app/Forge/create-board", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },

            body: JSON.stringify({
                Board_Name: name
            })

        });

        
        const data = await response.json();

        if (response.ok) {

            alert(data.message);

            newBoardOverlay.hidden = true;
            //clearing input
            newBoardForm.reset();

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error("Error creating board:", error);
        alert("Something went wrong. Please try again.");

    }


})

