const reviewURL='https://www.google.com/maps/place/Oman+Private+Tour+Guide+%E2%80%93+Abdullah+Alsadi/@21.5025,56.1519999,2077710m/data=!3m1!1e3!4m16!1m7!3m6!1s0x4b45a1e153ef8879:0x36c33a12baa5164c!2sOman+Private+Tour+Guide+%E2%80%93+Abdullah+Alsadi!8m2!3d21.5025!4d56.1519999!16s%2Fg%2F11yplzzjx7!3m7!1s0x4b45a1e153ef8879:0x36c33a12baa5164c!8m2!3d21.5025!4d56.1519999!9m1!1b1!16s%2Fg%2F11yplzzjx7?entry=ttu&g_ep=EgoyMDI2MTIxMy4wIKXMDSoASAFQAw%3D%3D'
const $=s=>document.querySelector(s),dialog=$('dialog'),wa='https://wa.me/96894954443',email='A.said1991@hotmail.com',google='https://www.google.com/maps/search/?api=1&query=Oman+Private+Tour+Guide+Abdullah+Alsadi&query_place_id=ChIJeYjvU-GhRUsRTBaluhI6wzY'
let ar=false,tab=0,slide=0,selected=new Set()
const t=(a,b)=>ar?b:a, tr=s=>s.split('|')[+ar], icon=(path,size=21)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>'
const chat=icon('M4 17A10 10 0 1 1 8 21L2 22Z M8 7Q6 9 10 13T17 16L17 14L14 12L13 14Q10 13 10 10L11 9L10 7Z',27)
const tours=[
['muscat','Muscat City Tour|جولة في مسقط','4–8','Sultan Qaboos Grand Mosque, Royal Opera House, Mutrah Souq, Mutrah Corniche, Al Alam Palace, Old Muscat and its historic forts|جامع السلطان قابوس الأكبر، دار الأوبرا السلطانية، سوق مطرح، كورنيش مطرح، قصر العلم، مسقط القديمة وحصونها التاريخية'],
['wadi','Wadi Shab & Bimmah Sinkhole|وادي شاب وهوية نجم',8,'Hiking and swimming in Wadi Shab, Wadi Shab Cave, Bimmah Sinkhole, coastal stops in Tiwi|المشي والسباحة في وادي شاب، كهف وادي شاب، هوية نجم، محطات على ساحل طيوي'],
['desert','Wadi Bani Khalid & Wahiba Sands|وادي بني خالد ورمال وهيبة',8,'Desert scenery, traditional Bedouin home visit, optional camel ride, swimming in the natural pools of Wadi Bani Khalid|مناظر الرمال، زيارة بيت بدوي تقليدي، ركوب الجمال اختياريًا، السباحة في برك وادي بني خالد الطبيعية'],
['akhdar','Nizwa & Jebel Akhdar|نزوى والجبل الأخضر',8,'Nizwa Fort, traditional souq, Birkat Al Mouz, Diana’s Point, mountain villages|قلعة نزوى، السوق التقليدي، بركة الموز، مطل ديانا، القرى الجبلية'],
['shams','Nizwa & Jebel Shams|نزوى وجبل شمس',8,'Nizwa Fort, traditional souq, Jebel Shams, Oman’s Grand Canyon, optional Balcony Walk|قلعة نزوى، السوق التقليدي، جبل شمس، وادي النخر، مسار الشرفة اختياريًا'],
['musandam','Daymaniyat Islands|جزر الديمانيات',5,'Boat trip, snorkeling and swimming, marine life encounters, diving enquiries on request|رحلة بالقارب، السباحة والغطس السطحي، استكشاف الحياة البحرية، الاستفسار عن الغوص عند الطلب'],
['sur','Dolphin Watching|مشاهدة الدلافين',0,'Ask about boat departures and meeting points. Wildlife sightings vary.|استفسر عن مواعيد القوارب ومواقع التجمع. تختلف فرص مشاهدة الدلافين.'],
['bimmah','Wadi Tiwi & Romantic Cave|وادي طيوي والكهف الرومانسي',0,'Plan your valley and cave visit around your group’s walking preferences.|خطط لزيارة الوادي والكهف حسب رغبة مجموعتك في المشي.'],
['turtle','Sur & Ras Al Jinz Turtle Watching|صور ومشاهدة السلاحف في رأس الجنز',0,'Ask about a visit to Sur and turtle viewing times at Ras Al Jinz.|استفسر عن زيارة صور ومواعيد مشاهدة السلاحف في رأس الجنز.'],
['muscat','Muscat Layover Tours|جولات الترانزيت في مسقط',0,'Share your arrival and departure times to plan a city visit between flights.|أرسل مواعيد الوصول والمغادرة لتخطيط جولة بين الرحلات.'],
['sur','Cruise Ship Shore Excursions|جولات لركاب السفن السياحية',0,'Share your port and sailing schedule for a tailored shore excursion.|أرسل اسم الميناء وموعد الإبحار لتنسيق جولتك.'],
['desert','Desert Camp Overnight Stay|ليلة في مخيم صحراوي',-1,'Overnight desert accommodation with sunset and sunrise views. Dinner and breakfast depend on your chosen camp.|إقامة لليلة في الصحراء مع مشاهدة الغروب والشروق. يعتمد العشاء والإفطار على المخيم المختار.'],
['nizwa','Private Family Tours|جولات عائلية خاصة',0,'Choose stops and breaks around your children’s ages and interests.|اختر المحطات وفترات الراحة حسب أعمار أطفالك واهتماماتهم.'],
['bahla','Group Tours|جولات المجموعات',0,'Share your group size and interests to arrange guides and transport.|أرسل عدد أفراد المجموعة واهتماماتهم لتنسيق النقل والإرشاد.'],
...[2,3,4,5,7,10,14,0].map((n,i)=>[['nizwa','desert','sur','akhdar','salalah','shams','musandam','wadi'][i],n===2?'2-Day Oman Tour|جولة في عُمان لمدة يومين':n?n+'-Day Oman Tour|جولة في عُمان لمدة '+n+' '+(n>10?'يومًا':n===2?'يومين':'أيام'):'Customised Oman Tours|جولات حسب الطلب',0,'Choose the places you want to see and your preferred pace. Abdullah will plan a flexible route for solo travellers, couples, families or private groups.|اختر وجهاتك ووتيرة السفر ليصمم عبدالله برنامجًا مرنًا للأفراد والأزواج والعائلات والمجموعات الخاصة.'])]
const services=['Airport pickup & drop-off|الاستقبال والتوصيل من وإلى المطار','Private car with driver|سيارة خاصة مع سائق','Private 4×4 transport|سيارة دفع رباعي خاصة','Private hotel transfers|نقل خاص من وإلى الفنادق','Licensed local guides|مرشدون محليون مرخصون','Multilingual guides|مرشدون بعدة لغات','Hotel & desert camp assistance|تنسيق الفنادق والمخيمات','Travel agencies & B2B partnerships|وكالات السفر وشراكات الأعمال']
const regions=[['salalah','Salalah Private Tours|جولات خاصة في صلالة','Explore Salalah’s coast and mountains with a private guide. Share your dates and preferred stops for a tailored itinerary.|استكشف ساحل صلالة وجبالها مع مرشد خاص. حدد تواريخ رحلتك والمحطات المفضلة لديك.'],['musandam','Musandam Private Tours|جولات خاصة في مسندم','Plan a private trip around Musandam’s mountain scenery and sheltered bays. Tell us where you’ll start and how much time you have.|خطط لرحلة خاصة بين جبال مسندم وخلجانها. أخبرنا بنقطة انطلاقك والوقت المتاح لك.']]
const names=[...tours.map(x=>x[1]),...services,...regions.map(x=>x[1])]
const media={
 "a02": [
  "wadi-shab/pools",
  "2",
  "Wadi Shab pools|برك وادي شاب"
 ],
 "b11": [
  "muscat/mosque",
  "35",
  "Sultan Qaboos Grand Mosque|جامع السلطان قابوس الأكبر"
 ],
 "b05": [
  "marine/turtle",
  "4",
  "Snorkelling with a sea turtle|الغطس مع سلحفاة بحرية"
 ],
 "a09": [
  "nizwa/minaret",
  "3",
  "Nizwa at dusk|نزوى عند الغروب"
 ],
 "b03": [
  "mountains/canyon",
  "1",
  "Mountain canyon|وادي جبلي"
 ],
 "a10": [
  "nizwa/pottery",
  "3",
  "Nizwa pottery|فخاريات نزوى"
 ],
 "b04": [
  "wadis/oasis",
  "2",
  "Palm-fringed pools|برك تحيط بها أشجار النخيل"
 ],
 "b02": [
  "muscat/waterfront",
  "35",
  "Mutrah waterfront|واجهة مطرح البحرية"
 ],
 "a01": [
  "wadi-shab/waterfall",
  "2",
  "Wadi Shab waterfall|شلال وادي شاب"
 ],
 "b01": [
  "mountains/village",
  "1",
  "Hillside village|قرية جبلية"
 ],
 "b07": [
  "muscat/chandelier",
  "35",
  "Grand Mosque chandelier|ثريا الجامع الأكبر"
 ],
 "a07": [
  "nizwa/market",
  "3",
  "Nizwa livestock market|سوق المواشي في نزوى"
 ],
 "b14": [
  "coast/boats",
  "34",
  "Harbour and watchtower|الميناء وبرج المراقبة"
 ],
 "a03": [
  "wadi-shab/cave",
  "2",
  "Wadi Shab cave pool|بركة كهف وادي شاب"
 ],
 "b06": [
  "mountains/terraces",
  "1",
  "Mountain terraces|المدرجات الجبلية"
 ],
 "a08": [
  "nizwa/rooftops",
  "3",
  "Nizwa rooftops|أسطح بيوت نزوى"
 ],
 "b08": [
  "muscat/courtyard",
  "35",
  "Mosque courtyard|صحن الجامع"
 ],
 "b09": [
  "coast/beach",
  "4",
  "Oman’s coastline|ساحل عُمان"
 ],
 "a04": [
  "wadi-shab/emerald",
  "2",
  "Emerald water at Wadi Shab|مياه وادي شاب الزمردية"
 ],
 "a06": [
  "nizwa/produce",
  "3",
  "Nizwa produce stalls|سوق الخضروات في نزوى"
 ],
 "b15": [
  "coast/lighthouse",
  "34",
  "Sur lighthouse|منارة صور"
 ],
 "b12": [
  "wadis/bimmah",
  "2",
  "Bimmah Sinkhole|هوية نجم"
 ],
 "a05": [
  "wadi-shab/trail",
  "2",
  "Wadi Shab trail|مسار وادي شاب"
 ],
 "b13": [
  "wadis/gorge",
  "2",
  "Canyon pools|برك الوادي"
 ]
}
const pathFor=k=>'images/'+(media[k]?.[0]||'original/'+k)+'.webp'
const albums=[
'b11 b02 b07 b08','a02 a01 a03 a04 a05 b12','b04 desert','b01 a09 a06 b06 a10 a08','shams a08 a07 a09 a10',
'b05','sur','wadi','b15 b14 turtle','b02 b11 b08','b02 b08 b11','desert','a06 b02 b04','a07 a10 b01',
'a09 a10 a06','desert b04 a09','b14 b15 a02 b12','b01 b06 a07 b03','a08 b04 desert b15 b11','b03 b06 a09 a01 desert','musandam b11 b01 a08 salalah','a01 a06 b03 b05 b02'
].map(s=>s.split(' '))
const labels=['All|الكل','Mountains|الجبال','Wadis|الأودية','Heritage|التراث','Marine life & coast|البحر والسواحل','Muscat|مسقط']
let filter=0,group=0,album=[],pos=0
const filtered=()=>Object.keys(media).filter(k=>!filter||media[k][1].includes(String(filter)))
function gallery(n=filter,p=group){
 filter=n
 const list=filtered(),limit=size()===3?8:4,total=Math.ceil(list.length/limit)
 group=Math.max(0,Math.min(total-1,p))
 $('#filters').innerHTML=labels.map((x,i)=>`<button aria-pressed="${n===i}" class="${n===i?'on':''}" onclick="gallery(${i},0)">${tr(x)}</button>`).join('')
 $('#photos').innerHTML=list.slice(group*limit,(group+1)*limit).map((k,i)=>`<button onclick="photo(${group*limit+i})">${img(k,tr(media[k][2]))}<span>${tr(media[k][2])}</span></button>`).join('')
 $('#gp').innerHTML=total>1?`<button onclick="gallery(filter,group-1)" ${group===0?'disabled':''}>${t('Previous','السابق')}</button><span aria-live="polite">${group+1} / ${total}</span><button onclick="gallery(filter,group+1)" ${group===total-1?'disabled':''}>${t('Next','التالي')}</button>`:''
}
const light=document.createElement('dialog')
light.id='light'
document.body.append(light)
function photo(i){album=filtered();pos=i;expandPhoto()}
function expandPhoto(){
 light.innerHTML=`<button class="close circle" aria-label="${t('Close','إغلاق')}" onclick="light.close()">×</button>${viewer(true)}`
 light.showModal()
}
light.addEventListener('close',()=>{if(dialog.open&&dialog.querySelector('.frame'))drawFrame(dialog)})
function viewer(big=false){
 return `<div class="viewer"><div class="frame">${frame(big)}</div>${album.length>1?`<button class="prior circle" aria-label="${t('Previous photo','الصورة السابقة')}" onclick="movePhoto(-1)">${icon('M15 5L8 12L15 19')}</button><button class="after circle" aria-label="${t('Next photo','الصورة التالية')}" onclick="movePhoto(1)">${icon('M9 5L16 12L9 19')}</button>`:''}</div>`
}
function frame(big){
 const k=album[pos],caption=media[k]?tr(media[k][2]):tr(({desert:'Wahiba Sands|رمال وهيبة',shams:'Jebel Shams|جبل شمس',sur:'Sur|صور',wadi:'Wadi scenery|منظر الوادي',turtle:'Turtle watching|مشاهدة السلاحف',musandam:'Musandam|مسندم',salalah:'Salalah|صلالة'})[k])
 const picture=`<img src="${pathFor(k)}" alt="${caption}">`
 return (big?picture:`<button aria-label="${t('Enlarge photo','تكبير الصورة')}" onclick="expandPhoto()">${picture}</button>`)+`<div class="legend" aria-live="polite">${caption}<bdi dir="ltr">${pos+1} / ${album.length}</bdi></div>`
}
function drawFrame(el){el.querySelector('.frame').innerHTML=frame(el===light)}
function movePhoto(step){pos=(pos+step+album.length)%album.length;drawFrame(light.open?light:dialog)}
let touch
document.addEventListener('touchstart',e=>{touch=e.touches.length===1&&e.target.closest('.viewer,#home')?e.touches[0]:null},{passive:true})
document.addEventListener('touchend',e=>{
 if(!touch)return
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 touch=null
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.6){
 const advance=e.target.closest('.viewer')?movePhoto:scenery
 advance((dx<0?1:-1)*(ar?-1:1))
 }
},{passive:true})
document.addEventListener('keydown',e=>{
 if((light.open||dialog.open&&dialog.querySelector('.viewer'))&&['ArrowLeft','ArrowRight'].includes(e.key)){
 e.preventDefault();movePhoto((e.key==='ArrowRight'?1:-1)*(ar?-1:1))
 }
})
const quote=(i=-1)=>`<button class="btn" onclick="plan(${i})">${t('Request a Quote','اطلب عرض سعر')}</button>`
const img=(k,alt)=>`<img src="${pathFor(k)}" alt="${alt}" loading="lazy">`
function scenery(n){
const views=innerWidth<=720?['a02','a09','b07','a01']:['hero','b11','b03','b04']
slide=(slide+n+4)%4
$('#home').style.backgroundImage=`linear-gradient(${ar?270:90}deg,rgba(4,26,23,.72),rgba(5,25,23,.04) 88%),linear-gradient(transparent 70%,#041b1844),url(${pathFor(views[slide])})`
$('#place').textContent=tr(media[views[slide]]?.[2]||'Wadi Shab|وادي شاب')
}
function render(){
document.documentElement.dir=ar?'rtl':'ltr'
document.documentElement.lang=ar?'ar':'en'
$('main').innerHTML=`
<header><a class="logo" href="#home"><svg width="52" height="52" viewBox="0 0 58 52" fill="none" stroke="currentColor" stroke-width="2"><circle cx="35" cy="15" r="8" stroke="#b47a37"/><path d="M2 38L21 12 38 34M13 36L25 19M32 26L43 19 56 38M3 43Q17 36 29 41T55 42M11 48Q23 44 32 47T48 48"/></svg><div>Oman Private Tours<small>By Abdullah Alsadi</small></div></a>
<nav onclick="this.classList.remove('open')">${['home','tours','services','about','gallery','reviews','contact'].map((id,i)=>`<a href="#${id}">${tr(['Home|الرئيسية','Tours|الجولات','Services|الخدمات','About Us|من نحن','Gallery|الصور','Reviews|التقييمات','Contact|تواصل معنا'][i])}</a>`).join('')}</nav>
<div class="actions"><button onclick="ar=!ar;render()">${t('العربية','English')}</button>${quote()}<button class="menu" aria-label="Menu" onclick="$('nav').classList.toggle('open')">${icon('M2 5H22M2 12H22M2 19H22')}</button></div></header>
<section id="home"><small>${t('Private tours by Abdullah Alsadi','جولات خاصة مع عبدالله السعدي')}</small>
<h1>${t('Discover Oman with<br>Your Local Guide.','اكتشف عُمان مع<br>مرشدك المحلي.')}</h1>
<div class="actions"><a class="btn light" href="#tours">${t('Explore Tours','اكتشف الجولات')}</a><button class="btn outline" onclick="plan()">${t('Plan Your Trip','خطط لرحلتك')}</button></div>
<div class="control"><button class="circle" aria-label="Previous" onclick="scenery(-1)">${icon('M15 5L8 12L15 19')}</button><button class="circle" aria-label="Next" onclick="scenery(1)">${icon('M9 5L16 12L9 19')}</button>　${icon('M12 22Q-4 3 12 2Q28 3 12 22M15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0',18)}<span id="place"></span></div></section>
<section id="tours"><div class="row"><h2>${t('Private tours in Oman','جولات خاصة في عُمان')}</h2><div class="tabs"></div></div><div id="cards" class="grid"></div><div id="pager"></div></section>
<section id="about" class="split dark">${img('abdullah',t('Abdullah Alsadi, Omani tour guide','عبدالله السعدي، مرشد سياحي عُماني'))}<div><small>${t('Your local guide','مرشدك المحلي')}</small><h2>${t('Meet Abdullah Alsadi','تعرّف على عبدالله السعدي')}</h2>
<p class="intro">${t('I was born and raised in Oman. Since 2020, I’ve been guiding travellers from around the world through the country I call home. Every year, I welcome guests from more places.','وُلدت ونشأت في عُمان، ومنذ عام 2020 أصطحب زوّارًا من مختلف أنحاء العالم في جولات للتعرّف على بلدي. وفي كل عام أستقبل ضيوفًا من بلدان جديدة.')}</p>
<p>${t('I’m based in Muscat and licensed by the Ministry of Heritage and Tourism. When we plan a trip, I start by asking what you’d like to spend time doing. You might want a slow morning exploring Nizwa’s souq, a swim in Wadi Bani Khalid or an evening watching the sun set over Wahiba Sands.','أقيم في مسقط وأحمل ترخيصًا من وزارة التراث والسياحة. أبدأ التخطيط لرحلتكم بسؤالكم عمّا تحبون أن تقضوا وقتكم فيه. قد تختارون صباحًا هادئًا في سوق نزوى أو السباحة في وادي بني خالد أو مشاهدة الغروب فوق رمال وهيبة.')}</p>
<p>${t('My brothers and close friends are experienced local guides who work alongside me. Whether you’re travelling alone, as a couple, with family or in a private group, we adapt the pace and stops to suit you.','يعمل معي إخوتي وأصدقائي المقرّبون، وهم مرشدون محليون ذوو خبرة. سواء كنتم تسافرون بمفردكم أو كزوجين أو مع العائلة أو ضمن مجموعة خاصة، نختار المحطات ووتيرة الرحلة بما يناسبكم.')}</p>
<p>${t('General tour guide licence · English · Valid until 28 December 2028</p><p>Our team offers tours in English and Arabic. French, Italian and Spanish are available upon request.','رخصة مرشد سياحي عام · الإنجليزية · سارية حتى 28 ديسمبر 2028</p><p>يقدم فريقنا الجولات بالعربية والإنجليزية، والفرنسية والإيطالية والإسبانية عند الطلب.')}</p></div></section>
<section id="services"><h2>${t('Tours & Services','الجولات والخدمات')}</h2><div class="split">${regions.map(([k,v,desc],i)=>`<article>${img(k,tr(v))}<h3>${tr(v)}</h3><p>${tr(desc)}</p>${quote(22+services.length+i)}</article>`).join('')}</div></section>
<section class="split" id="transport" style="padding-top:0">${[0,4].map((a,i)=>`<div><h3>${i?t('Guides & travel services','الإرشاد وخدمات السفر'):t('Private transport','النقل الخاص')}</h3><div class="list">${services.slice(a,a+4).map((x,j)=>`<button onclick="plan(${22+a+j})">${tr(x)} <span>＋</span></button>`).join('')}</div></div>`).join('')}</section>
<section id="gallery" class="pale"><h2>${t('Oman in pictures','عُمان بالصور')}</h2><div class="tabs" id="filters"></div><div class="grid gallery" id="photos"></div><div id="gp"></div></section>
<section class="center" id="reviews">
<small>Oman Private Tours · Abdullah Alsadi</small>
<h2>${t('Guest reviews','تقييمات الضيوف')}</h2>
<p>${t('Read about other travellers’ experiences with Abdullah and his team, or share your own on Google Maps.','اقرأ تجارب المسافرين مع عبدالله وفريقه أو شارك تجربتك على خرائط جوجل.')}</p>
<a class="btn light" target="_blank" rel="noopener noreferrer" href="${reviewURL}">${t('Read reviews on Google Maps','اقرأ التقييمات على خرائط جوجل')}</a>
</section>
<footer id="contact" class="split"><div><small>Muscat · Oman</small><h2>${t('Plan your private tour','خطط لجولتك الخاصة')}</h2><p>${t('Your quote depends on destinations, duration, group size and services. We accept cash and bank transfers.','يعتمد السعر على الوجهات والمدة وعدد الضيوف والخدمات. نقبل الدفع نقدًا أو بالتحويل البنكي.')}</p><button class="btn light" onclick="plan()">${t('Request a Quote','اطلب عرض سعر')}</button></div>
<div><a href="${wa}">WhatsApp</a><a dir="ltr" href="tel:+96894954443">+968 9495 4443</a><a href="mailto:${email}">${email}</a><a dir="ltr" href="https://www.instagram.com/omani1_guide/">Instagram · @omani1_guide</a><a href="${google}">Oman Private Tour Guide – Abdullah Alsadi</a></div></footer>
<a class="wa" aria-label="WhatsApp" target="_blank" href="${wa}">${chat}</a>`
scenery(0);route()
}
function duration(i){
let n=tours[i][2]
return n===-1?t('Overnight','ليلة واحدة'):n?n+t(' hours',' ساعات'):t('Flexible itinerary','برنامج مرن')
}
let page=0
const size=()=>innerWidth<=720?1:innerWidth<=1100?2:3
function route(){
 const current=['home','tours','services','about','gallery','reviews','contact'].find(k=>location.hash==='#'+k)||'home'
 if(dialog.open)dialog.close()
 document.querySelectorAll('main>section,main>footer').forEach(el=>el.hidden=(el.id==='transport'?'services':el.id)!==current)
 document.querySelectorAll('nav a').forEach(a=>{
 if(a.hash==='#'+current)a.setAttribute('aria-current','page')
 else a.removeAttribute('aria-current')
 })
 document.title=$('nav a[aria-current]').textContent+' | Oman Private Tours – By Abdullah Alsadi'
 catalog(tab,page)
 gallery()

 window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
let lastSize=size()
window.addEventListener('resize',()=>{
 const count=size()
 if(lastSize!==count){page=Math.floor(page*lastSize/count);lastSize=count;catalog(tab,page);gallery();scenery(0)}
})
function catalog(n,requested=0){
tab=n
$('.tabs').innerHTML=['Day Tours|جولات يومية','Special Tours|جولات خاصة','Multi-Day Tours|عدة أيام'].map((s,i)=>`<button class="${n===i?'on':''}" onclick="catalog(${i})">${tr(s)}</button>`).join('')
const indices=tours.map((_,i)=>i).filter(i=>(i<9?0:i<14?1:2)===n)
const count=size(),total=Math.ceil(indices.length/count)
page=Math.max(0,Math.min(requested,total-1))
$('#cards').innerHTML=indices.slice(page*count,(page+1)*count).map(i=>`<button class="tile" onclick="detail(${i})">${img(albums[i][0],'')}<span>${duration(i)}</span>${tr(tours[i][1])}</button>`).join('')
$('#pager').innerHTML=`<button onclick="catalog(tab,page-1)" ${page===0?'disabled':''}>${t('Previous','السابق')}</button><span aria-live="polite">${t('Page','صفحة')} ${page+1} ${t('of','من')} ${total}</span><button onclick="catalog(tab,page+1)" ${page===total-1?'disabled':''}>${t('Next','التالي')}</button>`
}
function show(html){
dialog.innerHTML='<button class="circle close" aria-label="Close" onclick="dialog.close()">×</button>'+html
if(!dialog.open)dialog.showModal()
dialog.scrollTop=0
}
function detail(i){
let [k,v,n,d]=tours[i];album=albums[i];pos=0
show(`<small>${duration(i)}</small><h2>${tr(v)}</h2>${viewer()}<p>${tr(d)}</p>
${i<5||i===7||i===8?`<b>${t('Private land tours generally include','تشمل الجولات البرية الخاصة عادةً')}</b><p>${t('A professional guide, private 4×4, hotel pickup and drop-off, fuel, parking and bottled water.','مرشدًا محترفًا وسيارة دفع رباعي خاصة والتوصيل من وإلى الفندق والوقود ومواقف السيارات ومياه الشرب.')}</p><b>${t('Generally excluded','لا تشمل عادةً')}</b><p>${t('Entrance fees, meals, accommodation at hotels or camps, optional activities and personal expenses.','رسوم الدخول والوجبات والإقامة في الفنادق أو المخيمات والأنشطة الاختيارية والمصاريف الشخصية.')}</p>`:t('Ask Abdullah to confirm inclusions and exclusions for your chosen dates.','اطلب من عبدالله تأكيد ما يشمله السعر وما لا يشمله حسب تواريخك.')}
<p>${t('Timing is approximate and may vary with your preferences and travel conditions.','المدة تقريبية وقد تختلف حسب تفضيلاتكم وظروف السفر.')}</p>${quote(i)}`)
}
function plan(i=-1){
if(i>=0)selected.add(i)
const field=(label,key,type='text',attrs='')=>`<label>${tr(label)}<input name="${key}" type="${type}" ${attrs}></label>`
show(`<h2>${t('Request a Quote','اطلب عرض سعر')}</h2><form>
<details class="wide" ${selected.size?'':'open'}><summary>${t('Choose tours & services','اختر الجولات والخدمات')}</summary>${names.map((v,j)=>`<label><input type="checkbox" value="${j}" ${selected.has(j)?'checked':''} onchange="choose(this)">${tr(v)}</label>`).join('')}</details>
<strong class="wide" id="choices"></strong>
${field('Your name|الاسم','guest','text','required maxlength=80')}${field('Email or phone|البريد أو الهاتف','contact','text','required maxlength=120')}
${field('Start date|تاريخ البداية','start','date')}${field('End date|تاريخ النهاية','end','date')}
${field('Adults|البالغون','adults','number','required min=1 value=2')}${field('Children|الأطفال','kids','number','required min=0 value=0')}
<label class="wide">${t('Guide language','لغة المرشد')}<select name="language">${['English|الإنجليزية','Arabic|العربية','French|الفرنسية','Italian|الإيطالية','Spanish|الإسبانية'].map((s,j)=>`<option ${j===+ar?'selected':''}>${tr(s)}${j>1?t(' (on request)',' (عند الطلب)'):''}</option>`).join('')}</select></label>
<label class="wide">${t('Pickup location, destinations or questions','مكان الانطلاق والوجهات أو الأسئلة')}<textarea name="notes" maxlength="500" rows="2"></textarea></label>
<p class="wide">${t('Review and send the message in WhatsApp or your email app. Abdullah will confirm availability and pricing.','راجع الرسالة وأرسلها عبر واتساب أو تطبيق البريد. سيؤكد عبدالله التوفر والسعر.')}</p>
<button class="btn" value="wa">WhatsApp</button><button class="btn" value="mail">${t('Email','البريد الإلكتروني')}</button></form>`)
choose()
let f=$('form'),today=new Date().toLocaleDateString('sv-SE')
f.start.min=f.end.min=today
f.start.onchange=()=>f.end.min=f.start.value||today
f.onsubmit=e=>{
e.preventDefault()
let p=Object.fromEntries(new FormData(f)),msg=[t('Private tour enquiry','طلب عرض سعر'),p.guest,p.contact,$('#choices').textContent,(p.start||t('Flexible','مرن'))+' — '+p.end,p.adults+t(' adults, ',' بالغين، ')+p.kids+t(' children',' أطفال'),p.language,p.notes].join('\n')
let body=encodeURIComponent(msg)
if(e.submitter?.value==='mail')location.href='mailto:'+email+'?subject=Oman%20Private%20Tours&body='+body
else window.open(wa+'?text='+body,'_blank','noopener')
}
}
function choose(el){
if(el)selected[el.checked?'add':'delete'](+el.value)
$('#choices').textContent=[...selected].map(i=>tr(names[i])).join(' · ')||t('Custom itinerary or general enquiry','برنامج مخصص أو استفسار عام')
}
render()
