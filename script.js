const canvas=document.querySelector("#canvas");
const banner=document.querySelector(".banner");

canvas.width=canvas.offsetWidth;
canvas.height=canvas.offsetHeight;

let cxt=canvas.getContext('2d');

let dots=[];
let colordots=["#eee","#545454","#596d91","#bb5a68","#696541"]

for(let i=0;i<50;i++){


  dots.push(
    {
      x:Math.floor(Math.random()*canvas.width),
      y:Math.floor(Math.random()*canvas.height),
      size:Math.floor(Math.random()*4+5),
      color:colordots[Math.floor((Math.random()*5))],


    }
  )

  
}

function drawDots(){
  dots.forEach(dot=>{
cxt.fillStyle= dot.color;
cxt.beginPath();
cxt.arc(dot.x,dot.y,dot.size,0,Math.PI*2) 
cxt.fill();
})
}
drawDots();

banner.addEventListener('mousemove',(e)=>{
cxt.clearRect(0,0,canvas.width,canvas.height);
drawDots();
  let mouse={
    x:e.pageX-banner.getBoundingClientRect().left,
    y:e.pageY-banner.getBoundingClientRect().top,
  }
  dots.forEach(dot=>{
    let distance=Math.sqrt((mouse.x-dot.x)**2+(mouse.y-dot.y)**2);

    if(distance<300){
      cxt.strokeStyle=dot.color;
    cxt.lineWidth=1;
    cxt.beginPath();
    cxt.moveTo(dot.x,dot.y);
    cxt.lineTo(mouse.x,mouse.y);
    cxt.stroke();
  

    }
  })
})
banner.addEventListener('mouseout',(e)=>{
cxt.clearRect(0,0,canvas.width,canvas.height);
drawDots();
})