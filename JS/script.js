const toggleBtn = document.querySelector(".toggler");
const SideBar = document.querySelector(".nav");
 toggleBtn.addEventListener("click", (event)=>{
    event.stopPropagation();

    SideBar.classList.toggle('show');
    
})
const Body = document.querySelector("body");
Body.addEventListener("click", ()=>{

    SideBar.classList.remove('show');

});
