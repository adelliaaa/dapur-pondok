const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('dp_'+k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem('dp_'+k,JSON.stringify(v));return true}catch(e){toast('Penyimpanan HP penuh. Belum tersimpan.');return false}};
const S={tab:'search',q:'',f:'All',sort:load('sort','default'),saved:load('saved',[]),plan:load('plan',[]),days:load('days',1),boost:load('boost',true),
 budget:load('budget',100000),prices:load('prices',{}),bought:load('bought',{}),mine:load('mine',[]),photos:load('photos',{}),extra:load('extra',{}),key:load('key',''),busy:''};
Object.assign(ING,S.extra);
const all=()=>R.concat(S.mine);
const rec=id=>all().find(r=>r.id===id);
const rp=n=>'Rp'+(Math.round(n/500)*500).toLocaleString('id-ID');
const price=k=>S.prices[k]??ING[k][3];
const SLOTS=[['b','Sarapan'],['l','Lauk siang'],['lv','Sayur siang'],['d','Lauk malam'],['dv','Sayur malam']];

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
function card(r){const a=amounts(r);return `<button class="dish" data-open="${r.id}">${pic(r)}<h3>${esc(r.name)}</h3><p>${r.mins} menit, ${rp(costOf(a))}<br>${Math.round(protOf(a)/2)} g protein per orang</p></button>`}
function row(r){const a=amounts(r);return `<button class="row" data-open="${r.id}">${pic(r)}<span class="grow"><h3>${esc(r.name)}</h3><span class="meta">${r.mins} menit, ${rp(costOf(a))}<br>${Math.round(protOf(a)/2)} g protein per orang</span></span><span class="go" aria-hidden="true">›</span></button>`}
const SORTS={default:'Rekomendasi',cheap:'Termurah',protein:'Protein terbanyak',quick:'Tercepat'};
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
 return (list.length?`<p class="meta count">${list.length} resep</p><div class="panel">${list.map(row).join('')}</div>`:'')+
  (rows.length?`<h2>${q?'Buat resep baru':'Masakan Indonesia lainnya'}</h2><div class="panel">${rows.map(n=>`<div class="row line"><h3>${esc(n)}</h3><button class="pill" data-make="${esc(n)}">Buat resep</button></div>`).join('')}</div>`:'')}

const LABEL={All:'Semua',Protein:'Protein',Vegetables:'Sayur',Snacks:'Camilan',Breakfast:'Sarapan',Sundanese:'Sunda',Spices:'Bumbu'};
const views={
 search:()=>`<h1>Mau masak apa?</h1><p class="sub">Masakan halal untuk berdua, dengan harga Bandung.</p>
  <input id="q" class="field glass" type="search" placeholder="Cari bakwan, ayam, tempe…" value="${esc(S.q)}" aria-label="Cari masakan">
  <div class="chips">${['All','Protein','Vegetables','Snacks','Breakfast','Sundanese'].map(f=>`<button class="glass" data-f="${f}" aria-pressed="${S.f===f}">${LABEL[f]||f}</button>`).join('')}</div>
  <label class="sort">Urutkan <select id="sort">${Object.entries(SORTS).map(([k,v])=>`<option value="${k}" ${S.sort===k?'selected':''}>${v}</option>`).join('')}</select></label>
  <div id="res">${results()}</div>`,
 plan:()=>`<h1>Rencana makan</h1><p class="sub">${rp(S.budget)} per hari untuk berdua.</p>
  <div class="seg glass">${[1,3,7].map(n=>`<button data-days="${n}" aria-pressed="${S.days===n}">${n} hari</button>`).join('')}</div>
  <div class="panel" style="margin-top:14px"><label class="check"><input type="checkbox" id="boost" ${S.boost?'checked':''}><span style="text-decoration:none;opacity:1">Mode gym: porsi protein dobel untuk dia</span></label></div>
  <button class="big" data-act="make">${S.plan.length?'Buat rencana baru':'Buatkan rencana makan'}</button>
  ${S.plan.map((day,i)=>{const d=dayInfo(day);return `<h2>Hari ${i+1}</h2><div class="panel"><div style="padding-top:12px">
   <div class="line"><b>${rp(d.cost)}</b><span class="meta">${d.cost>S.budget?'Lebih '+rp(d.cost-S.budget):'Sisa '+rp(S.budget-d.cost)}</span></div>
   <div class="meter"><i class="${d.cost>S.budget?'over':''}" style="width:${Math.min(100,d.cost/S.budget*100)}%"></i></div>
   <p class="meta">Protein sekitar ${Math.round(d.him)} g untuk dia, ${Math.round(d.her)} g untuk kamu. Sudah termasuk nasi.</p></div>
   ${SLOTS.map(([s,label])=>{const r=rec(day[s]);return `<div class="row">${r?pic(r):''}<button class="grow" style="text-align:left" ${r?`data-open="${r.id}"`:''}><span class="meta">${label}</span><h3>${r?esc(r.name):'Belum ada'}</h3></button><button class="pill" data-swap="${i}:${s}">${r?'Ganti':'Pilih'}</button>${r?`<button class="x" data-remove="${i}:${s}" aria-label="Hapus ${esc(r.name)}">×</button>`:''}</div>`}).join('')}</div>`}).join('')}${S.plan.length?'<button class="big alt" data-act="clearPlan">Hapus semua rencana</button>':''}`,
 shop:()=>{if(!S.plan.length)return `<h1>Daftar belanja</h1><p class="sub">Buat rencana makan dulu, nanti semua belanjaan muncul di sini.</p><button class="big" data-tab="plan">Buka rencana</button>`;
  const t={};let sum=0;S.plan.forEach(day=>{const d=dayInfo(day);sum+=d.cost;for(const k in d.total)t[k]=(t[k]||0)+d.total[k]});
  const qty=(k,q)=>ING[k][2]==='pc'?Math.ceil(q)+' buah':q>=1000?(q/1000).toFixed(1)+' kg':Math.ceil(q/5)*5+' g';
  return `<h1>Daftar belanja</h1><p class="sub">${S.plan.length} hari, sekitar ${rp(sum)} untuk takaran yang dipakai. Kalau beli per bungkus, bisa lebih mahal.</p>
  ${['Protein','Vegetables','Spices','Pantry'].map(g=>{const ks=Object.keys(t).filter(k=>ING[k][1]===g);return ks.length?`<h2>${g==='Pantry'?'Stok dapur (cek di rumah dulu)':LABEL[g]||g}</h2><div class="panel">${ks.map(k=>`<label class="check"><input type="checkbox" data-bought="${k}" ${S.bought[k]?'checked':''}><span>${ING[k][0]}</span><span class="meta">${qty(k,t[k])}, ${rp(costOf({[k]:t[k]}))}</span></label>`).join('')}</div>`:''}).join('')}
  <button class="big alt" data-act="copy">Salin daftar</button>`},
 saved:()=>{const today=S.plan[0];const list=S.saved.map(rec).filter(Boolean);return `<h1>Kotak resep</h1>
  ${today?`<h2>Resep hari ini</h2><div class="panel">${SLOTS.map(([s,l])=>{const r=rec(today[s]);return r?`<div class="row">${pic(r)}<button class="grow" style="text-align:left" data-open="${r.id}"><span class="meta">${l}</span><h3>${esc(r.name)}</h3></button><button class="x" data-remove="0:${s}" aria-label="Hapus ${esc(r.name)}">×</button></div>`:''}).join('')}</div><button class="big alt" data-act="clearToday">Kosongkan hari ini</button>`:''}
  <h2>Tersimpan</h2>${list.length?`<div class="grid">${list.map(card).join('')}</div>`:'<p class="sub">Buka masakan lalu ketuk hati untuk menyimpannya di sini.</p>'}
  <h2>Pengaturan</h2><button class="big alt" data-act="settings">Anggaran, harga, dan kunci API</button>`}
};
const ICONS={search:['Cari','<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'],plan:['Rencana','<rect x="4" y="5" width="16" height="15" rx="4"/><path d="M4 10h16M8 3v4M16 3v4"/>'],
 shop:['Belanja','<path d="M4 9h16l-2 11H6zM8 9l3-5M16 9l-3-5"/>'],saved:['Tersimpan','<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/>']};
$('#tabs').insertAdjacentHTML('beforeend',Object.entries(ICONS).map(([k,[l,p]])=>`<button data-tab="${k}"><svg viewBox="0 0 24 24">${p}</svg>${l}</button>`).join(''));

function render(animate){const v=$('#view');v.innerHTML=views[S.tab]();
 if(animate){v.classList.remove('in');void v.offsetWidth;v.classList.add('in');scrollTo(0,0)}
 const i=Object.keys(ICONS).indexOf(S.tab);$('#lens').style.transform=`translateX(${i*100}%)`;
 document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===S.tab?'page':'false'))}

let openId,people=2;
function sheet(html){$('#sheet').innerHTML=`<div class="bar"><button class="glass" data-act="close" aria-label="Tutup">×</button></div>`+html;document.body.classList.add('open');$('#sheet').scrollTop=0}
const close=()=>{document.body.classList.remove('open');openId=null};
function detail(id){const r=rec(id);if(!r)return;const keep=openId===id?$('#sheet').scrollTop:0;openId=id;
 const a=amounts(r,people),[him,her]=split(r),on=S.saved.includes(id);
 const group=(title,test)=>{const ks=Object.keys(a).filter(k=>test(ING[k][1]));return ks.length?`<h2>${title}</h2><div class="panel">${ks.map(k=>`<div class="row line"><span>${ING[k][0]}</span><span class="meta">${ING[k][2]==='pc'?Math.round(a[k]*10)/10+' buah':Math.round(a[k])+' g'}</span></div>`).join('')}</div>`:''};
 sheet(`${pic(r,'hero')}<h1>${esc(r.name)}</h1><p class="sub">${esc(r.en)}. ${r.mins} menit, sekitar ${rp(costOf(a))}.</p>
 ${people===2?`<p class="sub">Protein per orang: sekitar ${Math.round(him)} g untuk dia, ${Math.round(her)} g untuk kamu.</p>`:''}
 <div class="line" style="margin-top:14px"><span>Masak untuk ${people} orang</span><span><button class="pill" data-people="-1" aria-label="Kurangi orang">−</button> <button class="pill" data-people="1" aria-label="Tambah orang">+</button></span></div>
 ${group('Beli: protein',g=>g==='Protein')}${group('Beli: sayur',g=>g==='Vegetables')}${group('Bumbu dan stok dapur',g=>g==='Spices'||g==='Pantry')}
 <h2>Cara masak</h2><div class="panel"><ol>${r.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>
 <button class="big" data-act="save">${on?'♥ Tersimpan (ketuk untuk hapus)':'♡ Simpan resep'}</button>
 <button class="big alt" data-act="today">Masak hari ini</button>
 <label class="big alt">Pakai foto sendiri<input type="file" accept="image/*" id="photo" hidden></label>
 ${S.mine.some(x=>x.id===id)?'<button class="big alt" data-act="delete">Hapus masakan ini</button>':''}`);
 $('#sheet').scrollTop=keep}

function pick(i,s){sheet(`<h1 style="padding-top:70px">Pilih masakan</h1><div class="panel" style="margin-top:14px">${pool(s).map(r=>`<button class="row" data-pick="${i}:${s}:${r.id}">${pic(r)}<span class="grow"><h3>${esc(r.name)}</h3><span class="meta">${rp(costOf(amounts(r)))}</span></span></button>`).join('')}</div>`)}

const prompt_=name=>`Give me a halal Indonesian recipe for "${name}" for 2 people. If the dish is normally not halal, use a halal substitute and say so in "english". Write "name", "english", every ingredient "name" and all "steps" in Bahasa Indonesia. Reply with only JSON: {"name":"","english":"short description in Bahasa Indonesia","type":"protein, vegetable or snack","soup":false,"fritter":false,"breakfast":false,"includes_rice":false,"minutes":30,"ingredients":[{"key":"","name":"","aisle":"Protein, Vegetables, Spices or Pantry","unit":"g or pcs","amount":0,"price":0,"protein":0}],"steps":[""]}. "price" is the Bandung market price in rupiah per kg (unit g) or per piece (unit pcs). "protein" is grams per 100 g or per piece. When an ingredient is in this list, use its key and unit; otherwise leave key empty: ${Object.entries(ING).filter(([k])=>!S.extra[k]).map(([k,i])=>k+' ('+i[0]+(i[2]==='pc'?', pcs':', g')+')').join(', ')}.`;

function addRecipe(text){const j=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1));
 const ing={},extra={};
 for(const x of j.ingredients){const q=+x.amount;if(!(q>0))continue;
  let k=x.key;if(!ING[k]||S.extra[k]){const name=String(x.name||x.key||'').trim();if(!name)continue;
   k='x_'+name.toLowerCase().replace(/[^a-z0-9]+/g,'_');
   if(!ING[k])extra[k]=[esc(name),['Protein','Vegetables','Spices','Pantry'].includes(x.aisle)?x.aisle:'Pantry',/^pc/i.test(x.unit)?'pc':'g',Math.max(0,+x.price||0),Math.max(0,+x.protein||0)]}
  ing[k]=(ing[k]||0)+q}
 if(!j.name||!Object.keys(ing).length||!Array.isArray(j.steps))throw new Error('incomplete');
 Object.assign(S.extra,extra);Object.assign(ING,extra);
 const r={id:'my'+Date.now(),name:String(j.name),en:String(j.english||'Tambahan kamu'),type:/^v/i.test(j.type)?'v':/^s/i.test(j.type)?'s':'p',mins:+j.minutes||30,
  tags:[j.soup&&'soup',j.fritter&&'fritter',j.breakfast&&'b',j.includes_rice&&'rice'].filter(Boolean),ing,steps:j.steps.map(String)};
 S.mine.push(r);if(!(save('extra',S.extra)&&save('mine',S.mine)))return;
 S.q='';close();render();people=2;detail(r.id);toast('Resep ditambahkan')}

/* Google Gemini API, called straight from the phone with your own free key */
const MODELS=['gemini-3.8-flash','gemini-3.5-flash-lite'];
async function generate(name){if(S.busy)return;if(!S.key)return keySheet(name);
 S.busy=name;sheet(`<h1 style="padding-top:80px">Menyusun resep ${esc(name)}…</h1><p class="sub">Tunggu beberapa detik ya.</p>`);
 let why='Tidak ada koneksi internet. Coba lagi saat online.';
 for(const m of MODELS){try{
  const res=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':S.key},
   body:JSON.stringify({contents:[{parts:[{text:prompt_(name)}]}],generationConfig:{responseMimeType:'application/json'}})});
  const j=await res.json();
  if(!res.ok){why=res.status===429?'Kuota gratis habis untuk sementara. Coba lagi nanti.':j.error?.message||'Layanan resep menolak permintaan.';continue}
  addRecipe(j.candidates[0].content.parts.map(p=>p.text||'').join(''));S.busy='';return
 }catch(e){if(!(e instanceof TypeError&&/fetch|network|load/i.test(e.message)))why='Balasannya tidak lengkap. Coba lagi.'}}
 S.busy='';sheet(`<h1 style="padding-top:80px">Resep belum jadi</h1><p class="sub">${esc(why)}</p><button class="big" data-make="${esc(name)}">Coba lagi</button><button class="big alt" data-manual="${esc(name)}">Minta lewat aplikasi Claude saja</button><button class="big alt" data-act="settings">Cek kunci API</button>`)}

function keySheet(name){sheet(`<h1 style="padding-top:80px">Aktifkan semua masakan</h1><p class="sub">Resep baru ditulis oleh Gemini dari Google. Perlu kunci API gratis, cukup sekali.</p>
 <div class="panel" style="margin-top:16px"><ol><li>Buka Google AI Studio lalu masuk.</li><li>Ketuk <b>Get API key</b> dan buat kunci.</li><li>Tempel di sini.</li></ol></div>
 <a class="big alt" href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Buka Google AI Studio</a>
 <input class="box" id="key" type="password" autocomplete="off" placeholder="Tempel kunci API" aria-label="API key" style="margin-top:14px">
 <button class="big" data-keysave="${esc(name)}">Simpan kunci dan buat resep</button>
 <p class="meta" style="margin-top:12px">Kunci disimpan di HP ini. Di paket gratis, Google bisa memakai kiriman kamu untuk mengembangkan produknya.</p>
 <button class="big alt" data-manual="${esc(name)}">Pakai aplikasi Claude saja</button>`)}

function addSheet(name){sheet(`<h1 style="padding-top:80px">Tambah ${esc(name)}</h1><p class="sub">1. Salin permintaan dan kirim ke Claude.<br>2. Tempel balasan Claude di bawah.</p>
 <button class="big alt" data-copyreq="${esc(name)}">Salin permintaan</button>
 <textarea class="box" id="json" rows="8" placeholder="Tempel balasan di sini" aria-label="Balasan resep" style="margin-top:14px"></textarea>
 <button class="big" data-act="import">Tambahkan resep</button>`)}
function importDish(){try{addRecipe($('#json').value)}catch(e){toast('Balasan tidak terbaca. Tempel seluruh balasannya.')}}

function settings(){sheet(`<h1 style="padding-top:80px">Pengaturan</h1><h2>Anggaran per hari (Rp)</h2><input class="box" type="number" inputmode="numeric" id="budget" value="${S.budget}" aria-label="Anggaran per hari">
 <h2>Kunci API resep</h2><input class="box" id="keyset" type="password" autocomplete="off" value="${esc(S.key)}" placeholder="Gemini API key" aria-label="API key">
 <h2>Harga</h2><p class="sub">Perkiraan per kg atau per buah. Ubah sesuai harga di pasar kamu.</p><div class="panel" style="margin-top:12px">${Object.entries(ING).map(([k,i])=>`<div class="row line"><span>${i[0]} <span class="meta">/${i[2]==='g'?'kg':'buah'}</span></span><input class="box" style="width:120px;margin:0;flex:none" type="number" inputmode="numeric" data-price="${k}" value="${price(k)}" aria-label="Harga ${i[0]}"></div>`).join('')}</div>`)}

let tm;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>t.classList.remove('on'),2600)}
const copy=(text,msg)=>navigator.clipboard.writeText(text).then(()=>toast(msg),()=>toast('Browser tidak mengizinkan menyalin'));

/* drop the plan once no day has a meal left, so the shopping list empties too */
function tidy(){if(!S.plan.some(d=>Object.keys(d).length))S.plan=[];save('plan',S.plan)}
const acts={clearToday:()=>{S.plan[0]={};tidy();render();toast('Resep hari ini dikosongkan')},
 clearPlan:()=>{if(!confirm('Hapus semua rencana makan?'))return;S.plan=[];S.bought={};save('plan',S.plan);save('bought',{});render();toast('Rencana dihapus')},
 close,settings,import:importDish,
 make:()=>{makePlan(S.days);render(true);toast('Rencana makan sudah jadi')},
 save:()=>{const on=S.saved.includes(openId);S.saved=on?S.saved.filter(x=>x!==openId):[...S.saved,openId];save('saved',S.saved);detail(openId);render();toast(on?'Dihapus':'Disimpan ke kotak resep')},
 today:()=>{const r=rec(openId);if(!S.plan.length)S.plan=[{}];const d=S.plan[0];
  const slot=r.type==='v'?(!d.lv?'lv':'dv'):r.type==='s'?'snack':r.tags.includes('rice')?'b':(!d.l?'l':'d');
  if(slot==='snack'){if(!S.saved.includes(r.id)){S.saved.push(r.id);save('saved',S.saved)}if(!Object.keys(d).length)S.plan=[];close();render();return toast('Camilan disimpan ke kotak resep')}
  d[slot]=r.id;save('plan',S.plan);render();toast('Masuk ke hari 1, '+SLOTS.find(x=>x[0]===slot)[1].toLowerCase())},
 delete:()=>{if(!confirm('Hapus masakan ini?'))return;S.mine=S.mine.filter(r=>r.id!==openId);S.plan.forEach(d=>{for(const s in d)if(d[s]===openId)delete d[s]});save('mine',S.mine);save('plan',S.plan);close();render()},
 copy:()=>copy([...document.querySelectorAll('[data-bought]')].map(i=>i.closest('label').innerText.replace(/\s*\n\s*/g,' - ')).join('\n'),'Daftar belanja tersalin')};

document.addEventListener('click',e=>{if(e.target.id==='scrim')return close();const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.tab){S.tab=d.tab;render(true)}
 else if(d.make)generate(d.make);
 else if(d.manual)addSheet(d.manual);
 else if(d.copyreq)copy(prompt_(d.copyreq),'Tersalin. Sekarang tempel ke Claude.');
 else if(d.keysave){const k=$('#key').value.trim();if(!k)return toast('Tempel kunci API dulu');S.key=k;save('key',k);generate(d.keysave)}
 else if(d.open){people=2;detail(d.open)}
 else if(d.f){S.f=d.f;render()}
 else if(d.days){S.days=+d.days;save('days',S.days);render()}
 else if(d.people){people=Math.min(10,Math.max(1,people+ +d.people));detail(openId)}
 else if(d.remove){const[i,s]=d.remove.split(':');delete S.plan[i][s];tidy();render();toast('Dihapus dari rencana')}
 else if(d.swap)pick(...d.swap.split(':'));
 else if(d.pick){const[i,s,id]=d.pick.split(':');S.plan[i][s]=id;save('plan',S.plan);close();render()}
 else if(d.act)acts[d.act]()});
document.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;$('#res').innerHTML=results()}});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='keyset'){S.key=t.value.trim();save('key',S.key);toast('Kunci disimpan')}
 if(t.id==='sort'){S.sort=t.value;save('sort',S.sort);$('#res').innerHTML=results()}
 if(t.id==='boost'){S.boost=t.checked;save('boost',S.boost);render()}
 if(t.dataset.bought){S.bought[t.dataset.bought]=t.checked;save('bought',S.bought)}
 if(t.id==='budget'&&+t.value>0){S.budget=+t.value;save('budget',S.budget);render()}
 if(t.dataset.price&&+t.value>0){S.prices[t.dataset.price]=+t.value;save('prices',S.prices);render()}
 if(t.id==='photo'&&t.files[0]){const img=new Image(),id=openId;img.onload=()=>{const s=Math.min(1,700/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  S.photos[id]=c.toDataURL('image/jpeg',.78);if(save('photos',S.photos)){detail(id);render();toast('Foto ditambahkan')}URL.revokeObjectURL(img.src)};img.onerror=()=>toast('Foto tidak bisa dibuka');img.src=URL.createObjectURL(t.files[0])}});
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
render(true);
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
