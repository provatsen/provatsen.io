const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
$('#theme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;save('theme',t)};
$('#lang').onclick=()=>{const l=root.dataset.lang==='bn'?'en':'bn';root.dataset.lang=root.lang=l;save('lang',l)};
const menu=$('#menu'),burger=$('#burger');
burger.onclick=()=>burger.setAttribute('aria-expanded',menu.classList.toggle('open'));
menu.onclick=()=>menu.classList.remove('open');
$('#year').textContent=new Date().getFullYear();
addEventListener('scroll',()=>{const h=root.scrollHeight-innerHeight;$('.progress').style.width=(h?scrollY/h*100:0)+'%';$('#top').classList.toggle('show',scrollY>500)},{passive:true});
$('#top').onclick=()=>scrollTo({top:0});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
 e.target.querySelectorAll('[data-count]').forEach(n=>{if(still)return;let i=0;const t=setInterval(()=>{n.textContent=++i;if(i>=+n.dataset.count)clearInterval(t)},150)})}),{threshold:.1});
$$('.reveal').forEach(e=>io.observe(e));
$$('.tilt').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');
 if(!still&&e.pointerType==='mouse')c.style.transform=`perspective(800px) rotateX(${(.5-y/r.height)*7}deg) rotateY(${(x/r.width-.5)*7}deg)`};c.onpointerleave=()=>c.style.transform=''});
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.classList.toggle('on',x===b));$$('[data-cat]').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f))});
const typed=$('#typed');
if(typed&&!still){let w=0,n=0,del=false;(function tick(){const list=typed.dataset[root.dataset.lang].split('|'),word=list[w%list.length];n+=del?-1:1;typed.textContent=word.slice(0,n);
 let d=del?45:90;if(!del&&n>=word.length){del=true;d=1500}else if(del&&n<=0){del=false;w++;d=300}setTimeout(tick,d)})()}
const copy=$('#copy');
if(copy)copy.onclick=async()=>{const old=copy.innerHTML;try{await navigator.clipboard.writeText(copy.dataset.copy);copy.textContent='✓'}catch(e){copy.textContent=copy.dataset.copy}setTimeout(()=>copy.innerHTML=old,1800)};
const beads=$('#beads');
if(beads){const dots=[...Array(108)].map((_,i)=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle'),a=i/108*2*Math.PI-Math.PI/2;c.setAttribute('cx',160+148*Math.cos(a));c.setAttribute('cy',160+148*Math.sin(a));c.setAttribute('r',3.6);return beads.appendChild(c)});
 let n=0,r=0;const draw=()=>{$('#count').textContent=n;$('#rounds').textContent=r;dots.forEach((d,i)=>d.classList.toggle('lit',i<n))};
 $('#tap').onclick=()=>{if(n===108)n=0;n++;if(n===108){r++;navigator.vibrate&&navigator.vibrate(600)}else navigator.vibrate&&navigator.vibrate(25);draw()};
 $('#reset').onclick=()=>{n=r=0;draw()}}
const cv=$('#stars');
if(!still){const x=cv.getContext('2d');let p=[],m={x:-999,y:-999};
 const size=()=>{cv.width=innerWidth;cv.height=innerHeight;p=[...Array(Math.min(70,innerWidth/18|0))].map(()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,u:Math.random()*.4-.2,v:Math.random()*.4-.2}))};
 size();addEventListener('resize',size);addEventListener('pointermove',e=>m={x:e.clientX,y:e.clientY});
 (function run(){x.clearRect(0,0,cv.width,cv.height);x.fillStyle=x.strokeStyle='#818cf8';p.forEach(a=>{a.x=(a.x+a.u+cv.width)%cv.width;a.y=(a.y+a.v+cv.height)%cv.height;x.globalAlpha=.5;x.beginPath();x.arc(a.x,a.y,1.6,0,7);x.fill();
  const d=Math.hypot(a.x-m.x,a.y-m.y);if(d<140){x.globalAlpha=1-d/140;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(m.x,m.y);x.stroke()}});requestAnimationFrame(run)})()}
