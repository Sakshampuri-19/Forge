

async function showTask(){
    const response = await fetch(
        "http://localhost:5000/Forge/user",
        {
            method :"GET",
            headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
        })
        const data = await response.json()
        console.log(data)
}

showTask()