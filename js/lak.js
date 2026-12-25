{
const $=i=>document.getElementById(i),koren=document.documentElement;
const mirno=matchMedia("(prefers-reduced-motion:reduce)").matches;
const NIJANSE=[["Copper","#7E3D22","#F0B48C"],["Burgundy","#6A1226","#E58A96"],["Emerald","#0C4F45","#7FD0B8"],["Midnight","#1C3A74","#8FB4E8"],["Titanium","#454A52","#D5DBE3"],["Plum","#4A1B52","#D7A0E4"],["Petrol","#0D4457","#8CCBE0"],["Cocoa","#46291F","#D3A48F"],["Ruby","#8C1030","#FFA3B3"],["Olive","#474A1F","#D6D392"],["Nude","#B98672","#FBE3D6"],["Pink","#D06F8D","#FFE0EA"],["Red","#B3121F","#FF9C94"],["White","#F0EEEB","#FFFFFF"],["Black","#17181B","#8F969E"],["Natural","#F3C6BC","#FFF4F0"]],USL_BOJA=[1,3,6,5,0,2,7],PALETA=[12,11,10,13,14,0,1,2,3,4,5,6,7,8,9];
const POST=window.SETTINGS,USLUGE=POST.services;
const OBLICI=["Oval","Almond","Square","Coffin"],DUZINE=["Short","Medium","Long"];
const din=n=>POST.currency+n;
const sati=t=>`${(t/60+11)%12+1}:00 ${t<720?"AM":"PM"}`;
const traje=m=>m<60?m+" min":Math.floor(m/60)+" h"+(m%60?" "+m%60+" min":"");
const dugmad=(e,i)=>[...e.querySelectorAll("button")].forEach((b,j)=>b.setAttribute("aria-pressed",j===i));
const nokatHTML=(n,i)=>`<button type="button" class="nokat" aria-label="${n[0]}" aria-pressed="${i===0}" style="--n:${n[1]};--s:${n[2]}"><i></i></button>`;

const izgled={oblik:1,duzina:1};
const izabrane=new Set([1]);
let boja=3,glavna=1,nova=false;
const ideje={slika:null,boja:null};
let skloniBoju=()=>{};

const demo=$("dann-demo");
const traka=()=>koren.style.setProperty("--demo",demo.offsetHeight+"px");
traka();new ResizeObserver(traka).observe(demo);

{
  const c=document.createElement("canvas");c.width=c.height=160;const x=c.getContext("2d"),d=x.createImageData(160,160);
  for(let i=0;i<d.data.length;i+=4){const v=Math.random(),s=v>.5;d.data[i]=d.data[i+1]=d.data[i+2]=s?255:0;d.data[i+3]=v>.985?44:Math.abs(v-.5)*34}
  x.putImageData(d,0,0);
  window.lakZrno=c.toDataURL();koren.style.setProperty("--zrno",`url(${window.lakZrno})`);
}

const LINIJA=663,PADX=368,PADY=842,UDAR=43,BROJ=52,KAP=[506,509,512,517,521,526,532,538,544,550,557,564,571,578,585,592,599,607,614,621,628,635,643,650,657,664,671,678,685,692,699,706,713,720,727,735,742,750,758,766,775,784,794,803,814,825];
const hero=$("hero"),platno=$("platno"),police=$("police"),poruka=$("poruka"),red=$("red");
const tamna=poruka.cloneNode(true);
tamna.className="poruka tamna";tamna.removeAttribute("id");tamna.inert=true;tamna.setAttribute("aria-hidden","true");
tamna.querySelectorAll("[id]").forEach(e=>{e.removeAttribute("id");e.removeAttribute("aria-live")});
if(tamna.querySelector("h1")){const h=document.createElement("div");h.className="h1";h.innerHTML=tamna.querySelector("h1").innerHTML;tamna.querySelector("h1").replaceWith(h)}
poruka.before(tamna);
let gl=null,u={},slike=[],kadar=0,W=0,H=0,m={},vreme=0,ide=0,r=0,krajR=1,prvi=true,sjaj=0,cilj=0,kreta=0,stara=null,broj=0,vidljiv=true;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const VS="attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FS=`precision highp float;
uniform sampler2D t;uniform vec2 V,O;uniform float S,D,R,L,Z;uniform vec3 N,P,H,Q;uniform vec2 M;uniform vec3 K;uniform float I;uniform vec2 C;
float h1(vec2 v){v=fract(v*vec2(123.34,456.21));v+=dot(v,v+45.32);return fract(v.x*v.y);}
float zrno(vec2 v){vec2 k=floor(v*1.15);float a=h1(k),b=h1(floor(v*.55)+7.);return .72*a+.28*b;}
vec3 metal(vec3 n,vec3 sj,vec2 p){
 vec2 v=p/V.y;
 float t=v.x*1.25+v.y*.9+.10*sin(v.x*3.1+v.y*2.3)+M.x;
 float a=exp(-pow((fract(t*.62+M.y)-.5)/.17,2.));
 float g=zrno(p);
 vec3 c=mix(n*.74,mix(n,sj,.30),a);
 c+=(g-.5)*mix(n,sj,.35)*(.16+.20*a);
 c+=sj*pow(g,16.)*(.10+.42*a);
 return c;
}
void main(){
 vec2 p=vec2(gl_FragCoord.x,V.y*D-gl_FragCoord.y)/D;
 vec2 q=(p-O)/S;
 vec2 kc=vec2(368.5,K.x);
 float kr=45.*K.y;
 vec2 uv=clamp(q,vec2(3.),vec2(717.,1240.))/vec2(720.,1280.);
 vec3 x=texture2D(t,uv).rgb;
 float s=smoothstep(.06,.26,x.b-x.r);
 {float sv=dot(x,vec3(.3333)),cl=step(L,p.y),nv=mix(.512,.838,cl);
  float ra=(1.-smoothstep(mix(.022,.030,cl),mix(.045,.055,cl),abs(sv-nv)))*(1.-smoothstep(.02,.06,x.b-x.r));
  vec3 cista=mix(vec3(.500,.502,.508)+.022*(1.-p.y/L),vec3(.822,.838,.852),cl);
  x=mix(x,cista,ra);}
 float w=clamp(min(x.r,x.g)/.62,0.,1.)*.75;
 float lum=clamp((x.b-.16)/.62,0.,1.);
 float zr=zrno(p*1.3);
 vec3 lak=mix(N*.42,mix(N*1.25,H,.22),smoothstep(.05,.85,lum));
 lak+=(zr-.5)*mix(N,H,.4)*.13+H*pow(zr,18.)*.22*smoothstep(.15,.6,lum);
 float gore=1.-smoothstep(655.,664.,q.y);
 float od=exp(-pow((q.x-104.)/20.,2.))+.55*exp(-pow((q.x-196.)/13.,2.))+.9*exp(-pow((q.x-362.)/9.,2.))*step(300.,q.x);
 float tm=exp(-pow((q.x-150.)/17.,2.))*step(q.x,260.)+exp(-pow((q.x-392.)/11.,2.));
 lak=mix(lak,H,gore*od*.46);lak*=1.-gore*tm*.34;
 lak=mix(lak,mix(H,vec3(1.),.55)*clamp(x.b*1.1,0.,1.),w);
 float dole=step(L,p.y);
 float sen=clamp(dot(x,vec3(.3333))/.835,0.,1.04);
 float tama=mix(min(sen,1.),1.,K.z*.72)*(1.-.34*K.z*exp(-pow(length((q-vec2(392.,868.))*vec2(1.,1.35))/(70.*K.y),2.)));
 tama*=1.-.46*K.z*smoothstep(1.35,.45,length((q-vec2(370.,812.+(K.x-560.)*.24))/vec2(43.*K.y,34.*K.y)));
 x=mix(x,vec3(dot(x,vec3(.3,.59,.11)))*vec3(.985,1.,1.02),.8*(1.-dole));
 vec3 podloga=mix(x,metal(P,Q,p)*tama,dole*I);
 podloga*=mix(1.,mix(tama/max(sen,.01),1.,I),dole);
 podloga=mix(min(podloga*1.38,vec3(.93)),podloga,dole);
 vec3 c=mix(podloga,lak,s);
 if(K.z>0.){
  float o=length((q-kc)*vec2(1.,.86));
  vec2 q2=kc+(q-kc)*mix(1./K.y,1.,smoothstep(1.5*kr,3.1*kr,o));
  vec2 k=(q2-kc)/45.;
  if(q2.x>300.&&q2.x<440.&&k.y>-3.4&&k.y<1.6){
   vec3 y=texture2D(t,q2/vec2(720.,1280.)).rgb;
   vec3 z=(texture2D(t,(q2+vec2(1.3,.6))/vec2(720.,1280.)).rgb+texture2D(t,(q2+vec2(-.6,1.3))/vec2(720.,1280.)).rgb+texture2D(t,(q2+vec2(-1.3,-.6))/vec2(720.,1280.)).rgb+texture2D(t,(q2+vec2(.6,-1.3))/vec2(720.,1280.)).rgb)*.25;
   float bl=z.b-z.r,m2=smoothstep(.13,.31,bl);
   float hw=k.y>0.?sqrt(max(0.,1.-k.y*k.y)):1./(1.+.55*k.y*k.y);
   float un=smoothstep(1.,.86,abs(k.x)/max(hw,.05));
   float sj=smoothstep(.27,.46,y.g)*un*smoothstep(.8,.45,k.y);
   vec3 t3=mix(N*.50,N*1.12,smoothstep(-.9,.7,-k.x-k.y*.35));
   t3+=(zr-.5)*mix(N,H,.5)*.22;
   t3+=H*.24*smoothstep(.45,.95,k.y)*smoothstep(1.,.1,abs(k.x));
   t3=mix(t3,mix(H,vec3(1.),.72),sj);
   c=mix(c,t3,m2*K.z*smoothstep(-3.4,-1.6,k.y));
  }
 }
 vec2 e=p-C;e.y*=1.18;
 float g=atan(e.y,e.x),l=length(e);
 float tal=(sin(g*3.+1.3)+.6*sin(g*5.-Z*2.)+.35*sin(g*9.+2.))*min(R*.035,16.);
 float d=l-R-tal;
 if(p.y>=L&&R>0.){
  if(d>0.)c*=1.-.34*exp(-d/14.);
  float u1=smoothstep(1.,-1.,d);
  vec3 f=metal(N,H,p);
  f*=mix(.66,1.,smoothstep(0.,20.,-d));
  float k=-dot(normalize(e+.001),normalize(vec2(.5,.8)));
  f+=mix(H,vec3(1.),.35)*.6*exp(-pow((d+15.)/5.,2.))*(.35+.65*smoothstep(-.2,.9,k));
  c=mix(c,f,u1);
 }
 gl_FragColor=vec4(c,1.);
}`;

const pokreni=()=>{
  gl=platno.getContext("webgl",{antialias:false,alpha:true,preserveDrawingBuffer:true});
  if(!gl)return false;
  const pr=gl.createProgram();
  for(const [v,k] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(v);gl.shaderSource(o,k);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){gl=null;return false}gl.attachShader(pr,o)}
  gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  for(const n of ["V","O","S","D","R","L","Z","N","P","I","C","H","Q","M","K"])u[n]=gl.getUniformLocation(pr,n);
  return true;
};
const crtaj=()=>{
  const v=Math.max(0,r*.96-8),cela=!prvi||(!ide&&r>0);
  poruka.classList.toggle("tu",cela);poruka.classList.toggle("otkriva",!cela&&v>0);
  if(!cela&&v>0)for(const [e,a,b] of [[poruka,"#000","transparent"],[tamna,"transparent","#000"]]){const g=`radial-gradient(ellipse ${v}px ${v/1.18}px at ${m.px}px ${m.py}px,${a} 97%,${b} 100%)`;if(e===poruka)e.style.setProperty("--maska",g);else e.style.maskImage=e.style.webkitMaskImage=g}
  if(cela)tamna.remove();
  if(!gl||!slike.length||!m.S)return;
  const s=slike[Math.min(BROJ-1,Math.max(0,Math.floor(kadar)))],b=NIJANSE[boja],p=NIJANSE[stara??boja];
  if(s!==slike.na){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s);slike.na=s}
  gl.viewport(0,0,platno.width,platno.height);
  gl.uniform2f(u.V,W,platno.height/m.D);gl.uniform2f(u.O,m.ox,m.oy);gl.uniform1f(u.S,m.S);gl.uniform1f(u.D,m.D);
  gl.uniform1f(u.R,r<34?0:r);gl.uniform1f(u.L,m.linija);gl.uniform1f(u.Z,vreme);gl.uniform2f(u.C,m.cx,m.cy);
  gl.uniform3fv(u.N,rgb(b[1]));gl.uniform3fv(u.H,rgb(b[2]));gl.uniform3fv(u.P,rgb(p[1]));gl.uniform3fv(u.Q,rgb(p[2]));
  gl.uniform2f(u.M,0,sjaj);gl.uniform1f(u.I,stara===null?0:1);
  const kf=Math.max(0,Math.min(45,kadar)),ka=Math.floor(kf),ky=KAP[ka]+((KAP[ka+1]??KAP[45])-KAP[ka])*(kf-ka),kp=Math.min(1,Math.max(0,(ky-560)/230)),kv=ide&&kadar<46;
  gl.uniform3f(u.K,ky,kv?1+.3*kp*kp*(3-2*kp):1,kv?Math.min(1,Math.max(0,(ky-470)/120)):0);
  gl.drawArrays(gl.TRIANGLES,0,3);
};
const premeri=()=>{
  W=hero.clientWidth;H=hero.clientHeight;if(!W||!H)return;
  const D=Math.min(devicePixelRatio||1,2),siroko=W>=860,linija=police.offsetHeight,S=linija/(siroko?540:545),x=W*(siroko?.7:.74);
  m={D,S,linija,ox:x-PADX*S,oy:linija-LINIJA*S,cx:x,cy:linija+(PADY-LINIJA)*S,px:x-poruka.offsetLeft};m.py=m.cy-poruka.offsetTop;
  Object.assign(tamna.style,{left:poruka.offsetLeft+"px",top:poruka.offsetTop+"px",width:poruka.offsetWidth+"px"});
  platno.width=Math.round(W*D);platno.height=Math.round(H*D);
  krajR=Math.hypot(Math.max(x,W-x),(H-linija)*1.18)*1.12+40;
  if(!ide&&!prvi)r=krajR;
  crtaj();
};
const zavrsi=()=>{broj++;nova=false;ide=0;prvi=false;stara=null;kadar=BROJ-1;r=krajR;crtaj()};
const pusti=(od,pad,razliv)=>{
  const moj=++broj;ide=1;r=0;let t0=0;
  const korak=t=>{
    if(moj!==broj)return;
    t0=t0||t;vreme=(t-t0)/1000;const q=Math.min(1,vreme/pad);
    const posle=vreme-pad;kadar=posle>0?UDAR+posle*36:od+(UDAR-od)*q*(.5+.5*q);
    if(posle>0)r=krajR*(1-Math.pow(1-Math.min(1,posle/razliv),2.6));
    if(posle>=razliv||!vidljiv)return zavrsi();
    crtaj();requestAnimationFrame(korak);
  };
  requestAnimationFrame(korak);
};
const bezSlike=()=>{gl=null;platno.hidden=true;hero.classList.add("bez");prvi=false;poruka.classList.add("tu");tamna.remove()};

const obojiSajt=i=>{
  const pre=boja;boja=i;
  koren.style.setProperty("--boja",NIJANSE[i][1]);koren.style.setProperty("--sjaj",NIJANSE[i][2]);
  if(!gl||!slike.length)return;
  if(mirno||!vidljiv)zavrsi();
  else{if(prvi)prvi=false;nova=true;stara=pre;pusti(22,.65,.45)}
};
const U4=USLUGE.map(x=>x[0].toLowerCase()),BRZE=[0,1,3,4,5];
red.innerHTML=BRZE.map(i=>`<button type="button" data-i="${i}" aria-pressed="false" style="--n:${NIJANSE[USL_BOJA[i]][1]}">${USLUGE[i][0]}</button>`).join("");
const uklopi=()=>{const h=$("hero-n");h.style.fontSize="";const o=innerWidth<860?hero.clientWidth-2*poruka.querySelector("a").offsetLeft:h.clientWidth;if(h.scrollWidth>o&&o>0)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*o/h.scrollWidth*.98+"px";const t=tamna.querySelector(".h1");if(t)t.style.fontSize=h.style.fontSize};
addEventListener("resize",uklopi);
const istakni=i=>{
  glavna=i;const x=USLUGE[i];
  $("hero-n").textContent=x[0]+".";$("hero-p").textContent=`${x[1]}. ${din(x[3]).replace(/ /g,"\u00a0")}, ${traje(x[2]).replace(/ /g,"\u00a0")}.`;
  uklopi();red.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i===i));
  obojiSajt(USL_BOJA[i]);
};
red.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const i=+b.dataset.i;izabrane.clear();izabrane.add(i);greska.textContent="";istakni(i);nokti()});

const klizi=()=>{sjaj+=(cilj-sjaj)*.08;if(!ide)crtaj();if(Math.abs(cilj-sjaj)>.001)requestAnimationFrame(klizi);else kreta=0};
if(!mirno)hero.addEventListener("pointermove",e=>{if(!W)return;cilj=(e.clientX/W-.5)*-.34;if(!kreta){kreta=1;requestAnimationFrame(klizi)}},{passive:true});
new IntersectionObserver(e=>{vidljiv=e[0].isIntersecting}).observe(hero);
new ResizeObserver(premeri).observe(hero);
premeri();
if(!pokreni())bezSlike();
else{
  const rok=setTimeout(()=>{if(!slike.length){hero.classList.add("bez");platno.style.visibility="hidden";prvi=false;poruka.classList.add("tu");tamna.remove()}},3500);
  Promise.all(Array.from({length:BROJ},async(_,i)=>{
    const o=await fetch(`kadrovi/${String(i).padStart(2,"0")}.jpg`);if(!o.ok)throw 0;
    const s=new Image();s.src=URL.createObjectURL(await o.blob());await s.decode();return s;
  })).then(s=>{
    clearTimeout(rok);slike=s;platno.style.visibility="";
    if(mirno||!prvi||scrollY>hero.clientHeight*.6)zavrsi();else pusti(2,1.5,.65);
  }).catch(()=>{clearTimeout(rok);bezSlike()});
}

const NED=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],NEDELJA=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],MES=["January","February","March","April","May","June","July","August","September","October","November","December"];
const DANI=[];
for(let i=1;DANI.length<12;i++){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+i);if(d.getDay()&&!POST.closedDates.includes(`${d.getDate()}.${d.getMonth()+1}.`))DANI.push(d)}
let dan=0,sat=null,otvoreno=null;
const spoji=n=>n.length<2?n.join(""):n.slice(0,-1).join(", ")+" and "+n[n.length-1];
const redom=()=>[...izabrane].sort((a,b)=>a-b);
const minuta=()=>redom().reduce((a,i)=>a+USLUGE[i][2],0);
const sviSati=()=>{
  const d=DANI[dan],kraj=(d.getDay()===6?POST.closesSaturday:POST.closes)*60,min=minuta()||30,n=[];
  for(let t=POST.opens*60;t+min<=kraj;t+=60)n.push([t,(d.getDate()*7+t/60*5+d.getMonth())%4===0]);
  return n;
};
const saOblikom=()=>!ideje.slika&&(izabrane.has(3)||izabrane.has(4));
const pismo=$("pismo"),tekst=$("tekst"),ploca=$("ploca"),opcije=$("opcije"),plocaN=$("ploca-n"),potvrda=$("potvrda"),greska=$("greska"),lista=$("lista");
const rec=t=>tekst.querySelector(`[data-t="${t}"]`);

lista.innerHTML=USLUGE.map((x,i)=>`<li><button type="button" class="potez${x[2]<=60?" kratak":""}" data-i="${i}" style="--d:${(x[2]/120).toFixed(3)};--boja:${NIJANSE[USL_BOJA[i]][1]};--sjaj:${NIJANSE[USL_BOJA[i]][2]}"><span class="ime">${x[0]}</span><span class="cena">${din(x[3])}</span><span class="cetka"><span class="traje">${traje(x[2])}</span></span></button></li>`).join("");
const promeni=i=>{if(izabrane.has(i)){izabrane.delete(i);const n=[...izabrane];if(i===glavna&&n.length)istakni(n[n.length-1])}else{izabrane.add(i);istakni(i)}greska.textContent="";nokti()};
lista.addEventListener("click",e=>{const b=e.target.closest(".potez");if(b)promeni(+b.dataset.i)});

const dug=(t,p,x="")=>`<button type="button" aria-pressed="${p}" ${x}>${t}</button>`;
const PLOCE={
  usluge:["What are we doing? Pick one or more.",()=>`<div class="izbori">${USLUGE.map((x,i)=>dug(`${x[0]}, ${din(x[3])}`,izabrane.has(i))).join("")}</div>`,i=>promeni(i)],
  duzina:["How long?",()=>`<div class="izbori">${DUZINE.map((x,i)=>dug(x,i===izgled.duzina)).join("")}</div>`,i=>{izgled.duzina=i;nokti()}],
  oblik:["Which shape?",()=>`<div class="oblici">${OBLICI.map((x,i)=>dug(`<svg viewBox="-19 -47 38 50" aria-hidden="true"><path d="${putanja(26,44,i)}"/></svg>${x}`,i===izgled.oblik)).join("")}</div>`,i=>{izgled.oblik=i;nokti()}],
  ideja:["What would you like to add? It's optional.",()=>`<div class="izbori">${dug("Pick a photo",false)}${dug("Try a color",false)}</div>`,i=>{otvori(null,false);naIdeju(i?"boja":"slika")}],
  dan:["Which day?",()=>`<div class="dani">${DANI.map((d,i)=>dug(`${NED[d.getDay()]}<b>${MES[d.getMonth()].slice(0,3)} ${d.getDate()}</b>`,i===dan,`aria-label="${NEDELJA[d.getDay()]}, ${MES[d.getMonth()]} ${d.getDate()}"`)).join("")}</div>`,i=>{dan=i;osvezi();if(sat===null){otvori("sat");pokazi(rec("sat"))}else zatvori()}],
  sat:["What time?",()=>{const n=sviSati();return n.length?`<div class="sati">${n.map(([t,z])=>dug(sati(t),t===sat,z?"disabled":"")).join("")}</div>`:"<p>There is not enough time for all of this on that day. Choose another day.</p>"},i=>{sat=sviSati()[i][0];greska.textContent="";osvezi();if($("ime").value.trim())zatvori();else{otvori(null,false);$("ime").focus()}}]
};
const naIdeju=k=>$(k==="slika"?"radovi":"proba").scrollIntoView();
const crtajPlocu=()=>{
  tekst.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-expanded",b.dataset.t===otvoreno));
  ploca.classList.toggle("vidi",!!otvoreno);
  if(!otvoreno){opcije.innerHTML="";return}
  const fok=opcije.contains(document.activeElement)?[...opcije.querySelectorAll("button")].indexOf(document.activeElement):-1;
  plocaN.textContent=PLOCE[otvoreno][0];
  opcije.innerHTML=PLOCE[otvoreno][1]();
  if(fok>=0)opcije.querySelectorAll("button")[fok]?.focus({preventScroll:true});
};
const otvori=(t,f=true)=>{otvoreno=t;crtajPlocu();if(t&&f)plocaN.focus({preventScroll:true})};
const pokazi=b=>{if(innerWidth>=860)return;const y=b.getBoundingClientRect(),dno=ploca.offsetHeight+demo.offsetHeight,vrh=innerHeight>640?document.querySelector(".sto").getBoundingClientRect().bottom:$("zaglavlje").offsetHeight;if(y.bottom>innerHeight-dno-12||y.top<vrh+8)scrollBy({top:y.top-vrh-24,behavior:mirno?"auto":"smooth"})};
const zatvori=()=>{const t=otvoreno;if(!t)return;otvori(null);rec(t).focus({preventScroll:true})};
tekst.addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(!b)return;if(b.dataset.t===otvoreno)zatvori();else{otvori(b.dataset.t);pokazi(b)}});
opcije.addEventListener("click",e=>{const b=e.target.closest("button");if(b)PLOCE[otvoreno][2]([...opcije.querySelectorAll("button")].indexOf(b))});
$("gotovo").addEventListener("click",zatvori);
addEventListener("keydown",e=>{if(e.key==="Escape")zatvori()});
new IntersectionObserver(e=>{if(!e[0].isIntersecting&&otvoreno&&innerWidth<860)otvori(null,false)},{rootMargin:"-35% 0px -35% 0px"}).observe($("termin"));

function osvezi(){
  const n=redom(),d=DANI[dan];
  if(sat!==null&&!sviSati().some(x=>x[0]===sat&&!x[1]))sat=null;
  const upisi=(t,v,f)=>{const b=rec(t);b.textContent=v;b.classList.toggle("fali",!!f)};
  upisi("usluge",n.length?spoji(n.map(i=>U4[i])):"choose a service",!n.length);
  upisi("duzina",DUZINE[izgled.duzina].toLowerCase());upisi("oblik",OBLICI[izgled.oblik].toLowerCase());
  upisi("dan",`${NED[d.getDay()]}, ${MES[d.getMonth()].slice(0,3)} ${d.getDate()}`);upisi("sat",sat===null?"choose a time":sati(sat),sat===null);
  $("rec-nokti").hidden=!saOblikom();
  const imam=["slika","boja"].filter(k=>ideje[k]),fali=ideje.slika?"boja":ideje.boja?"slika":"";
  $("rec-ideja").hidden=imam.length===2;rec("ideja").textContent=fali?`add a ${fali==="boja"?"color":"photo"} too`:"add a photo or color";
  $("ideja-red").hidden=!imam.length;ruka.toggleAttribute("hidden",!!imam.length);$("opis").hidden=!!imam.length;$("ideja-red").classList.toggle("dve",imam.length===2);
  const potpis=imam.map(k=>ideje[k].src).join("|");
  if($("ideja-red").potpis!==potpis){$("ideja-red").potpis=potpis;$("ideja-red").innerHTML=imam.map(k=>`<div class="ideja-jedna ${k}" data-k="${k}"><img src="${ideje[k].src}" alt=""><div><p>${k==="slika"?"Your photo":"Your color"} <strong>${ideje[k].ime}</strong></p><p class="ideja-dug"><button type="button" class="tiho" data-r="promeni">Change</button><button type="button" class="tiho" data-r="ukloni">Remove</button></p></div></div>`).join("")}
  $("opis").innerHTML=n.length?`<strong>${USLUGE[glavna][0]}</strong>${USLUGE[glavna][1]}.`:"";
  if((otvoreno==="duzina"||otvoreno==="oblik")&&!saOblikom())otvoreno=null;
  const c=n.reduce((a,i)=>a+USLUGE[i][3],0);
  $("cena").textContent=n.length?din(c):"Nothing chosen yet";$("vreme").textContent=n.length?traje(minuta()):"";
  lista.querySelectorAll(".potez").forEach(b=>b.setAttribute("aria-pressed",izabrane.has(+b.dataset.i)));
  crtajPlocu();
}
const putanja=(w,L,o)=>{
  const h=w/2,z=w*.4,k=`M${-h} ${-z}C${-h} ${-z*.1} ${-h*.55} 0 0 0C${h*.55} 0 ${h} ${-z*.1} ${h} ${-z}`;
  if(o===0)return `${k}L${h*.98} ${-L+w*.62}C${h*.96} ${-L+w*.18} ${h*.55} ${-L} 0 ${-L}C${-h*.55} ${-L} ${-h*.96} ${-L+w*.18} ${-h*.98} ${-L+w*.62}Z`;
  if(o===1)return `${k}C${h} ${-L*.62} ${h*.62} ${-L*.94} ${h*.2} ${-L*.99}Q0 ${-L*1.015} ${-h*.2} ${-L*.99}C${-h*.62} ${-L*.94} ${-h} ${-L*.62} ${-h} ${-z}Z`;
  const v=o===2?h*.95:h*.6,q=w*.09;
  return `${k}${o===2?"":`C${h} ${-L*.45} ${h*.86} ${-L*.62} ${h*.8} ${-L*.7}`}L${v} ${-L+q}Q${v} ${-L} ${v-q} ${-L}L${-v+q} ${-L}Q${-v} ${-L} ${-v} ${-L+q}${o===2?"":`L${-h*.8} ${-L*.7}C${-h*.86} ${-L*.62} ${-h} ${-L*.45} ${-h} ${-z}`}L${-h} ${-z}Z`;
};
const PRSTI=[[72,372,-11,74,.84],[186,344,-5,90,.97],[316,330,0,96,1.05],[446,344,5,92,.98],[566,378,12,82,.82]],DUZ=[132,184,246];
const NOGA=[[104,300,-6,132,1],[262,282,-3,86,.8],[372,290,0,76,.74],[472,306,4,68,.68],[560,328,9,60,.62]];
const mesaj=(a,b,t)=>{const x=rgb(a),y=rgb(b);return `rgb(${x.map((v,i)=>Math.round((v+(y[i]-v)*t)*255)).join(",")})`};
const STOPE=[[0,"#000000",.42],[.2,"#000000",.06],[.4,1,.5],[.56,1,.12],[.78,"#000000",.12],[1,"#000000",.5]],PRIRODNA=["#EDBDB1","#FFEDE7"];
const STOPEP=[[0,"#A8604F",.34],[.14,"#A8604F",.1],[.38,1,.45],[.6,1,.2],[.84,"#A8604F",.08],[1,"#A8604F",.36]];
const KREM=[[0,"#000000",.34],[.18,"#000000",.05],[.42,1,.2],[.62,1,.05],[.82,"#000000",.08],[1,"#000000",.36]],NEZNO=[[0,"#9A6A60",.26],[.16,"#9A6A60",.05],[.4,1,.55],[.62,1,.25],[.85,"#9A6A60",.04],[1,"#9A6A60",.26]];
const prelaz=(b,p)=>p.map(x=>[x[0],mesaj(b[0],x[1]===1?b[1]:x[1],x[2])]);
const odsjaj=(w,L)=>[`M${-w*.27} ${-w*.42}C${-w*.31} ${-L*.45} ${-w*.24} ${-L*.62} ${-w*.13} ${-L*.8}`,`M${w*.33} ${-w*.5}C${w*.35} ${-L*.4} ${w*.31} ${-L*.5} ${w*.26} ${-L*.62}`];
const vrhNokta=(w,L)=>{const h=w/2,b=-L+w*.62,c=-L+w*.3;return `M${-h-4} ${b+w*.1}C${-h*.82} ${b-w*.1} ${-h*.5} ${c} 0 ${c}C${h*.5} ${c} ${h*.82} ${b-w*.1} ${h+4} ${b+w*.1}V${-L-20}H${-h-4}Z`};
const ruka=$("ruka");
function nokti(){
  const u=glavna,noga=u===5,prazno=!izabrane.size,b=NIJANSE[boja].slice(1),stop=x=>x.map(y=>`<stop offset="${y[0]}" stop-color="${y[1]}"/>`).join("");
  const o=noga?2:u===3||u===4?izgled.oblik:u===0||u===6?0:1,D=noga?140:u===3||u===4?DUZ[izgled.duzina]:u===0||u===6?128:158;
  ruka.setAttribute("viewBox",`34 ${296-D} 572 ${D+104}`);ruka.setAttribute("aria-label",prazno?"Natural nails":USLUGE[u][0]+": nail preview");
  ruka.innerHTML=`<defs><linearGradient id="gb" x1="0" x2="1" y1=".1" y2="0">${stop(prelaz(b,STOPE))}</linearGradient><linearGradient id="gp" x1="0" x2="1" y1=".1" y2="0">${stop(prelaz(PRIRODNA,STOPEP))}</linearGradient><linearGradient id="gv"><stop offset="0" stop-color="#DCD3CF"/><stop offset=".22" stop-color="#FBF7F5"/><stop offset=".5" stop-color="#FFFFFF"/><stop offset=".8" stop-color="#F6F1EE"/><stop offset="1" stop-color="#D6CCC8"/></linearGradient><radialGradient id="gm"><stop offset=".45" stop-color="#FFF6F1" stop-opacity=".62"/><stop offset="1" stop-color="#FFF6F1" stop-opacity="0"/></radialGradient><pattern id="zr" width="80" height="80" patternUnits="userSpaceOnUse"><image href="${window.lakZrno}" width="80" height="80"/></pattern><filter id="sen" x="-60%" y="-30%" width="220%" height="180%"><feGaussianBlur stdDeviation="11"/></filter><filter id="mek" x="-60%" y="-20%" width="220%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter></defs>`+(noga?NOGA:PRSTI).map(([x,y,ug,w,k],i)=>{
    const L=D*k,p=putanja(w,L,o),[s1,s2]=odsjaj(w,L),lak=!prazno&&u!==0&&u!==2,gel=u===2&&!prazno;
    const deo=u===4?`M${-w} ${-w*.62}Q0 ${-w*.2} ${w} ${-w*.62}V${-L-20}H${-w}Z`:u===6?`M${-w} ${-L*(.42+.06*(i%3))}Q${-w*.1} ${-L*(.6-.05*(i%2))} ${w} ${-L*(.4+.05*(i%2))}V${-L-20}H${-w}Z`:"";
    return `<g transform="translate(${x} ${y}) rotate(${ug})"><clipPath id="c${i}"><path d="${p}"/></clipPath><path d="${p}" transform="translate(12 22)" fill="#1B2229" opacity=".34" filter="url(#sen)"/><path d="${p}" fill="url(#gp)"/><g clip-path="url(#c${i})"><path d="${vrhNokta(w,L)}" transform="translate(0 2.5)" fill="#B9705F" opacity=".22"/><path d="${vrhNokta(w,L)}" fill="url(#gv)"/><ellipse cy="${-w*.04}" rx="${w*.36}" ry="${w*.27}" fill="url(#gm)"/>${lak?`<g${deo?` clip-path="url(#d${i})"`:""}><path d="${p}" fill="url(#gb)"/><path d="${p}" fill="url(#zr)" opacity=".95"/></g>`:""}</g>${deo?`<clipPath id="d${i}"><path d="${deo}"/></clipPath>`:""}<path d="${s1}" fill="none" stroke="#fff" stroke-width="${w*(gel?.13:.085)}" stroke-linecap="round" opacity="${gel?.95:lak&&!deo?.72:.4}" filter="url(#mek)"/><path d="${s2}" fill="none" stroke="#fff" stroke-width="${w*.03}" stroke-linecap="round" opacity=".4" filter="url(#mek)"/></g>`}).join("");
  osvezi();
}

{
  const cv=$("radni"),x=cv.getContext("2d"),hvat=$("hvat"),cet=$("cetkica"),sto=$("sto2"),paleta=$("paleta"),por=$("proba-poruka");
  const Q=1.7,DL=238,IMENA=["Little finger","Ring finger","Middle finger","Index finger","Thumb"];
  const zrno=new Image();zrno.src=window.lakZrno;
  let boj=12,S=1,D=1,pod=null,poslednja=0,dirano=false,sprema=0,predlog=null,proba=false,javlja=0;
  const N=PRSTI.map(([px,py,ug,w,k])=>{
    const L=DL*k,novi=()=>{const c=document.createElement("canvas");c.width=(w+24)*Q;c.height=(L+24)*Q;const g=c.getContext("2d");g.setTransform(Q,0,0,Q,(w/2+12)*Q,(L+12)*Q);return g};
    return {x:px*.93+18,y:py-12,u:ug*Math.PI/180,w,L,p:new Path2D(putanja(w,L,1)),sloj:novi(),lice:novi(),boje:new Set(),radi:0};
  });
  const boji=(g,n,i)=>{const l=g.createLinearGradient(-n.w/2,0,n.w/2,-n.w*.1);prelaz(NIJANSE[i].slice(1),i<10?STOPE:i===15||i===13?NEZNO:KREM).forEach(s=>l.addColorStop(s[0],s[1]));return l};
  const uN=(n,g,f)=>{g.save();g.translate(n.x,n.y);g.rotate(n.u);f();g.restore()};
  const podloga=()=>{
    pod=document.createElement("canvas");pod.width=cv.width;pod.height=cv.height;const g=pod.getContext("2d"),z=cv.width/640;g.scale(z,z);
    N.forEach(n=>uN(n,g,()=>{
      g.save();g.shadowColor="rgba(0,0,0,.55)";g.shadowBlur=26*z;g.shadowOffsetX=8*z;g.shadowOffsetY=16*z;
      const l=g.createLinearGradient(-n.w/2,0,n.w/2,-n.w*.1);prelaz(PRIRODNA,STOPEP).forEach(s=>l.addColorStop(s[0],s[1]));g.fillStyle=l;g.fill(n.p);g.restore();
      g.save();g.clip(n.p);const vr=new Path2D(vrhNokta(n.w,n.L));g.save();g.translate(0,2.5);g.fillStyle="rgba(185,112,95,.1)";g.fill(vr);g.restore();
      g.fillStyle="rgba(255,244,238,.34)";g.fill(vr);
      g.save();g.translate(0,-n.w*.04);g.scale(n.w*.36,n.w*.27);const me=g.createRadialGradient(0,0,0,0,0,1);me.addColorStop(.45,"rgba(255,246,241,.62)");me.addColorStop(1,"rgba(255,246,241,0)");g.fillStyle=me;g.fillRect(-1,-1,2,2);g.restore();
      g.lineCap="round";g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=n.w*.07;g.stroke(new Path2D(odsjaj(n.w,n.L)[0]));g.restore();
    }));
  };
  const lice=n=>{
    const g=n.lice,c=g.canvas;g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="copy";g.drawImage(n.sloj.canvas,0,0);g.restore();
    g.save();g.globalCompositeOperation="source-atop";
    if(zrno.complete&&zrno.naturalWidth&&[...n.boje].some(i=>i<10)){g.fillStyle=g.createPattern(zrno,"repeat");g.save();g.scale(.5,.5);g.globalAlpha=.9;g.fillRect(-c.width,-c.height*1.4,c.width*2,c.height*2);g.restore()}
    const [a,b]=odsjaj(n.w,n.L);g.lineCap="round";g.shadowColor="#fff";g.shadowBlur=4;g.strokeStyle="rgba(255,255,255,.62)";g.lineWidth=n.w*.075;g.stroke(new Path2D(a));g.strokeStyle="rgba(255,255,255,.35)";g.lineWidth=n.w*.03;g.stroke(new Path2D(b));g.restore();
  };
  const slikaj=()=>{
    sprema=0;if(!pod)return;
    const z=cv.width/640;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.drawImage(pod,0,0);x.scale(z,z);
    N.forEach(n=>{if(!n.boje.size)return;if(n.novo){lice(n);n.novo=false}
      uN(n,x,()=>{x.clip(n.p);x.shadowColor="rgba(40,14,8,.6)";x.shadowBlur=5*z;x.shadowOffsetY=2*z;const c=n.lice.canvas;x.drawImage(c,-(n.w/2+12),-(n.L+12),c.width/Q,c.height/Q)})});
  };
  const trazi=()=>{if(!sprema)sprema=requestAnimationFrame(slikaj)};
  zrno.onload=()=>{N.forEach(n=>n.novo=true);trazi()};
  const DLAKE=Array.from({length:13},(_,i)=>[(i-6)/6,.5+Math.abs(Math.sin(i*7.3))*.5]);
  const merilo=document.createElement("canvas").getContext("2d"),GX=16,GY=36;
  N.forEach(n=>{const v=new Path2D(vrhNokta(n.w,n.L));n.polja=[];for(let r=0;r<GY;r++)for(let k=0;k<GX;k++){const X=((k+.5)/GX-.5)*n.w,Y=-(r+.5)/GY*n.L;if(merilo.isPointInPath(n.p,X,Y))n.polja.push({X,Y,vrh:merilo.isPointInPath(v,X,Y),b:-1})}});
  const prebroj=n=>{const k=new Map();n.polja.forEach(q=>q.b>=0&&k.set(q.b,(k.get(q.b)||0)+1));const r=[...k].sort((a,b)=>b[1]-a[1]),v=r.filter(q=>q[1]>n.polja.length*.07);n.boje=new Set((v.length?v:r.slice(0,1)).map(q=>q[0]));return r.length===1?r[0][1]/n.polja.length:0};
  const obelezi=(n,i,vrh)=>{n.polja.forEach(q=>q.b=vrh&&q.vrh?13:i);prebroj(n)};
  const potez=(n,a,b,i,sir=1)=>{
    const g=n.sloj;g.strokeStyle=boji(g,n,i);g.lineCap="round";
    g.lineWidth=n.w*.32*sir;g.beginPath();g.moveTo(...a);g.lineTo(b[0]+.01,b[1]);g.stroke();
    for(const [d,j] of DLAKE){const o=d*n.w*.23*sir;g.lineWidth=n.w*.05*j;g.globalAlpha=.55+.45*j;g.beginPath();g.moveTo(a[0]+o,a[1]);g.lineTo(b[0]+o+.01,b[1]);g.stroke()}
    g.globalAlpha=1;
    const R=n.w*.2*sir,dx=b[0]-a[0],dy=b[1]-a[1],d2=dx*dx+dy*dy||1;n.polja.forEach(q=>{const t=Math.max(0,Math.min(1,((q.X-a[0])*dx+(q.Y-a[1])*dy)/d2));if(Math.hypot(q.X-a[0]-t*dx,q.Y-a[1]-t*dy)<R)q.b=i});
    prebroj(n);if(!n.boje.size)n.boje.add(i);n.novo=true;trazi();
  };
  const cist=n=>{n.radi++;n.polja.forEach(q=>q.b=-1);n.boje.clear();n.sloj.clearRect(-n.w,-n.L-20,n.w*2,n.L+40);n.novo=true};
  const PREDLOZI=[["French",[15,15,15,15,15],1],["Classic red",[12,12,12,12,12]],["Nude",[10,10,10,10,10]],["Dark plum",[5,5,5,5,5]],["Pink French",[11,11,11,11,11],1],["Metallic mix",[0,3,5,2,4]]];
  const oznaci=()=>[...$("predlozi").children].forEach((b,i)=>b.setAttribute("aria-pressed",i===predlog));
  const imena=()=>{if(predlog!==null)return [`set ${predlog+1}, ${PREDLOZI[predlog][0]}`];const k=[...new Set(N.flatMap(n=>[...n.boje]))].map(i=>PALETA.includes(i)?`no. ${PALETA.indexOf(i)+1} ${NIJANSE[i][0]}`:NIJANSE[i][0]);return k};
  const kratko=k=>k.length>3?`${k.length} colors`:spoji(k).toLowerCase().replace("french","French");
  let sklonjena=false;
  let uDelu=false;
  const traka2=()=>{const v=uDelu&&dirano;$("traka-boje").classList.toggle("vidi",v);if(v){const k=imena();if(k.length)$("traka-ime").textContent=kratko(k);$("dodaj").textContent=potvrda.hidden?"Add to booking":"Add to message"}};
  new IntersectionObserver(e=>{uDelu=e[0].isIntersecting;traka2()},{rootMargin:"-45% 0px -30% 0px"}).observe($("proba"));
  const zapisi=()=>{
    clearTimeout(javlja);javlja=0;if(!dirano||sklonjena)return;
    slikaj();const c=document.createElement("canvas");c.width=640;c.height=400;c.getContext("2d").drawImage(cv,0,0,640,400);
    ideje.boja={src:c.toDataURL("image/png"),ime:kratko(imena()),puno:spoji(imena()).toLowerCase().replace("french","French")};
    por.textContent=`In your ${potvrda.hidden?"booking":"message"}: ${ideje.boja.puno}. You make the final choice at the studio.`;
    osvezi();traka2();if(!potvrda.hidden)crtajPotvrdu();
  };
  const javi=()=>{requestAnimationFrame(()=>requestAnimationFrame(traka2));clearTimeout(javlja);javlja=setTimeout(zapisi,mirno?60:1300)};
  const krenula=()=>{sklonjena=false;if(proba){proba=false;cist(N[2]);cet.classList.remove("vidi");trazi()}dirano=true};
  const rucno=()=>{krenula();predlog=null;oznaci()};
  const preliv=(n,i,vrh,ceka)=>{
    const moj=++n.radi,g=n.sloj,L=n.L+40,kraj=()=>{g.fillStyle=boji(g,n,i);g.fillRect(-n.w,-L,n.w*2,L+20);if(vrh){const v=new Path2D(vrhNokta(n.w,n.L));g.save();g.translate(0,2.5);g.fillStyle="rgba(170,96,84,.28)";g.fill(v);g.restore();const l=g.createLinearGradient(-n.w/2,0,n.w/2,0);[[0,"#E4DEDB"],[.2,"#FCFAF9"],[.5,"#FFFFFF"],[.8,"#FAF7F5"],[1,"#DFD8D5"]].forEach(q=>l.addColorStop(...q));g.fillStyle=l;g.fill(v)}obelezi(n,i,vrh);n.novo=true;trazi();oznake();traka2()};
    if(mirno)return kraj();
    let t0=0;const f=t=>{if(moj!==n.radi)return;t0=t0||t+ceka;const q=(t-t0)/340;if(q>=1)return kraj();if(q>0){const h=L*q*(2-q);g.fillStyle=boji(g,n,i);g.beginPath();g.ellipse(0,20-h,n.w*.75,Math.min(h,n.w*.3),0,0,7);g.fill();g.fillRect(-n.w,20-h,n.w*2,h);n.boje.add(i);n.novo=true;trazi()}requestAnimationFrame(f)};requestAnimationFrame(f);
  };
  const uLok=(n,X,Y)=>{const a=X-n.x,b=Y-n.y,c=Math.cos(-n.u),s=Math.sin(-n.u);return [a*c-b*s,a*s+b*c]};
  const uSto=(n,[a,b])=>{const c=Math.cos(n.u),s=Math.sin(n.u);return [n.x+a*c-b*s,n.y+a*s+b*c]};
  const drzi=(X,Y,v)=>{cet.classList.toggle("vidi",v);cet.style.transform=`translate(${X*S}px,${Y*S}px) rotate(12deg)`};
  const oznake=()=>[...hvat.children].forEach((b,i)=>b.setAttribute("aria-label",`${IMENA[i]}, ${N[i].boje.size?spoji([...N[i].boje].map(j=>NIJANSE[j][0])):"no polish"}`));
  const razlij=(n,i)=>{const moj=++n.radi;let k=0;const f=()=>{if(moj!==n.radi)return;const g=n.sloj;g.globalAlpha=.24;g.fillStyle=boji(g,n,i);g.fillRect(-n.w,-n.L-20,n.w*2,n.L+40);g.globalAlpha=1;n.novo=true;trazi();if(++k<14)requestAnimationFrame(f);else{g.fillRect(-n.w,-n.L-20,n.w*2,n.L+40);n.novo=true;obelezi(n,i);oznake();traka2()}};f()};
  const sam=(n,i,gotovo)=>{
    if(mirno){n.radi++;const g=n.sloj;g.fillStyle=boji(g,n,i);g.fillRect(-n.w,-n.L-20,n.w*2,n.L+40);obelezi(n,i);n.novo=true;trazi();oznake();gotovo?.();return}
    const moj=++n.radi,P=[0,-.3,.3].map(o=>[[o*n.w,-n.w*.2],[o*n.w*.8,-n.L*(o?.93:1)]]);let k=0,t0=0,pre=P[0][0];
    const f=t=>{if(moj!==n.radi)return;t0=t0||t;const q=Math.min(1,(t-t0)/210),e=q*(2-q),[a,b]=P[k],c=[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e];potez(n,pre,c,i,1.15);pre=c;drzi(...uSto(n,c),true);if(q>=1){if(++k<3){pre=P[k][0];t0=0}else{cet.classList.remove("vidi");razlij(n,i);gotovo?.();return}}requestAnimationFrame(f)};
    requestAnimationFrame(f);
  };
  hvat.innerHTML=N.map((n,i)=>`<button type="button" style="left:${(n.x-n.w*.62)/6.4}%;top:${(n.y-n.L-10)/4}%;width:${n.w*1.24/6.4}%;height:${(n.L+26)/4}%;transform-origin:50% ${n.L/(n.L+26)*100+3}%;transform:rotate(${n.u}rad)" data-i="${i}"></button>`).join("");oznake();
  const tacka=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/S,(e.clientY-r.top)/S]};
  let vuce=null;
  hvat.addEventListener("pointerdown",e=>{const b=e.target.closest("button");if(!b||e.button>0||vuce)return;try{b.setPointerCapture(e.pointerId)}catch{}const t=tacka(e);rucno();vuce={id:e.pointerId,i:+b.dataset.i,p:t,od:t,put:0,taknuti:new Set()};drzi(...t,true)});
  hvat.addEventListener("pointermove",e=>{
    if(!vuce||e.pointerId!==vuce.id)return;
    for(const k of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const t=tacka(k);vuce.put+=Math.hypot(t[0]-vuce.p[0],t[1]-vuce.p[1]);if(vuce.put*S<7)continue;
      N.forEach((n,i)=>{const a=uLok(n,...vuce.p),b=uLok(n,...t);if(Math.min(Math.abs(a[0]),Math.abs(b[0]))>n.w*.75||Math.max(a[1],b[1])<-n.L-20||Math.min(a[1],b[1])>20)return;n.radi++;vuce.taknuti.add(i);potez(n,a,b,boj)});
      vuce.p=t}
    drzi(...vuce.p,true);
  });
  const kraj=e=>{
    if(!vuce||e.pointerId!==vuce.id)return;const v=vuce;vuce=null;poslednja=performance.now();cet.classList.remove("vidi");
    if(!v.taknuti.size){if(e.type==="pointerup")sam(N[v.i],boj)}
    else v.taknuti.forEach(i=>{const n=N[i];if(prebroj(n)>.62)razlij(n,boj)});
    oznake();javi();
  };
  hvat.addEventListener("pointerup",kraj);hvat.addEventListener("pointercancel",kraj);
  hvat.addEventListener("click",e=>{const b=e.target.closest("button");if(b&&(e.detail===0||performance.now()-poslednja>400)){rucno();sam(N[+b.dataset.i],boj);javi()}});
  paleta.innerHTML=PALETA.map(i=>nokatHTML(NIJANSE[i],i)).join("");
  const uzmi=i=>{boj=i;dugmad(paleta,PALETA.indexOf(i));$("ime-boje").textContent=`No. ${PALETA.indexOf(i)+1}, ${NIJANSE[i][0]}`;cet.style.setProperty("--n",NIJANSE[i][1]);cet.style.setProperty("--s",NIJANSE[i][2])};
  paleta.addEventListener("click",e=>{const b=e.target.closest("button");if(b)uzmi(PALETA[[...paleta.children].indexOf(b)])});uzmi(12);
  $("predlozi").innerHTML=PREDLOZI.map(([ime,b,vrh],r)=>`<button type="button" aria-pressed="false"><span aria-hidden="true">${b.map(i=>{const [,n,s]=NIJANSE[i],l=`linear-gradient(100deg,${n},${mesaj(n,s,.55)} 45%,${n})`;return `<i style="background:${vrh?`linear-gradient(#fff 32%,transparent 32%),${l}`:l}"></i>`}).join("")}</span>${r+1}. ${ime}</button>`).join("");
  $("predlozi").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;krenula();predlog=[...$("predlozi").children].indexOf(b);oznaci();const [,k,vrh]=PREDLOZI[predlog];N.forEach((n,i)=>preliv(n,k[i],vrh,i*70));javi()});
  $("sve").addEventListener("click",()=>{rucno();N.forEach((n,i)=>preliv(n,boj,0,i*70));javi()});
  $("ispocetka").addEventListener("click",()=>{clearTimeout(javlja);javlja=0;N.forEach(cist);cet.classList.remove("vidi");dirano=proba=sklonjena=false;predlog=null;oznaci();traka2();oznake();trazi();if(ideje.boja){ideje.boja=null;osvezi();if(!potvrda.hidden)crtajPotvrdu()}por.textContent="Your colors go into the message. You make the final choice at the studio."});
  skloniBoju=()=>{clearTimeout(javlja);javlja=0;sklonjena=true;ideje.boja=null;por.textContent="The color is no longer in your booking. Your nails are saved, so you can add them again.";osvezi();if(!potvrda.hidden)crtajPotvrdu()};
  $("dodaj").addEventListener("click",()=>{sklonjena=false;if(javlja){zapisi();javi()}else if(!ideje.boja)zapisi();$("termin").scrollIntoView({block:"start"});const r=$("ideja-red");r.classList.remove("stigla");setTimeout(()=>r.classList.add("stigla"),mirno?0:450)});
  const meri=()=>{const w=sto.clientWidth;if(!w)return;D=Math.min(devicePixelRatio||1,2);S=w/640;const W=Math.round(w*D);if(cv.width!==W||!pod){cv.width=W;cv.height=Math.round(W*.625);podloga()}slikaj()};
  new ResizeObserver(meri).observe(sto);meri();
  const oko=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;oko.disconnect();if(!dirano&&!vuce)setTimeout(()=>{if(!dirano&&!vuce){proba=true;sam(N[2],boj)}},350)},{threshold:.6});oko.observe(sto);
}

{
  const lep=$("lepeza"),K=[...lep.children],n=K.length;
  let gde=0,cilj=0,sir=mirno?1:0,t0=0,radi=0,sam=!mirno,vidi=false,sat2=0,v=null,povucen=0,sredina=-1;
  const sred=()=>((Math.round(cilj)%n)+n)%n;
  const slozi=()=>{
    const ug=innerWidth<860?9.4:9.8,vis=K[0].offsetHeight*2.8;
    K.forEach((b,i)=>{let d=((i-gde)%n+n)%n;if(d>n/2)d-=n;const a=Math.abs(d);
      const m=Math.min(a,1)*.09*sir;b.style.transform=`rotate(${d*ug*sir}deg) translateY(${-m*vis}px) scale(${1-m})`;b.style.zIndex=Math.round(100-a*10);b.style.opacity=Math.max(0,Math.min(1,(n/2-a)*2.4));b.style.setProperty("--tama",Math.min(a*.24,.55)*sir)});
    const s=sred();if(s!==sredina){sredina=s;const b=K[s],u=+b.dataset.u;$("rad-ime").textContent=b.dataset.ime;$("rad-usluga").textContent=`No. ${s+1}. ${USLUGE[u][0]}, ${din(USLUGE[u][3])}`;K.forEach((x,i)=>x.tabIndex=i===s?0:-1)}
  };
  const korak=t=>{
    const dt=Math.min(40,t-(t0||t));t0=t;
    if(!v)gde+=(cilj-gde)*(1-Math.exp(-dt/110));
    if(vidi)sir+=(1-sir)*(1-Math.exp(-dt/260));
    if(!v&&Math.abs(cilj-gde)<.002)gde=cilj;if(sir>.998)sir=1;
    slozi();
    if(v||gde!==cilj||(vidi&&sir<1))radi=requestAnimationFrame(korak);else{radi=0;t0=0}
  };
  const kreni=()=>{if(mirno&&!v){gde=cilj;slozi()}else if(!radi)radi=requestAnimationFrame(korak)};
  const stani=()=>{sam=false;clearInterval(sat2);$("rad").setAttribute("aria-live","polite")};
  const idi=k=>{stani();cilj=Math.round(cilj)+k;kreni()};
  $("nazad").addEventListener("click",()=>idi(-1));$("napred").addEventListener("click",()=>idi(1));
  const uv=$("uvecano"),puni=()=>{const b=K[sred()],i=b.querySelector("img"),v=$("uv-slika"),u=+b.dataset.u,moja=i.getAttribute("src").replace("radovi/","radovi/velike/");
    v.src=i.src;v.alt=i.alt;const x=new Image();x.onload=()=>{if(K[sred()]===b)v.src=x.src};x.src=moja;
    $("uv-ime").textContent=b.dataset.ime;$("uv-usluga").textContent=`No. ${sred()+1}. ${USLUGE[u][0]}, ${din(USLUGE[u][3])}`};
  const list=k=>{idi(k);slozi();puni()};
  $("uv-levo").addEventListener("click",()=>list(-1));$("uv-desno").addEventListener("click",()=>list(1));
  $("uv-zatvori").addEventListener("click",()=>uv.close());$("uv-ovako").addEventListener("click",()=>uzmi());
  uv.addEventListener("click",e=>{if(e.target===uv)uv.close()});
  uv.addEventListener("keydown",e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k)list(k)});
  let ux=null,vise=false;
  $("uv-slika").addEventListener("touchstart",e=>{vise=e.touches.length>1||(window.visualViewport?.scale||1)>1.05;ux=e.touches[0].clientX},{passive:true});
  $("uv-slika").addEventListener("touchend",e=>{if(ux===null||vise)return;const d=e.changedTouches[0].clientX-ux;ux=null;if(Math.abs(d)>45)list(d<0?1:-1)});
  lep.addEventListener("keydown",e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(!k)return;e.preventDefault();idi(k);slozi();K[sred()].focus({preventScroll:true})});
  lep.addEventListener("focusin",stani);
  const uzmi=()=>{if(uv.open)uv.close();const b=K[sred()],u=+b.dataset.u;stani();ideje.slika={src:b.querySelector("img").getAttribute("src"),ime:`no. ${K.indexOf(b)+1}, ${b.dataset.ime.toLowerCase().replace("french","French")}`};greska.textContent="";otvoreno=null;if(potvrda.hidden){izabrane.clear();izabrane.add(u);istakni(u);nokti()}else{osvezi();crtajPotvrdu()}$("termin").scrollIntoView({block:"start"})};
  $("ovako").addEventListener("click",uzmi);
  lep.addEventListener("pointerdown",e=>{if(e.button>0||v)return;stani();v={id:e.pointerId,x:e.clientX,g:gde,t:e.timeStamp,px:e.clientX,br:0};povucen=0});
  addEventListener("pointermove",e=>{if(!v||e.pointerId!==v.id)return;const dx=e.clientX-v.x;if(!povucen&&Math.abs(dx)<6)return;if(!povucen){povucen=1;lep.classList.add("vuce")}
    const p=K[0].offsetWidth*.62,dt=Math.max(1,e.timeStamp-v.t);v.br=v.br*.6+(-(e.clientX-v.px)/p/dt)*.4;v.px=e.clientX;v.t=e.timeStamp;gde=v.g-dx/p;cilj=gde;if(!radi)radi=requestAnimationFrame(korak)});
  const pusti2=e=>{if(!v||e.pointerId!==v.id)return;const b=v;v=null;lep.classList.remove("vuce");if(povucen){const m=e.timeStamp-b.t>90?0:Math.max(-2,Math.min(2,b.br*170));cilj=Math.round(gde+m)}kreni()};
  addEventListener("pointerup",pusti2);addEventListener("pointercancel",pusti2);
  lep.addEventListener("click",e=>{if(povucen){povucen=0;if(e.detail)return}const b=e.target.closest("button");if(!b)return;let d=K.indexOf(b)-sred();if(d>n/2)d-=n;if(d<-n/2)d+=n;if(d)idi(d);else{stani();puni();uv.showModal()}});
  new IntersectionObserver(e=>{vidi=e[0].isIntersecting;clearInterval(sat2);if(vidi){kreni();if(sam)sat2=setInterval(()=>{cilj=Math.round(cilj)+1;kreni()},2800)}},{threshold:.45}).observe(lep);
  addEventListener("resize",slozi);slozi();
}

$("ideja-red").addEventListener("click",e=>{const b=e.target.closest("[data-r]");if(!b)return;const k=b.closest("[data-k]").dataset.k;
  if(b.dataset.r==="promeni")return naIdeju(k);
  if(k==="boja")skloniBoju();else{ideje.slika=null;osvezi();if(!potvrda.hidden)crtajPotvrdu()}
  (potvrda.hidden?rec("ideja"):potvrda).focus({preventScroll:true})});

const mig=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;mig.disconnect();if(sat===null&&!otvoreno){const b=rec("sat");b.classList.add("mig");b.addEventListener("animationend",()=>b.classList.remove("mig"),{once:true})}},{threshold:.9,rootMargin:"0px 0px -90px 0px"});
mig.observe(rec("sat"));
const polja=[$("ime"),$("telefon")];
polja.forEach(e=>{e.addEventListener("input",()=>{e.removeAttribute("aria-invalid");greska.textContent=""});e.addEventListener("focus",()=>otvoreno&&otvori(null,false))});
const porukaTekst=()=>{
  const d=DANI[dan],n=redom();
  return ["Hi! I'd like to book a visit.","",
    `Service: ${n.map(i=>USLUGE[i][0]).join(", ")}`,
    `Day: ${NEDELJA[d.getDay()]}, ${MES[d.getMonth()]} ${d.getDate()}`,
    `Time: ${sati(sat)}`,
    saOblikom()&&`Nails: ${DUZINE[izgled.duzina].toLowerCase()}, ${OBLICI[izgled.oblik].toLowerCase()}`,
    ideje.slika&&`Image: ${ideje.slika.ime}`,
    ideje.boja&&`Color: ${ideje.boja.puno}`,
    `Price: ${din(n.reduce((a,i)=>a+USLUGE[i][3],0))}, ${traje(minuta())}`,"",
    `Name: ${$("ime").value.trim()}`,`Phone: ${$("telefon").value.trim()}`,"","Is this time free?"].filter(x=>x!==false&&x!==null).join("\n");
};
function crtajPotvrdu(){
  const t=porukaTekst(),k=encodeURIComponent(t),cifre=x=>x.replace(/\D/g,"");
  const kanali=[POST.viber&&["Send on Viber",`viber://chat?number=%2B${cifre(POST.viber)}&draft=${k}`,"na-viber"],POST.sms&&["Send by SMS",`sms:+${cifre(POST.sms)}?&body=${k}`,"na-sms"],POST.whatsapp&&["Send on WhatsApp",`https://wa.me/${cifre(POST.whatsapp)}?text=${k}`,"na-wa"]].filter(Boolean);
  potvrda.innerHTML=`<div class="pismo-vrh metal"><h3>Your message is ready.</h3></div><div class="pismo-telo potvrda-telo"><p class="oblak" id="oblak"></p><div class="posle"><div class="kanali">${kanali.map(([n,h,id])=>`<a class="dugme dugme-boja" id="${id}" href="${h}">${n}</a>`).join("")}</div><button type="button" class="tiho" id="kopiraj">Copy message</button><button type="button" class="tiho" id="izmeni">Edit booking</button></div><p class="sitno">On a computer, copy the message and send it from your phone. This is a demo, so it goes to the designers of this site, not to a studio.</p></div>`;
  $("oblak").textContent=t;
  $("kopiraj").addEventListener("click",async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(t);b.textContent="Copied"}catch{const r=document.createRange();r.selectNodeContents($("oblak"));const o=getSelection();o.removeAllRanges();o.addRange(r);b.textContent="Selected, now copy it"}setTimeout(()=>{b.textContent="Copy message"},2500)});
  $("izmeni").addEventListener("click",()=>{potvrda.hidden=true;pismo.hidden=false;osvezi();rec("usluge").focus({preventScroll:true});$("termin").scrollIntoView({block:"start"})});
}
pismo.addEventListener("submit",e=>{
  e.preventDefault();
  const [ime,tel]=polja,g=!izabrane.size?["Choose at least one service.","usluge"]:sat===null?["Choose a time.","sat"]:!ime.value.trim()?["Enter your name.",ime]:tel.value.replace(/\D/g,"").length<7?["Enter your phone number, so the studio can reply.",tel]:null;
  if(g){greska.textContent=g[0];if(typeof g[1]==="string"){otvori(g[1]);pokazi(rec(g[1]))}else{g[1].setAttribute("aria-invalid","true");g[1].focus()}return}
  otvori(null,false);
  crtajPotvrdu();
  pismo.hidden=true;potvrda.hidden=false;potvrda.focus({preventScroll:true});$("termin").scrollIntoView({block:"start"});
});

const zag=$("zaglavlje"),mb=$("meni-dugme");
const naSkrol=()=>zag.classList.toggle("puno",scrollY>Math.max(8,police.offsetHeight-zag.offsetHeight-24));
addEventListener("scroll",naSkrol,{passive:true});naSkrol();
const meni=o=>{koren.classList.toggle("otvoren",o);mb.setAttribute("aria-expanded",o);mb.textContent=o?"Close":"Menu"};
mb.addEventListener("click",()=>meni(!koren.classList.contains("otvoren")));
$("meni").addEventListener("click",e=>{if(e.target.closest("a"))meni(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&koren.classList.contains("otvoren")){meni(false);mb.focus()}});
matchMedia("(min-width:860px)").addEventListener("change",()=>meni(false));

nokti();
}
