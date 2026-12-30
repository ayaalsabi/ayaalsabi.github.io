const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let L='en';const t=(e,a,l=L)=>l==='ar'?a:e;
const on=b=>`aria-pressed="${!!b}"`;
// Each demo: a state object, a view(state) => HTML, and act(state, action, value)
const demos={};
// Real screenshots, shown before the interactive demo. Tapping one moves to the next
const shots={pickup:[['aman-login','AmanWay sign-in screen','شاشة تسجيل الدخول في AmanWay'],['aman-home','AmanWay teacher dashboard with today’s dismissal','لوحة المعلّم في AmanWay']],
 gawi:[['gawi-login','GAWI sign-in screen in Arabic','شاشة تسجيل الدخول في GAWI'],['gawi-home','GAWI home with wallet and live gym traffic','رئيسية GAWI مع المحفظة وازدحام الصالة']],
 shop:[['kh-home','Khairat Al Dar welcome screen','شاشة الترحيب في خيرات الدار'],['kh-shop','Khairat Al Dar products and categories','منتجات خيرات الدار وأقسامها']]};
function demo(id,s,view,act){if(shots[id])s.shot=0;
  const el=document.createElement('div');el.className='sc';el.id='d-'+id;const draw=()=>{const k=el.contains(document.activeElement)&&document.activeElement.dataset.k,y=el.querySelector('.body')?.scrollTop;
    const p=shots[id]?.[s.shot];el.classList.toggle('shot',!!p);el.innerHTML=p?`<button data-k="next" aria-label="${t(p[1],p[2])}. ${t('Next screen','الشاشة التالية')}"><img src="${p[0]}.webp" width="740" height="1600" alt="" draggable="false"></button>`:view(s);
    $$(`[data-view^="${id}:"]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===id+':'+s.shot));const b=el.querySelector('.body');if(b&&y)b.scrollTop=y;if(k)el.querySelector(`[data-k="${k}"]`)?.focus({preventScroll:true})};
  el.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){const[a,v]=b.dataset.k.split(':');if(a==='next')s.shot=s.shot?-1:1;else act(s,a,v,draw);draw()}});
  demos[id]={s,draw,el}}

// Home screen: each icon opens a project
const apps=[["amman", "Amman Green", "عمّان الخضراء", "<svg viewBox=\"0 0 72 72\" fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M0 0h72v72H0z\" fill=\"#0f7a50\"/><path d=\"M36 56V34M36 40c-16 0-18-12-18-18 14 0 18 8 18 18zM36 34c0-12 6-18 18-18 0 12-6 18-18 18z\" stroke=\"#fff\"/></svg>"], ["pickup", "AmanWay", "AmanWay", "<svg viewBox=\"0 0 72 72\" fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M0 0h72v72H0z\" fill=\"#1b2c6b\"/><path d=\"M18 24q0-6 6-6h24q6 0 6 6v26H18zM18 36h36M26 50v5M46 50v5\" stroke=\"#fff\"/></svg>"], ["gawi", "GAWI", "GAWI", "<svg viewBox=\"0 0 72 72\" fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M0 0h72v72H0z\" fill=\"#ff7300\"/><path d=\"M18 36h36M24 24v24M48 24v24M16 30v12M56 30v12\" stroke=\"#0b0c12\"/></svg>"], ["shop", "Khairat Al Dar", "خيرات الدار", "<svg viewBox=\"0 0 72 72\" fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M0 0h72v72H0z\" fill=\"#5a601d\"/><path d=\"M20 28h32l4 28H16zM28 34v-8a8 8 0 0 1 16 0v8\" stroke=\"#fff\"/></svg>"]];
demo('home',{},()=>{const d=new Date(),f=o=>d.toLocaleString(L==='ar'?'ar-JO-u-nu-latn':'en-GB',{timeZone:'Asia/Amman',...o});
 return`<div class="clock" dir="ltr">${d.toLocaleTimeString('en-GB',{timeZone:'Asia/Amman',hour:'2-digit',minute:'2-digit'})}</div><div class="sub">${t('Amman','عمّان')}${t(', ','، ')}${f({weekday:'long'})}</div><div class="apps">${apps.map(a=>`<button data-k="open:${a[0]}">${a[3]}${t(a[1],a[2])}</button>`).join('')}</div>`},(s,a,v)=>go(v));
const go=id=>{const e=$('#'+id),wide=innerWidth>900;scrollTo({top:e.getBoundingClientRect().top+scrollY+(wide?innerHeight*.08:0)})};

// Amman Green
const garden=s=>{const good=(s.care==='mulch')===(s.sky==='heat'),c=good?'#2f9e58':'#b58a3c',d=good?0:26;
  return`<svg viewBox="0 0 400 210" style="display:block;width:100%;border-radius:14px" aria-hidden="true"><rect width="400" height="210" fill="${s.sky==='heat'?'#ffe3a1':'#a9c3dc'}"/>
  ${s.sky==='heat'?'<circle cx="330" cy="48" r="28" fill="#ff9d2e"/>':'<path d="M270 60a24 24 0 0 1 8-46 34 34 0 0 1 62 8 20 20 0 0 1 4 38z" fill="#fff"/>'+[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${30+i*38} ${72+i%3*16}l-6 18" stroke="#304ff2" stroke-width="4" stroke-linecap="round"/>`).join('')}
  <path d="M0 160h400v50H0z" fill="#7a5236"/>${s.care==='mulch'?'<path d="M0 154h400v14H0z" fill="#d79a55"/>':'<path d="M0 192h400" stroke="#6db7f0" stroke-width="9" stroke-dasharray="22 9"/>'}
  ${!good&&s.sky==='rain'?'<path d="M0 146q50-9 100 0t100 0 100 0 100 0v20H0z" fill="#6db7f0"/>':''}
  ${[80,200,320].map(x=>`<g transform="translate(${x} 158) rotate(${d})" fill="${c}"><path d="M-3 0h6v-66h-6z"/><path d="M0-28q-40-2-42-34 38 0 42 34zM0-42q38-4 40-36-38 2-40 36z"/></g>`).join('')}</svg>`};
const topics=[['Recycling','فرز النفايات'],['Water','كفاءة المياه'],['Green spaces','المساحات الخضراء'],['Clean air','جودة الهواء']];
demo('amman',{v:'topics',care:'mulch',sky:'heat'},s=>`<div class="top"><strong class="h">${s.v==='garden'?t('Your garden','حديقتك'):t('Amman Green','رحلة عمّان الخضراء')}</strong></div>${s.v==='garden'?`<div class="body">${garden(s)}
  <div class="seg" style="padding:0"><button data-k="care:mulch" ${on(s.care==='mulch')}>${t('Add mulch','أضف غطاءً للتربة')}</button><button data-k="care:drain" ${on(s.care==='drain')}>${t('Dig drainage','احفر مصرفاً للماء')}</button></div>
  <div class="seg" style="padding:0"><button data-k="sky:heat" ${on(s.sky==='heat')}>${t('Heat wave','موجة حر')}</button><button data-k="sky:rain" ${on(s.sky==='rain')}>${t('Heavy rain','مطر غزير')}</button></div>
  <p role="status" style="font-weight:600">${s.sky==='heat'?(s.care==='mulch'?t('Mulch keeps the soil damp. The plants hold up.','الغطاء يحفظ رطوبة التربة، والنباتات صامدة.'):t('The soil dries out fast. Try mulch.','التربة تجفّ بسرعة. جرّب غطاء التربة.')):(s.care==='drain'?t('Extra water runs off. The roots can breathe.','الماء الزائد يُصرَّف، والجذور تتنفّس.'):t('Water pools around the roots. Try drainage.','الماء يتجمّع حول الجذور. جرّب المصرف.'))}</p></div>`
 :`<div class="body"><img src="city.webp" alt="" style="width:100%;height:112px;object-fit:cover;border-radius:18px;flex:none"><div class="tiles">${topics.map((n,i)=>`<div><img src="t${i+1}.webp" alt=""><span>${t(...n)}</span></div>`).join('')}</div><div class="li" style="background:#fff3cf"><b>${t('Energy','الطاقة')}</b><svg viewBox="0 0 24 24" width="28" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="#f0a800"/></svg></div></div>`}
 <div class="seg" style="padding-bottom:18px">${[['topics','Topics','المحاور'],['garden','Garden','الحديقة']].map(([k,e,a])=>`<button data-k="v:${k}" ${on(s.v===k)}>${t(e,a)}</button>`).join('')}</div>`,(s,a,v)=>{s[a]=v});

// AmanWay
const RT='M34 214L104 158V84H204V30',busAt=p=>{const q=document.createElementNS('http://www.w3.org/2000/svg','path');q.setAttribute('d',RT);return q.getPointAtLength(q.getTotalLength()*p)};
let timer;
const map=s=>{const p=busAt(s.p);return`<svg viewBox="0 0 280 240" style="width:100%;border-radius:16px;display:block" role="img" aria-label="${t('Map with the bus on its route','خريطة تُظهر الباص على مساره')}"><rect width="280" height="240" fill="#e9eef5"/><path fill="#b3e2cd" d="M0 0h84v62H0zM222 150h58v90h-58z"/><path stroke="#fff" stroke-width="15" fill="none" d="M0 84H280M0 158H280M104 0v240M204 0v240M0 241L104 158"/><path d="${RT}" stroke="#304ff2" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M190 32V14l14-11 14 11v18z" fill="#14151a"/><g id="bus" transform="translate(${p.x} ${p.y})"><rect x="-19" y="-15" width="38" height="30" rx="8" fill="#ffcb44" stroke="#14151a" stroke-width="3"/><path d="M-12-8h24v9h-24z" fill="#fff" stroke="#14151a" stroke-width="2"/><circle cx="-9" cy="8" r="3"/><circle cx="9" cy="8" r="3"/></g></svg>`};
const kids=[['Lina','لينا'],['Omar','عمر'],['Sara','سارة']];
const stat=(s,k)=>k===2?t('Absent','غائب'):k===1?(s.p>=1?t('Arrived','وصل'):t('On the bus','في الباص')):t('Waiting','ينتظر');
demo('pickup',{r:'driver',on:0,off:0,p:0,k:[0,0,0]},s=>{const done=s.p>=1;return`<div class="top"><strong class="h">AmanWay</strong></div><div class="seg">${[['driver','Driver','السائق'],['parent','Parent','الأهل'],['staff','School','المدرسة']].map(([k,e,a])=>`<button data-k="r:${k}" ${on(s.r===k)}>${t(e,a)}</button>`).join('')}</div><div class="body">${
 s.r==='driver'?`${kids.map((n,i)=>`<div class="li"><b>${t(...n)}</b>${s.k[i]||done?`<span>${stat(s,s.k[i])}</span>`:`<span style="display:flex;gap:6px"><button data-k="up:${i}" style="background:#2e9e46;color:#fff">${t('Board','صعد')}</button><button data-k="no:${i}" style="background:#fff">${t('Absent','غائب')}</button></span>`}</div>`).join('')}
 <button class="go" data-k="go">${done?t('Trip finished. Start again','انتهت الرحلة. ابدأ من جديد'):s.on?(s.off?t('Go back online','عُد متصلاً'):t('Go offline','اقطع الاتصال')):t('Start trip','ابدأ الرحلة')}</button><p role="status">${done?t('The bus is at school.','الباص في المدرسة.'):s.on?(s.off?t('Location sharing is paused.','مشاركة الموقع متوقفة.'):t('Sharing location with parents.','الموقع يُشارَك مع الأهل.')):t('Parents can’t see a map yet.','لا تظهر الخريطة للأهل بعد.')}</p>`
 :s.r==='parent'?(s.on&&!done?`${map(s)}<p style="font:24px/1.2 var(--head)" id="eta">${s.off?t('Location paused','الموقع متوقف'):t('On the way to school','في الطريق إلى المدرسة')}</p><p>${s.off?t('The driver is offline.','السائق غير متصل.'):t('Live while the trip is active.','مباشر طوال الرحلة.')}</p>`
  :`<div style="margin:auto;text-align:center;display:grid;gap:14px"><p style="font:28px/1.15 var(--head)">${done?t('Arrived at school','وصل إلى المدرسة'):t('No active trip','لا توجد رحلة الآن')}</p><p>${t('The map only appears during a trip.','الخريطة تظهر خلال الرحلة فقط.')}</p><button class="go" data-k="go">${t('Start a trip','ابدأ رحلة')}</button></div>`)
 :`${kids.map((n,i)=>`<div class="li"><b>${t(...n)}</b><span>${stat(s,s.k[i])}</span></div>`).join('')}<p>${t('Statuses follow what the driver taps.','الحالات تتبع ما يضغطه السائق.')}</p>`}</div>`},
(s,a,v,draw)=>{if(a==='r')s.r=v;if(a==='up')s.k[v]=1;if(a==='no')s.k[v]=2;
 if(a==='go'){if(s.p>=1){s.p=0;s.on=0;s.k=[0,0,0]}if(!s.on){s.on=1;s.off=0}else s.off^=1;
  clearInterval(timer);if(!s.off)timer=setInterval(()=>{s.p=Math.min(1,s.p+.004);const b=$('#bus');if(b){const p=busAt(s.p);b.setAttribute('transform',`translate(${p.x} ${p.y})`)}if(s.p>=1){clearInterval(timer);draw()}},60)}});

// GAWI
const hrs=[[6,35],[9,58],[12,28],[15,22],[18,92],[21,64]],hh=h=>(h%12||12)+(h<12?t(' AM',' ص'):t(' PM',' م'));
const qr=()=>{let o='',n=7;const f=(x,y)=>`<path d="M${x} ${y}h7v7h-7z"/><path d="M${x+1} ${y+1}h5v5h-5z" fill="#fff"/><path d="M${x+2} ${y+2}h3v3h-3z"/>`;for(let y=0;y<21;y++)for(let x=0;x<21;x++){n=(n*1103515245+12345)%2147483648;if((n>>16)&1&&!(y<8&&(x<8||x>12)||y>12&&x<8))o+=`<path d="M${x} ${y}h1v1h-1z"/>`}return`<svg viewBox="-2 -2 25 25" shape-rendering="crispEdges" style="width:168px;background:#fff;border-radius:14px;margin:auto" role="img" aria-label="${t('Sample QR code','رمز QR توضيحي')}">${o+f(0,0)+f(14,0)+f(0,14)}</svg>`};
demo('gawi',{h:4,b:0},s=>{const[h,v]=hrs[s.h];return`<div class="top"><strong class="h" style="font-size:36px;color:#ff7a1a">GAWI</strong></div><div class="body">${s.b?`<strong class="h">${t('You’re booked','تم الحجز')}</strong><p>${t('Strength training, ','تمارين القوة، ')+hh(h)}</p>`+qr()+`<p style="text-align:center">${t('Scan this at the door.','امسح الرمز عند الباب.')}</p><button data-k="b" style="background:#17303f;color:#fff">${t('Cancel booking','ألغِ الحجز')}</button>`
 :`<div role="status"><strong class="h">${v>75?t('Packed','مزدحم جداً'):v>45?t('Getting busy','ازدحام متوسط'):t('Plenty of room','المكان هادئ')}</strong><p>${t(v+'% full at ','ممتلئ بنسبة '+v+'% الساعة ')+hh(h)}</p></div>
 <div dir="ltr" style="display:flex;align-items:end;gap:4px;height:190px">${hrs.map(([k,p],i)=>`<button data-k="h:${i}" ${on(i===s.h)} aria-label="${hh(k)}, ${p}%" style="min-width:0;flex:1;height:100%;padding:0;background:none;color:#fff;display:flex;flex-direction:column;justify-content:end;font-size:13px;gap:4px"><i style="height:${p*1.6}px;border-radius:8px;background:${i===s.h?'#ff7a1a':'#3a5566'}"></i>${k%12||12}</button>`).join('')}</div>
 <div style="background:#17303f;border-radius:16px;padding:14px;display:grid;gap:10px;margin-top:auto"><div><b>${t('Strength training','تمارين القوة')}</b><br>${t('Today, ','اليوم، ')+hh(h)}</div><button data-k="b" style="background:#ff7a1a;color:#14151a">${t('Book this class','احجز الحصة')}</button></div>`}</div>`},(s,a,v)=>{if(a==='h')s.h=+v;else s.b^=1});

// Khairat Al Dar
const jar=(a,b)=>`<path d="M14 20h32v30q0 6-6 6H20q-6 0-6-6z" fill="${a}"/><path d="M12 10h36v10H12z" fill="#fff"/><path d="M20 31h20v13H20z" fill="${b}"/>`;
const goods=[['Mixed ferments','مخلل مشكل',39,'food',jar('#c9b23a','#fff')],['Fermented lemon','ليمون مخلل',39,'food',jar('#e3a62b','#7d8541')],['Olive soap','صابون زيتون',18,'home','<rect x="8" y="22" width="44" height="28" rx="10" fill="#a9b46c"/><path d="M20 36h20"/>'],['Bukhoor','بخور',55,'home','<path d="M18 34h24l-5 20H23z" fill="#8a6a3a"/><path d="M14 34h32"/><path d="M30 28q-7-6 0-11t0-11" fill="none"/>']];
demo('shop',{l:null,f:'all',q:[0,0,0,0],v:'shop'},s=>{const l=s.l||L,T=(e,a)=>t(e,a,l),n=s.q.reduce((a,b)=>a+b,0),sum=s.q.reduce((a,b,i)=>a+b*goods[i][2],0),pr=x=>x+T(' AED',' د.إ');
 const item=(g,i)=>`<div class="li" style="background:#fff"><svg viewBox="0 0 60 60" width="48" height="48" stroke="#3a3f14" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${g[4]}</svg><span style="flex:1"><b>${T(g[0],g[1])}</b><br>${pr(g[2])}</span>${s.q[i]?`<button data-k="sub:${i}" aria-label="${T('Remove one','أنقص واحداً')}">−</button><b>${s.q[i]}</b>`:''}<button data-k="add:${i}" aria-label="${T('Add ','أضف ')+T(g[0],g[1])}" style="background:#d3d8b4">+</button></div>`;
 return`<div dir="${l==='ar'?'rtl':'ltr'}" lang="${l}" style="display:contents"><div class="top"><strong class="h">${T('Khairat Al Dar','خيرات الدار')}</strong><button data-k="lang" lang="${l==='ar'?'en':'ar'}">${l==='ar'?'EN':'عربي'}</button></div>${
 s.v==='done'?`<div class="body"><div style="margin:auto;text-align:center;display:grid;gap:14px" role="status"><strong class="h" style="font-size:36px">${T('Order confirmed','تم تأكيد الطلب')}</strong><p>${T('A demo order. Nothing was charged.','طلب تجريبي، دون أي دفع.')}</p><button class="go" data-k="v:shop">${T('Back to the shop','عودة للمتجر')}</button></div></div>`
 :`<div class="seg">${[['all','All','الكل'],['home','Home','للبيت'],['food','Food','مأكولات']].map(([k,e,a])=>`<button data-k="f:${k}" ${on(s.f===k)}>${T(e,a)}</button>`).join('')}</div><div class="body" style="gap:8px">${goods.map((g,i)=>s.f==='all'||g[3]===s.f?item(g,i):'').join('')}</div><div style="padding:10px 16px 16px;display:grid"><button class="go" data-k="v:done" ${n?'':'disabled'}>${n?T('Check out','ادفع')+' · '+pr(sum):T('Your cart is empty','سلتك فارغة')}</button></div>`}</div>`},
(s,a,v)=>{if(a==='lang')s.l=(s.l||L)==='ar'?'en':'ar';if(a==='f')s.f=v;if(a==='add')s.q[v]++;if(a==='sub')s.q[v]--;if(a==='v'){s.v=v;if(v==='done')s.q=[0,0,0,0]}});

demos.gawi.el.style.cssText='background:#0b1a24;color:#fff';demos.shop.el.style.background='#fafaf4';

$$('[data-view]').forEach(b=>b.onclick=()=>{const[id,n]=b.dataset.view.split(':');demos[id].s.shot=+n;demos[id].draw()});
Object.values(shots).flat().forEach(p=>{new Image().src=p[0]+'.webp'});

// Whole-page language flip
const tr=$$('[data-ar]');tr.forEach(e=>e.dataset.en=e.innerHTML);
const meta={en:[document.title,$('meta[name=description]').content],ar:['آية الصعبي | مهندسة برمجيات','مطوّرة React Native من عمّان، الأردن. تطبيقات iOS وAndroid بالعربية والإنجليزية.']};
// The section being read stays in place, although Arabic and English differ in length
const keepPlace=fn=>{const a=$$('.hero,section,footer').find(e=>e.getBoundingClientRect().bottom>120),y=a.getBoundingClientRect().top;fn();scrollBy({top:a.getBoundingClientRect().top-y,behavior:'instant'})};
function setLang(l){L=l;document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';tr.forEach(e=>e.innerHTML=e.dataset[l]);
 [document.title,$('meta[name=description]').content]=meta[l];
 $$('[data-flip]').forEach(b=>{b.textContent=l==='ar'?'English':'عربي';b.lang=l==='ar'?'en':'ar'});demos.shop.s.l=null;Object.values(demos).forEach(d=>d.draw());try{localStorage.setItem('aya-lang',l)}catch{}}
$$('[data-flip]').forEach(b=>b.onclick=()=>{const l=L==='ar'?'en':'ar';document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches?document.startViewTransition(()=>keepPlace(()=>setLang(l))):keepPlace(()=>setLang(l))});
let saved;try{saved=localStorage.getItem('aya-lang')}catch{}
setLang(saved==='ar'?'ar':'en');

$('#copy').onclick=async e=>{const b=e.currentTarget;let ok=1;try{await navigator.clipboard.writeText('Aya_jbahar@hotmail.com')}catch{ok=0;getSelection().selectAllChildren($('.m'))}
 b.textContent=ok?t('Copied','تم النسخ'):t('Selected, copy it now','محدّد، انسخه الآن');setTimeout(()=>b.innerHTML=b.dataset[L],2200)};

// ---- Phone: on wide screens one shared 3D phone, on small ones a phone per project ----
const order=['home','amman','pickup','gawi','shop'],slots=$$('.slot'),mover=$('.mover'),wide=matchMedia('(min-width:901px)'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const frame=()=>{const p=document.createElement('div');p.className='ph';p.innerHTML='<div class="front"></div>';return p};
const big=frame();for(let z=-12;z<=12;z+=2){const e=document.createElement('div');e.className='edge';e.style.transform=`translateZ(${z}px)`;big.prepend(e)}
big.insertAdjacentHTML('beforeend','<div class="back"></div>');mover.append(big);
const small=slots.map(s=>{const p=frame();s.append(p);return p});
let shown=-1;
const show=i=>{if(i===shown)return;shown=i;order.forEach((k,n)=>demos[k].el.hidden=wide.matches&&n!==i)};
const place=()=>{order.forEach((k,n)=>(wide.matches?big:small[n]).querySelector('.front').append(demos[k].el));small.forEach(p=>p.style.display=wide.matches?'none':'');shown=-1;show(0)};
wide.addEventListener('change',place);place();
setInterval(()=>{if(!demos.home.el.contains(document.activeElement))demos.home.draw()},20000);

// ---- Background light: three colours per section, blended while scrolling ----
const pal=[['#070c3a','#2742e0','#4a68ff'],['#04231a','#0b6546','#14805a'],['#040b20','#13296b','#1d7a3a'],['#2e1003','#ad430a','#c4540f'],['#12150a','#3f4614','#636b22'],['#05070f','#0e1646','#2437b4'],['#070c3a','#2742e0','#4a68ff']].map(p=>p.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)));
const cv=$('#bg'),gl=cv.getContext('webgl',{antialias:false,alpha:false});let U;
if(gl){const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return s},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 r,m;uniform float t;uniform vec3 a,b,c;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=u*vec2(r.x/r.y,1.)*1.15;
  vec2 q=vec2(n(p+t*.10),n(p+vec2(5.2,1.3)-t*.08));vec2 w=p+1.9*q+m*.25;float f=n(w+t*.06)*.65+n(w*2.1-t*.05)*.35;
  float s=smoothstep(.22,.62,f),e=smoothstep(.55,.82,f+.22*q.x);
  vec3 col=mix(a,b,s);col=mix(col,c,e);col+=(h(gl_FragCoord.xy+fract(t))-.5)*.045;gl_FragColor=vec4(col,1.);}`));
 gl.linkProgram(pr);if(gl.getProgramParameter(pr,gl.LINK_STATUS)){gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);U={};for(const k of 'rmtabc')U[k]=gl.getUniformLocation(pr,k)}}
const size=()=>{const k=Math.min(1,1100/innerWidth);cv.width=innerWidth*k;cv.height=innerHeight*k;if(U)gl.viewport(0,0,cv.width,cv.height)};size();addEventListener('resize',size);

// ---- One loop drives the phone and the light from the scroll position ----
// A turn starts when the next heading enters the screen and ends before it reaches the middle
const stops=[$('.hero'),...$$('.proj h2'),$('#experience'),$('#contact')],mix=(a,b,k)=>a+(b-a)*k,ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
let px=0,py=0,mx=0,my=0,cur=null,touching=false;
addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;touching=!!e.target.closest?.('.ph')},{passive:true});
const rest=i=>{const rtl=L==='ar'?-1:1,side=i?(i%2?1:-1)*rtl:0,k=Math.min(1,innerHeight*.84/634);
 return i?{x:side*Math.min(innerWidth*.235,330),y:0,s:k,ry:-side*20,rx:5}:{x:0,y:innerHeight*.085,s:Math.min(1.12,k*1.12),ry:-16,rx:9}};
let last=0;
function tick(now){requestAnimationFrame(tick);if(document.hidden||now-last<15)return;last=now;
 const vh=innerHeight,c=stops.map(e=>e.getBoundingClientRect().top);
 let i=0;while(i<c.length-2&&c[i+2]<vh)i++;const f=(vh-c[i+1])/(vh*.6);
 mx=mix(mx,px,.06);my=mix(my,py,.06);
 if(wide.matches){let e=ease(f),a=Math.min(i,4),b=Math.min(i+1,4);if(i>=4)e=0;const A=rest(a),B=rest(b),flat=touching||big.contains(document.activeElement)?.15:1;
  const g={x:mix(A.x,B.x,e),y:mix(A.y,B.y,e),s:mix(A.s,B.s,e),ry:mix(A.ry,B.ry,e)*(e>0&&e<1?1:flat)+(calm.matches?0:(a+e)*360),rx:mix(A.rx,B.rx,e)*flat};
  if(!cur||calm.matches)cur=g;else for(const k in g)cur[k]=mix(cur[k],g[k],.13);
  const turn=calm.matches?a+(e>.5):Math.round(cur.ry/360);show(Math.max(0,Math.min(4,turn)));
  mover.style.transform=`translate3d(${cur.x}px,${cur.y}px,0) scale(${cur.s}) rotateX(${cur.rx-my*10*flat}deg) rotateY(${cur.ry+mx*14*flat}deg)`}
 const e2=ease(f),P=pal[i],Q=pal[i+1];
 if(U){gl.uniform2f(U.r,cv.width,cv.height);gl.uniform2f(U.m,mx,-my);gl.uniform1f(U.t,calm.matches?8:now/1000+8);'abc'.split('').forEach((k,n)=>gl.uniform3f(U[k],...P[n].map((v,z)=>mix(v,Q[n][z],e2))));gl.drawArrays(gl.TRIANGLES,0,3)}
 else document.body.style.background=`rgb(${P[1].map((v,z)=>mix(v,Q[1][z],e2)*200)})`}
requestAnimationFrame(tick);
