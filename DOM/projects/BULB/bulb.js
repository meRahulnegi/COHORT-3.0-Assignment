const bulb = document.querySelector('.bulb');
const btn = document.querySelector('button');


//By using flag variable
/*let flag= true;

btn.addEventListener("click",()=>{
      if(flag){
        bulb.style.backgroundColor="yellow";
        btn.textContent="OFF";
        flag=false;
      }
      else{
        bulb.style.backgroundColor="transparent";
        btn.textContent="ON";
        flag=true;
      }
})*/


//by using classList.toggle() method
btn.addEventListener("click",()=>{
   if( bulb.classList.toggle("lightUp")){
     btn.textContent="OFF";
   }
   else{
    btn.textContent="ON";
   }
})
