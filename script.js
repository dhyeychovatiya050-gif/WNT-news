// World News Today demo website
// This file controls page content, navigation, forms, and interactive features.

const P=(id,w,h)=>`https://picsum.photos/id/${id}/${w}/${h}`;


// id, section, tag, title, summary, image id
const S=[
[1,'world','World','Mountain valley communities rebuild a year after historic floods','Engineers say new flood defences have cut the risk to nearby towns by more than half, though residents remain wary ahead of the autumn rains.',1015],
[2,'politics','Politics','Coalition talks resume after week-long recess','Negotiators return to the table with budget and energy policy still unresolved.',1043],
[3,'business','Shipping','Port delays ease as shipping backlog clears','Container waiting times have fallen to their lowest level this year.',1050],
[4,'uk','Rural','Rural vet shortage prompts new mobile clinic scheme','A pilot programme will send fully-equipped vans to villages that have gone without a resident vet for over a decade.',1025],
[5,'science','Energy','Grid operator says solar output hit a new peak this week','Sunny conditions and newly connected farms pushed renewable generation past a fifth of total demand.',1074],
[6,'health','Medicine','Trial of new antibiotic shows promise against resistant strains','Early results from a three-country trial suggest the drug could offer an alternative when standard treatments fail.',1062],
[7,'uk','Transport','Rail operator to trial flexible season tickets nationwide','The scheme, tested in three regions since spring, will expand after early passenger numbers beat forecasts.',1084],
[8,'uk','Farming','Dry spring forces early harvest for grain farmers','Growers say yields are down but quality is high, easing some concerns about this year\'s supply.',1069],
[9,'uk','Cities','City council approves plan for waterfront regeneration','The decade-long project will add housing, parkland and a new transit link along the old docks.',1041],
[10,'sport','Athletics','Sprinter breaks national record at regional meet','The 23-year-old shaved a tenth of a second off a mark that had stood for eleven years.',1080],
[11,'sport','Football','Late goal sends underdogs through to the semi-final','A stoppage-time strike completed a comeback few had predicted.',1082],
[12,'sport','Cycling','Home rider takes overall lead on mountain stage','A solo attack on the final climb opened a gap of almost a minute.',1074],
[13,'business','Markets','Markets steady as investors await inflation figures','Major indices were little changed ahead of tomorrow\'s data release.',1049],
[14,'business','Retail','Retailer reports strongest quarter in five years','Online orders and a strong festive range lifted sales across all regions.',1048],
[15,'business','Industry','Carmaker to open new plant, creating two thousand jobs','The factory will build electric models and is due to open within three years.',110],
[16,'business','Economy','Central bank holds interest rates for third straight month','Policymakers cited steady inflation and a cooling jobs market.',1049],
[17,'science','Technology','Startup unveils battery said to charge in ninety seconds','Independent experts say the claim needs testing outside the lab.',1062],
[18,'culture','History','Long-lost letters shed new light on wartime code-breakers','The correspondence was found in an attic during a house clearance.',1043],
[19,'world','Climate','Heatwave breaks regional records for third year running','Meteorologists say the pattern fits long-term warming trends.',1041],
[20,'health','Wellbeing','Study links short walks to improved afternoon focus','Volunteers who walked for ten minutes after lunch scored higher on attention tests.',1015],
[21,'world','Economy','Finance ministers agree new framework on cross-border digital payments','After two days of talks, ministers settled on shared standards for instant international transfers.',1049],
[22,'video','Video','Watch: drone footage shows rebuilt flood defences','Aerial views of the new embankments along Kestwick Valley.',1015],
[23,'video','Video','Watch: inside the mobile vet clinic van','A tour of the equipment that will serve remote villages.',1025]
].map(([id,sec,tag,title,sum,img])=>({id,sec,tag,title,sum,img}));


const byId=id=>S.find(s=>s.id==id);


const SECS=[['','Home'],['world','World'],['uk','UK'],['business','Business'],['politics','Politics'],['sport','Sport'],['science','Science'],['culture','Culture'],['health','Health'],['video','Video'],['gallery','Gallery'],['live','Live']];


const INFO={
 about:['About us','World News Today is a demo news site built for layout practice. Every story here is fictional.'],
 contact:['Contact','Questions or feedback? Email desk@example.com and we will reply within two working days.'],
 careers:['Careers','There are no open roles right now. Check back soon.'],
 advertise:['Advertise','Advertising enquiries: ads@example.com. This is a demo site, so no real ads are sold.'],
 terms:['Terms of use','This demo site is provided as is, for practice only.'],
 privacy:['Privacy policy','This demo stores only your sign-in name, in your own browser. Nothing is sent anywhere.'],
 cookies:['Cookies','This demo sets no tracking cookies.']};


const FOOT=[['News',['world','uk','politics','health']],['More',['business','science','culture','video']],['About',['about','contact','careers','advertise']],['Legal',['terms','privacy','cookies']]];



// theme (light / dark)
const themeGet=()=>{try{return localStorage.getItem('wnt-theme')}catch(e){return null}};


let theme=themeGet()||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');


document.documentElement.dataset.theme=theme;


const themeBtn=()=>`<button class="linkbtn" id="theme" aria-pressed="${theme=='dark'}">${theme=='dark'?'☀ Light mode':'☾ Dark mode'}</button>`;


function toggleTheme(){theme=theme=='dark'?'light':'dark';

document.documentElement.dataset.theme=theme;


 try{localStorage.setItem('wnt-theme',theme)}catch(e){}
 const b=$('#theme');

b.textContent=theme=='dark'?'☀ Light mode':'☾ Dark mode';

b.setAttribute('aria-pressed',theme=='dark')}
// storage that never throws
let mem=null;


const store={get(){try{return localStorage.getItem('wnt-user')}catch(e){return mem}},
 set(v){try{v?localStorage.setItem('wnt-user',v):localStorage.removeItem('wnt-user')}catch(e){mem=v}}};


const $=s=>document.querySelector(s), main=$('#main');


// responsive menu
const mb=$('#menu-btn'),pn=$('#primary-nav');


function closeMenu(){pn.classList.remove('open');

mb.setAttribute('aria-expanded','false');

mb.textContent='☰ Menu'}
mb.onclick=()=>{const o=pn.classList.toggle('open');

mb.setAttribute('aria-expanded',o);

mb.textContent=o?'✕ Close':'☰ Menu'};


pn.onclick=e=>{if(e.target.closest('a'))closeMenu()};


$('#suggest').innerHTML=[...new Set(S.map(s=>s.tag))].map(t=>`<option value="${t}">`).join('');


const img=(id,w,h,alt)=>`<img src="${P(id,w,h)}" alt="${alt}" loading="lazy">`;


const link=s=>`<a href="#/article/${s.id}">${s.title}</a>`;


function toast(t){const e=$('#toast');

e.textContent=t;

e.hidden=false;

clearTimeout(toast.t);

toast.t=setTimeout(()=>e.hidden=true,2500)}

function chrome(route){
  const u=store.get();


  $('#topbar-links').innerHTML=u?`<span>Hi, ${u}</span><button class="linkbtn" id="signout">Sign out</button><a href="#/about">About</a>`
    :`<a href="#/signin">Sign in</a><a href="#/register">Register</a><a href="#/about">About</a>`;


  $('#header-actions').innerHTML=u?'':`<a class="header-btn" href="#/signin">Sign in</a><a class="header-btn outline" href="#/register">Register</a>`;


  $('#nav').innerHTML=SECS.map(([k,l])=>`<li><a href="#/${k}" ${route===k?'class="active" aria-current="page"':''}>${l}</a></li>`).join('');


  $('#topbar-links').insertAdjacentHTML('afterbegin',themeBtn());

$('#theme').onclick=toggleTheme;


  const so=$('#signout');

if(so)so.onclick=()=>{store.set(null);

toast('Signed out');

route_()};


}
$('#footer-cols').innerHTML=FOOT.map(([h,ks])=>`<div><h3>${h}</h3><ul>${ks.map(k=>`<li><a href="#/${k}">${INFO[k]?INFO[k][0]:SECS.find(x=>x[0]==k)[1]}</a></li>`).join('')}</ul></div>`).join('');



const rows=l=>`<ul class="list-rows">${l.map(s=>`<li>${img(s.img,180,120,s.title)}<div>${link(s)}<span class="meta">${s.tag}</span></div></li>`).join('')}</ul>`;


const cards=l=>`<div class="card-grid">${l.map(s=>`<article class="card"><a href="#/article/${s.id}">${img(s.img,500,320,s.title)}</a><h3>${link(s)}</h3><p>${s.sum}</p></article>`).join('')}</div>`;



const views={
home(){const h=byId(1);


 return `<section class="hero-grid">
 <article class="hero-lead"><a href="#/article/1">${img(1015,900,560,'Aerial view of a river winding through a mountain valley')}</a>
  <h1>${link(h)}</h1><p class="standfirst">${h.sum}</p><p class="byline">Reported from Kestwick Valley by our Environment Correspondent</p></article>
 <div class="hero-secondary">${[2,3].map(i=>{const s=byId(i);return `<article class="story-sm"><a href="#/article/${i}">${img(s.img,400,260,s.title)}</a><h2>${link(s)}</h2></article>`}).join('')}</div>
 <aside class="sidebar" aria-label="Most read"><h2 class="sidebar-title">Most read</h2>
  <ol class="most-read">${[16,17,18,19,20].map(i=>`<li>${link(byId(i))}</li>`).join('')}</ol>
  <a class="live-box" href="#/live"><span class="live-dot" aria-hidden="true"></span><div><p class="live-title">Live reporting</p><p class="live-desc">Follow rolling updates from the summit as leaders arrive for the final session.</p></div></a></aside></section>
 ${slider()}
 <section class="section"><div class="section-head"><h2>Top stories</h2></div>${cards([4,5,6,7,8,9].map(byId))}</section>
 <div class="category-cols">
  <section class="section"><div class="section-head accent-sport"><h2><a href="#/sport">Sport</a></h2></div>${rows([10,11,12].map(byId))}</section>
  <section class="section"><div class="section-head accent-business"><h2><a href="#/business">Business</a></h2></div>${rows([13,14,15].map(byId))}</section></div>${gallerySec(4)}`},
section(k){const l=S.filter(s=>s.sec==k);

const n=SECS.find(x=>x[0]==k)[1];


 return `<div class="section-head"><h1>${n}</h1></div>${l.length?cards(l):'<p>No stories yet.</p>'}`},
article(id){const s=byId(id);

if(!s)return notFound();


 const rel=S.filter(x=>x.sec==s.sec&&x.id!=s.id).slice(0,3);


 return `<article class="page"><p class="meta"><a href="#/${s.sec}">${s.tag}</a></p><h1>${s.title}</h1>
 <p class="standfirst">${s.sum}</p>${img(s.img,900,560,s.title).replace('<img','<img class="hero"')}
 <div class="actions"><button class="btn outline" id="share">Copy link</button><button class="btn outline" id="back">Back</button></div>
 <div class="body"><p>${s.sum}</p><p>Officials said further details would be published in the coming days. Local reaction has so far been cautiously positive, with some groups calling for more transparency.</p><p>This story is placeholder text for a demo site. Every name and figure is fictional.</p></div></article>
 ${rel.length?`<section class="section"><div class="section-head"><h2>Related</h2></div>${cards(rel)}</section>`:''}`},
live(){return `<div class="page"><h1><span class="live-dot" style="display:inline-block;margin-right:8px"></span>Live: leaders arrive for the final session</h1>
 <div class="actions"><button class="btn" id="refresh">Refresh updates</button></div><ul class="list-rows" id="updates"></ul></div>`},
search(q){const t=q.toLowerCase();

const r=S.filter(s=>(s.title+' '+s.sum+' '+s.tag).toLowerCase().includes(t));


 return `<div class="section-head"><h1>Search: “${q.replace(/</g,'&lt;')}”</h1></div><p>${r.length} result${r.length==1?'':'s'}</p>${r.length?cards(r):'<p>Try a different word, such as “rail” or “solar”.</p>'}`},
info(k){const[t,b]=INFO[k];

return `<div class="page"><h1>${t}</h1><p>${b}</p></div>`},
signin(){return authForm('Sign in',false)},register(){return authForm('Register',true)}};


// slider
const SL=[1,4,5,9];


const slider=()=>`<section class="section" aria-label="Featured stories"><div class="section-head"><h2>Featured</h2></div><div class="slider" id="slider" role="region" aria-roledescription="carousel" aria-label="Featured stories"><div class="track">${SL.map((i,n)=>{const s=byId(i);return `<figure class="slide" aria-label="${n+1} of ${SL.length}"><a href="#/article/${i}">${img(s.img,1000,420,s.title)}</a><figcaption><a href="#/article/${i}">${s.title}</a></figcaption></figure>`}).join('')}</div><button class="sl-btn prev" aria-label="Previous slide">‹</button><button class="sl-btn next" aria-label="Next slide">›</button><div class="dots">${SL.map((_,n)=>`<button aria-label="Go to slide ${n+1}"></button>`).join('')}</div></div></section>`;


function initSlider(){const el=$('#slider');

if(!el)return;

const tr=el.querySelector('.track'),ds=[...el.querySelectorAll('.dots button')],N=SL.length;

let n=0;


 const go=i=>{n=(i+N)%N;

tr.style.transform=`translateX(-${n*100}%)`;

ds.forEach((d,k)=>d.setAttribute('aria-current',k==n))};


 el.querySelector('.prev').onclick=()=>go(n-1);

el.querySelector('.next').onclick=()=>go(n+1);

ds.forEach((d,k)=>d.onclick=()=>go(k));

go(0);


 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const start=()=>{clearInterval(window.st);

window.st=setInterval(()=>go(n+1),5000)};

start();


  el.onmouseenter=el.onfocusin=()=>clearInterval(window.st);

el.onmouseleave=el.onfocusout=start}}
// gallery + lightbox
const G=[[1015,'Valley river from above'],[1043,'Parliament at dusk'],[1050,'Container port'],[1025,'Mobile clinic dog check'],[1074,'Solar field'],[1062,'Laboratory research'],[1084,'Commuter platform'],[1041,'Waterfront skyline']];


const gallerySec=n=>`<section class="section"><div class="section-head"><h2>Photo gallery</h2></div><div class="gallery">${G.slice(0,n).map(([id,c],i)=>`<button class="g-item" data-i="${i}" aria-label="Enlarge photo: ${c}"><img src="${P(id,400,300)}" alt="${c}" loading="lazy"></button>`).join('')}</div>${n<G.length?'<p><a href="#/gallery">View all photos</a></p>':''}</section>`;


const lb=document.createElement('div');

lb.className='lb';

lb.hidden=true;

lb.setAttribute('role','dialog');

lb.setAttribute('aria-modal','true');

lb.setAttribute('aria-label','Image viewer');


lb.innerHTML='<button class="lb-x" aria-label="Close">×</button><button class="lb-p" aria-label="Previous photo">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-n" aria-label="Next photo">›</button>';

document.body.append(lb);


let li=0,lastFocus;


function lbShow(i){li=(i+G.length)%G.length;

const[id,c]=G[li],im=lb.querySelector('img');

im.src=P(id,1200,800);

im.alt=c;

lb.querySelector('figcaption').textContent=c+' ('+(li+1)+' of '+G.length+')'}
function lbOpen(i){lastFocus=document.activeElement;

lbShow(i);

lb.hidden=false;

lb.querySelector('.lb-x').focus()}
function lbClose(){lb.hidden=true;

lastFocus&&lastFocus.focus()}
lb.onclick=e=>{const t=e.target;

if(t==lb||t.classList.contains('lb-x'))lbClose();

else if(t.classList.contains('lb-p'))lbShow(li-1);

else if(t.classList.contains('lb-n'))lbShow(li+1)};


addEventListener('keydown',e=>{if(e.key=='Escape'){if(!lb.hidden)lbClose();closeMenu()}if(!lb.hidden){if(e.key=='ArrowLeft')lbShow(li-1);if(e.key=='ArrowRight')lbShow(li+1)}});


// form validation
const fld=(n,l,t,ac,hint)=>`<label>${l}${t=='textarea'?`<textarea name="${n}" rows="5"></textarea>`:`<input name="${n}" type="${t}" autocomplete="${ac||'off'}">`}${hint?`<span class="hint">${hint}</span>`:''}<small class="ferr" id="e-${n}" role="alert"></small></label>`;


const RULES={
 name:v=>!v?'Enter your name.':v.length<2?'Name must be at least 2 characters.':!/^[A-Za-z][A-Za-z .'-]*$/.test(v)?'Use letters and spaces only.':'',
 email:v=>!v?'Enter your email address.':!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'Enter a valid email, like name@example.com.':'',
 mobile:v=>{const d=v.replace(/[\s-]/g,'').replace(/^(\+91|0)/,'');return !v?'Enter your mobile number.':!/^[6-9]\d{9}$/.test(d)?'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.':''},
 pw:v=>!v?'Enter a password.':v.length<8?'Use at least 8 characters.':!/[a-z]/.test(v)?'Add a lowercase letter.':!/[A-Z]/.test(v)?'Add an uppercase letter.':!/\d/.test(v)?'Add a number.':'',
 loginpw:v=>v?'':'Enter your password.',
 pw2:(v,d)=>!v?'Confirm your password.':v!==d.get('pw')?'Passwords do not match.':'',
 message:v=>!v?'Enter a message.':v.length<10?'Message must be at least 10 characters.':''};
function setupForm(f,map,ok){
 const chk=n=>{const el=f.elements[n],v=/^pw/.test(n)?el.value:el.value.trim(),m=map[n](v,new FormData(f));
  f.querySelector('#e-'+n).textContent=m;el.setAttribute('aria-invalid',!!m);return m};
 Object.keys(map).forEach(n=>f.elements[n].addEventListener('blur',()=>chk(n)));
 f.onsubmit=e=>{e.preventDefault();const bad=Object.keys(map).filter(n=>chk(n));if(bad.length){f.elements[bad[0]].focus();return}ok(new FormData(f))}}
function authForm(t,reg){return `<div class="page"><h1>${t}</h1><div id="msg" role="status"></div>
 <form class="auth" id="auth" novalidate>
 ${reg?fld('name','Full name','text','name')+fld('mobile','Mobile number','tel','tel','10 digits, e.g. 9876543210'):''}
 ${fld('email','Email','email','email')}
 ${fld('pw','Password','password',reg?'new-password':'current-password',reg?'At least 8 characters with uppercase, lowercase and a number.':'')}
 ${reg?fld('pw2','Confirm password','password','new-password'):''}
 <button class="btn" type="submit">${t}</button></form>
 <p>${reg?'Already registered? <a href="#/signin">Sign in</a>':'New here? <a href="#/register">Register</a>'}</p></div>`}
views.contact=()=>`<div class="page"><h1>Contact</h1><p>Send us a message and we will reply within two working days.</p><div id="msg" role="status"></div>
 <form class="auth" id="auth" novalidate>${fld('name','Your name','text','name')}${fld('email','Email','email','email')}${fld('mobile','Mobile number','tel','tel')}${fld('message','Message','textarea')}
 <button class="btn" type="submit">Send message</button></form></div>`;
function notFound(){return `<div class="page"><h1>Page not found</h1><p>That page does not exist. <a href="#/">Go to the home page</a>.</p></div>`}

const UPD=['Leaders pose for the group photograph.','Host thanks delegates for “constructive talks”.','Draft communiqué circulated to press.','Security cordon extended around the venue.','Final session now due to start at 16:00.'];
let ui=2;
function wire(name,arg){
 if(name=='article'){$('#share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast('Link copied')}catch(e){toast('Copy the link from the address bar')}};
  $('#back').onclick=()=>history.length>1?history.back():location.hash='#/'}
 if(name=='live'){const L=$('#updates');const draw=()=>L.innerHTML=UPD.slice(0,ui).reverse().map((u,i)=>`<li><div><strong>${String(15-ui+UPD.slice(0,ui).length-i).padStart(2,'0')}:${String(10+i*7).padStart(2,'0')}</strong> ${u}</div></li>`).join('');
  draw();$('#refresh').onclick=()=>{if(ui<UPD.length){ui++;draw();toast('1 new update')}else toast('You are up to date')}}
 if(name=='home')initSlider();
 if(name=='home'||name=='gallery')document.querySelectorAll('.g-item').forEach(b=>b.onclick=()=>lbOpen(+b.dataset.i));
 if(name=='signin')setupForm($('#auth'),{email:RULES.email,pw:RULES.loginpw},d=>{store.set(String(d.get('email')).split('@')[0]);toast('Signed in');location.hash='#/'});
 if(name=='register')setupForm($('#auth'),{name:RULES.name,email:RULES.email,mobile:RULES.mobile,pw:RULES.pw,pw2:RULES.pw2},d=>{store.set(String(d.get('name')).trim());toast('Account created');location.hash='#/'});
 if(name=='contact'){const f=$('#auth');setupForm(f,{name:RULES.name,email:RULES.email,mobile:RULES.mobile,message:RULES.message},()=>{f.reset();const m=$('#msg');m.className='msg';m.textContent='Thanks, your message has been sent. We will reply within two working days.'})}
}
function route_(){clearInterval(window.st);
 const parts=(location.hash.replace(/^#\/?/,'')||'').split('/');const k=decodeURIComponent(parts[0]||''),a=decodeURIComponent(parts[1]||'');
 let name,html,title='Home';
 if(k==='')name='home',html=views.home();
 else if(k=='article'){name='article';html=views.article(a);const s=byId(a);if(s)title=s.title}
 else if(k=='search'){name='search';html=views.search(a);title='Search'}
 else if(k=='live'){name='live';html=views.live();title='Live'}
 else if(views[k]&&(k=='signin'||k=='register')){name=k;html=views[k]();title=k=='signin'?'Sign in':'Register'}
 else if(k=='contact'){name='contact';html=views.contact();title='Contact'}
 else if(k=='gallery'){name='gallery';html=gallerySec(G.length);title='Gallery'}
 else if(INFO[k]){name='info';html=views.info(k);title=INFO[k][0]}
 else if(SECS.some(x=>x[0]==k)){name='section';html=views.section(k);title=SECS.find(x=>x[0]==k)[1]}
 else{name='404';html=notFound();title='Not found'}
 main.innerHTML=html;document.title='World News Today | '+title;
 chrome(name=='section'||name=='live'||name=='gallery'||name=='contact'?k:name=='home'?'':(name=='article'&&byId(a)?byId(a).sec:null));
 wire(name,a);window.scrollTo(0,0);
}
$('#search-form').onsubmit=e=>{e.preventDefault();const q=$('#search-input').value.trim();if(q){location.hash='#/search/'+encodeURIComponent(q);$('#search-input').value=''}};
addEventListener('hashchange',route_);route_();
