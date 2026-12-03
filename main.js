function gotoPage(){
    document.getElementById("page2").scrollIntoView({
            behavior:"smooth"
            });
            console.log("Smooth scrolling");    
        }
        
document.querySelector(".login").addEventListener("click",function(){
    alert("login API on working");
    console.log("login button clicked");
})