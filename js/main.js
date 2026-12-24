(function(){var t,l;try{t=localStorage.getItem('theme');l=localStorage.getItem('lang')}catch(e){}
var d=document.documentElement;d.dataset.theme=t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
d.lang=l==='ar'?'ar':'en';d.dir=l==='ar'?'rtl':'ltr'})();

var $=function(i){return document.getElementById(i)};
// Header: Social media (dropdown), Posters (dropdown), Thumbnails, Contact
var NAV=[
{k:'social',href:'social.html',pages:['social','educational','sports','cars','others'],items:[['educational.html','n_educational'],['sports.html','n_sports'],['cars.html','n_cars'],['others.html','n_others']]},
{k:'posters',href:'posters.html',pages:['posters'],items:[['posters.html#football','t_football'],['posters.html#car','t_car'],['posters.html#other','t_other']]},
{k:'thumbnails',href:'thumbnails.html',pages:['thumbnails']},
{k:'contact',href:'contact.html',pages:['contact']}];
var T={en:{
brand:"Zeyad - Graphic Designer",n_home:"Home",n_social:"Social Media",n_educational:"Educational",n_sports:"Sports",n_cars:"Cars",n_thumbnails:"Thumbnails",n_posters:"Posters",n_others:"Other Fields",n_contact:"Contact Us",
dark:"Dark mode",light:"Light mode",
h_hero:"Social media design that gets noticed.",
p_hero:"I turn ideas into creative visual designs that reflect your brand identity and give it a distinctive presence.",
i_design:"I design",b_view:"View my work",b_contact:"Contact me",
h_feat:"Featured designs",p_feat:"A mix of my best work across every category.",
h_work:"My Latest work",p_work:"Pick a category to see the projects.",
c_edu:"Designs for schools, courses, and learning brands.",c_sports:"Match days, players, and campaigns for clubs and gyms.",c_thumbs:"Clear, bold video thumbnails built to get clicks.",c_posters:"Football, car, and creative posters.",
h_about:"About me",p_about:"I'm Zeyad, a graphic designer specializing in social media. I work with brands and creators to turn ideas into clean, consistent visuals that fit each platform.",
h_what:"What I design",l1:"Social media designs",l2:"Stories and carousels",l3:"Thumbnails",l4:"Posters",l5:"Logos and branding",
i_social:"Pick a field to see the social media designs.",
i_educational:"Social media designs for schools, courses, academies, and learning brands.",
i_sports:"Match days, player highlights, and campaign designs for clubs, gyms, and sports brands.",
i_thumbnails:"Video thumbnails designed to be clear, bold, and clickable at any size.",
i_posters:"Posters for football, cars, and creative ideas.",
i_cars:"Social media designs for car brands, showrooms, and automotive services.",i_others:"Social media designs for other fields.",
t_educational:"Educational",t_sports:"Sports",t_cars:"Cars",t_thumbnails:"Thumbnails",t_others:"Other Fields",t_football:"Football",t_car:"Cars",t_other:"Other",more:"Load more",show_more:"Show more",show_less:"Show less",none:"Images are coming soon.",
p_contact:"Tell me about your project and I'll reply as soon as I can.",f_name:"Your name",f_msg:"Your message",f_send:"Send on WhatsApp",h_find:"Follow and reach me",
wa_cta:"Contact us on WhatsApp",rights:"\u00a9 {y} Zeyad. All rights reserved.",foot_tag:"Social media graphic design"},
ar:{
brand:"زياد - مصمم جرافيك",n_home:"الرئيسية",n_social:"سوشيال ميديا",n_educational:"المجال التعليمي",n_sports:"المجال الرياضي",n_cars:"مجال السيارات",n_thumbnails:"صور مصغرة",n_posters:"بوسترات",n_others:"مجالات أخرى",n_contact:"تواصل معنا",
dark:"الوضع الداكن",light:"الوضع الفاتح",
h_hero:"تصاميم سوشيال ميديا تلفت الأنظار.",
p_hero:"أحوّل الأفكار إلى تصميمات بصرية إبداعية تعكس هوية علامتك التجارية وتمنحها حضورًا مميزًا.",
i_design:"أصمّم",b_view:"شاهد أعمالي",b_contact:"تواصل معي",
h_feat:"أبرز تصاميمي",p_feat:"مجموعة من أفضل أعمالي في كل المجالات.",
h_work:"أخرأعمالي",p_work:"اختر قسمًا لتشاهد المشاريع.",
c_edu:"تصاميم للمدارس والكورسات وعلامات التعليم.",c_sports:"تصاميم ماتش داي واللاعبين وحملات للأندية والجيمات.",c_thumbs:"صور مصغرة للفيديوهات واضحة وجريئة تجذب الضغطات.",c_posters:"بوسترات كرة قدم وسيارات وأفكار إبداعية.",
h_about:"نبذة عني",p_about:"أنا زياد، مصمم جرافيك متخصص في السوشيال ميديا. أعمل مع العلامات التجارية وصنّاع المحتوى لأحوّل أفكارهم إلى تصاميم نظيفة ومتناسقة تناسب كل منصة.",
h_what:"ماذا أصمّم",l1:"تصميمات سوشيال ميديا",l2:"ستوريز وكاروسيل",l3:"صور مصغرة",l4:"بوسترات",l5:"لوجوهات وهوية بصرية",
i_social:"اختر المجال لتشاهد تصاميم السوشيال ميديا.",
i_educational:"تصاميم سوشيال ميديا للمدارس والكورسات والأكاديميات وعلامات التعليم.",
i_sports:"تصاميم ماتش داي وأبرز اللاعبين وحملات للأندية والجيمات والعلامات الرياضية.",
i_thumbnails:"صور مصغرة للفيديوهات واضحة وجريئة وتجذب الضغط بأي مقاس.",
i_posters:"بوسترات لكرة القدم والسيارات وأفكار إبداعية.",
i_cars:"تصاميم سوشيال ميديا لعلامات السيارات والمعارض والخدمات المرتبطة بها.",i_others:"تصاميم سوشيال ميديا لمجالات أخرى.",
t_educational:"المجال التعليمي",t_sports:"المجال الرياضي",t_cars:"مجال السيارات",t_thumbnails:"صور مصغرة",t_others:"مجالات أخرى",t_football:"كرة القدم",t_car:"السيارات",t_other:"أخرى",more:"عرض المزيد",show_more:"شوف أكتر",show_less:"إخفاء",none:"الصور قريبًا.",
p_contact:"أخبرني عن مشروعك وسأرد عليك في أقرب وقت.",f_name:"اسمك",f_msg:"رسالتك",f_send:"إرسال عبر واتساب",h_find:"تابعني وتواصل معي",
wa_cta:"للتواصل معنا",rights:"\u00a9 {y} زياد. جميع الحقوق محفوظة.",foot_tag:"تصميم جرافيك للسوشيال ميديا"}};
Object.assign(T.en,{lg_h:"Brands I've worked with",lg_p:"A few of the clients who trusted me with their designs.",hw_h:"How it works",hw_p:"A simple process from the first message to the final files.",hw1_t:"Tell me your idea",hw1_p:"Send the details, your logo and any references.",hw2_t:"First draft",hw2_p:"I design the first version for you to review.",hw3_t:"Edits",hw3_p:"We adjust it together until it's exactly what you need.",hw4_t:"Delivery",hw4_p:"You get the final files, ready to publish.",fq_h:"Quick answers",fq1_q:"How long does a design take?",fq1_a:"Usually from one to three days, depending on the type and the number of designs. I confirm the time with you before we start.",fq2_q:"Can I ask for edits?",fq2_a:"Yes. We keep adjusting the design until it matches your idea.",fq3_q:"What do you need from me to start?",fq3_a:"Your idea, the text, your logo and any references you like. Send them through the booking form or on WhatsApp.",cp:"Link copied",sh:"Share",ab_h:"Experience that speaks",ab_p:"I'm Zeyad, a social media graphic designer. In {yrs} years I worked with around {cl} clients and made over {ds} designs across many different fields.",ab_yrs:"Years of experience",ab_cl:"Clients",ab_ds:"Designs",ab_cta:"Book a design",bk_h:"Book your design",bk_p:"Tell me about your idea, the field and what you need. I'll reply on WhatsApp and we start.",bk_msg:"Design details",bk_s1:"Fast replies",bk_s2:"Clear process",bk_s3:"Ready to publish",avail:"Available for new projects",st_designs:"Designs",st_clients:"Clients",st_cats:"Categories",top:"Back to top",f_contact:"WhatsApp number or email",f_who:"Who are you?",who1:"Teacher / platform",who2:"Designer",who3:"Company / brand",who4:"Other",f_service:"Service needed"});
Object.assign(T.ar,{lg_h:"براندات اشتغلت معاها",lg_p:"شوية من العملاء اللي وثقوا فيا وسلّموني تصميماتهم.",hw_h:"الشغل بيمشي ازاي",hw_p:"خطوات بسيطة من أول رسالة لحد الملفات النهائية.",hw1_t:"قولي فكرتك",hw1_p:"ابعتلي التفاصيل واللوجو وأي مراجع عندك.",hw2_t:"أول مسودة",hw2_p:"بصمم لك النسخة الأولى وتشوفها.",hw3_t:"التعديلات",hw3_p:"بنظبطها سوا لحد ما تطلع زي ما انت عايز.",hw4_t:"التسليم",hw4_p:"بتستلم الملفات النهائية جاهزة للنشر.",fq_h:"أسئلة سريعة",fq1_q:"التصميم بياخد وقت قد إيه؟",fq1_a:"غالبًا من يوم لـ3 أيام حسب نوع التصميم وعدده، وبأكدلك المدة قبل ما نبدأ.",fq2_q:"ينفع أطلب تعديلات؟",fq2_a:"أكيد. بنعدّل على التصميم لحد ما يطابق فكرتك.",fq3_q:"محتاج مني إيه عشان نبدأ؟",fq3_a:"فكرتك والنصوص واللوجو وأي مراجع عجباك، وابعتهم من فورم الحجز أو على واتساب.",cp:"تم نسخ اللينك",sh:"مشاركة",ab_h:"خبرة بتتكلم",ab_p:"أنا زياد، مصمم جرافيك متخصص في السوشيال ميديا. في {yrs} سنين اشتغلت مع حوالي {cl} عميل وعملت أكتر من {ds} تصميم في مجالات مختلفة.",ab_yrs:"سنين خبرة",ab_cl:"عميل",ab_ds:"تصميم",ab_cta:"احجز تصميم",bk_h:"احجز تصميمك",bk_p:"قولي على فكرتك والمجال واللي محتاجه، وهرد عليك على واتساب ونبدأ.",bk_msg:"تفاصيل التصميم",bk_s1:"رد سريع",bk_s2:"خطوات واضحة",bk_s3:"جاهز للنشر",avail:"متاح لمشاريع جديدة",st_designs:"تصميم",st_clients:"عميل",st_cats:"قسم",top:"للأعلى",f_contact:"رقم الواتساب أو الإيميل",f_who:"أنت مين؟",who1:"مدرس / منصة",who2:"مصمم",who3:"شركة / براند",who4:"أخرى",f_service:"الخدمة المطلوبة"});
Object.assign(T.en,{fr_h:"Fresh from every field",fr_p:"The newest design of each field, updated automatically when you upload."});
Object.assign(T.ar,{fr_h:"جديد من كل مجال",fr_p:"أحدث تصميم من كل مجال، وبيتحدّث لوحده كل ما ترفع تصميم جديد."});
var ROT={en:["Social media designs","Posters","Thumbnails"],ar:["تصميمات سوشيال ميديا","بوسترات","صور مصغرة"]};
var WAT={en:"Hello Zeyad, I'd like to talk about a design project.",ar:"مرحبًا زياد، أودّ التحدث معك بخصوص مشروع تصميم."};
// ABOUT: the numbers shown in the About section on the home page (edit them here; the texts use them too)
var ABOUT={years:3,clients:55,designs:600};
var NUM="201151873788",FB="https://www.facebook.com/zeyadmohamed17",IG="https://www.instagram.com/zeyaddesigner01/";
var SV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
var IC={
fb:SV+'<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
ig:SV+'<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>',
wa:SV+'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path transform="translate(7 7) scale(.42)" stroke-width="4.5" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'};
var lang=document.documentElement.lang==='ar'?'ar':'en',page;
// No build step: the site looks for images named (1).jpg, (2).jpg, (3).jpg ... in each folder.
// Highest number = newest = shown first. Extensions tried: jpg png jpeg webp (any case).
// CLIENTS: the 5 sections inside Sports / Cars / Other Fields. f = folder name inside images/<field>/ ; en / ar = name shown under the circle.
// Put the client logo in the folder as logo.png (or jpg / webp) and the designs as (1).jpg, (2).jpg ... (highest number = newest).
var CLIENTS={
 sports:[
  {f:'Abdelrahman Supplements',en:'Abdelrahman Supplements',ar:'عبد الرحمن سابلمنت'},
  {f:'Eagle Supplements',en:'Eagle Supplements',ar:'إيجيل سابلمنت'},
  {f:'El Captin Supplements',en:'El Captin Supplements',ar:'الكابتن سابلمنت'},
  

 ],
 cars:[
  {f:'Hummer Auto Protection',en:'Hummer Auto Protection',ar:'هامر بروتيكشن'},
  
 ],
 others:[
   {f:'Zaxel Aluminum',en:'Zaxel Aluminum',ar:'زاكسيل الومنيوم'},
  
 ]
};
function CF(k){return CLIENTS[k]?CLIENTS[k].map(function(c){return k+'/'+c.f}):0}
// ===== settings =====
var THUMBS=true;      // true = grids/strips load a smaller copy (about half size); the full original opens when you click. false = always originals
var THUMB_W=600;      // width (px) of that smaller copy
var GH_REPO='';       // only if the site uses a custom domain, e.g. 'zeyaddesigner/portfolio'. On github.io it is detected automatically.
// settings come from js/config.js (edit that file, not this one)
var SITE=window.SITE||{};
if(SITE.clients)CLIENTS=SITE.clients;
if(SITE.about)ABOUT=SITE.about;
if(SITE.whatsapp)NUM=SITE.whatsapp;
if(SITE.facebook)FB=SITE.facebook;
if(SITE.instagram)IG=SITE.instagram;
if(typeof SITE.thumbs==='boolean')THUMBS=SITE.thumbs;
if(SITE.repo)GH_REPO=SITE.repo;
function track(n){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:n,title:n,event:true})}catch(e){}}
// ====================
var DX=['jpg','png','jpeg','webp'],DU=['JPG','PNG','JPEG','WEBP'],DC={},EX='';
var FILE=location.protocol==='file:',LOCAL=FILE||/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname);
// does a file exist? HEAD request = tiny, it does not download the image (file:// falls back to an Image probe)
var HB=FILE||!window.fetch;
function has(u,im){
  if(im||HB)return new Promise(function(r){var i=new Image();i.onload=function(){r(1)};i.onerror=function(){r(0)};i.src=u});
  return fetch(u,{method:'HEAD'}).then(function(r){return r.ok},function(){return false})}
function many(f,n,xs,im){return Promise.all(xs.map(function(x){return has(src(f,'('+n+').'+x),im).then(function(ok){return ok?x:0})})).then(function(r){var x=r.filter(Boolean)[0];return x?(EX=x,{n:n,name:'('+n+').'+x}):null})}
function probe(f,n,xs,im){var e=EX&&xs.indexOf(EX)>-1?EX:0;
  if(!e)return many(f,n,xs,im);
  return many(f,n,[e],im).then(function(h){return h||many(f,n,xs.filter(function(x){return x!==e}),im)})}
// scan(folder): looks for (1).jpg, (2).jpg ... ; stops after a whole batch of misses
function scan(f){return new Promise(function(res){
  var out=[],n=0,B=4,xs=DX.concat(DU),again=1,fb=0;
  function done(){out.sort(function(a,b){return b.n-a.n});res(out.map(function(x){return x.name}))}
  (function round(){var jobs=[];for(var k=0;k<B;k++)jobs.push(probe(f,n+k,xs,fb));
    Promise.all(jobs).then(function(r){r=r.filter(Boolean);
      if(r.length){if(fb)HB=true;out=out.concat(r);n+=B;B=Math.min(B*2,8);return round()}
      if(!out.length&&!again){again=1;xs=DX.concat(DU);B=2;return round()}
      // nothing found with the light HEAD check: try once with normal image loading (some hosts reject HEAD)
      if(!out.length&&!fb&&!HB){fb=1;n=1;B=4;xs=DX.concat(DU,['gif','avif','jfif']);return round()}
      done()})})()})}
// find(folder) -> Promise of file names, newest (highest number) first. On the live site the list is kept 10 minutes
function scanFind(f){return DS[f]||(DS[f]=new Promise(function(res){
  var k='imgs:'+f,c=null;
  if(!LOCAL)try{c=JSON.parse(localStorage.getItem(k)||'null')}catch(e){}
  if(c&&c.t>Date.now()-6e5&&c.l&&c.l.length)return res(c.l);
  scan(f).then(function(L){if(!LOCAL&&L.length)try{localStorage.setItem(k,JSON.stringify({t:Date.now(),l:L}))}catch(e){}res(L)})}))}
// ---- listing of the repo through ONE GitHub API call: any file name works (spaces, upper/lower case, any extension)
var DS={},RM={},TP=null,IMG=/\.(jpe?g|png|webp|gif|avif|jfif)$/i,LOGO=/^\s*logo\s*\.[a-z0-9]+$/i;
function norm(p){return p.split('/').map(function(x){return x.trim()}).join('/').toLowerCase()}
function ghInfo(){
  var h=location.hostname,m=h.match(/\.github\.io$/);
  if(GH_REPO)return{repo:GH_REPO,sub:''};
  if(!m||!document.currentScript&&!window.__mainsrc)return null;
  var u=new URL('../',window.__mainsrc||document.currentScript.src),sg=u.pathname.split('/').filter(Boolean);
  if(!sg.length)return{repo:h.split('.')[0]+'/'+h,sub:''};
  return{repo:h.split('.')[0]+'/'+sg[0],sub:sg.slice(1).join('/')+(sg.length>1?'/':'')}}
window.__mainsrc=document.currentScript&&document.currentScript.src;
var VM={};
function useIdx(idx){VM=idx.v||{};return idx}
// dirOf: the real folder name inside the repo for a folder written in CLIENTS (exact match first, then ignoring case/spaces)
function dirOf(idx,f){var d=idx.e[f]?f:(idx.e[f.trim()]?f.trim():(idx.n[norm(f)]||[])[0]);if(d===undefined)return null;RM[f]=d;return d}
function loadTree(){return TP||(TP=new Promise(function(res){
  var g=LOCAL?null:ghInfo();if(!g||!window.fetch)return res(null);
  var k='tree4',c=null;try{c=JSON.parse(localStorage.getItem(k)||'null')}catch(e){}
  if(c&&c.r===g.repo&&c.t>Date.now()-3e5&&c.i)return res(useIdx(c.i));
  fetch('https://api.github.com/repos/'+g.repo+'/git/trees/HEAD?recursive=1').then(function(r){return r.ok?r.json():Promise.reject()}).then(function(j){
    var pre=g.sub+'images/',ex={},nn={},vv={},idx={e:ex,n:nn,v:vv};
    j.tree.forEach(function(e){if(e.type!=='blob'||e.path.indexOf(pre)!==0)return;var p=e.path.slice(pre.length),i=p.lastIndexOf('/');if(i<0)return;
      var d=p.slice(0,i),n=p.slice(i+1);(ex[d]=ex[d]||[]).push(n);vv[d+'/'+n]=String(e.sha||'').slice(0,8)});
    Object.keys(ex).forEach(function(d){var q=norm(d);(nn[q]=nn[q]||[]).push(d)});
    try{localStorage.setItem(k,JSON.stringify({t:Date.now(),r:g.repo,i:idx}))}catch(e){}
    res(useIdx(idx))}).catch(function(){res(c&&c.i&&c.r===g.repo?useIdx(c.i):null)})}))}
function numOf(n){var m=n.match(/\d+/);return m?+m[0]:-1}
function sortImgs(L){
  // same design uploaded twice (e.g. (7).jpg and (7).png, or 7.jpg) is shown once
  var rank={jpg:0,jpeg:1,webp:2,png:3},seen={},out=[];
  L.filter(function(n){return IMG.test(n)&&!LOGO.test(n)}).sort(function(a,b){
    var ea=(a.split('.').pop()||'').toLowerCase(),eb=(b.split('.').pop()||'').toLowerCase();
    return (rank[ea]===undefined?9:rank[ea])-(rank[eb]===undefined?9:rank[eb])||(a<b?-1:1)}).forEach(function(n){
    var k=n.replace(/\.[^.]+$/,'').replace(/[\s()]/g,'').toLowerCase();if(seen[k])return;seen[k]=1;out.push(n)});
  return out.sort(function(a,b){return numOf(b)-numOf(a)||(a<b?-1:1)})}
// find(folder) -> Promise of file names, newest (highest number) first
function find(f){return DC[f]||(DC[f]=loadTree().then(function(idx){
  if(!idx)return scanFind(f);
  var d=dirOf(idx,f),L=d===null?[]:sortImgs(idx.e[d]);if(/[?&]debug/.test(location.search))console.log('[images]',f,'->',d,L);return L}))}
// recent(folders) -> Promise of "folder/name" paths: newest first (folders with sub-folders are mixed one by one)
function recent(fs){return Promise.all(fs.map(function(f){return find(f).then(function(L){return L.map(function(x){return f+'/'+x})})})).then(function(all){
  var out=[],i=0,more=true;while(more){more=false;all.forEach(function(L){if(L[i]){out.push(L[i]);more=true}});i++}return out})}
// loadLogo(img, folder): tries logo.png, jpg, webp, jpeg, svg inside the client folder
function loadLogo(im,fo,ok,fail){
  im.onload=function(){if(ok)ok()};
  loadTree().then(function(idx){
    if(idx){var d=dirOf(idx,fo),ln=d!==null&&idx.e[d].filter(function(n){return LOGO.test(n)})[0];
      if(ln){im.onerror=function(){if(fail)fail()};im.src=src(fo,ln)}else if(fail)fail();return}
    // no listing available (local test): guess logo.png / jpg / webp ...
    var L=[],E=['png','jpg','webp','jpeg','svg'],k=0;
    E.forEach(function(x){L.push('logo.'+x)});E.forEach(function(x){L.push('Logo.'+x)});
    E.forEach(function(x){L.push('logo.'+x.toUpperCase())});E.forEach(function(x){L.push('Logo.'+x.toUpperCase())});
    im.onerror=function(){k++;if(k<L.length)im.src=src(fo,L[k]);else if(fail)fail()};
    im.src=src(fo,L[0])})}
function srcP(p){var i=p.lastIndexOf('/');return src(p.slice(0,i),p.slice(i+1))}
function th(u){if(!THUMBS||LOCAL)return u;return'https://wsrv.nl/?url='+encodeURIComponent(new URL(u,location.href).href)+'&w='+THUMB_W+'&we=1&output=webp&q=78'}
function setThumb(im,u){im.addEventListener('load',function(){im.classList.add('ld')});var bad=im.onerror,t=th(u);im.dataset.full=u;if(t===u){im.src=u;return}var tried=0;im.onerror=function(){if(!tried){tried=1;im.src=u}else if(bad)bad.call(im)};im.src=t}
function src(f,n){f=RM[f]||f;var v=VM[f+'/'+n];return'images/'+f.split('/').map(encodeURIComponent).join('/')+'/'+encodeURIComponent(n)+(v?'?v='+v:'')}
function nm(n){return n.replace(/\.[^.]+$/,'')}
function waLink(){return 'https://wa.me/'+NUM+'?text='+encodeURIComponent(WAT[lang])}
function socials(){return '<a class="soc fb" href="'+FB+'" target="_blank" rel="noopener" aria-label="Facebook">'+IC.fb+'</a><a class="soc ig" href="'+IG+'" target="_blank" rel="noopener" aria-label="Instagram">'+IC.ig+'</a><a class="soc wa" data-wa href="#" target="_blank" rel="noopener" aria-label="WhatsApp">'+IC.wa+'</a>'}
function split(el){var w=el.textContent.trim().split(/\s+/);el.innerHTML=w.map(function(x,i){return '<span class="w" style="--i:'+i+'"><span>'+x+'</span></span>'}).join(' ')}

document.addEventListener('DOMContentLoaded',function(){
  page=document.body.dataset.page;
  // header + footer
  $('site-header').innerHTML='<div class="wrap bar"><a href="index.html"><img src="images/logo.png" alt="Zeyad"></a><nav aria-label="Main">'+NAV.map(function(n,i){
    var cur=n.pages.indexOf(page)>-1?' aria-current="page"':'',st=' style="--i:'+i+'"';
    if(!n.items)return '<a href="'+n.href+'"'+st+' class="nav-top" data-i18n="n_'+n.k+'"'+cur+'></a>';
    var top=n.href?'<a class="nav-top" href="'+n.href+'" aria-haspopup="true" data-i18n="n_'+n.k+'"'+cur+'></a>':'<button class="nav-top" type="button" aria-haspopup="true" aria-expanded="false" data-i18n="n_'+n.k+'"'+cur+'></button>';
    return '<div class="nav-i has-dd"'+st+'>'+top+'<div class="menu">'+n.items.map(function(m){return '<a href="'+m[0]+'" data-i18n="'+m[1]+'"'+(m[0]===page+'.html'?' aria-current="page"':'')+'></a>'}).join('')+'</div></div>'}).join('')+'</nav><div class="ctl"><button class="toggle" id="lang-btn" type="button"></button><button class="toggle" id="theme-btn" type="button"></button></div></div>';
  // dropdowns: hover opens them on desktop (CSS); on touch screens a tap opens/closes them
  var dds=document.querySelectorAll('.nav-i');
  function closeDD(except){dds.forEach(function(d){if(d!==except){d.classList.remove('open');var b=d.querySelector('.nav-top');if(b.tagName==='BUTTON')b.setAttribute('aria-expanded','false')}})}
  dds.forEach(function(d){var t=d.querySelector('.nav-top');t.addEventListener('click',function(e){
    if(matchMedia('(hover:hover)').matches){if(t.tagName==='BUTTON')e.preventDefault();return}
    e.preventDefault();var o=!d.classList.contains('open');closeDD(d);d.classList.toggle('open',o);if(t.tagName==='BUTTON')t.setAttribute('aria-expanded',o)})});
  document.addEventListener('click',function(e){if(!e.target.closest('.nav-i'))closeDD()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeDD()});
  $('site-footer').innerHTML='<div class="wrap cta"><a class="wa-btn" data-wa href="#" target="_blank" rel="noopener">'+IC.wa+'<span data-i18n="wa_cta"></span></a></div><div class="wrap"><span data-i18n="rights"></span><span class="socs">'+socials()+'</span><span data-i18n="foot_tag"></span></div>';
  $('theme-btn').onclick=function(){var r=document.documentElement,n=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}labels()};
  $('lang-btn').onclick=function(){lang=lang==='en'?'ar':'en';try{localStorage.setItem('lang',lang)}catch(e){}applyLang()};

  // contact page
  var cc=$('contact-cards');
  if(cc){cc.innerHTML='<a class="card-l" href="'+FB+'" target="_blank" rel="noopener"><span class="soc fb">'+IC.fb+'</span>Facebook<small>zeyadmohamed17</small></a><a class="card-l" href="'+IG+'" target="_blank" rel="noopener"><span class="soc ig">'+IC.ig+'</span>Instagram<small>@zeyaddesigner01</small></a><a class="card-l" data-wa href="#" target="_blank" rel="noopener"><span class="soc wa">'+IC.wa+'</span>WhatsApp<small dir="ltr">01151873788</small></a>';
    }


  // forms (contact page + home booking section): name, contact, who, service, message -> WhatsApp
  function setupForm(cf){
    var ml=cf.elements.msg.closest('label');
    function fld(h){var l=document.createElement('label');l.innerHTML=h;cf.insertBefore(l,ml)}
    fld('<span data-i18n="f_contact"></span><input name="ct">');
    fld('<span data-i18n="f_who"></span><select name="who"><option data-i18n="who1"></option><option data-i18n="who2"></option><option data-i18n="who3"></option><option data-i18n="who4"></option></select>');
    fld('<span data-i18n="f_service"></span><select name="sv">'+['n_educational','n_sports','n_cars','n_others','n_posters','n_thumbnails'].map(function(k){return '<option data-i18n="'+k+'"></option>'}).join('')+'</select>');
    cf.onsubmit=function(e){e.preventDefault();var d=T[lang],f=cf.elements,pick=function(n){var o=f[n].options[f[n].selectedIndex];return o?o.textContent:''};
      var t=[(lang==='ar'?'الاسم: ':'Name: ')+f.nm.value];
      if(f.ct.value.trim())t.push(d.f_contact+': '+f.ct.value.trim());
      t.push(d.f_who+': '+pick('who'));t.push(d.f_service+': '+pick('sv'));t.push('');t.push(f.msg.value);
      track('booking-sent');window.open('https://wa.me/'+NUM+'?text='+encodeURIComponent(t.join('\n')),'_blank')}}
  ['cf','bk'].forEach(function(id){var f=$(id);if(f)setupForm(f)});

  // two featured strips: every image in the folder, newest first. Identical copies make the loop seamless
  var S=window.STRIPS;
  if(S)document.querySelectorAll('.marquee').forEach(function(mq,n){
    var s=S[n];mq.hidden=true;if(!s)return;
    find(s.folder).then(function(L){if(!L.length)return;mq.hidden=false;
    var tr=document.createElement('div'),cp=2*Math.max(1,Math.ceil(innerWidth/(L.length*150)));tr.className='track'+(s.dir==='right'?' rev':'');tr.style.animationDuration=(n?70:55)+'s';
    for(var c=0;c<cp;c++)L.forEach(function(f){
      var d=document.createElement('div'),im=new Image();d.className='m-item';if(c)d.setAttribute('aria-hidden','true');
      im.alt=c?'':nm(f);im.onerror=function(){d.remove();if(!tr.children.length)mq.hidden=true};
      setThumb(im,src(s.folder,f));d.appendChild(im);tr.appendChild(d)});
    mq.appendChild(tr)})});

  // lightbox + gallery (supports 100+ images, loaded 24 at a time)
  function lbInit(){
    var lb=$('lb'),lbI=lb.querySelector('img'),ci=0,gr=null,sx0=0;
    var cn=lb.querySelector('.lb-c');if(!cn){cn=document.createElement('span');cn.className='lb-c';lb.appendChild(cn)}
    function show(i){var t=gr.querySelectorAll('.tile img');if(!t.length)return;ci=(i+t.length)%t.length;lbI.classList.remove('z');lbI.style.animation='none';void lbI.offsetWidth;lbI.style.animation='';lbI.src=t[ci].dataset.full||t[ci].src;cn.textContent=(ci+1)+' / '+t.length}
    lb.querySelectorAll('.lb-b').forEach(function(b){b.onclick=function(){var d=+b.dataset.d;d?show(ci+d):lb.close()}});
    var sb=document.createElement('button');sb.type='button';sb.className='lb-b lb-s';sb.setAttribute('aria-label','Share');
    sb.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';lb.appendChild(sb);
    function toast(t){var e=document.createElement('span');e.className='lb-t';e.textContent=t;lb.appendChild(e);setTimeout(function(){e.remove()},1700)}
    sb.onclick=function(e){e.stopPropagation();var u=new URL(lbI.src,location.href).href;
      if(navigator.share){navigator.share({url:u,title:document.title}).catch(function(){})}
      else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){toast(T[lang].cp)})}};
    var zb=null;
    lbI.onclick=function(e){var z=lbI.classList.contains('z');if(z){lbI.classList.remove('z');return}
      zb=lbI.getBoundingClientRect();lbI.style.transformOrigin=((e.clientX-zb.left)/zb.width*100)+'% '+((e.clientY-zb.top)/zb.height*100)+'%';lbI.classList.add('z')};
    lbI.onmousemove=function(e){if(!zb||!lbI.classList.contains('z'))return;lbI.style.transformOrigin=Math.max(0,Math.min(100,(e.clientX-zb.left)/zb.width*100))+'% '+Math.max(0,Math.min(100,(e.clientY-zb.top)/zb.height*100))+'%'};
    lb.onclick=function(e){if(e.target===lb)lb.close()};
    lb.onkeydown=function(e){if(e.key==='ArrowRight')show(ci+1);if(e.key==='ArrowLeft')show(ci-1)};
    lb.ontouchstart=function(e){sx0=e.changedTouches[0].clientX};lb.ontouchend=function(e){var d=e.changedTouches[0].clientX-sx0;if(Math.abs(d)>50&&!lbI.classList.contains('z'))show(ci+(d<0?1:-1))};
    return function(grid,b){gr=grid;show(Array.prototype.indexOf.call(grid.querySelectorAll('.tile'),b));lb.showModal()}}
  // last row: stretch it to the full width (like the rows above) unless it would have to grow too much
  var st=document.createElement('style');st.textContent='.grid.fit::after{display:none}';document.head.appendChild(st);
  var FG=[];
  function fitGrid(g){
    if(g._f)return;g._f=requestAnimationFrame(function(){g._f=0;
      g.classList.remove('fit');
      var t=g.querySelectorAll('.tile'),w=g.clientWidth,i,top=0,used=0,n=0;
      if(t.length<2||!w)return;
      for(i=0;i<t.length;i++)top=Math.max(top,t[i].offsetTop);
      for(i=0;i<t.length;i++)if(t[i].offsetTop===top){used+=t[i].offsetWidth;n++}
      used+=18*(n-1);
      if(n>1&&used<w-4&&w/used<=1.6)g.classList.add('fit')})}
  addEventListener('resize',function(){FG.forEach(fitGrid)});
  function mkGal(grid,more,none,openLb){
    FG.push(grid);
    var B=24,folder,list,shown,gen=0,okAll;
    function batch(){
      var g=gen,end=Math.min(shown+B,list.length),bt={n:end-shown,done:0,ok:0};more.hidden=true;
      function fin(){if(g!==gen)return;bt.done++;if(bt.done<bt.n)return;okAll+=bt.ok;
        if(!okAll)none.hidden=false;more.hidden=!(shown<list.length)}
      for(var i=shown;i<end;i++)(function(i){
        var f=list[i],b=document.createElement('button'),im=new Image();b.className='tile';b.type='button';b.style.setProperty('--r','.75');b.style.setProperty('--i',i%B);
        im.loading='lazy';im.decoding='async';im.alt=nm(f);
        im.onload=function(){b.style.setProperty('--r',(im.naturalWidth/im.naturalHeight).toFixed(4));bt.ok++;fin();fitGrid(grid)};
        im.onerror=function(){b.remove();fin();fitGrid(grid)};
        b.onclick=function(){openLb(grid,b)};
        setThumb(im,src(folder,f));b.appendChild(im);grid.appendChild(b)})(i);
      shown=end;fitGrid(grid)}
    more.onclick=batch;
    return function(fo){gen++;var g=gen;folder=fo;list=[];shown=0;okAll=0;grid.innerHTML='';none.hidden=true;more.hidden=true;
      find(fo).then(function(L){if(g!==gen)return;list=L;if(!list.length){none.hidden=false;return}batch()})}}
  var G=window.GALLERY;
  if(G){
    var grid=$('grid'),tabs=$('tabs'),cur,load=mkGal(grid,$('more'),$('none'),lbInit());
    function open(t){cur=t;tabs.querySelectorAll('.tab').forEach(function(b){b.setAttribute('aria-selected',b.dataset.k===t.key)});load(t.folder)}
    tabs.hidden=G.tabs.length<2;
    G.tabs.forEach(function(t){var b=document.createElement('button');b.className='tab';b.type='button';b.setAttribute('role','tab');b.dataset.k=t.key;b.dataset.i18n='t_'+t.key;b.onclick=function(){open(t);if(G.tabs.length>1)history.replaceState(null,'','#'+t.key)};tabs.appendChild(b)});
    function byHash(){var h=location.hash.slice(1);return G.tabs.filter(function(t){return t.key===h})[0]}
    open(byHash()||G.tabs[0]);
    addEventListener('hashchange',function(){var t=byHash();if(t&&t!==cur){open(t);applyLang()}});
  }

  // Sports / Cars / Other Fields: one horizontal section per client (circle logo + newest designs fading out + Show more)
  var CE=$('clients');
  if(CE&&CLIENTS[page]){
    var openLb=lbInit();
    CLIENTS[page].forEach(function(c,i){
      var fo=page+'/'+c.f,d=document.createElement('article');d.className='cl';d.setAttribute('data-reveal','');d.style.setProperty('--i',i%2);
      d.innerHTML='<div class="cl-id"><span class="cl-logo" data-l="'+c.en.charAt(0)+'"><img alt="" decoding="async"></span><b class="cl-name" data-en="'+c.en+'" data-ar="'+c.ar+'"></b></div><div class="cl-row"></div><button class="btn cl-more" type="button" aria-expanded="false" data-i18n="show_more"></button><div class="cl-full" hidden><div class="grid"></div><p class="none" hidden data-i18n="none"></p><div class="more-wrap"><button class="btn" type="button" hidden data-i18n="more"></button></div></div>';
      var lg=d.querySelector('.cl-logo'),li=lg.firstChild,LX=['png','jpg','webp','jpeg','svg'],k=0,row=d.querySelector('.cl-row'),btn=d.querySelector('.cl-more'),full=d.querySelector('.cl-full'),op=0,gl;
      loadLogo(li,fo,null,function(){li.remove();lg.classList.add('ph')});
      d.setAttribute('data-f',c.f);
      function toggle(){op=!op;d.classList.toggle('open',!!op);full.hidden=!op;btn.setAttribute('aria-expanded',!!op);btn.dataset.i18n=op?'show_less':'show_more';btn.textContent=T[lang][btn.dataset.i18n];
        if(op&&!gl){gl=mkGal(full.querySelector('.grid'),full.querySelector('.more-wrap .btn'),full.querySelector('.none'),openLb);gl(fo)}
        if(!op)d.scrollIntoView({block:'nearest',behavior:'smooth'})}
      btn.onclick=toggle;
      find(fo).then(function(L){
        if(!L.length){btn.hidden=true;row.innerHTML='<p class="none" data-i18n="none"></p>';applyLang();return}
        L.slice(0,6).forEach(function(f,j){
          var t=document.createElement('button'),im=new Image();t.className='cl-t';t.type='button';t.style.setProperty('--r','.75');t.style.setProperty('--i',j);
          im.alt=nm(f);im.decoding='async';
          im.onload=function(){t.style.setProperty('--r',(im.naturalWidth/im.naturalHeight).toFixed(4));t.classList.add('on')};
          im.onerror=function(){t.remove()};
          t.onclick=function(){if(!op)toggle()};
          setThumb(im,src(fo,f));t.appendChild(im);row.appendChild(t)})});
      CE.appendChild(d)});
    var hx='';try{hx=decodeURIComponent(location.hash.slice(1))}catch(e){}
    var he=hx&&[].filter.call(CE.children,function(x){return x.getAttribute('data-f')===hx})[0];
    if(he)setTimeout(function(){he.scrollIntoView({behavior:'smooth',block:'start'})},300)}

  // social media page: 4 boxes (one per field), cover = newest image of that field
  var SO=window.SOCIAL,sg=$('social-grid');
  if(SO&&sg)SO.forEach(function(c,i){
    var a=document.createElement('a');
    a.className='sg-box';a.href=c.href;a.setAttribute('data-reveal','');a.style.setProperty('--i',i);
    a.innerHTML='<span class="sg-img"></span><span class="sg-t"><b data-i18n="n_'+c.key+'"></b><small>0</small></span>';
    recent(c.folders||CF(c.key)||[c.key]).then(function(L){a.querySelector('small').textContent=L.length;
      if(L.length){var im=new Image();im.alt='';im.onload=function(){a.firstChild.appendChild(im)};setThumb(im,srcP(L[0]))}});
    sg.appendChild(a)});

  // home: "My work" - the 4 newest images of every category + a "Show more" button
  var PV=window.PREVIEW,pv=$('previews');
  if(PV&&pv){
    PV.forEach(function(c,i){
      var a=document.createElement('article');
      a.setAttribute('data-reveal','');a.style.setProperty('--i',i%2);
      a.innerHTML='<div class="pv-head"><h3 data-i18n="n_'+c.key+'"></h3><a class="btn" href="'+c.href+'" data-i18n="show_more"></a></div><div class="pv-row"></div><p class="none" data-i18n="none" hidden></p>';
      var row=a.querySelector('.pv-row'),none=a.querySelector('.none');
      pv.appendChild(a);
      if(CLIENTS[c.key]){
        // sports / cars / other fields: client logos in circles (a client shows up once its logo file exists)
        row.className='pv-logos';var pend=CLIENTS[c.key].length,okn=0;
        function fin2(){if(!--pend&&!okn)none.hidden=false}
        CLIENTS[c.key].forEach(function(cl,j){
          var t=document.createElement('a'),lg=document.createElement('span'),im=new Image(),nb=document.createElement('b');
          t.className='pv-c';t.href=c.href+'#'+encodeURIComponent(cl.f);t.hidden=true;t.style.setProperty('--i',j);
          lg.className='cl-logo';nb.className='cl-name';nb.setAttribute('data-en',cl.en);nb.setAttribute('data-ar',cl.ar);
          im.alt='';im.decoding='async';lg.appendChild(im);t.appendChild(lg);t.appendChild(nb);row.appendChild(t);
          loadLogo(im,c.key+'/'+cl.f,function(){okn++;t.hidden=false;fin2()},function(){t.remove();fin2()})});
        return}
      recent(c.folders||CF(c.key)||[c.key]).then(function(L){
        L=L.slice(0,4);var left=L.length;if(!left)none.hidden=false;
        L.forEach(function(f){
          var t=document.createElement('a'),im=new Image();t.className='pv-t';t.href=c.href;t.style.setProperty('--r','.75');im.alt=nm(f.split('/').pop());
          im.onload=function(){t.style.setProperty('--r',(im.naturalWidth/im.naturalHeight).toFixed(4))};
          im.onerror=function(){t.remove();if(!--left)none.hidden=false};
          setThumb(im,srcP(f));t.appendChild(im);row.appendChild(t)})})})}

  // rotating word on home
  var rot=$('rot'),ri=0;
  if(rot)setInterval(function(){ri=(ri+1)%ROT[lang].length;rot.textContent=ROT[lang][ri];rot.style.animation='none';void rot.offsetWidth;rot.style.animation=''},2200);

  function labels(){var d=T[lang],dk=document.documentElement.dataset.theme==='dark';
    $('theme-btn').textContent=dk?d.light:d.dark;$('lang-btn').textContent=lang==='en'?'العربية':'English';$('lang-btn').setAttribute('aria-label',lang==='en'?'العربية':'English')}
  // ===== touches: progress bar, back to top, header shadow, cursor glow =====
  var pb=document.createElement('div');pb.className='progress';document.body.appendChild(pb);
  var tp=document.createElement('button');tp.type='button';tp.className='to-top';tp.innerHTML='&#8593;';document.body.appendChild(tp);
  tp.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
  var cf2=null,bkIn=false;
  if(page!=='contact'){cf2=document.createElement('a');cf2.className='cta-fix';cf2.href=(page==='home'?'':'index.html')+'#book';cf2.setAttribute('data-i18n','ab_cta');document.body.appendChild(cf2)}
  var hd=$('site-header'),stk=0;
  function onScroll(){stk=0;var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;pb.style.transform='scaleX('+(h>0?Math.min(1,y/h):0).toFixed(4)+')';hd.classList.toggle('scrolled',y>10);hd.classList.toggle('past',!hero||y>hero.offsetHeight-110);tp.classList.toggle('show',y>700);if(cf2)cf2.classList.toggle('show',y>420&&!bkIn)}
  addEventListener('scroll',function(){if(!stk)stk=requestAnimationFrame(onScroll)},{passive:true});onScroll();
  var bkEl=$('book');if(bkEl&&cf2)new IntersectionObserver(function(es){bkIn=es[0].isIntersecting;onScroll()}).observe(bkEl);
  if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    var gl=document.createElement('div');gl.className='glow';document.body.appendChild(gl);var gx=0,gy=0,gk=0;
    addEventListener('pointermove',function(e){gx=e.clientX;gy=e.clientY;gl.classList.add('on');if(!gk)gk=requestAnimationFrame(function(){gk=0;gl.style.transform='translate3d('+gx+'px,'+gy+'px,0)'})},{passive:true});
    document.documentElement.addEventListener('mouseleave',function(){gl.classList.remove('on')})}

  var tkw,hero=document.querySelector('.hero');
  // floating WhatsApp icon (one side) - the back-to-top button is on the other side
  var wf=document.createElement('a');wf.className='wa-float';wf.href='#';wf.target='_blank';wf.rel='noopener';wf.setAttribute('data-wa','');wf.setAttribute('aria-label','WhatsApp');wf.innerHTML=IC.wa;document.body.appendChild(wf);
  // numbers count up when they come into view
  var cnt=document.querySelectorAll('.stat b[data-a]');
  if(cnt.length){
    var cio=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;cio.unobserve(en.target);
      var b=en.target,to=+ABOUT[b.dataset.a]||0,sf=b.dataset.suf||'',t0=performance.now(),fm=function(v){return Math.round(v).toLocaleString('en')+sf};
      if(matchMedia('(prefers-reduced-motion:reduce)').matches){b.textContent=fm(to);return}
      (function step(t){var p=Math.min(1,(t-t0)/1300);b.textContent=fm(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)})(t0)})},{threshold:.5});
    cnt.forEach(function(b){cio.observe(b)})}
  // about photo: images/about.jpg (or png / webp / jpeg) - replace it with your photo, same name
  var ai=$('about-img');
  if(ai){var AX=['about.jpg','about.png','about.webp','about.jpeg','about.JPG','about.PNG'],ak=0;ai.onerror=function(){ak++;if(ak<AX.length)ai.src='images/'+AX[ak];else ai.parentNode.classList.add('empty')};ai.src='images/'+AX[0]}
  // soft parallax on the home hero (mouse only)
  if(hero&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    var pk=0;hero.addEventListener('pointermove',function(e){if(pk)return;var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      pk=requestAnimationFrame(function(){pk=0;hero.style.setProperty('--px',x.toFixed(3));hero.style.setProperty('--py',y.toFixed(3))})},{passive:true});
    hero.addEventListener('pointerleave',function(){hero.style.setProperty('--px',0);hero.style.setProperty('--py',0)})}

  // clients wall: logos of every client that has a logo file
  var LG=$('logos');
  if(LG){
    var lgt=LG.querySelector('.lg-track'),lgItems=[],lgPend=0;
    var lgFin=function(){if(--lgPend>0)return;
      if(!lgItems.length)return;
      LG.hidden=false;
      var per=lgItems.length*112,reps=Math.max(1,Math.ceil(innerWidth/per));
      lgItems.forEach(function(it){lgt.appendChild(it)});
      if(per<innerWidth*.9){LG.classList.add('static');return}
      for(var r=1;r<reps*2;r++)lgItems.forEach(function(it){var c=it.cloneNode(true);c.setAttribute('aria-hidden','true');lgt.appendChild(c)})};
    Object.keys(CLIENTS).forEach(function(k){CLIENTS[k].forEach(function(c){
      lgPend++;var it=document.createElement('span'),im=new Image();it.className='lg-i';it.title=c[lang]||c.en;im.alt=c.en;im.decoding='async';it.appendChild(im);
      loadLogo(im,k+'/'+c.f,function(){lgItems.push(it);lgFin()},function(){lgFin()})})});
    if(!lgPend)LG.hidden=true}
  // service worker (installable app + faster repeat visits). Not on your own computer, so testing stays simple
  if('serviceWorker' in navigator&&location.protocol==='https:'&&!LOCAL)navigator.serviceWorker.register('sw.js').catch(function(){});
  // visitor statistics (free, no cookies): GoatCounter. Set goatcounter in js/config.js
  if(SITE.goatcounter&&!LOCAL){var gs=document.createElement('script');gs.async=true;gs.dataset.goatcounter='https://'+SITE.goatcounter+'.goatcounter.com/count';gs.src='https://gc.zgo.at/count.js';document.head.appendChild(gs)}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-wa]');if(a)track('whatsapp-click')});

  // ===== home: status pill, words ticker, live numbers =====
  tkw=null;
  if(page==='home'&&hero){
    var pill=document.createElement('div');pill.className='pill';pill.innerHTML='<i></i><span data-i18n="avail"></span>';
    var h1=hero.querySelector('h1');h1.parentNode.insertBefore(pill,h1);
    tkw=document.createElement('div');tkw.className='ticker';tkw.setAttribute('aria-hidden','true');tkw.innerHTML='<div class="tk-track"></div>';
    hero.insertAdjacentElement('afterend',tkw);
  }
  if(page==='home'&&hero){
    var FLD=[['educational',['educational'],'educational.html','n_educational'],['sports',CF('sports')||[],'sports.html','n_sports'],['cars',CF('cars')||[],'cars.html','n_cars'],['others',CF('others')||[],'others.html','n_others'],['posters',['posters/football','posters/car','posters/other'],'posters.html','n_posters'],['thumbnails',['thumbnails'],'thumbnails.html','n_thumbnails']];
    // the newest design of a field = the highest number found in any of its folders
    var newestOf=function(fs){return Promise.all(fs.map(function(f){return find(f).then(function(L){return L.length?{f:f,n:L[0]}:null})})).then(function(r){r=r.filter(Boolean);if(!r.length)return null;r.sort(function(a,b){return numOf(b.n)-numOf(a.n)});return r[0]})};
    // hero: floating cards (no logo here - the logo lives in the header and in the glowing section below)
    var hs=document.createElement('div');hs.className='hs';hs.hidden=true;hero.querySelector('.wrap').appendChild(hs);
    // glowing logo + orbiting designs, placed before the Experience section
    var fr=document.createElement('section');fr.className='fresh';fr.id='fresh';fr.hidden=true;
    fr.innerHTML='<h2 data-i18n="fr_h" data-split></h2><p data-i18n="fr_p"></p><div class="orb"><div class="ell e1"></div><div class="ell e2"></div><div class="fr-core"><img src="images/logo.png" alt="Zeyad"></div></div>';
    var abEl=$('about');if(abEl)abEl.parentNode.insertBefore(fr,abEl);
    var orb=fr.querySelector('.orb'),oIt=[],oOn=false,oW=0,oH=0,oT=0,oRaf=0,oHov=false,oLast=0;
    var oSize=function(){var r=orb.getBoundingClientRect();oW=r.width;oH=r.height};
    var oLay=function(){var n=oIt.length;oIt.forEach(function(o,i){var a=-Math.PI/2+i*2*Math.PI/n+oT,sn=Math.sin(a),dp=(sn+1)/2,sc=.8+.4*dp;
      o.el.style.transform='translate3d('+(Math.cos(a)*oW*.4).toFixed(1)+'px,'+(sn*oH*.34).toFixed(1)+'px,0) translate(-50%,-50%) rotate('+o.rot+'deg) scale('+sc.toFixed(3)+')';
      var z=3+Math.round(dp*8);if(z!==o.z){o.z=z;o.el.style.zIndex=z}})};
    var oFrame=function(ts){oRaf=0;if(!oOn)return;if(oLast&&!oHov)oT+=(ts-oLast)*2*Math.PI/70000;oLast=ts;oLay();oRaf=requestAnimationFrame(oFrame)};
    var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    new IntersectionObserver(function(es){oOn=es[0].isIntersecting;if(oOn&&!still&&!oRaf){oLast=0;oRaf=requestAnimationFrame(oFrame)}},{rootMargin:'120px'}).observe(orb);
    orb.addEventListener('pointerenter',function(){oHov=true});orb.addEventListener('pointerleave',function(){oHov=false});
    addEventListener('resize',function(){oSize();oLay()});
    Promise.all(FLD.map(function(f){return newestOf(f[1])})).then(function(res){
      var rots=[-7,5,-4,8,-6,4];
      res.forEach(function(r,i){if(!r)return;
        var a=document.createElement('a'),im=new Image(),cd=document.createElement('span'),ch=document.createElement('span');
        a.className='fr-it';a.href=FLD[i][2];cd.className='fr-card';cd.appendChild(im);
        ch.className='chip';ch.setAttribute('data-i18n',FLD[i][3]);ch.textContent=T[lang][FLD[i][3]];
        a.appendChild(cd);a.appendChild(ch);orb.appendChild(a);oIt.push({el:a,rot:rots[i],z:0});
        im.alt='';im.decoding='async';im.onload=function(){var q=im.naturalWidth/im.naturalHeight;cd.style.setProperty('--r',Math.max(.6,Math.min(1.8,q)).toFixed(3))};im.onerror=function(){};
        setThumb(im,src(r.f,r.n))});
      if(oIt.length){fr.hidden=false;oSize();oLay()}
      // hero cards: sports, cars, educational, posters, other fields (the ones that have designs)
      var pick=[1,2,0,4,3].filter(function(i){return res[i]}).slice(0,5);
      pick.forEach(function(i,k){var d=document.createElement('a'),im=new Image();d.className='hc c'+(k+1);d.style.setProperty('--i',k);d.href=FLD[i][2];d.setAttribute('aria-label','');
        im.alt='';im.decoding='async';d.appendChild(im);hs.appendChild(d);setThumb(im,src(res[i].f,res[i].n))});
      if(pick.length)hs.hidden=false})}
  function fillTicker(){if(!tkw)return;var w=['n_educational','n_sports','n_cars','n_others','n_posters','n_thumbnails'].map(function(k){return T[lang][k]}),u='',i;
    for(i=0;i<w.length;i++)u+='<span class="'+(i%2?'o':'f')+'">'+w[i]+'</span><b>&#10022;</b>';
    tkw.firstChild.innerHTML=u+u+u+u}

  window.applyLang=applyLang;
  function applyLang(){
    var d=T[lang],r=document.documentElement;r.lang=lang;r.dir=lang==='ar'?'rtl':'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function(e){e.textContent=(d[e.dataset.i18n]||'').replace('{y}',new Date().getFullYear()).replace('{yrs}',ABOUT.years).replace('{cl}',ABOUT.clients+'+').replace('{ds}',ABOUT.designs+'+')});
    document.querySelectorAll('[data-en]').forEach(function(e){e.textContent=e.dataset[lang]});
    document.querySelectorAll('[data-split]').forEach(split);
    document.querySelectorAll('[data-wa]').forEach(function(a){a.href=waLink()});
    document.title=d['n_'+page]+' | '+d.brand;document.querySelector('.bar img').alt=d.brand;
    if(rot)rot.textContent=ROT[lang][ri];
    fillTicker();var tpb=document.querySelector('.to-top');if(tpb)tpb.setAttribute('aria-label',d.top);
    document.querySelectorAll('.stat b[data-n]').forEach(function(b){if(+b.dataset.n&&b.dataset.done)b.textContent=(+b.dataset.n).toLocaleString(lang==='ar'?'ar-EG':'en')});
    labels()}
  applyLang();
  // wave dividers slide a little as you scroll (only the waves on screen are updated)
  var wv=document.querySelectorAll('.wave'),wvis=[];
  if(wv.length&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    var wo=new IntersectionObserver(function(es){es.forEach(function(e){var i=wvis.indexOf(e.target);if(e.isIntersecting){e.target.style.setProperty('--sx',(scrollY*.35).toFixed(1));if(i<0)wvis.push(e.target)}else if(i>-1)wvis.splice(i,1)})},{rootMargin:'100px'});
    wv.forEach(function(w){wo.observe(w)});
    var tk=0;addEventListener('scroll',function(){if(tk)return;tk=requestAnimationFrame(function(){var v=(scrollY*.35).toFixed(1);wvis.forEach(function(w){w.style.setProperty('--sx',v)});tk=0})},{passive:true})}
  // infinite animations pause while they are off screen
  var po=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('ps',!e.isIntersecting)})});
  document.querySelectorAll('.marquee,.ticker,.lg-marq,.wa-btn,.hero,.hero img,.hero .btn').forEach(function(e){po.observe(e)});

  // reveal on scroll
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('[data-split],[data-reveal]').forEach(function(e){io.observe(e)});
});
