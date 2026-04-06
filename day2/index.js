const btn=document.querySelector("#amit")
btn.addEventListener("click",(e)=>{
    let btn1=e.target;
    let btn2=document.querySelector("body")
    btn2.style.backgroundColor=btn1.id;

})

