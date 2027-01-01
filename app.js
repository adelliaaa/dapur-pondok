const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('dp_'+k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem('dp_'+k,JSON.stringify(v));return true}catch(e){toast('Phone storage is full. This was not saved.');return false}};
const S={tab:'search',q:'',f:'All',saved:load('saved',[]),plan:load('plan',[]),days:load('days',1),boost:load('boost',true),
 budget:load('budget',100000),prices:load('prices',{}),bought:load('bought',{}),mine:load('mine',[]),photos:load('photos',{}),web:load('web',{})};
const all=()=>R.concat(S.mine);
const rec=id=>all().find(r=>r.id===id);
const rp=n=>'Rp'+(Math.round(n/500)*500).toLocaleString('id-ID');
const price=k=>S.prices[k]??ING[k][3];
const SLOTS=[['b','Breakfast'],['l','Lunch protein'],['lv','Lunch vegetable'],['d','Dinner protein'],['dv','Dinner vegetable']];

/* amounts: gym boost gives him a double share of protein foods (1.5x total) */
function amounts(r,people=2){const o={};for(const[k,q]of Object.entries(r.ing)){
 const boost=S.boost&&r.type==='p'&&ING[k][1]==='Protein'&&people===2?1.5:1;o[k]=q*people/2*boost}return o}
const costOf=a=>Object.entries(a).reduce((s,[k,q])=>s+(ING[k][2]==='g'?q/1000:q)*price(k),0);
const protOf=a=>Object.entries(a).reduce((s,[k,q])=>s+(ING[k][2]==='g'?q/100:q)*ING[k][4],0);
/* [him, her] grams from one dish for two */
function split(r){const a=amounts(r);let main=0,rest=0;for(const[k,q]of Object.entries(a)){const p=protOf({[k]:q});ING[k][1]==='Protein'&&r.type==='p'&&S.boost?main+=p:rest+=p}
 return [main*2/3+rest/2,main/3+rest/2]}

function dayInfo(day){const total={};let him=0,her=0;
 const put=a=>{for(const k in a)total[k]=(total[k]||0)+a[k]};
 for(const[s]of SLOTS){const r=rec(day[s]);if(!r)continue;put(amounts(r));const[x,y]=split(r);him+=x;her+=y}
 const meals=['b','l','d'].filter(s=>rec(day[s])&&!rec(day[s]).tags.includes('rice')).length;
 if(meals){const rice={beras:meals*130};put(rice);him+=protOf(rice)/2;her+=protOf(rice)/2}
 return{total,cost:costOf(total),him,her}}

const pool=s=>all().filter(r=>s==='b'?r.tags.includes('b'):s.endsWith('v')?r.type==='v':r.type==='p'&&!r.tags.includes('rice'));
/* pick varied meals that stay within budget: try many menus, keep the best */
function makePlan(n){const plan=[],used={};
 for(let i=0;i<n;i++){let best,score=-1e9;
  for(let t=0;t<600;t++){const day={};for(const[s]of SLOTS){const p=pool(s);day[s]=p[Math.random()*p.length|0].id}
   const ids=Object.values(day),d=dayInfo(day);
   const repeat=ids.reduce((a,id)=>a+(used[id]||0),0)+(ids.length-new Set(ids).size)*4;
   const v=Math.min(d.him,110)-repeat*15-(d.cost>S.budget?1000+(d.cost-S.budget)/100:0);
   if(v>score){score=v;best=day}}
  Object.values(best).forEach(id=>used[id]=(used[id]||0)+1);plan.push(best)}
 S.plan=plan;S.bought={};save('plan',plan);save('bought',{})}

/* photos: yours first, else the Wikipedia article picture */
function pic(r,cls=''){const src=S.photos[r.id]||S.web[r.id];
 return `<span class="pic ${cls}" data-pic="${r.id}"><b>${esc(r.name)}</b>${src?`<img src="${esc(src)}" alt="${esc(r.name)}" onerror="this.remove()">`:''}</span>`}
const asked=new Set();
async function fetchPhoto(r){if(S.photos[r.id]||S.web[r.id]||asked.has(r.id)||!r.w)return;asked.add(r.id);
 for(const t of r.w){const[lang,...title]=t.split(':');try{
  const j=await(await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&pithumbsize=600&titles=${encodeURIComponent(title.join(':'))}`)).json();
  const u=Object.values(j.query.pages)[0].thumbnail?.source;
  if(u){S.web[r.id]=u;save('web',S.web);document.querySelectorAll(`[data-pic="${r.id}"]`).forEach(e=>{if(!e.querySelector('img'))e.insertAdjacentHTML('beforeend',`<img src="${esc(u)}" alt="${esc(r.name)}">`)});return}
 }catch(e){asked.delete(r.id);return}}}
const photos=()=>document.querySelectorAll('[data-pic]').forEach(e=>fetchPhoto(rec(e.dataset.pic)));

function card(r){const a=amounts(r);return `<button class="dish" data-open="${r.id}">${pic(r)}<h3>${esc(r.name)}</h3><p>${r.mins} min, ${rp(costOf(a))}<br>${Math.round(protOf(a)/2)} g protein per person</p></button>`}
function results(){const q=S.q.trim().toLowerCase();
 const list=all().filter(r=>{const text=(r.name+' '+r.en+' '+Object.keys(r.ing).map(k=>ING[k][0]).join(' ')).toLowerCase();
  const f=S.f==='All'||(S.f==='Protein'&&r.type==='p')||(S.f==='Vegetables'&&r.type==='v')||(S.f==='Snacks'&&r.type==='s')||(S.f==='Breakfast'&&r.tags.includes('b'))||r.tags.includes(S.f);
  return f&&q.split(/\s+/).every(w=>text.includes(w))});
 const help=q?`<div class="panel" style="margin-top:18px;padding:16px"><h3>${list.length?'Looking for another dish?':'“'+esc(S.q)+'” is not in your kitchen yet'}</h3>
  <p class="sub">Find it on Cookpad, or get it from Claude and add it to this app.</p>
  <a class="big alt" target="_blank" rel="noopener" href="https://cookpad.com/id/cari/${encodeURIComponent(S.q)}">Search on Cookpad</a>
  <button class="big" data-act="add">Add this dish</button></div>`:'';
 return (list.length?`<div class="grid">${list.map(card).join('')}</div>`:'')+help}

const views={
 search:()=>`<h1>What are we cooking?</h1><p class="sub">Halal Indonesian food for two, priced for Bandung.</p>
  <input id="q" class="field glass" type="search" placeholder="Bakwan, ayam, tempe…" value="${esc(S.q)}" aria-label="Search food">
  <div class="chips">${['All','Protein','Vegetables','Snacks','Breakfast','Sundanese'].map(f=>`<button class="glass" data-f="${f}" aria-pressed="${S.f===f}">${f}</button>`).join('')}</div>
  <div id="res">${results()}</div>`,
 plan:()=>`<h1>Your meal plan</h1><p class="sub">${rp(S.budget)} a day for two.</p>
  <div class="seg glass">${[1,3,7].map(n=>`<button data-days="${n}" aria-pressed="${S.days===n}">${n===1?'1 day':n+' days'}</button>`).join('')}</div>
  <div class="panel" style="margin-top:14px"><label class="check"><input type="checkbox" id="boost" ${S.boost?'checked':''}><span style="text-decoration:none;opacity:1">Gym boost: double protein portion for him</span></label></div>
  <button class="big" data-act="make">${S.plan.length?'Make a new plan':'Plan my meals'}</button>
  ${S.plan.map((day,i)=>{const d=dayInfo(day);return `<h2>${i?'Day '+(i+1):'Day 1'}</h2><div class="panel"><div style="padding-top:12px">
   <div class="line"><b>${rp(d.cost)}</b><span class="meta">${d.cost>S.budget?'Over budget by '+rp(d.cost-S.budget):rp(S.budget-d.cost)+' left'}</span></div>
   <div class="meter"><i class="${d.cost>S.budget?'over':''}" style="width:${Math.min(100,d.cost/S.budget*100)}%"></i></div>
   <p class="meta">Protein about ${Math.round(d.him)} g for him, ${Math.round(d.her)} g for you. Rice included.</p></div>
   ${SLOTS.map(([s,label])=>{const r=rec(day[s]);return `<div class="row">${r?pic(r):''}<button class="grow" style="text-align:left" ${r?`data-open="${r.id}"`:''}><span class="meta">${label}</span><h3>${r?esc(r.name):'Nothing yet'}</h3></button><button class="pill" data-swap="${i}:${s}">Change</button></div>`}).join('')}</div>`}).join('')}`,
 shop:()=>{if(!S.plan.length)return `<h1>Shopping list</h1><p class="sub">Plan your meals first, and everything to buy appears here.</p><button class="big" data-tab="plan">Go to plan</button>`;
  const t={};let sum=0;S.plan.forEach(day=>{const d=dayInfo(day);sum+=d.cost;for(const k in d.total)t[k]=(t[k]||0)+d.total[k]});
  const qty=(k,q)=>ING[k][2]==='pc'?Math.ceil(q)+' pcs':q>=1000?(q/1000).toFixed(1)+' kg':Math.ceil(q/5)*5+' g';
  return `<h1>Shopping list</h1><p class="sub">${S.plan.length} day${S.plan.length>1?'s':''}, about ${rp(sum)} for the amounts used. Full packs can cost more at the till.</p>
  ${['Protein','Vegetables','Spices','Pantry'].map(g=>{const ks=Object.keys(t).filter(k=>ING[k][1]===g);return ks.length?`<h2>${g==='Pantry'?'Pantry (check at home first)':g}</h2><div class="panel">${ks.map(k=>`<label class="check"><input type="checkbox" data-bought="${k}" ${S.bought[k]?'checked':''}><span>${ING[k][0]}</span><span class="meta">${qty(k,t[k])}, ${rp(costOf({[k]:t[k]}))}</span></label>`).join('')}</div>`:''}).join('')}
  <button class="big alt" data-act="copy">Copy list</button>`},
 saved:()=>{const today=S.plan[0];const list=S.saved.map(rec).filter(Boolean);return `<h1>Your recipe box</h1>
  ${today?`<h2>Today’s recipes</h2><div class="panel">${SLOTS.map(([s,l])=>{const r=rec(today[s]);return r?`<button class="row" data-open="${r.id}">${pic(r)}<span class="grow"><span class="meta">${l}</span><h3>${esc(r.name)}</h3></span></button>`:''}).join('')}</div>`:''}
  <h2>Saved</h2>${list.length?`<div class="grid">${list.map(card).join('')}</div>`:'<p class="sub">Open a dish and tap the heart to keep it here.</p>'}
  <h2>Settings</h2><button class="big alt" data-act="settings">Budget and prices</button>`}
};
const ICONS={search:['Search','<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'],plan:['Plan','<rect x="4" y="5" width="16" height="15" rx="4"/><path d="M4 10h16M8 3v4M16 3v4"/>'],
 shop:['Shop','<path d="M4 9h16l-2 11H6zM8 9l3-5M16 9l-3-5"/>'],saved:['Saved','<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>']};
$('#tabs').insertAdjacentHTML('beforeend',Object.entries(ICONS).map(([k,[l,p]])=>`<button data-tab="${k}"><svg viewBox="0 0 24 24">${p}</svg>${l}</button>`).join(''));

function render(animate){const v=$('#view');v.innerHTML=views[S.tab]();
 if(animate){v.classList.remove('in');void v.offsetWidth;v.classList.add('in');scrollTo(0,0)}
 const i=Object.keys(ICONS).indexOf(S.tab);$('#lens').style.transform=`translateX(${i*100}%)`;
 document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===S.tab?'page':'false'));photos()}

let openId,people=2;
function sheet(html){$('#sheet').innerHTML=`<div class="bar"><button class="glass" data-act="close" aria-label="Close">×</button></div>`+html;document.body.classList.add('open');$('#sheet').scrollTop=0}
const close=()=>{document.body.classList.remove('open');openId=null};
function detail(id){const r=rec(id);if(!r)return;const keep=openId===id?$('#sheet').scrollTop:0;openId=id;
 const a=amounts(r,people),[him,her]=split(r),on=S.saved.includes(id);
 const group=(title,test)=>{const ks=Object.keys(a).filter(k=>test(ING[k][1]));return ks.length?`<h2>${title}</h2><div class="panel">${ks.map(k=>`<div class="row line"><span>${ING[k][0]}</span><span class="meta">${ING[k][2]==='pc'?Math.round(a[k]*10)/10+' pcs':Math.round(a[k])+' g'}</span></div>`).join('')}</div>`:''};
 sheet(`${pic(r,'hero')}<h1>${esc(r.name)}</h1><p class="sub">${esc(r.en)}. ${r.mins} minutes, about ${rp(costOf(a))}.</p>
 ${people===2?`<p class="sub">Protein per person: about ${Math.round(him)} g for him, ${Math.round(her)} g for you.</p>`:''}
 <div class="line" style="margin-top:14px"><span>Cooking for ${people}</span><span><button class="pill" data-people="-1" aria-label="One person less">−</button> <button class="pill" data-people="1" aria-label="One person more">+</button></span></div>
 ${group('Buy: protein',g=>g==='Protein')}${group('Buy: vegetables',g=>g==='Vegetables')}${group('Spices and pantry',g=>g==='Spices'||g==='Pantry')}
 <h2>Cook</h2><div class="panel"><ol>${r.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>
 <button class="big" data-act="save">${on?'♥ Saved (tap to remove)':'♡ Save recipe'}</button>
 <button class="big alt" data-act="today">Cook this today</button>
 <label class="big alt">Use my own photo<input type="file" accept="image/*" id="photo" hidden></label>
 ${S.mine.some(x=>x.id===id)?'<button class="big alt" data-act="delete">Delete this dish</button>':''}`);
 $('#sheet').scrollTop=keep;photos()}

function pick(i,s){sheet(`<h1 style="padding-top:70px">Choose a dish</h1><div class="panel" style="margin-top:14px">${pool(s).map(r=>`<button class="row" data-pick="${i}:${s}:${r.id}">${pic(r)}<span class="grow"><h3>${esc(r.name)}</h3><span class="meta">${rp(costOf(amounts(r)))}</span></span></button>`).join('')}</div>`);photos()}

const prompt_=name=>`Give me a halal Indonesian recipe for "${name}" for 2 people. Reply with only JSON in this shape: {"name":"","type":"protein, vegetable or snack","minutes":30,"ingredients":{"key":amount},"steps":[""]}. Use only these ingredient keys, amounts in grams except the ones marked pcs: ${Object.entries(ING).map(([k,i])=>k+' ('+i[0]+(i[2]==='pc'?', pcs':'')+')').join(', ')}.`;
function addSheet(){sheet(`<h1 style="padding-top:70px">Add a dish</h1><p class="sub">1. Copy the request and send it to Claude.<br>2. Paste Claude’s reply below.</p>
 <input class="box" id="dish" value="${esc(S.q)}" placeholder="Dish name" aria-label="Dish name">
 <button class="big alt" data-act="ask">Copy request for Claude</button>
 <textarea class="box" id="json" rows="8" placeholder="Paste the reply here" aria-label="Recipe reply" style="margin-top:14px"></textarea>
 <button class="big" data-act="import">Add dish</button>`)}
function importDish(){try{const t=$('#json').value,j=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));
 const ing={};for(const[k,q]of Object.entries(j.ingredients))if(ING[k]&&+q>0)ing[k]=+q;
 if(!j.name||!Object.keys(ing).length||!Array.isArray(j.steps))throw 0;
 const r={id:'my'+Date.now(),name:String(j.name),en:'Added by you',type:/^v/i.test(j.type)?'v':/^s/i.test(j.type)?'s':'p',mins:+j.minutes||30,tags:[],w:['id:'+j.name],ing,steps:j.steps.map(String)};
 S.mine.push(r);if(save('mine',S.mine)){S.q='';close();render();detail(r.id);toast('Dish added')}}
 catch(e){toast('That reply could not be read. Paste the whole reply.')}}

function settings(){sheet(`<h1 style="padding-top:70px">Budget and prices</h1><h2>Daily budget (Rp)</h2><input class="box" type="number" inputmode="numeric" id="budget" value="${S.budget}" aria-label="Daily budget">
 <h2>Prices</h2><p class="sub">Estimates per kg or per piece. Change them to what your market charges.</p><div class="panel" style="margin-top:10px">${Object.entries(ING).map(([k,i])=>`<div class="row line"><span>${i[0]} <span class="meta">/${i[2]==='g'?'kg':'pc'}</span></span><input class="box" style="width:120px;margin:0" type="number" inputmode="numeric" data-price="${k}" value="${price(k)}" aria-label="Price of ${i[0]}"></div>`).join('')}</div>`)}

let tm;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>t.classList.remove('on'),2600)}
const copy=(text,msg)=>navigator.clipboard.writeText(text).then(()=>toast(msg),()=>toast('Copying was blocked by the browser'));

const acts={close,add:addSheet,settings,import:importDish,
 ask:()=>copy(prompt_($('#dish').value||'a dish'),'Copied. Now paste it to Claude.'),
 make:()=>{makePlan(S.days);render(true);toast('Your meals are planned')},
 save:()=>{const on=S.saved.includes(openId);S.saved=on?S.saved.filter(x=>x!==openId):[...S.saved,openId];save('saved',S.saved);detail(openId);render();toast(on?'Removed':'Saved to your recipe box')},
 today:()=>{const r=rec(openId);if(!S.plan.length)S.plan=[{}];const d=S.plan[0];
  const slot=r.type==='v'?(!d.lv?'lv':'dv'):r.type==='s'?'snack':r.tags.includes('rice')?'b':(!d.l?'l':'d');
  if(slot==='snack'){if(!S.saved.includes(r.id)){S.saved.push(r.id);save('saved',S.saved)}if(!Object.keys(d).length)S.plan=[];close();render();return toast('Snacks go to your recipe box')}
  d[slot]=r.id;save('plan',S.plan);render();toast('Added to day 1, '+SLOTS.find(x=>x[0]===slot)[1].toLowerCase())},
 delete:()=>{if(!confirm('Delete this dish?'))return;S.mine=S.mine.filter(r=>r.id!==openId);S.plan.forEach(d=>{for(const s in d)if(d[s]===openId)delete d[s]});save('mine',S.mine);save('plan',S.plan);close();render()},
 copy:()=>copy([...document.querySelectorAll('[data-bought]')].map(i=>i.closest('label').innerText.replace(/\s*\n\s*/g,' - ')).join('\n'),'Shopping list copied')};

document.addEventListener('click',e=>{if(e.target.id==='scrim')return close();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){S.tab=d.tab;render(true)}
 else if(d.open){people=2;detail(d.open)}
 else if(d.f){S.f=d.f;render()}
 else if(d.days){S.days=+d.days;save('days',S.days);makePlan(S.days);render()}
 else if(d.people){people=Math.min(10,Math.max(1,people+ +d.people));detail(openId)}
 else if(d.swap)pick(...d.swap.split(':'));
 else if(d.pick){const[i,s,id]=d.pick.split(':');S.plan[i][s]=id;save('plan',S.plan);close();render()}
 else if(d.act)acts[d.act]()});
document.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;$('#res').innerHTML=results();photos()}});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='boost'){S.boost=t.checked;save('boost',S.boost);render()}
 if(t.dataset.bought){S.bought[t.dataset.bought]=t.checked;save('bought',S.bought)}
 if(t.id==='budget'&&+t.value>0){S.budget=+t.value;save('budget',S.budget);render()}
 if(t.dataset.price&&+t.value>0){S.prices[t.dataset.price]=+t.value;save('prices',S.prices);render()}
 if(t.id==='photo'&&t.files[0]){const img=new Image(),id=openId;img.onload=()=>{const s=Math.min(1,700/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  S.photos[id]=c.toDataURL('image/jpeg',.78);if(save('photos',S.photos)){detail(id);render();toast('Photo added')}URL.revokeObjectURL(img.src)};img.onerror=()=>toast('That photo could not be opened');img.src=URL.createObjectURL(t.files[0])}});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
render(true);
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
