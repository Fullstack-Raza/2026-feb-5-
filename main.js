let num = [1,2, 3,555,4 ,5,6,7,8,9];
let max = num[0];
let = num[0];
for (let  i = 0; i < num.length; i++) {

  if (num[i] > max){
    max = num[i]
  }
  
}

console.log(max)




const box = document.querySelector("#box");
const btn  = document.querySelector("button");
const h1 = document.querySelector("h1");
let zikr = 0
btn.addEventListener("click", function (){
  zikr++
  let red = Math.floor(Math.random()*255);
  let green = Math.floor(Math.random()*255);
  let blue = Math.floor(Math.random()*255);
  h1.innerHTML=zikr
  let ss = 0
  if (zikr === 35 && ss === 0){
    zikr=0
    ss++
    console.log (ss)
  } 
  
  if (ss === 1 ){
    
    zikr=0
    h1.innerHTML=zikr
    btn.innerHTML="الحمدللہ"
  }
  
  if (ss ===2 && zikr === 0 ){
   zikr=0
    h1.innerHTML=zikr
    btn.innerHTML="سبحان اللہ"
  } 
  
  box.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
  // Tab to edit
  
  
})

