// Personalize these values before sending the letter.
const personal = {
  recipient: "Anita Marijana Josipa Bogdan",
  sender: "Salman",
  letter: [
    "First of all, congratulations on finally opening this letter. I knew you wouldn't give up that easily. 😂",
    "On a serious note, Anita, I'm really glad you're a part of my life. Thank you for supporting me. Even when we're miles apart, it's amazing how a little conversation or a random message can make an ordinary day feel special. Sending you lots of love all the way from Pakistan.",
    "As we step into 2027, I hope you find happiness in the little things, courage for the big things, and plenty of reasons to smile. May all the dreams you've been quietly wishing for come true.",
    "Keep being your wonderful self and keep shining. And don't worry, I'll keep irritating you all just like this, hahaha! No matter how far away we are, I'm always wishing nothing but the best for you.",
    "Happy New Year, Anita! ♡"
  ].join("\n\n")
};
const $ = id => document.getElementById(id);
const screens = ["welcome","quiz","reveal","final"];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let attempts=0, noAttempts=0, typeTimer=null, isOpening=false;
function show(id){
  screens.forEach(s=>$(s).hidden=s!==id);
  window.scrollTo(0,0);
}
const funny=["Oops! Not that easy. 😌","Someone's getting curious! 👀","Patience, princess. 😂","Okay, okay... you've earned it."];
function moveButton(button,area,positions,index){
  const room=Math.max(0,area.clientWidth-button.offsetWidth);
  button.style.position="absolute";
  button.style.left=(room*positions[index%positions.length])+"px";
  button.style.top="50%";
  button.style.transform="translateY(-50%)";
}
$("openButton").addEventListener("click",()=>{
  if(isOpening)return;
  if(attempts<4){
    $("hint").textContent=funny[attempts];
    if(attempts<3)moveButton($("openButton"),$("openArea"),[.03,.97,.17],attempts);
    else {$("openButton").removeAttribute("style");$("openButton").textContent="Okay, open it! ♡";}
    attempts++;
    return;
  }
  isOpening=true;$("envelope").classList.add("open");$("hint").textContent="Wait... one last security check.";
  $("openButton").disabled=true;
  setTimeout(()=>{show("quiz");$("yes").focus({preventScroll:true})},reduced?0:700);
});
$("no").addEventListener("click",()=>{
  noAttempts++;
  const messages=["Really? Try that again. 😂","I am choosing to ignore that answer.","Fine, your secrets are safe with me. 😌"];
  $("quizHint").textContent=messages[Math.min(noAttempts-1,2)];
  if(noAttempts<3){
    const area=$("quizArea"),btn=$("no");
    btn.style.position="absolute";
    btn.style.left=(noAttempts===1?0:Math.max(0,area.clientWidth-btn.offsetWidth))+"px";
    btn.style.top=noAttempts===1?"0px":"88px";
    $("yes").style.transform="scale("+(1+noAttempts*.11)+")";
  }else{
    $("no").removeAttribute("style");$("no").textContent="Let me read it";$("no").onclick=readLetter;
  }
});
$("yes").addEventListener("click",readLetter);$("skipQuiz").addEventListener("click",readLetter);
$("recipient").textContent=personal.recipient;
$("signoff").querySelector("strong").textContent=personal.sender+" ♡";
function finishTyping(){
  clearInterval(typeTimer);typeTimer=null;$("letter").textContent=personal.letter;
  $("signoff").hidden=false;$("skipTyping").hidden=true;$("celebrate").hidden=false;
}
function readLetter(){
  if(!$("reveal").hidden)return;
  show("reveal");$("letter").textContent="";$("signoff").hidden=true;$("celebrate").hidden=true;$("skipTyping").hidden=false;
  if(reduced){finishTyping();return;}
  const characters=Array.from(personal.letter);let i=0;
  typeTimer=setInterval(()=>{i=Math.min(characters.length,i+3);$("letter").textContent=characters.slice(0,i).join("");if(i===characters.length)finishTyping()},24);
}
$("skipTyping").addEventListener("click",finishTyping);
$("celebrate").addEventListener("click",()=>{show("final");burst()});
$("moreConfetti").addEventListener("click",burst);
$("restart").addEventListener("click",()=>{
  clearInterval(typeTimer);attempts=0;noAttempts=0;isOpening=false;
  $("envelope").classList.remove("open");$("openButton").removeAttribute("style");$("openButton").disabled=false;$("openButton").innerHTML="Open my letter <span>♡</span>";
  $("hint").textContent="Go on, I'm sure you're curious.";$("no").removeAttribute("style");$("no").textContent="Not at all 🙄";$("no").onclick=null;$("yes").removeAttribute("style");$("quizHint").textContent="Think carefully. This is very serious business.";
  show("welcome");
});
const canvas=$("confetti"),ctx=canvas.getContext("2d");let particles=[],anim=0,deadline=0;
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}
addEventListener("resize",resize);resize();
function burst(){
 if(reduced)return;
 const cols=["#d66d91","#f4acb7","#f6c96f","#fff5de","#9f4768","#e08b9d"];
 for(let k=0;k<6;k++){const x=innerWidth*(.1+Math.random()*.8),y=innerHeight*(.12+Math.random()*.56);
 for(let i=0;i<34;i++){const a=Math.random()*Math.PI*2,v=2+Math.random()*6;particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,life:1,decay:.008+Math.random()*.009,c:cols[i%cols.length],r:2+Math.random()*4,heart:i%8===0})}}
 deadline=performance.now()+4500;if(!anim)anim=requestAnimationFrame(draw)
}
function draw(now){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);
 for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.075;p.vx*=.99;p.life-=p.decay;ctx.globalAlpha=Math.max(0,p.life);ctx.fillStyle=p.c;if(p.heart){ctx.font=p.r*4+"px Georgia";ctx.fillText("♥",p.x,p.y)}else{ctx.fillRect(p.x,p.y,p.r,p.r*1.7)}}ctx.globalAlpha=1;
 if(particles.length&&now<deadline){anim=requestAnimationFrame(draw)}else{anim=0;particles=[];ctx.clearRect(0,0,innerWidth,innerHeight)}
}
