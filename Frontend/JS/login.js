async function login(){

    const  Email = document.getElementById("login_Email").value ;
    const  Password = document.getElementById("login_Password").value;

    const response = await fetch("https://forge-production-ba3fde52.up.railway.app/Forge/login",
        {
            method : "POST",


            headers : {
                "Content-Type" : "application/json"
            },

            body :  JSON.stringify({
                Email :Email,
                Password :Password
            })
        }
    
    )
if (!response.ok){
    console.log("Failed while logging in")
    return;
}

const data = await response.json()
localStorage.setItem( "token" , data.token)

                                                            // #A F T E R   L O G I N
document.getElementById("loggedoutNavbar").hidden =true
document.getElementById("loggedinhero").hidden =false
document.getElementById("login").hidden =true
document.getElementById("workspace").hidden = false
getTask()
document.getElementById("workspace").scrollIntoView({

    behavior:"smooth"
})


console.log(data)



}

const loginForms = document.querySelector(".login-forms")

loginForms.addEventListener("submit",function(event){
    event.preventDefault()
    login()
})

const signin = document.getElementById("signinbtn")
signin.addEventListener("click",function(){
    document.getElementById("login").hidden =false
})

const signup = document.getElementById("signupbtn");

signup.addEventListener("click", function() {
    document.getElementById("register").hidden = false;
});

const close= document.getElementById("close_loginbtn")
close.addEventListener("click",function(){
    document.getElementById("login").hidden =true

})

const openRegister = document.querySelector(".openregisterButton");    //don tahvw an accound create one

openRegister.addEventListener("click", function(event) {
    event.preventDefault();

    document.getElementById("login").hidden = true;
    document.getElementById("register").hidden = false;
});


// ### ye alag s Folder m bana rh hu toh work ni kar rh

const logout = document.getElementById("logoutbtn");

logout.addEventListener("click", function() {

    console.log("Logout button clicked!");
    localStorage.removeItem("token");



    document.getElementById("loggedinhero").hidden = true;

    
    document.getElementById("workspace").hidden = true;
    document.getElementById("loggedoutNavbar").hidden = false;

   

});

const wrklogout = document.getElementById("workspacelogoutbtn");

wrklogout.addEventListener("click", function() {

    console.log("Logout button clicked!");
    localStorage.removeItem("token");



    document.getElementById("loggedinhero").hidden = true;

    
    document.getElementById("workspace").hidden = true;
    document.getElementById("loggedoutNavbar").hidden = false;

   

});

const exploreForge = document.querySelector(".explorebtn");

exploreForge.addEventListener("click", function() {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
});



//to prevent ogoutwhen web is reloaded

window.addEventListener("DOMContentLoaded",function(){
    const token = localStorage.getItem("token")

    if(token){

        document.getElementById("loggedoutNavbar").hidden =true
    document.getElementById("loggedinhero").hidden =false
    document.getElementById("login").hidden =true
    document.getElementById("workspace").hidden = false

    getTask()
   
    }
})