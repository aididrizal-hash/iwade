{
const K='fcn_key';
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const clear=()=>{try{sessionStorage.removeItem(K)}catch(e){}window.name=''};
const has=()=>{let v=null;try{v=sessionStorage.getItem(K)}catch(e){}return !!v||window.name.indexOf(K+':')===0};
document.querySelectorAll('.logout').forEach(b=>b.addEventListener('click',()=>{clear();location.href='index.html'}));
const lf=document.getElementById('lform');
if(lf){
 if(has())location.replace('overview.html');
 try{if(sessionStorage.getItem('fcn_msg')){sessionStorage.removeItem('fcn_msg');const m=document.getElementById('lerr');m.style.display='block';m.style.background='#e9f3fe';m.style.color='#07315a';m.textContent='The proposal was updated since you signed in. Please sign in again.'}}catch(x){}
 const pw=document.getElementById('lp'),tg=document.getElementById('lt');
 tg.addEventListener('click',()=>{const h=pw.type==='password';pw.type=h?'text':'password';tg.textContent=h?'Hide':'Show';tg.setAttribute('aria-pressed',h)});
 lf.addEventListener('submit',async e=>{e.preventDefault();
  const err=document.getElementById('lerr'),btn=lf.querySelector('button[type=submit]'),id=document.getElementById('lu').value.trim().toLowerCase();
  btn.disabled=true;
  try{
   const chk=JSON.parse(document.getElementById('chk').textContent);
   const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(id+':'+pw.value),'PBKDF2',false,['deriveKey']);
   const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(chk.s),iterations:chk.n,hash:'SHA-256'},base,{name:'AES-GCM',length:256},true,['decrypt']);
   await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(chk.i)},key,b64(chk.c));
   const raw=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.exportKey('raw',key))));
   let ok=false;try{sessionStorage.setItem(K,raw);ok=sessionStorage.getItem(K)===raw}catch(x){}
   if(!ok)window.name=K+':'+raw;
   location.href='overview.html';
  }catch(x){err.style.display='block';err.textContent='Incorrect login ID or password. Please try again.';pw.value='';pw.focus();btn.disabled=false}});
}
}
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* mobile nav + services dropdown */
const hdr=document.querySelector('.hdr'),burger=document.querySelector('.burger');
if(burger)burger.addEventListener('click',()=>{const o=hdr.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
document.querySelectorAll('.dd>button').forEach(b=>b.addEventListener('click',()=>{const d=b.parentElement,o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)}));
document.addEventListener('click',e=>{document.querySelectorAll('.dd.open').forEach(d=>{if(!d.contains(e.target)){d.classList.remove('open');d.querySelector('button').setAttribute('aria-expanded','false')}})});
document.querySelectorAll('.yr').forEach(y=>y.textContent=new Date().getFullYear());

/* service finder (home) */
const fz=$('finder');
if(fz){
 const REC={
  seen:{s:'Intelligent corporate websites',u:'intelligent-websites.html',d:'A fast, search-optimised website with local SEO, doctor profiles and Google Maps so nearby patients find you first.'},
  book:{s:'Online Booking Ecosystem',u:'web-applications.html',d:'Doctor schedules, online booking, reminder automation and attendance analytics connected to your website.'},
  ai:{s:'AI receptionist and automation',u:'ai-automation.html',d:'A 24/7 assistant that answers FAQs, routes appointments and captures leads while your team is with patients.'},
  ops:{s:'Custom web applications',u:'web-applications.html',d:'Replace spreadsheets with a purpose-built system for referrals, inventory, membership or HR.'},
  cloud:{s:'Cloud migration services',u:'cloud-migration.html',d:'Move from shared hosting or legacy systems to secure, scalable AWS infrastructure with backups and disaster recovery.'},
  launch:{s:'Intelligent corporate websites',u:'intelligent-websites.html',d:'Launch a new clinic or brand with a complete site, booking and local SEO from day one.'},
  portal:{s:'Healthcare digital transformation',u:'healthcare-digital-transformation.html',d:'Screening, corporate wellness and patient engagement portals built around clinical workflows.'},
  unsure:{s:'Free digital consultation',u:'contact.html',d:'Talk to us for 30 minutes and we will map what you have, what you need and the best first step.'}};
 const PK=[{n:'Digital Presence',p:'RM2,500',w:'2–3 weeks',i:['Up to 3 pages','WhatsApp and Waze integration','Basic SEO']},
  {n:'Growth Clinic',p:'RM4,800',w:'3–4 weeks',i:['Up to 6 pages with CMS','Doctor profiles and insurance panels','Local SEO optimisation']},
  {n:'Smart Practice',p:'RM8,500',w:'4–8 weeks',i:['Up to 12 pages, custom UI/UX','Appointment booking and health calculator','Analytics dashboard']},
  {n:'Flagship Custom Ecosystem',p:'RM15,000',w:'8–12 weeks',i:['20-page bespoke ecosystem','Two custom web apps and MedCalc suite','Chatbot and one year maintenance']}];
 const st={g:'book',z:1};
 const render=()=>{
  fz.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===st.g));
  fz.querySelectorAll('[data-z]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.z===st.z));
  const r=REC[st.g];let z=st.z;
  if(st.g==='book'||st.g==='ai')z=Math.max(z,2);
  if(st.g==='portal'||st.g==='ops')z=Math.max(z,2);
  const p=PK[z];
  $('fr').innerHTML=`<span class="mini">Recommended starting point</span><h3>${esc(r.s)}</h3><p>${esc(r.d)}</p><div class="price">${esc(p.p)}</div><p style="margin-top:2px">${esc(p.n)} package · ${esc(p.w)}</p><ul class="chk">${p.i.map(x=>`<li><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.2 4.2L19 7"/></svg>${esc(x)}</li>`).join('')}</ul><div class="gap"></div><a class="btn btn-p" href="${esc(r.u)}">Explore this service</a>`;
 };
 fz.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;if(b.dataset.g)st.g=b.dataset.g;if(b.dataset.z)st.z=+b.dataset.z;render()});
 render();
}

/* projections dashboard */
const pj=$('pj');
if(pj){
 const BASE={q:[2,2,1,1],hA:70,hF:300,gA:20,aA:15,ch:2,hz:12};
 const T=[{n:'Digital Presence',p:2500},{n:'Growth Clinic',p:4800},{n:'Smart Practice',p:8500},{n:'Flagship',p:15000}];
 const st=JSON.parse(JSON.stringify(BASE));
 const rm=v=>'RM'+Math.round(v).toLocaleString('en-MY');
 const rk=v=>v>=1e6?(v/1e6).toFixed(1)+'M':v>=1e3?Math.round(v/1e3)+'k':String(Math.round(v));
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,isFinite(v)?v:a));
 $('tiersIn').innerHTML=T.map((t,i)=>`<div class="row"><label for="q${i}">${t.n}<small>${rm(t.p)} per project</small></label><div class="stepper"><button type="button" data-i="${i}" data-d="-1" aria-label="Fewer ${t.n} projects">−</button><input id="q${i}" type="number" min="0" max="20" inputmode="numeric"><button type="button" data-i="${i}" data-d="1" aria-label="More ${t.n} projects">+</button></div></div>`).join('');
 const sync=()=>{st.q.forEach((v,i)=>$('q'+i).value=v);['hA','gA','aA','ch'].forEach(k=>$(k).value=st[k]);$('hF').value=st.hF;$('hz').value=st.hz};
 let rows=[];const s=$('chart');
 const draw=()=>{
  const W=s.clientWidth,H=s.clientHeight;if(!W||!H||!rows.length)return;
  const L=W<520?40:54,R=8,Tp=26,B=28,n=rows.length;
  const max=Math.max(...rows.map(r=>r.p+r.r))*1.08||1;
  const raw=max/5,mag=10**Math.floor(Math.log10(raw)),step=[1,2,2.5,5,10].map(m=>m*mag).find(x=>x>=raw);
  const y=v=>Tp+(H-Tp-B)*(1-v/max),bw=(W-L-R)/n,g=Math.max(1.5,bw*.24);
  let o='';
  for(let v=0;v<=max;v+=step)o+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#e3eaf2"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end">${rk(v)}</text>`;
  const every=n>24?(W<520?6:3):n>12?(W<520?4:2):(W<520?2:1);
  rows.forEach((r,i)=>{const x=L+i*bw+g/2,w=bw-g;
   o+=`<rect x="${x}" y="${y(r.p)}" width="${w}" height="${y(0)-y(r.p)}" rx="2" fill="#0870de"/>`;
   if(r.r>0)o+=`<rect x="${x}" y="${y(r.p+r.r)}" width="${w}" height="${Math.max(0,y(r.p)-y(r.p+r.r)-1)}" rx="2" fill="#29c3ee"/>`;
   if(i===0||(i+1)%every===0)o+=`<text x="${x+w/2}" y="${H-8}" text-anchor="middle">M${i+1}</text>`});
  const last=rows[n-1];
  o+=`<text x="${W-R}" y="14" text-anchor="end" style="fill:#10213b;font-weight:700">Month ${n}: ${rm(last.p+last.r)}</text>`;
  s.innerHTML=o;
 };
 const ro=new ResizeObserver(draw);ro.observe(s);
 const calc=()=>{
  const mp=st.q.reduce((a,q,i)=>a+q*T[i].p,0),nc=st.q.reduce((a,b)=>a+b,0);
  const per=st.hA/100*st.hF+st.gA/100*1000+st.aA/100*800,c=st.ch/100;
  let act=0;rows=[];
  for(let m=1;m<=st.hz;m++){act=m===1?0:act*(1-c)+nc;rows.push({p:mp,r:act*per})}
  const tot=rows.reduce((a,r)=>a+r.p+r.r,0),rec=rows.reduce((a,r)=>a+r.r,0),fin=rows[rows.length-1].r;
  $('kM').textContent=rm(mp);$('kMs').textContent=nc+' projects a month';
  $('kA').textContent=rm(mp*12);
  $('kR').textContent=rm(fin);$('kRs').textContent=Math.round(act)+' clients × '+rm(per)+'/mo';
  $('kT').textContent=rm(tot);$('kTs').textContent=st.hz+' months · '+Math.round(tot?rec/tot*100:0)+'% recurring';
  const mx=Math.max(...st.q.map((q,i)=>q*T[i].p),1);
  $('mix').innerHTML=T.map((t,i)=>{const v=st.q[i]*t.p;return `<div class="bar"><span>${t.n}</span><span class="t"><i style="width:${v/mx*100}%"></i></span><b>${rm(v)}</b></div>`}).join('');
  draw();
 };
 $('tiersIn').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;st.q[i]=clamp(st.q[i]+ +b.dataset.d,0,20);sync();calc()});
 $('tiersIn').addEventListener('input',e=>{const m=e.target.id.match(/^q(\d)$/);if(m){st.q[+m[1]]=clamp(parseInt(e.target.value,10),0,20);calc()}});
 ['hA','gA','aA'].forEach(k=>$(k).addEventListener('input',e=>{st[k]=clamp(+e.target.value,0,100);calc()}));
 $('ch').addEventListener('input',e=>{st.ch=clamp(+e.target.value,0,50);calc()});
 $('hF').addEventListener('change',e=>{st.hF=+e.target.value;calc()});
 $('hz').addEventListener('change',e=>{st.hz=+e.target.value;calc()});
 $('reset').addEventListener('click',()=>{Object.assign(st,JSON.parse(JSON.stringify(BASE)));sync();calc()});
 sync();calc();
}

/* contact form */
const form=$('cform');
if(form)form.addEventListener('submit',e=>{e.preventDefault();const m=$('fmsg'),n=$('fn').value.trim(),em=$('fe').value.trim();
 m.style.display='block';
 m.textContent=(!n||!/^\S+@\S+\.\S+$/.test(em))?'Please enter your name and a valid email address.':'Thank you, '+n+'. This preview form is not connected yet; link it to your email or CRM before launch.'});
}

/* funnel diagram: streams -> tenets -> Delphinite */
{
const fx=document.getElementById('fx');
if(fx){
 const NS='http://www.w3.org/2000/svg',svg=fx.querySelector('.fx-svg'),tip=fx.querySelector('.fx-tip');
 const nodes={};fx.querySelectorAll('[data-id]').forEach(n=>nodes[n.dataset.id]=n);
 const streams=[...fx.querySelectorAll('.fx-c1 [data-id]')].map(n=>n.dataset.id);
 const tenets=[...fx.querySelectorAll('.fx-c2 [data-id]')].map(n=>n.dataset.id);
 const edges=[];
 streams.forEach(s=>nodes[s].dataset.to.split(' ').forEach(t=>edges.push({a:s,b:t})));
 tenets.forEach(t=>edges.push({a:t,b:'hub'}));
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let parts=[];
 const draw=()=>{
  const R=fx.getBoundingClientRect();if(!R.width)return;
  const horiz=nodes[tenets[0]].getBoundingClientRect().left>nodes[streams[0]].getBoundingClientRect().right;
  svg.setAttribute('viewBox',`0 0 ${R.width} ${R.height}`);
  svg.innerHTML='';parts=[];
  edges.forEach((e,i)=>{
   const A=nodes[e.a].getBoundingClientRect(),B=nodes[e.b].getBoundingClientRect();
   let d;
   if(horiz){const x1=A.right-R.left,y1=A.top+A.height/2-R.top,x2=B.left-R.left,y2=B.top+B.height/2-R.top,m=(x2-x1)*.55;d=`M${x1},${y1} C${x1+m},${y1} ${x2-m},${y2} ${x2},${y2}`}
   else{const x1=A.left+A.width/2-R.left,y1=A.bottom-R.top,x2=B.left+B.width/2-R.left,y2=B.top-R.top,m=(y2-y1)*.55;d=`M${x1},${y1} C${x1},${y1+m} ${x2},${y2-m} ${x2},${y2}`}
   const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('class','fx-e');svg.appendChild(p);
   e.p=p;e.len=p.getTotalLength();
  });
  if(!reduce)edges.forEach(e=>{for(let k=0;k<2;k++){const c=document.createElementNS(NS,'circle');c.setAttribute('class','fx-p');c.setAttribute('r','2.2');svg.appendChild(c);parts.push({e,c,t:Math.random(),v:.0028+Math.random()*.0022})}});
  paint();
 };
 let active=null,auto=0,hold=false;
 const chain=id=>{
  const on=new Set([id]);
  if(streams.includes(id)){nodes[id].dataset.to.split(' ').forEach(t=>on.add(t));on.add('hub')}
  else if(tenets.includes(id)){streams.forEach(s=>{if(nodes[s].dataset.to.split(' ').includes(id))on.add(s)});on.add('hub')}
  else if(id==='hub'){Object.keys(nodes).forEach(k=>on.add(k))}
  return on;
 };
 const lit=(e,on)=>on.has(e.a)&&on.has(e.b)&&(!streams.includes(active)||e.a===active||e.b==='hub')&&(!tenets.includes(active)||e.b===active||e.a===active);
 const paint=()=>{
  const on=active?chain(active):new Set();
  fx.classList.toggle('dim',!!active);
  Object.entries(nodes).forEach(([k,n])=>n.classList.toggle('on',on.has(k)));
  edges.forEach(e=>{e.on=!!active&&lit(e,on);e.p&&e.p.classList.toggle('on',e.on)});
  parts.forEach(q=>{q.c.classList.toggle('on',q.e.on);q.c.setAttribute('r',q.e.on?'3.2':'2.2')});
 };
 const showTip=n=>{
  tip.innerHTML='';const em=document.createElement('em'),b=document.createElement('b'),s=document.createElement('span');
  em.textContent=n.dataset.tier;b.textContent=n.dataset.title;s.textContent=n.dataset.tip;tip.append(em,b,s);tip.hidden=false;
  const R=fx.getBoundingClientRect(),A=n.getBoundingClientRect(),W=tip.offsetWidth,H=tip.offsetHeight;
  let x=A.left-R.left+A.width/2-W/2,y=A.bottom-R.top+10;
  if(y+H>R.height+40)y=A.top-R.top-H-10;
  x=Math.max(8,Math.min(R.width-W-8,x));
  tip.style.left=x+'px';tip.style.top=y+'px';
 };
 const hideTip=()=>{tip.hidden=true};
 const focusNode=n=>{hold=true;active=n.dataset.id;paint();showTip(n)};
 const release=()=>{hold=false;hideTip()};
 Object.values(nodes).forEach(n=>{
  n.addEventListener('mouseenter',()=>focusNode(n));
  n.addEventListener('focus',()=>focusNode(n));
  n.addEventListener('mouseleave',release);
  n.addEventListener('blur',release);
  n.addEventListener('click',e=>{e.stopPropagation();if(!tip.hidden&&active===n.dataset.id&&hold){release()}else focusNode(n)});
 });
 document.addEventListener('click',e=>{if(!fx.contains(e.target))release()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')release()});
 const order=[...streams,'hub'];
 setInterval(()=>{if(hold||document.hidden)return;active=order[auto++%order.length];paint()},2600);
 let vis=true;const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting});io.observe(fx);
 const tick=()=>{
  if(vis)parts.forEach(q=>{q.t+=q.v*(q.e.on?2.2:1);if(q.t>1)q.t-=1;const pt=q.e.p.getPointAtLength(q.t*q.e.len);q.c.setAttribute('cx',pt.x);q.c.setAttribute('cy',pt.y)});
  requestAnimationFrame(tick)};
 const fro=new ResizeObserver(()=>draw());fro.observe(fx);
 draw();active=streams[0];paint();if(!reduce)requestAnimationFrame(tick);
}
}

/* outcome calculation popups */
{
const ws=document.querySelectorAll('.kw');
if(ws.length){
 const close=x=>ws.forEach(w=>{if(w!==x){w.classList.remove('open');w.querySelector('.kb').setAttribute('aria-expanded','false')}});
 ws.forEach(w=>{const b=w.querySelector('.kb');b.addEventListener('click',e=>{e.stopPropagation();const o=!w.classList.contains('open');close(w);w.classList.toggle('open',o);b.setAttribute('aria-expanded',o)})});
 document.addEventListener('click',e=>{if(!e.target.closest('.kw'))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
}
}
