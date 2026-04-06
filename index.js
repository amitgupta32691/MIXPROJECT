let  amit=[
 "Lorem ipsum dolor sit amet consectetur",
  "adipisicing elit Aliquid quos sapiente", 
  "libero officia beatae blanditiis Labore ",
  "incidunt maxime ex harum officia cum architecto", 
 " est aut illo dolor explicabo autem ad hic", 
 "id at quas quam culpa quo beatae temporibus",
 "Lorem ipsum dolor sit amet consectetur",
  "adipisicing elit Aliquid quos sapiente", 
  "libero officia beatae blanditiis Labore ",
  "incidunt maxime ex harum officia cum architecto", 
 " est aut illo dolor explicabo autem ad hic", 
 "id at quas quam culpa quo beatae temporibus"

 
];
 const  button=document.querySelector("button")
 const h1=document.querySelector("h1")
 button.addEventListener("click", ()=>{
    const index=Math.floor(Math.random()*20);
    h1.textContent=amit[index]

 })