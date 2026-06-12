const btn=document.querySelector("#btn");
const inp=document.querySelector("#inp");
const ul=document.querySelector("ul");



btn.addEventListener("click",()=>{
    let val=inp.value.trim().toUpperCase();
    if(val===""){

     return;
    }
    
   const li=document.createElement("li");
   li.innerText=val;
   li.setAttribute("class","task")
const cell=document.createElement("button");
      cell.setAttribute("class","cell");
      li.appendChild(cell);


   const del=document.createElement("button");
   del.innerText="delete";
   del.setAttribute("class","del");
   cell.appendChild(del);
   const up=document.createElement("button");
   up.innerText="DONE";
   up.setAttribute("class","up");
   cell.appendChild(up);
   
   ul.appendChild(li);
   inp.value="";

 del.addEventListener("click",()=>{
    li.remove();
 })
 up.addEventListener("click",()=>{
    li.style.textDecoration="line-through";
 })
 up.addEventListener("dblclick",()=>{
    li.style.textDecoration="none";
 })
 




}
)
