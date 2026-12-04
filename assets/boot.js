(async function(){
 const K='fcn_key';
 const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 let raw=null;
 try{raw=sessionStorage.getItem(K)}catch(e){}
 if(!raw&&window.name.indexOf(K+':')===0)raw=window.name.slice(K.length+1);
 const out=m=>{try{sessionStorage.removeItem(K);if(m)sessionStorage.setItem('fcn_msg',m)}catch(e){}window.name='';location.replace('index.html')};
 if(!raw)return out();
 try{
  const p=JSON.parse(document.getElementById('enc').textContent);
  const key=await crypto.subtle.importKey('raw',b64(raw),'AES-GCM',false,['decrypt']);
  const buf=await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(p.i)},key,b64(p.c));
  document.getElementById('app').outerHTML=new TextDecoder().decode(buf);
 }catch(e){return out('updated')}
 document.documentElement.classList.remove('gate');
 const s=document.createElement('script');s.src='assets/site.js';document.body.appendChild(s);
 if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t)setTimeout(()=>t.scrollIntoView(),50)}
})();
