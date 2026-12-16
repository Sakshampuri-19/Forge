async function register(){
    console.log("Register function is running");
    const Email = document.getElementById("register_Email").value ;
    const Password = document.getElementById("register_Password").value ;
    const Name = document.getElementById("Full_Name").value ;
    const response = await fetch("https://forge-production-ba3fde52.up.railway.app/Forge/register",

        {
            method : "POST",
            
            headers : {
                "Content-Type" : "application/json"
            },

            body :JSON.stringify({
                Email : Email,
                Name : Name,
                Password : Password
            }) 
        }
    )
if(!response.ok){
    console.log("Failed While registering user")
    return;
}
const data = await response.json();

// AFTER REGISTRATION
document.getElementById("register").hidden = true;
document.getElementById("login").hidden = false;

console.log(data)
    
}
const registerForms = document.querySelector(".register_forms")

registerForms.addEventListener("submit",function(event){
    event.preventDefault()
    register()
})

const closeRegister = document.getElementById("closeregisterbtn");

closeRegister.addEventListener("click", function() {
    document.getElementById("register").hidden = true;
});
const openLogin = document.querySelector(".openloginButton");

openLogin.addEventListener("click", function(event) {
    event.preventDefault();

    document.getElementById("register").hidden = true;
    document.getElementById("login").hidden = false;
});