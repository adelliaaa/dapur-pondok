const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('dp_'+k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem('dp_'+k,JSON.stringify(v));return true}catch(e){toast('Phone storage is full. This was not saved.');return false}};
const S={tab:'search',q:'',f:'All',sort:load('sort','default'),saved:load('saved',[]),plan:load('plan',[]),days:load('days',1),boost:load('boost',true),
 budget:load('budget',100000),prices:load('prices',{}),bought:load('bought',{}),mine:load('mine',[]),photos:load('photos',{}),extra:load('extra',{}),key:load('key',''),busy:''};
Object.assign(ING,S.extra);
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

/* pictures: your own photo first, else a drawing made from the ingredients */
function pic(r,cls=''){return `<span class="pic ${cls}">${S.photos[r.id]?`<img src="${esc(S.photos[r.id])}" alt="${esc(r.name)}">`:art(r)}</span>`}

/* every other dish: names to browse, recipes written on request */
const MENU='Rawon,Sate ayam,Sop buntut,Soto Bandung,Soto Betawi,Gulai ayam,Ayam penyet,Ayam rica-rica,Ayam betutu,Dendeng balado,Empal gepuk,Iga bakar,Bakso,Mie goreng,Mie kocok,Bubur ayam,Nasi uduk,Nasi kuning,Nasi liwet,Nasi tutug oncom,Ikan bakar,Ikan asam manis,Pindang ikan,Cumi saus padang,Tahu gejrot,Tahu sumedang,Batagor,Siomay,Pempek,Lumpia,Risoles,Cireng,Cilok,Combro,Pisang goreng,Klepon,Serabi,Surabi oncom,Es cendol,Kolak pisang,Pecel,Rujak,Tumis tauge,Tumis buncis,Sayur daun singkong,Plecing kangkung,Sambal goreng kentang,Coto Makassar,Papeda,Ayam woku,Rica-rica tuna,Laksa Bogor,Ketoprak,Lontong sayur'.split(',');
function card(r){const a=amounts(r);return `<button class="dish" data-open="${r.id}">${pic(r)}<h3>${esc(r.name)}</h3><p>${r.mins} min, ${rp(costOf(a))}<br>${Math.round(protOf(a)/2)} g protein per person</p></button>`}
function row(r){const a=amounts(r);return `<button class="row" data-open="${r.id}">${pic(r)}<span class="grow"><h3>${esc(r.name)}</h3><span class="meta">${r.mins} min, ${rp(costOf(a))}<br>${Math.round(protOf(a)/2)} g protein per person</span></span><span class="go" aria-hidden="true">›</span></button>`}
const SORTS={default:'Recommended',cheap:'Cheapest',protein:'Most protein',quick:'Quickest'};
const by={cheap:r=>costOf(amounts(r)),protein:r=>-protOf(amounts(r)),quick:r=>r.mins};
function results(){const q=S.q.trim().toLowerCase();const words=q.split(/\s+/);
 const list=all().filter(r=>{const text=(r.name+' '+r.en+' '+Object.keys(r.ing).map(k=>ING[k][0]).join(' ')).toLowerCase();
  const f=S.f==='All'||(S.f==='Protein'&&r.type==='p')||(S.f==='Vegetables'&&r.type==='v')||(S.f==='Snacks'&&r.type==='s')||(S.f==='Breakfast'&&r.tags.includes('b'))||r.tags.includes(S.f);
  return f&&words.every(w=>text.includes(w))});
 if(by[S.sort])list.sort((a,b)=>by[S.sort](a)-by[S.sort](b));
 const have=new Set(all().map(r=>r.name.toLowerCase()));
 const more=S.f==='All'?MENU.filter(n=>!have.has(n.toLowerCase())&&words.every(w=>n.toLowerCase().includes(w))):[];
 const own=q&&!have.has(q)&&!more.some(n=>n.toLowerCase()===q)?[S.q.trim()]:[];
 const rows=[...own,...more];
 return (list.length?`<p class="meta count">${list.length} recipe${list.length>1?'s':''}</p><div class="panel">${list.map(row).join('')}</div>`:'')+
  (rows.length?`<h2>${q?'Make a new recipe':'More Indonesian dishes'}</h2><div class="panel">${rows.map(n=>`<div class="row line"><h3>${esc(n)}</h3><button class="pill" data-make="${esc(n)}">Get recipe</button></div>`).join('')}</div>`:'')}

const views={
 search:()=>`<h1>What are we cooking?</h1><p class="sub">Halal Indonesian food for two, priced for Bandung.</p>
  <input id="q" class="field glass" type="search" placeholder="Bakwan, ayam, tempe…" value="${esc(S.q)}" aria-label="Search food">
  <div class="chips">${['All','Protein','Vegetables','Snacks','Breakfast','Sundanese'].map(f=>`<button class="glass" data-f="${f}" aria-pressed="${S.f===f}">${f}</button>`).join('')}</div>
  <label class="sort">Sort by <select id="sort">${Object.entries(SORTS).map(([k,v])=>`<option value="${k}" ${S.sort===k?'selected':''}>${v}</option>`).join('')}</select></label>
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
  <h2>Settings</h2><button class="big alt" data-act="settings">Budget, prices and recipe key</button>`}
};
const ICONS={search:['Search','<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'],plan:['Plan','<rect x="4" y="5" width="16" height="15" rx="4"/><path d="M4 10h16M8 3v4M16 3v4"/>'],
 shop:['Shop','<path d="M4 9h16l-2 11H6zM8 9l3-5M16 9l-3-5"/>'],saved:['Saved','<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>']};
$('#tabs').insertAdjacentHTML('beforeend',Object.entries(ICONS).map(([k,[l,p]])=>`<button data-tab="${k}"><svg viewBox="0 0 24 24">${p}</svg>${l}</button>`).join(''));

function render(animate){const v=$('#view');v.innerHTML=views[S.tab]();
 if(animate){v.classList.remove('in');void v.offsetWidth;v.classList.add('in');scrollTo(0,0)}
 const i=Object.keys(ICONS).indexOf(S.tab);$('#lens').style.transform=`translateX(${i*100}%)`;
 document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===S.tab?'page':'false'))}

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
 $('#sheet').scrollTop=keep}

function pick(i,s){sheet(`<h1 style="padding-top:70px">Choose a dish</h1><div class="panel" style="margin-top:14px">${pool(s).map(r=>`<button class="row" data-pick="${i}:${s}:${r.id}">${pic(r)}<span class="grow"><h3>${esc(r.name)}</h3><span class="meta">${rp(costOf(amounts(r)))}</span></span></button>`).join('')}</div>`)}

const prompt_=name=>`Give me a halal Indonesian recipe for "${name}" for 2 people. If the dish is normally not halal, use a halal substitute and say so in "english". Reply with only JSON: {"name":"","english":"short English description","type":"protein, vegetable or snack","soup":false,"fritter":false,"breakfast":false,"includes_rice":false,"minutes":30,"ingredients":[{"key":"","name":"","aisle":"Protein, Vegetables, Spices or Pantry","unit":"g or pcs","amount":0,"price":0,"protein":0}],"steps":[""]}. "price" is the Bandung market price in rupiah per kg (unit g) or per piece (unit pcs). "protein" is grams per 100 g or per piece. When an ingredient is in this list, use its key and unit; otherwise leave key empty: ${Object.entries(ING).filter(([k])=>!S.extra[k]).map(([k,i])=>k+' ('+i[0]+(i[2]==='pc'?', pcs':', g')+')').join(', ')}.`;

function addRecipe(text){const j=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1));
 const ing={},extra={};
 for(const x of j.ingredients){const q=+x.amount;if(!(q>0))continue;
  let k=x.key;if(!ING[k]||S.extra[k]){const name=String(x.name||x.key||'').trim();if(!name)continue;
   k='x_'+name.toLowerCase().replace(/[^a-z0-9]+/g,'_');
   if(!ING[k])extra[k]=[esc(name),['Protein','Vegetables','Spices','Pantry'].includes(x.aisle)?x.aisle:'Pantry',/^pc/i.test(x.unit)?'pc':'g',Math.max(0,+x.price||0),Math.max(0,+x.protein||0)]}
  ing[k]=(ing[k]||0)+q}
 if(!j.name||!Object.keys(ing).length||!Array.isArray(j.steps))throw new Error('incomplete');
 Object.assign(S.extra,extra);Object.assign(ING,extra);
 const r={id:'my'+Date.now(),name:String(j.name),en:String(j.english||'Added by you'),type:/^v/i.test(j.type)?'v':/^s/i.test(j.type)?'s':'p',mins:+j.minutes||30,
  tags:[j.soup&&'soup',j.fritter&&'fritter',j.breakfast&&'b',j.includes_rice&&'rice'].filter(Boolean),ing,steps:j.steps.map(String)};
 S.mine.push(r);if(!(save('extra',S.extra)&&save('mine',S.mine)))return;
 S.q='';close();render();people=2;detail(r.id);toast('Recipe added')}

/* Google Gemini API, called straight from the phone with your own free key */
const MODELS=['gemini-3.8-flash','gemini-3.5-flash-lite'];
async function generate(name){if(S.busy)return;if(!S.key)return keySheet(name);
 S.busy=name;sheet(`<h1 style="padding-top:80px">Writing ${esc(name)}…</h1><p class="sub">This can take a few seconds.</p>`);
 let why='No internet connection. Try again when you are online.';
 for(const m of MODELS){try{
  const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':S.key},
   body:JSON.stringify({contents:[{parts:[{text:prompt_(name)}]}],generationConfig:{responseMimeType:'application/json'}})});
  const j=await res.json();
  if(!res.ok){why=res.status===429?'The free limit is used up for now. Try again later.':j.error?.message||'The recipe service refused the request.';continue}
  addRecipe(j.candidates[0].content.parts.map(p=>p.text||'').join(''));S.busy='';return
 }catch(e){if(!(e instanceof TypeError&&/fetch|network|load/i.test(e.message)))why='The reply was incomplete. Try again.'}}
 S.busy='';sheet(`<h1 style="padding-top:80px">No recipe yet</h1><p class="sub">${esc(why)}</p><button class="big" data-make="${esc(name)}">Try again</button><button class="big alt" data-manual="${esc(name)}">Get it from the Claude app instead</button><button class="big alt" data-act="settings">Check my key</button>`)}

function keySheet(name){sheet(`<h1 style="padding-top:80px">Turn on all dishes</h1><p class="sub">New recipes are written by Google’s Gemini. It needs a free key, set up once.</p>
 <div class="panel" style="margin-top:16px"><ol><li>Open Google AI Studio and sign in.</li><li>Tap <b>Get API key</b> and create one.</li><li>Paste it here.</li></ol></div>
 <a class="big alt" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Open Google AI Studio</a>
 <input class="box" id="key" type="password" autocomplete="off" placeholder="Paste your key" aria-label="API key" style="margin-top:14px">
 <button class="big" data-keysave="${esc(name)}">Save key and get recipe</button>
 <p class="meta" style="margin-top:12px">The key stays on this phone. On the free plan, Google may use what you send to improve its products.</p>
 <button class="big alt" data-manual="${esc(name)}">Use the Claude app instead</button>`)}

function addSheet(name){sheet(`<h1 style="padding-top:80px">Add ${esc(name)}</h1><p class="sub">1. Copy the request and send it to Claude.<br>2. Paste Claude’s reply below.</p>
 <button class="big alt" data-copyreq="${esc(name)}">Copy request</button>
 <textarea class="box" id="json" rows="8" placeholder="Paste the reply here" aria-label="Recipe reply" style="margin-top:14px"></textarea>
 <button class="big" data-act="import">Add recipe</button>`)}
function importDish(){try{addRecipe($('#json').value)}catch(e){toast('That reply could not be read. Paste the whole reply.')}}

function settings(){sheet(`<h1 style="padding-top:80px">Settings</h1><h2>Daily budget (Rp)</h2><input class="box" type="number" inputmode="numeric" id="budget" value="${S.budget}" aria-label="Daily budget">
 <h2>Recipe key</h2><input class="box" id="keyset" type="password" autocomplete="off" value="${esc(S.key)}" placeholder="Gemini API key" aria-label="API key">
 <h2>Prices</h2><p class="sub">Estimates per kg or per piece. Change them to what your market charges.</p><div class="panel" style="margin-top:12px">${Object.entries(ING).map(([k,i])=>`<div class="row line"><span>${i[0]} <span class="meta">/${i[2]==='g'?'kg':'pc'}</span></span><input class="box" style="width:120px;margin:0;flex:none" type="number" inputmode="numeric" data-price="${k}" value="${price(k)}" aria-label="Price of ${i[0]}"></div>`).join('')}</div>`)}

let tm;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>t.classList.remove('on'),2600)}
const copy=(text,msg)=>navigator.clipboard.writeText(text).then(()=>toast(msg),()=>toast('Copying was blocked by the browser'));

const acts={close,settings,import:importDish,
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
 else if(d.make)generate(d.make);
 else if(d.manual)addSheet(d.manual);
 else if(d.copyreq)copy(prompt_(d.copyreq),'Copied. Now paste it to Claude.');
 else if(d.keysave){const k=$('#key').value.trim();if(!k)return toast('Paste your key first');S.key=k;save('key',k);generate(d.keysave)}
 else if(d.open){people=2;detail(d.open)}
 else if(d.f){S.f=d.f;render()}
 else if(d.days){S.days=+d.days;save('days',S.days);makePlan(S.days);render()}
 else if(d.people){people=Math.min(10,Math.max(1,people+ +d.people));detail(openId)}
 else if(d.swap)pick(...d.swap.split(':'));
 else if(d.pick){const[i,s,id]=d.pick.split(':');S.plan[i][s]=id;save('plan',S.plan);close();render()}
 else if(d.act)acts[d.act]()});
document.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;$('#res').innerHTML=results()}});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='keyset'){S.key=t.value.trim();save('key',S.key);toast('Key saved')}
 if(t.id==='sort'){S.sort=t.value;save('sort',S.sort);$('#res').innerHTML=results()}
 if(t.id==='boost'){S.boost=t.checked;save('boost',S.boost);render()}
 if(t.dataset.bought){S.bought[t.dataset.bought]=t.checked;save('bought',S.bought)}
 if(t.id==='budget'&&+t.value>0){S.budget=+t.value;save('budget',S.budget);render()}
 if(t.dataset.price&&+t.value>0){S.prices[t.dataset.price]=+t.value;save('prices',S.prices);render()}
 if(t.id==='photo'&&t.files[0]){const img=new Image(),id=openId;img.onload=()=>{const s=Math.min(1,700/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  S.photos[id]=c.toDataURL('image/jpeg',.78);if(save('photos',S.photos)){detail(id);render();toast('Photo added')}URL.revokeObjectURL(img.src)};img.onerror=()=>toast('That photo could not be opened');img.src=URL.createObjectURL(t.files[0])}});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
render(true);
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
