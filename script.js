document.getElementById('y').textContent=new Date().getFullYear();
const mb=document.querySelector('.menu'),ov=document.getElementById('ov');
const tog=o=>{ov.hidden=!o;mb.setAttribute('aria-expanded',o);mb.textContent=o?'CLOSE':'MENU';document.body.style.overflow=o?'hidden':''};
mb.onclick=()=>tog(ov.hidden);document.addEventListener('keydown',e=>e.key=='Escape'&&tog(false));
document.querySelectorAll('.card').forEach(c=>{const v=c.querySelector('video');
c.onmouseenter=()=>v.play().catch(()=>{});c.onmouseleave=()=>{v.pause();v.currentTime=0}});
document.querySelectorAll('.chips button').forEach(x=>x.onclick=()=>{
document.querySelectorAll('.chips button').forEach(y=>y.classList.toggle('on',y==x));
document.querySelectorAll('#g .card').forEach(c=>c.hidden=x.dataset.f!='all'&&c.dataset.c!=x.dataset.f)});
const f=document.getElementById('f');if(f)f.onsubmit=async e=>{e.preventDefault();
const q=id=>document.getElementById(id).value.trim(),note=document.getElementById('note');
if(q('hp'))return;if(!q('n')||!q('e')||!q('m')){note.textContent='Fill in name, email and message.';return}
const d=new FormData();d.append('name',q('n'));d.append('email',q('e'));d.append('_replyto',q('e'));d.append('project type',q('t'));d.append('message',q('m'));d.append('_subject','Website contact: '+q('n'));
try{const r=await fetch('https://formspree.io/f/mldqlanj',{method:'POST',body:d,headers:{Accept:'application/json'}});
if(!r.ok)throw 0;note.textContent='Sent. We reply within 48 hours.';f.reset()}catch(_){note.textContent='Could not send. Email dimensionsvfx@gmail.com instead.'}};
