const hole = document.getElementById("hole");
const obstacle = document.getElementById("obstacle");
const brid = document.getElementById("brid");


let score=0;

//مكان عشواىي للحفرة
hole.addEventListener("animationiteration",()=>{
  let rand=Math.random() * (500-150);
  hole.style.top=rand+"px";
  score++;
});


setInterval(function(){
  let bridTop=parseInt(getComputedStyle(brid).getPropertyValue("top"));
  if(!isJumping){
    brid.style.top= bridTop + 3 + "px";
  }
  //game over 
  let obstacleleft=parseInt(getComputedStyle(obstacle).getPropertyValue("left"));
  let holeTop=parseInt(getComputedStyle(hole).getPropertyValue("top"));

  if(bridTop>480 || (obstacleleft<20 && (bridTop> holeTop +150 || bridTop< holeTop))){
    alert(`Game over. Your Score is:${score}`);
    brid.style.top=100+"px";
    obstacle.style.left="100%";
    hole.style.left="100%";
    score=0; 
  }
},10);

//اقفز

let isJumping=false;
document.addEventListener("click",()=>{
  isJumping=true;
  let jumpTimer=0;

  let jumpInterval=setInterval(function(){
    jumpTimer++;
    let bridTop=parseInt(getComputedStyle(brid).getPropertyValue("top"));
    if(bridTop>0 && jumpTimer<15){
      brid.style.top= bridTop - 5 + "px";
    }
    if(jumpTimer>20){
      clearInterval(jumpInterval);
      isJumping=false;
      jumpTimer=0;
    }
  },10);
});
