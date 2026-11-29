/* PROPERTY.KRD extra routes and controls — static, read-only research preview. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '$'+Number(n||0).toLocaleString('en-US');
const language = () => document.documentElement.lang || 'en';
const translations = {
 en:{properties:'Properties',more:'More',rentals:'Rentals · research',cities:'Cities',developments:'Developments',map:'Map search',finance:'Financing',guides:'Area guides',professionals:'For professionals',savedSearches:'Saved searches',saved:'Saved homes',more:'More filters',minPrice:'Min. price',minArea:'Min. size',baths:'Bathrooms',saveSearch:'Save this search',clear:'Clear additional filters',compare:'Compare',compareHint:'Choose up to 3 residences',compareSelected:'Compare selected',close:'Close',all:'All cities',list:'View apartments',research:'Research only',back:'Back to apartments',photo:'Illustrative photography · Not the listed property'},
 ar:{properties:'العقارات',more:'المزيد',rentals:'الإيجارات · بحث',cities:'المدن',developments:'المشاريع',map:'البحث على الخريطة',finance:'التمويل',guides:'دليل المناطق',professionals:'للوسطاء',savedSearches:'عمليات البحث المحفوظة',saved:'المحفوظات',more:'المزيد من المرشحات',minPrice:'الحد الأدنى للسعر',minArea:'أقل مساحة',baths:'الحمامات',saveSearch:'حفظ هذا البحث',clear:'إزالة المرشحات الإضافية',compare:'مقارنة',compareHint:'اختر حتى ثلاثة عقارات',compareSelected:'مقارنة المختارة',close:'إغلاق',all:'جميع المدن',list:'عرض الشقق',research:'للبحث فقط',back:'العودة للشقق',photo:'صور توضيحية، وليست صور هذا العقار'},
 ku:{properties:'خانووبەرەکان',more:'زیاتر',rentals:'کرێ · توێژینەوە',cities:'شارەکان',developments:'پڕۆژەکان',map:'گەڕان لە نەخشە',finance:'دارایی',guides:'ڕێبەری ناوچەکان',professionals:'بۆ پیشەییەکان',savedSearches:'گەڕانە پاشەکەوتکراوەکان',saved:'پاشەکەوتکراوەکان',more:'پاڵاوتنی زیاتر',minPrice:'کەمترین نرخ',minArea:'کەمترین ڕووبەر',baths:'حەمام',saveSearch:'پاشەکەوتکردنی گەڕان',clear:'سڕینەوەی پاڵاوتن',compare:'بەراورد',compareHint:'تا سێ خانووبەرە هەڵبژێرە',compareSelected:'بەراوردکردن',close:'داخستن',all:'هەموو شارەکان',list:'بینینی شوقەکان',research:'تەنها بۆ توێژینەوە',back:'گەڕانەوە بۆ شوقەکان',photo:'وێنەی ڕوونکردنەوەییە، نە وێنەی ئەم ماڵە'}
};
const langText=()=>translations[language()]||translations.en;
const cityNames = {en:{Erbil:'Erbil',Sulaymaniyah:'Sulaymaniyah',Duhok:'Duhok'},ar:{Erbil:'أربيل',Sulaymaniyah:'السليمانية',Duhok:'دهوك'},ku:{Erbil:'هەولێر',Sulaymaniyah:'سلێمانی',Duhok:'دهۆک'}};
const cityName=c=>(cityNames[language()]||cityNames.en)[c]||c;
const storageKey='propertykrd_saved_searches_v3';
const compareKey='propertykrd_compare_v3';
let savedSearches=[];let compared=[];
try{const v=JSON.parse(localStorage.getItem(storageKey)||'[]');savedSearches=Array.isArray(v)?v.filter(x=>x&&typeof x==='object'&&x.filters).slice(0,20):[];}catch{}
try{const v=JSON.parse(localStorage.getItem(compareKey)||'[]');compared=Array.isArray(v)?v.filter(x=>typeof x==='string').slice(0,3):[];}catch{}
const remember=()=>{try{localStorage.setItem(storageKey,JSON.stringify(savedSearches));localStorage.setItem(compareKey,JSON.stringify(compared));}catch{}};
const linkFor=(p={}) => './?'+new URLSearchParams(p).toString();
const img=n=>'./assets/photo-'+String((n%12+12)%12+1).padStart(2,'0')+'.jpg';
const pageIntro=(k,title,copy)=>'<div class="inner-page-hero"><div class="container"><div class="overline">'+esc(k)+'</div><h1>'+esc(title)+'</h1><p>'+esc(copy)+'</p></div></div>';
const cityLink=c=>linkFor({city:c})+'#explore';
const tile=(l,n)=>'<a class="project-tile" href="'+linkFor({q:l.project})+'#explore"><img src="'+img(n)+'" alt="Editorial architecture image — illustrative only" loading="lazy"><span class="project-tile-body"><small>'+esc(cityName(l.city))+' / '+esc(l.count)+' observed listing'+(l.count!==1?'s':'')+'</small><strong>'+esc(l.project)+'</strong><em>From '+money(l.low)+'</em><span>'+esc(langText().list)+' →</span></span></a>';
const cityCoords={Erbil:{bbox:'43.79,36.02,44.25,36.38',lat:36.19,lon:44.01},Sulaymaniyah:{bbox:'45.19,35.39,45.70,35.76',lat:35.56,lon:45.43},Duhok:{bbox:'42.73,36.66,43.23,37.03',lat:36.86,lon:42.99}};
const iframeMap=c=>'<iframe title="OpenStreetMap, '+esc(c||'Kurdistan Region')+'" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.openstreetmap.org/export/embed.html?bbox='+encodeURIComponent((cityCoords[c]||{bbox:'42.4,35.0,46.1,37.5'}).bbox)+'&amp;layer=mapnik"></iframe>';
const introByView={
 en:{developments:['DEVELOPMENT DIRECTORY','Discover the addresses shaping Kurdistan.','Browse residential developments represented in our small, independently sourced research sample. Project inventory is not confirmed.'],map:['EXPLORE BY LOCATION','Your next address, in context.','Browse observations by city. The map shows regional geography, not apartment locations.'],finance:['PROPERTY × FINANCE','Understand the full cost.','Estimate the cash balance required to purchase a property. This is not a mortgage quotation or lender assessment.'],guides:['CITY GUIDES','Find your neighbourhood.','Explore property research by city. Published asking prices are not city-level market averages.'],professionals:['PARTNER NETWORK','For agents and developers.','A future research-led property directory with transparent source attribution and careful listing verification.'],saved:['PERSONAL COLLECTION','Your saved searches.','Search preferences are saved in this browser only. Nothing is transmitted to PROPERTY.KRD.'],compare:['COMPARE RESIDENCES','A considered comparison.','Compare observed asking prices and published characteristics side by side.'],rentals:['RENTAL RESEARCH','Rentals are being researched.','This prototype currently contains sale observations only. Rental listings will not be invented.']},
 ar:{developments:['دليل المشاريع','المشاريع السكنية في كردستان','تصفح المشاريع المنشورة في عينة بحثية محدودة؛ لم يتم تأكيد التوفر الحالي.'],map:['البحث حسب الموقع','اكتشف المناطق','الخريطة تعرض المدن فقط وليس مواقع الشقق الدقيقة.'],finance:['العقارات والتمويل','افهم التكلفة الكاملة','تقدير للمبلغ النقدي المتبقي، وليس عرض قرض.'],guides:['دليل المدن','اكتشف المناطق','الأسعار المنشورة ليست متوسطات السوق.'],professionals:['شبكة الشركاء','للوسطاء والمطورين','دليل قيد التطوير؛ سيتم التحقق من حقوق النشر وتوفر العقارات.'],saved:['عمليات البحث المحفوظة','عمليات البحث الخاصة بك','تُحفظ التفضيلات في هذا المتصفح فقط.'],compare:['مقارنة العقارات','قارن بين العقارات','قارن الأسعار المعلنة والمساحات.'],rentals:['الإيجارات','بيانات الإيجار قيد البحث','المعاينة الحالية تعرض شقق للبيع فقط.']},
 ku:{developments:['ڕێبەری پڕۆژەکان','پڕۆژە نیشتەجێبوونەکان','پڕۆژەکانی ناو نموونەی توێژینەوە؛ بەردەستبوون پشتڕاست نەکراوە.'],map:['گەڕان بە شوێن','شارەکان ببینە','نەخشەکە شوێنی شارەکان پیشان دەدات، نە شوقەکان.'],finance:['خانووبەرە × دارایی','تێچووی تەواو بفهمە','تەنها هەژمارێکی ڕوونکردنەوەییە؛ پێشنیازی قەرز نییە.'],guides:['ڕێبەری شارەکان','ناوچەکان بدۆزەوە','نرخەکان ناوەندی بازاڕ نین.'],professionals:['تۆڕی هاوبەشان','بۆ کۆمپانیاکان و دڵاڵان','ڕێبەرێک لە ژێر دروستکردندا؛ ماف و بەردەستبوون پشکنین دەکرێن.'],saved:['گەڕانە پاشەکەوتکراوەکان','گەڕانەکانی تۆ','تەنها لەم وێبگەڕەدا پاشەکەوت دەکرێن.'],compare:['بەراوردی خانووبەرە','بەراورد بکە','نرخ و ڕووبەر بەراورد بکە.'],rentals:['کرێ','توێژینەوەی کرێ','ئەم وەشانە تەنها تۆماری فرۆشتنی تێدایە.']}
};
function translate(){
 const s=langText();
 document.querySelectorAll('[data-nav-text]').forEach(el=>{const v=s[el.dataset.navText];if(v)el.textContent=v;});
 document.querySelectorAll('[data-nav-label]').forEach(el=>{const v=s[el.dataset.navLabel];if(v)el.setAttribute('aria-label',v);});
 document.querySelectorAll('a[href*="?city="]').forEach(el=>{
   const href=el.getAttribute('href')||'';
   for(const c of ['Erbil','Sulaymaniyah','Duhok'])if(href.includes('city='+c)){
     const arrow=el.querySelector('span');if(arrow)el.firstChild.textContent=cityName(c)+' ';
     else if(el.closest('.mobile-nav'))el.textContent=cityName(c);
     break;
   }
 });
 const p=new URLSearchParams(location.search),view=p.get('view');
 document.querySelectorAll('.desktop-nav a,.mobile-nav a').forEach(el=>el.removeAttribute('aria-current'));
 const active=view?'./?view='+view:'./#explore';
 document.querySelectorAll('.desktop-nav a,.mobile-nav a').forEach(el=>{if(el.getAttribute('href')===active)el.setAttribute('aria-current','page');});
}
function initMenu(){
 const btn=$('menu-toggle'),nav=$('mobile-nav'),backdrop=$('menu-backdrop');
 if(!btn||!nav)return;
 const close=()=>{nav.hidden=true;if(backdrop)backdrop.hidden=true;btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open navigation');document.body.classList.remove('menu-open');};
 const sync=()=>{const open=!nav.hidden;btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?'Close navigation':'Open navigation');if(backdrop)backdrop.hidden=!open;document.body.classList.toggle('menu-open',open);};
 btn.addEventListener('click',()=>{requestAnimationFrame(sync);});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 backdrop?.addEventListener('click',close);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();document.querySelectorAll('.nav-dropdown[open]').forEach(d=>d.open=false);closeLightbox();}});
 document.addEventListener('click',e=>{if(e.target.closest('.nav-dropdown'))return;document.querySelectorAll('.nav-dropdown[open]').forEach(d=>d.open=false);});
 window.addEventListener('resize',()=>{if(window.innerWidth>=930)close();});
 close();
}
function saveCurrent(filters){
 const fields=['q','city','beds','min','max','baths','area','sort'];
 const query={}; fields.forEach(k=>{if(filters[k])query[k]=String(filters[k]);});
 const id=JSON.stringify(query);
 if(savedSearches.some(x=>x.id===id)){showToast(language()==='en'?'Already saved':'✓');return;}
 const name=[filters.city?cityName(filters.city):'All Kurdistan',filters.q||'',filters.min?'From '+money(filters.min):'',filters.max?'Up to '+money(filters.max):'',filters.beds?filters.beds+'+ beds':''].filter(Boolean).join(' · ');
 savedSearches.unshift({id,label:name,filters:query,createdAt:new Date().toISOString().slice(0,10)});
 savedSearches=savedSearches.slice(0,20);remember();showToast(language()==='en'?'Search saved in this browser':'✓ '+langText().saveSearch);
}
function showToast(txt){document.querySelector('#property-toast')?.remove();const box=document.createElement('div');box.id='property-toast';box.setAttribute('role','status');box.textContent=txt;document.body.append(box);setTimeout(()=>box.remove(),3000);}
function decorateListings({filters,listingCount,updateQuery}){
 document.querySelectorAll('.property-card').forEach(el=>{
   if(el.querySelector('[data-compare]'))return;
   const fav=el.querySelector('[data-fav]');if(!fav)return;
   const id=fav.dataset.fav;
   const action=document.createElement('button');action.type='button';action.className='compare-mini';action.dataset.compare=id;
   action.setAttribute('aria-pressed',String(compared.includes(id)));action.textContent=(compared.includes(id)?'✓ ':'+ ')+langText().compare;
   el.querySelector('.card-info')?.appendChild(action);
   action.addEventListener('click',()=>{if(compared.includes(id))compared=compared.filter(x=>x!==id);else if(compared.length<3)compared.push(id);else{showToast(langText().compareHint);return;}remember();decorateListings({filters,listingCount,updateQuery});});
 });
 document.querySelectorAll('[data-compare]').forEach(b=>{const yes=compared.includes(b.dataset.compare);b.textContent=(yes?'✓ ':'+ ')+langText().compare;b.setAttribute('aria-pressed',String(yes));});
 let bar=$('compare-bar');
 if(compared.length){if(!bar){bar=document.createElement('div');bar.id='compare-bar';bar.className='compare-bar';document.body.appendChild(bar);}
   bar.innerHTML='<span>'+esc(compared.length)+' / 3 · '+esc(langText().compareHint)+'</span><a class="primary-btn" href="'+linkFor({view:'compare',ids:compared.join(',')})+'">'+esc(langText().compareSelected)+' →</a><button type="button" aria-label="Clear comparison">×</button>';
   bar.querySelector('button').addEventListener('click',()=>{compared=[];remember();bar.remove();decorateListings({filters,listingCount,updateQuery});});
 }else bar?.remove();
}
function afterRender({filters,updateQuery,listingCount}){
 const panel=$('property-search');
 if(panel&&!$('advanced-toggle')){
  const wrap=document.createElement('div');wrap.className='advanced-wrap';wrap.innerHTML=
  '<div class="advanced-controls"><button id="advanced-toggle" aria-expanded="false" aria-controls="advanced-fields" type="button">'+esc(langText().more)+' <span aria-hidden="true">＋</span></button><div class="advanced-actions"><button id="save-search-button" type="button">'+esc(langText().saveSearch)+' ♡</button><a href="'+linkFor({view:'saved'})+'">'+esc(langText().savedSearches)+' ('+savedSearches.length+')</a></div></div>'+
  '<div id="advanced-fields" hidden class="advanced-fields">'+
  '<label><span>'+esc(langText().minPrice)+'</span><select id="advanced-min"><option value="">Any</option>'+[50000,100000,150000,200000,250000].map(n=>'<option value="'+n+'" '+(filters.min==n?'selected':'')+'>'+money(n)+'</option>').join('')+'</select></label>'+
  '<label><span>'+esc(langText().minArea)+'</span><select id="advanced-area"><option value="">Any</option>'+[100,140,180,200,250].map(n=>'<option value="'+n+'" '+(filters.area==n?'selected':'')+'>'+n+' m²</option>').join('')+'</select></label>'+
  '<label><span>'+esc(langText().baths)+'</span><select id="advanced-baths"><option value="">Any</option>'+[1,2,3,4].map(n=>'<option value="'+n+'" '+(filters.baths==n?'selected':'')+'>'+n+'+</option>').join('')+'</select></label>'+
  '<button type="button" id="advanced-clear">'+esc(langText().clear)+'</button></div>';
  panel.after(wrap);
  const fields=$('advanced-fields'),toggle=$('advanced-toggle');
  toggle.addEventListener('click',()=>{fields.hidden=!fields.hidden;toggle.setAttribute('aria-expanded',String(!fields.hidden));});
  if(filters.min||filters.area||filters.baths){fields.hidden=false;toggle.setAttribute('aria-expanded','true');}
  const set=(k,id)=>$(id).addEventListener('change',e=>{filters[k]=e.target.value;updateQuery();listingCount();});
  set('min','advanced-min');set('area','advanced-area');set('baths','advanced-baths');
  $('advanced-clear').addEventListener('click',()=>{filters.min='';filters.area='';filters.baths='';['advanced-min','advanced-area','advanced-baths'].forEach(id=>$(id).value='');updateQuery();listingCount();});
  $('save-search-button').addEventListener('click',()=>saveCurrent(filters));
 }
 if(!$('browse-map-link')){
 const actions=$('explore')?.querySelector('.tool-actions');
 if(actions){const a=document.createElement('a');a.id='browse-map-link';a.className='map-view-link';a.href=linkFor({view:'map'});a.textContent='⌖ '+langText().map;actions.append(a);}
 }
 decorateListings({filters,listingCount,updateQuery});
}
const cityCards=(all)=>['Erbil','Sulaymaniyah','Duhok'].map((c,i)=>{
 const samples=all.filter(l=>l.city===c),min=Math.min(...samples.map(l=>l.price.amount));
 return '<a href="'+cityLink(c)+'" class="area-card"><img src="'+img(i*3+1)+'" alt="Illustrative residential architecture" loading="lazy"><div><small>0'+(i+1)+' / KURDISTAN</small><h2>'+esc(cityName(c))+'</h2><p>'+samples.length+' observed sale listings · From '+money(min)+'</p><span>'+esc(langText().list)+' →</span></div></a>';
}).join('');
function renderDevelopments(all){
 const groups=new Map();all.forEach(l=>{const key=l.city+':'+l.project;const x=groups.get(key)||{city:l.city,project:l.project,low:Infinity,count:0};x.low=Math.min(x.low,l.price.amount);x.count++;groups.set(key,x);});
 const arr=[...groups.values()].sort((a,b)=>b.count-a.count||a.project.localeCompare(b.project));
 return '<div class="container standalone-body"><div class="page-top-action"><span>'+arr.length+' developments represented</span><a href="./#explore">'+langText().back+' ↗</a></div><div class="development-grid">'+arr.map(tile).join('')+'</div><p class="small-note">Research-only observations. A development appearing here does not mean units are currently available or verified for sale.</p></div>';
}
function renderMap(all){
 const counts=['Erbil','Sulaymaniyah','Duhok'].map(c=>({city:c,count:all.filter(l=>l.city===c).length}));
 return '<div class="container standalone-body"><div class="map-layout"><div class="map-sidebar"><span class="overline">BROWSE BY CITY</span><h2>Kurdistan Region</h2><p>Locations are city centres only. Exact addresses and unit coordinates are not available for these research listings.</p>'+counts.map(x=>'<div class="map-city-item"><div><strong>'+esc(cityName(x.city))+'</strong><small>'+x.count+' observed apartments</small></div><div><button type="button" data-zoom-city="'+esc(x.city)+'">Map</button><a href="'+cityLink(x.city)+'">'+langText().list+' →</a></div></div>').join('')+'</div><div class="map-holder" id="map-holder">'+iframeMap(null)+'<span class="map-label">CITY-LEVEL MAP · OPENSTREETMAP</span></div></div><div class="small-note">© OpenStreetMap contributors · No pins claim to identify individual apartments.</div></div>';
}
function renderGuides(all){return '<div class="container standalone-body"><div class="city-card-grid">'+cityCards(all)+'</div><div class="info-statement"><h2>Research before you decide.</h2><p>We present a sourced sample of publicly advertised asking prices, not an independently audited market index. Each listing links to its original publisher.</p><a href="./#method-section">How this index works ↗</a></div></div>';}
function renderFinance(all){
 const sample=all[0]||{price:{amount:0}},start=Number(sample.price.amount)||0;
 return '<div class="container standalone-body"><div class="finance-layout"><section class="finance-explainer"><div class="overline">PROPERTY × FINANCE</div><h2>Beyond the asking price.</h2><p>Understand how much cash you may need beyond an initial payment. Different developers can publish different instalment structures, and bank financing is subject to its own terms.</p><div class="finance-links"><a href="https://banks.krd/" target="_blank" rel="noopener noreferrer">Explore banks.krd ↗</a><a href="https://loans.krd/" target="_blank" rel="noopener noreferrer">Explore loans.krd ↗</a></div><p class="small-note">External research sites are separate services. No lender, mortgage eligibility or commission is implied.</p></section><section class="cost-panel"><span class="overline">ILLUSTRATIVE PURCHASE BALANCE</span><label>Asking price ($)<input id="calc-price" inputmode="numeric" type="number" min="0" step="1000" value="'+start+'"></label><label>Initial cash ($)<input id="calc-down" inputmode="numeric" type="number" min="0" step="1000" value="'+Math.round(start*.25)+'"></label><div class="cost-result"><span>Remaining purchase balance</span><strong id="calc-balance">'+money(start*.75)+'</strong></div><small>Simple subtraction only. This is not a monthly payment, loan offer, interest estimate or promise of financing. Does not include taxes, fees or other costs.</small></section></div></div>';
}
function renderProfessionals(){return '<div class="container standalone-body"><div class="pro-intro"><img src="./assets/editorial.jpg" alt="Architectural editorial photography — illustrative"><div><div class="overline">DATA QUALITY FIRST</div><h2>A professional directory built on verified information.</h2><p>PROPERTY.KRD is evaluating a future listing and lead-management service for authorised agents, developers and mortgage partners. The service is not yet open to applications.</p><div class="pro-steps"><div><b>01</b><span>Verify company and listing authority</span></div><div><b>02</b><span>Validate availability, prices and image rights</span></div><div><b>03</b><span>Publish approved listings and track quality</span></div></div><a class="secondary-button pro-cta" href="./?view=developments">Browse researched developments →</a></div></div></div>';}
function renderSaved(){
 return '<div class="container standalone-body" id="saved-search-page">'+(savedSearches.length?'<div class="saved-search-list">'+savedSearches.map((x,i)=>'<div class="saved-search-row"><div><small>'+esc(x.createdAt)+' · BROWSER ONLY</small><strong>'+esc(x.label)+'</strong></div><div><a class="secondary-button" href="'+linkFor(x.filters)+'#explore">Open search →</a><button type="button" data-delete-search="'+i+'" aria-label="Delete saved search">×</button></div></div>').join('')+'</div>':'<div class="info-statement"><h2>No saved searches yet.</h2><p>Explore apartments and use “Save this search” to keep your filters here, on this device.</p><a href="./#explore">Explore residences →</a></div>')+'</div>';
}
function renderCompare(all){
 const ids=(new URLSearchParams(location.search).get('ids')||compared.join(',')).split(',').filter(Boolean).slice(0,3);
 const arr=ids.map(id=>all.find(l=>l.id===id)).filter(Boolean);
 if(!arr.length)return '<div class="container standalone-body"><div class="info-statement"><h2>Nothing to compare yet.</h2><p>Select the Compare control on two or three apartment cards.</p><a href="./#explore">Browse residences →</a></div></div>';
 const rows=[['Observed asking price',l=>money(l.price.amount)],['City',l=>cityName(l.city)],['Development',l=>l.project],['Bedrooms',l=>l.bedrooms],['Bathrooms',l=>l.bathrooms],['Reported size',l=>l.areaM2+' m²'],['Status',()=>langText().research]];
 return '<div class="container standalone-body"><div class="compare-grid" style="--comp-cols:'+arr.length+'"><div class="compare-label">OBSERVATIONS</div>'+arr.map(l=>'<div class="compare-head"><img src="'+img(all.indexOf(l))+'" alt="Illustrative architecture photo"><strong>'+esc(l.title)+'</strong><a href="'+linkFor({property:l.id})+'">View property →</a></div>').join('')+rows.map(([label,fn])=>'<div class="compare-label">'+esc(label)+'</div>'+arr.map(l=>'<div class="compare-val">'+esc(fn(l))+'</div>').join('')).join('')+'</div><p class="small-note">Source listings and availability are not independently verified. Images are editorial, not the apartments shown.</p><a class="secondary-button" href="./#explore">'+langText().back+'</a></div>';
}
function renderRentals(){return '<div class="container standalone-body"><div class="info-statement"><h2>Rental inventory is not yet available.</h2><p>Our verified-source research sample currently includes apartments for sale only. We will not label sale listings as rentals.</p><a href="./#explore">Explore sale observations →</a></div></div>';}
function render({view,all}){
 const pages=['developments','map','finance','guides','professionals','saved','compare','rentals'];if(!pages.includes(view))return false;
 const intro=(introByView[language()]||introByView.en)[view]||introByView.en[view];
 const funcs={developments:renderDevelopments,map:renderMap,finance:renderFinance,guides:renderGuides,professionals:renderProfessionals,saved:renderSaved,compare:renderCompare,rentals:renderRentals};
 document.title=intro[1]+' — PROPERTY.KRD';
 $('app').innerHTML=pageIntro(...intro)+funcs[view](all);
 if(view==='map'){document.querySelectorAll('[data-zoom-city]').forEach(b=>b.addEventListener('click',()=>{$('map-holder').innerHTML=iframeMap(b.dataset.zoomCity)+'<span class="map-label">'+esc(cityName(b.dataset.zoomCity))+' · CITY CENTRE</span>';document.querySelectorAll('[data-zoom-city]').forEach(x=>x.classList.toggle('active',x===b));}));}
 if(view==='finance'){const p=$('calc-price'),d=$('calc-down'),b=$('calc-balance');const run=()=>{b.textContent=money(Math.max(0,Number(p.value||0)-Number(d.value||0)));};p.addEventListener('input',run);d.addEventListener('input',run);}
 if(view==='saved'){document.querySelectorAll('[data-delete-search]').forEach(b=>b.addEventListener('click',()=>{savedSearches.splice(Number(b.dataset.deleteSearch),1);remember();renderSavedInto();}));}
 return true;
}
function renderSavedInto(){const e=$('saved-search-page');if(!e)return;const w=document.createElement('div');w.innerHTML=renderSaved();e.replaceWith(w.firstElementChild);document.querySelectorAll('[data-delete-search]').forEach(b=>b.addEventListener('click',()=>{savedSearches.splice(Number(b.dataset.deleteSearch),1);remember();renderSavedInto();}));}
let lightbox=null;
function closeLightbox(){if(!lightbox)return;lightbox.remove();lightbox=null;document.body.classList.remove('lightbox-open');}
function afterDetail({listing,all}){
 const grid=document.querySelector('.detail-photo-grid');if(!grid||!listing)return;
 const n=all.indexOf(listing),sources=[n,n+3,n+6].map(img);
 grid.setAttribute('role','group');grid.setAttribute('aria-label','Illustrative image gallery');
 grid.querySelectorAll('.photo').forEach((el,i)=>{const b=document.createElement('button');b.className='gallery-open';b.type='button';b.textContent=(i===0?'View gallery':'View photo')+' ↗';b.addEventListener('click',()=>openLightbox(sources,i));el.append(b);});
}
function openLightbox(src,index){closeLightbox();let at=index;
 const el=document.createElement('div');el.className='lightbox';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Editorial gallery');const show=()=>{el.innerHTML='<div class="lightbox-controls"><span>PROPERTY.KRD / EDITORIAL PHOTOGRAPHY</span><button type="button" id="lightbox-close" aria-label="Close gallery">×</button></div><div class="lightbox-center"><button type="button" id="lightbox-prev" aria-label="Previous image">‹</button><img src="'+src[at]+'" alt="Illustrative architecture image — not the advertised apartment"><button type="button" id="lightbox-next" aria-label="Next image">›</button></div><div class="lightbox-foot"><small>'+esc(langText().photo)+'</small><span>'+(at+1)+' / '+src.length+'</span></div>';el.querySelector('#lightbox-close').onclick=closeLightbox;el.querySelector('#lightbox-prev').onclick=()=>{at=(at+src.length-1)%src.length;show();};el.querySelector('#lightbox-next').onclick=()=>{at=(at+1)%src.length;show();};};
 lightbox=el;document.body.append(el);document.body.classList.add('lightbox-open');show();el.querySelector('#lightbox-close').focus();
 el.addEventListener('click',e=>{if(e.target===el)closeLightbox();});
}
document.addEventListener('DOMContentLoaded',()=>{initMenu();translate();});
window.PropertyExtras={render,translate,afterRender,decorateListings,afterDetail,closeLightbox};
})();
