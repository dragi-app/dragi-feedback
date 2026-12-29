const $=id=>document.getElementById(id), stages=['plan','opened','one','several','none'], token=location.hash.slice(1), demo=!token;
let stage=2,nmt=false,story,email,custom,editing,contact,busy=false;
const t=i=>words[$('lang').value][i],parts=i=>t(i).split('|');
const receipt=demo?'':crypto.randomUUID();
const api=async(path,data={})=>{
 if(demo)return {};
 const r=await fetch('https://n8n.srv831991.hstgr.cloud/webhook/dragi-study-a40c515886b7734aadba679c-'+path,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({token,receipt,...data}),credentials:'omit'});
 if(!r.ok)throw Error();
 const result=await r.json();if(!result.ok)throw Error('check');return result
};
const langs=['uk','en','es','de'];
let answers={},step=0,orders={},screen='survey';
const language=()=>langs.indexOf($('lang').value);
const row=key=>key==='reason'&&answers.scene===6?trial[language()]:key==='d1'&&answers.scene===6?trialNav[language()]:questions[key][language()];
const ui=i=>labels[language()][i];
const question=k=>k==='reason'?(row('why')[answers.scene]||ui(23)):row(k)[0];
const intro=()=>row('intro');
const clean=s=>s.trim().replace(/\s+/gu,' ');
function path(){
 const route=nmt?['exam','examgoal']:[stage===4?'unknown':'goal'];
 route.push('intent','scene','reason');
 if(answers.reason!==undefined&&answers.reason>=0)route.push('d'+answers.reason);
 route.push('belief','story');if(answers.reason===0&&[0,1].includes(answers.d0))route.push('price');return [...route,'guarantee','email'];
}
function start(){answers={};story=email='';custom={};editing=null;orders={};step=0;show('survey')}
function show(next){screen=next;draw();$('title').focus({preventScroll:true});window.scrollTo(0,0)}
function draw(){
 document.documentElement.lang=$('lang').value;
 for(const [i,id] of [[0,'gift'],[1,'promise'],[2,'notice'],[21,'privacy']])$(id).textContent=t(i);
 $('policy').textContent=ui(10)+' '+ui(15);
 $('demo').hidden=!demo;
 $('scenario').replaceChildren(...parts(3).map((s,i)=>new Option(s,i)));
 $('scenario').value=nmt?5:stage;
 const v=$('view');v.replaceChildren();
 function el(type,text,cl){const e=document.createElement(type);e.textContent=text;if(cl)e.className=cl;v.append(e);return e}
 function btn(text,f,cl){const b=el('button',text,cl);b.onclick=()=>{if(!busy)f()};return b}
 function title(s){const h=el('h1',s);h.id='title';h.tabIndex=-1}
 if(screen==='invalid'){title(t(25));document.querySelector('.hero').hidden=true}
 if(screen==='survey'){
  const route=path(),key=route[step];
  if(!step){
   el('div','◷  '+ui(0),'time');el('p',row('intro')[0],'welcome');el('small',ui(22),'cue')
  }
  const bar=el('div','','row meta');
  const total=route.length+(answers.reason===undefined?1:0);
  bar.innerHTML='<div class="bar"><div style="width:'+((step+1)/total*100)+'%"></div></div>'+(step+1)+' / '+total;
  function choose(i){
   if(answers[key]!==i){
    for(const k of route.slice(step+1)){delete answers[k];delete custom[k]}
    if(!['price','guarantee'].includes(key))story=''
   }
   answers[key]=i;editing=null;step++;show('survey')
  }
  function editor(personal){
   const price=key==='price',min=price?2:personal?5:15,max=personal?250:600;
   const a=el('textarea','');a.value=personal?custom[key]||'':story;
   a.setAttribute('aria-label',personal?ui(2):ui(7));a.maxLength=max;
   const count=el('div','','row counter');
   const hint=document.createElement('span'),size=document.createElement('span');
   count.append(hint,size);count.setAttribute('role','status');
   el('small',ui(24));
   const next=btn(ui(3),()=>{if(personal)choose(-1);else{step++;show('survey')}});
   a.oninput=()=>{
    if(personal)custom[key]=a.value;else story=a.value;
    const n=[...clean(a.value)].length;
    next.disabled=n<min||(price&&(!/[0-9]/.test(a.value)||! /[^0-9.,\s]/u.test(a.value)));hint.textContent=next.disabled?(price?prompts[language()][1]:ui(personal?5:4)):'✓ '+ui(6);
    size.textContent=n+' / '+max;count.classList.toggle('ready',n>=min)
   };a.oninput()
  }
  if(key==='email'){
   title(ui(9));el('p',ui(10));
   if(demo)el('p',ui(21),'terms');
   const input=el('input','');input.type='email';input.placeholder='name@example.com';input.required=true;
   input.setAttribute('aria-label',ui(9));input.autocomplete=demo?'off':'email';input.maxLength=254;input.value=email;
   const hint=el('small','','error');
   const send=btn(t(13),()=>run(async()=>{
    const details=Object.fromEntries(Object.keys(answers).filter(k=>answers[k]===-1).map(k=>[k,clean(custom[k])]));
    await api('reply',{version:5,locale:$('lang').value,answers,details,story:clean(story),email});show('help')
   }));
   input.oninput=()=>{email=input.value.trim();send.disabled=!input.validity.valid||!/^.+@.+[.].+$/.test(email);hint.textContent=email&&send.disabled?ui(11):''};input.oninput()
  }else if(key==='story'){
   title(ui(7));el('p',row(key)[answers.reason===-1?8:answers.reason+1]);
   editor(false)
  }else{
   const choices=row(key).slice(1);
   title(question(key));el('small',key==='guarantee'?prompts[language()][2]:ui(key==='scene'?26:1),'cue');
   if(!orders[key]){
    const indices=choices.map((_,i)=>i);
    if(key==='reason'||key.startsWith('d'))for(let i=indices.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[indices[i],indices[j]]=[indices[j],indices[i]]}
    orders[key]=indices
   }
   for(const i of orders[key]){
    const b=btn(choices[i],()=>choose(i),'option');
    if(key==='scene'||key==='goal'){
     const icon=document.createElement('span');icon.className='symbol';icon.setAttribute('aria-hidden','true');
     icon.textContent=(key==='scene'?['🗓️','📋','▶️','✍️','🏆','💳','🎁']:['💬','🎧','📚','🧩','✨','🔍','✍️','🎙️','📅'])[i];
     b.classList.add('visual');b.prepend(icon)
    }
    b.setAttribute('aria-pressed',String(answers[key]===i&&editing!==key))
   }
   const other=btn('✎  '+(key==='price'?prompts[language()][0]:ui(2)),()=>{editing=key;draw();v.querySelector('textarea').focus()},'option custom');
   const active=editing===key||answers[key]===-1;other.setAttribute('aria-pressed',String(active));
   if(key==='price')v.insertBefore(other,v.querySelector('.option'));if(active)editor(true)
  }
  if(step)btn(t(14),()=>{editing=null;step--;show('survey')},'link')
 }
 if(screen==='help'){
  title(ui(12));el('p',demo?t(2):ui(13));el('h2',ui(14));el('p',ui(15));
  for(const [i,mode] of ['call','email','no'].entries())btn(ui(16+i),()=>finish(mode),i?'ghost':'')
 }
 if(screen==='done'){
  title(ui(19));el('p',ui(20));el('p',demo?['Зразок повідомлення','Sample message','Ejemplo de mensaje','Beispielnachricht'][language()]+' · '+ui(13):ui(13));
  if(demo){el('h2',row('intro')[1]);for(const k of path().filter(k=>!['story','email'].includes(k))){el('small',question(k));el('p',answers[k]===-1?custom[k]:row(k)[answers[k]+1])}
   el('p',clean(story));el('p',ui(16+['call','email','no'].indexOf(contact)));btn(['Пройти ще раз','Try again','Repetir','Erneut testen'][language()],start,'ghost')}
 }
 el('p','','error').id='err'
}
async function run(fn){busy=true;try{await fn()}catch(e){$('err').textContent=e.message==='check'?prompts[language()][5]:t(24)}finally{busy=false}}
function finish(mode){run(async()=>{await api('contact',{mode});contact=mode;show('done')})}
$('lang').onchange=draw;$('scenario').onchange=()=>{nmt=$('scenario').value==='5';stage=nmt?2:+$('scenario').value;start()};
if(demo)start();else {
 const group=token.split('.')[0];
 if(!/^(nmt|uk_en|unknown|en_es|es_en|test)[.][a-f0-9]{40}$/.test(token))show('invalid');
 else{stage=group==='unknown'?4:2;nmt=group==='nmt';$('lang').value=group==='es_en'?'es':group==='en_es'?'en':'uk';start()}
}
