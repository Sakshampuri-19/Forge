const enter = document.querySelector(".enterbtn")
enter.addEventListener("click",function(){
    document.getElementById("workspace").scrollIntoView({
        behavior:smooth
    })

})