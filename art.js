// Cute dish pictures drawn from each recipe's ingredients. No downloads needed.
const INK='#4a3b47';
const S_=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const C_=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${INK}" stroke-width="3"/>`;
const SHAPE={
 chicken:S_('M8 14L19 25','#fff')+C_(21,30,5,'#fff')+C_(25,25,5,'#fff')+S_('M-26 -8C-24 -30 10 -30 17 -6C22 14 6 20 -8 15C-22 10 -27 4 -26 -8Z','#e99b45')+S_('M-17 -12Q-10 -21 0 -19','none'),
 egg:S_('M-23 2C-25 -20 2 -28 18 -14C31 -1 22 22 2 22C-14 23 -22 16 -23 2Z','#fff')+C_(0,-2,11,'#ffc53d'),
 beef:S_('M-22 -12Q0 -24 22 -12L20 13Q0 22 -21 14Z','#9b5642')+S_('M-12 -6L10 -9M-9 7L9 5','none'),
 tempe:S_('M-22 -14L20 -18L24 12L-18 18Z','#e8b566')+[[-9,-5],[6,-7],[12,6],[-4,8]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="4" ry="3" fill="#f8e3ae"/>`).join(''),
 tofu:S_('M-19 -14L12 -20L23 -8L-7 -2Z','#fff6d8')+S_('M-19 -14L-7 -2L-7 20L-19 8Z','#f1d592')+S_('M-7 -2L23 -8L23 13L-7 20Z','#ffe9ac'),
 fish:S_('M18 0L34 -14L32 14Z','#7fb7cf')+S_('M-30 0C-16 -22 12 -20 22 0C12 20 -16 22 -30 0Z','#9fd0e2')+C_(-17,-4,2,INK)+S_('M-6 -9Q2 0 -6 9','none'),
 shrimp:S_('M16 12C-4 26 -28 8 -18 -12C-8 -30 22 -24 22 -6C12 -14 0 -12 -3 -3C-6 7 6 10 16 12Z','#ff8f73')+S_('M16 12L28 6L26 22Z','#ff6f55'),
 peanut:S_('M-14 -8C-4 -20 8 -6 2 0C14 -4 22 14 8 18C-4 22 -8 10 -4 6C-14 10 -22 0 -14 -8Z','#e4b77b'),
 leaf:S_('M-22 16C-26 -8 -6 -24 24 -20C22 8 2 24 -22 16Z','#6fbf6a')+S_('M-20 14L12 -10','none'),
 carrot:C_(0,0,15,'#ff9442')+C_(0,0,5,'#ffc27a'),
 corn:S_('M-26 0Q-18 -17 8 -14Q28 -8 28 0Q28 8 8 14Q-18 17 -26 0Z','#ffd447')+S_('M-16 -10L-16 10M-4 -13L-4 13M9 -13L9 13M-23 0L25 0','none'),
 cabbage:C_(0,0,20,'#cfeaa0')+S_('M-14 8Q-14 -12 6 -14M-4 12Q-2 -2 14 -4','none'),
 broccoli:S_('M-5 2L-7 22L8 22L5 2Z','#b9dd8a')+C_(-12,-3,11,'#4fa65b')+C_(12,-3,11,'#4fa65b')+C_(0,-12,13,'#5cb567'),
 bean:S_('M-26 8Q0 -18 26 -12Q4 -4 -22 14Z','#7cc45c'),
 eggplant:S_('M-22 12C-30 -2 -4 -6 10 -18C26 -20 28 0 14 8C2 18 -14 22 -22 12Z','#9a6bc4')+S_('M10 -18L22 -26L24 -14L16 -10Z','#6fbf6a'),
 potato:C_(0,0,18,'#f3cf72')+C_(-6,-5,2,'#c99b45')+C_(7,4,2,'#c99b45'),
 tomato:C_(0,2,16,'#ff6b5e')+S_('M-7 -12L0 -8L7 -12L3 -4L-3 -4Z','#6fbf6a'),
 chili:S_('M-22 14Q4 16 18 -10L24 -4Q14 26 -22 14Z','#f0453a')+S_('M19 -9L24 -20','none'),
 rice:S_('M-40 14C-38 -34 38 -34 40 14Q0 26 -40 14Z','#fffdf4')+S_('M-16 -6l5 -2M6 -14l5 2M14 4l5 -2M-6 8l5 2','none'),
 fritter:S_('M-24 -2Q-26 -18 -10 -17Q-2 -28 10 -18Q27 -18 23 -2Q30 14 12 15Q2 27 -10 17Q-29 17 -24 -2Z','#f2a93b')+[[-9,-5],[7,-8],[3,6],[-6,8],[14,3]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#ffe26a"/>`).join('')
};
const MAP={ayam:'chicken',telur:'egg',sapi:'beef',tempe:'tempe',tahu:'tofu',kembung:'fish',lele:'fish',tongkol:'fish',udang:'shrimp',kacang:'peanut',oncom:'tempe',
 jagung:'corn',kangkung:'leaf',bayam:'leaf',wortel:'carrot',kol:'cabbage',buncis:'bean',kacangpj:'bean',tauge:'bean',timun:'leaf',kemangi:'leaf',terong:'eggplant',labu:'cabbage',kentang:'potato',tomat:'tomato',daunb:'bean',brokoli:'broccoli',sawi:'leaf',cabai:'chili',rawit:'chili',beras:'rice'};
function art(r){
 let items=[...new Set(Object.keys(r.ing).map(k=>MAP[k]||({Protein:'beef',Vegetables:'leaf'})[ING[k]?.[1]]).filter(Boolean))];
 const first={bakwan:['fritter','corn'],perkedel:['fritter','potato'],mendoan:['fritter','tempe'],nasgor:['rice','egg','chicken']}[r.id];
 if(first)items=first;else if(r.tags.includes('fritter'))items=['fritter',...items];
 if(!items.length)items=['leaf','chili'];
 const soup=r.tags.includes('soup')||['sotoayam','asem','lodeh','sop','bening','opor','semur','rendang'].includes(r.id)||/\b(soto|sop|sup|sayur|rawon|bakso|kuah|gulai)\b/i.test(r.name);
 const broth=/rawon/i.test(r.name)?'#5c463f':/rendang|semur/i.test(r.name+r.id)?'#a8603c':r.ing.santan?'#fbe6b0':r.ing.kunyit?'#ffd267':'#d9efd9';
 const spots=[[100,82,1.35],[62,92,1],[139,91,1],[82,58,.85],[124,57,.85]];
 const food=(items.length<3?[...items,...items]:items).slice(0,5).map((n,i)=>[i,`<g transform="translate(${spots[i][0]} ${spots[i][1]}) rotate(${[-6,-18,16,10,-12][i]}) scale(${spots[i][2]})">${SHAPE[n]}</g>`]).sort((a,b)=>(b[0]>2)-(a[0]>2)||b[0]-a[0]).map(x=>x[1]).join('');
 const bg={p:'#ffe1dc',v:'#dcf2df',s:'#fff0bf'}[r.type];
 const face=y=>`<g fill="${INK}"><circle cx="80" cy="${y}" r="4.5"/><circle cx="120" cy="${y}" r="4.5"/></g><path d="M92 ${y+3}q8 9 16 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><g fill="#ff9bb0" opacity=".75"><ellipse cx="66" cy="${y+8}" rx="8" ry="5"/><ellipse cx="134" cy="${y+8}" rx="8" ry="5"/></g>`;
 const vessel=soup
  ?S_('M24 104Q100 70 176 104Q100 132 24 104Z',broth)+food+S_('M24 104Q100 132 176 104Q168 172 100 174Q32 172 24 104Z','#fff')+face(143)
  :S_('M16 112Q100 72 184 112Q170 168 100 170Q30 168 16 112Z','#fff')+`<ellipse cx="100" cy="112" rx="66" ry="17" fill="#eef1fb"/>`+food+face(142);
 return `<svg class="art" viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="${bg}"/><circle cx="100" cy="108" r="82" fill="#fff" opacity=".5"/><path d="M26 44v14M19 51h14M170 30v10M165 35h10" stroke="#fff" stroke-width="4" stroke-linecap="round"/>${vessel}</svg>`}
