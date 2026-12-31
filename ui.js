'use strict';
const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)], page=document.body.dataset.site, AI=page==='studio', SHOP=page==='store', LAB=page==='lab';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), money=n=>'C$'+n.toFixed(2), clamp=(n,max=999)=>Math.min(max,Math.max(1,Math.floor(Number(n)||1))), repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join(''), lookup=id=>DB.goods.find(x=>x.id===id), project=id=>DB.projects.find(x=>x.id===id);
const combined=location.protocol==='file:'&&location.pathname.includes('/'+new URL(CONFIG[page]).host+'/');
function url(site,path=''){return (combined?'../'+new URL(CONFIG[site]).host+'/index.html':CONFIG[site])+path}
all('[data-host]').forEach(a=>a.href=url(a.dataset.host,a.hash));
if(location.protocol==='file:')document.querySelector('.brand').href='index.html';
const opts=a=>a.map(x=>'<option>'+esc(x)+'</option>').join(''), unique=arr=>[...new Set(arr.filter(Boolean))], read=(key)=>{try{let r=JSON.parse(localStorage.getItem('cellio2-'+key));return Array.isArray(r)?r:[]}catch{return []}};
const save=(key,v)=>{try{localStorage.setItem('cellio2-'+key,JSON.stringify(v));return true}catch{return false}};
let saved=read('saved'),cart=read('quote').filter(x=>x&&lookup(x.id)&&Number.isInteger(x.qty)&&x.qty>0&&typeof x.variant==='string'),drafts=read('briefs'),timer,mode='',index=0,playing=false;
function toast(msg){$('toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2800)}
function show(tag,name,body,type='detail'){
 if(playing)$('play').click();
 mode=type;$('dtag').textContent=tag;$('content').innerHTML='<h2 id="dialogtitle">'+esc(name)+'</h2>'+body;
 if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0;
}
function closeModal(){if($('modal').open)$('modal').close()}
$('modal').addEventListener('click',e=>{if(e.target===$('modal')&&e.clientX>0){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()}});
function download(name,body){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function message(title,body){
 show('Review before sending',title,'<p>Nothing has been sent. Open your email app or download this text and send it to <b>'+esc(CONFIG.email)+'</b>. Attach any relevant drawings in your email app.</p><label>Message<textarea id="message" class="request">'+esc(body)+'</textarea></label><div class="actions"><a id="mail" class="btn">Open email app ↗</a><button class="outline" data-act="download">Download text</button><button class="text" data-act="copy">Copy</button></div><p class="muted" id="length"></p>','message');
 function mail(){let link='mailto:'+CONFIG.email+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent($('message').value);$('mail').href=link;$('mail').hidden=link.length>1900;$('length').textContent=link.length>1900?'This message is long. Copy or download it to avoid email truncation.':''}
 $('message').oninput=mail;mail()
}
function brief(n=-1,listing=false){
 let x=drafts[n]||{};listing=x.listing??listing;
 show(listing?'Marketplace review':'Custom prototyping',listing?'Propose a project':'Start a project','<p>Describe the task and the size or fit that matters. Contact details are optional. Send drawings separately.</p><form class="form" id="brief"><label class="full">Project name<input required maxlength="100" name="title" value="'+esc(x.title)+'" placeholder="e.g. Rover controller mount"></label><label>Division<select name="division">'+opts(Object.values(DB.div))+'</select></label><label>Quantity<input type="number" min="1" max="10000" required name="qty" value="'+esc(x.qty||1)+'"></label><label class="full">What should it do?<textarea required name="body" maxlength="3000" placeholder="Function, dimensions, hardware, budget and timeline">'+esc(x.body)+'</textarea></label><label class="full">Name or organization (optional)<input name="org" maxlength="100" value="'+esc(x.org)+'"></label><div class="full actions"><button class="btn" value="email">Review email →</button>'+(AI?'<button value="save" class="outline">Save on device</button>':'')+'</div><span class="error full" id="err"></span></form>');
 const form=$('brief');
 if(AI){
  const panel=document.createElement('div');panel.className='full suggestions';form.elements.body.parentElement.after(panel);
  function suggest(){
   const phrase=(form.elements.title.value+' '+form.elements.body.value).toLowerCase();
   const matches=unique([[/rover|robot car|buggy/,['R03','tt','b41','hc']],[/display|screen|touch|timer|desk companion|taby/,['b01','b07','case']],[/voice|speech|talking/,['b13','b19']],[/vision|camera|recognition/,['b21','b27']],[/servo|robot arm|robotic arm/,['sg90','b47','R01']],[/batch|counter|counting/,['M09','ir','uno']],[/distance|ultrasonic/,['hc','R04']],[/temperature|weather|humidity/,['temp','b31']],[/gear|ratio/,['E01']],[/bridge/,['E02']],[/motor|wheel/,['tt','motor']],[/mount|case|enclosure/,['screws','insert']],[/cable|wire|wiring/,['wire','plug']],[/printer|printing|filament/,['pla','petg']]].flatMap(([test,ids])=>test.test(phrase)?ids:[])).slice(0,6);
   panel.innerHTML=matches.length?'<b>Parts to consider</b><small>Keyword suggestions. Compare alternatives and verify fit. Add any choices to your brief.</small>'+matches.map(id=>'<a href="'+url('store','#item/'+id)+'" target="_blank" rel="noopener">'+esc(lookup(id).name)+' ↗</a>').join(''):'<small>Try “rover”, “desk companion” or “weather station” to see related parts.</small>'
  }
  form.elements.title.oninput=form.elements.body.oninput=suggest;suggest()
 }
 if(x.division)form.elements.division.value=x.division;
 form.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(form));v.listing=listing;if(!v.title.trim()||!v.body.trim()){$('err').textContent='Enter a project name and description.';return}
 if(e.submitter?.value==='save'){let a=drafts.slice();a[n<0?a.length:n]=v;if(!save('briefs',a)){$('err').textContent='Browser storage unavailable. Choose Review email to download.';return}drafts=a;drawDrafts();closeModal();go('#market');toast('Project saved on this device');return}
 message('Cellio '+(listing?'listing review':'prototype request')+' — '+v.title,[v.title,v.division,'Quantity: '+v.qty,v.body,v.org].join('\n\n'))}
}
function drawDrafts(){$('drafts').innerHTML='<h3>My local drafts</h3>'+(drafts.length?drafts.map((d,i)=>'<div class="listrow"><div><b>'+esc(d.title)+'</b><small>'+esc(d.division)+'</small></div><div class="controls"><button class="text" data-edit="'+i+'">Edit</button><button class="remove" data-drop="'+i+'">Delete</button></div></div>').join(''):'<p>Save a new project on this device and it will appear here.</p>')+'<button class="text" data-act="brief">＋ New project</button>'}
function calc(){
 let mats=DB.goods.filter(x=>x.colors);$('material').innerHTML=mats.map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join('');
 function update(){const q=+$('qty').value,g=+$('grams').value,w=+$('waste').value,t=+$('mins').value,p=+$('printers').value,m=lookup($('material').value);
 let valid=[q,g,t,p].every(n=>Number.isInteger(n)&&n>0&&n<=1000000)&&q<=10000&&$('waste').value!==''&&w>=0&&w<=100;
 $('order').hidden=!valid;if(!valid){$('result').textContent='Enter whole positive print values and an allowance from 0 to 100%.';return}
 let kg=q*g*(100+w)/100000,sp=Math.ceil(kg),hours=Math.ceil(q/p)*t/60;
 $('result').innerHTML='<b>'+sp+' × 1 kg spool'+(sp===1?'':'s')+'</b><p>'+kg.toFixed(3)+' kg including allowance<br>'+hours.toFixed(1)+' hours elapsed · '+money(m.price*sp)+'</p>';
 $('order').href=url('store','#item/'+m.id+'/'+Math.min(99999,sp));$('order').textContent=sp>99999?'Ask for a bulk quote':'Request '+sp+' spool'+(sp===1?'':'s')+' →';if(sp>99999)$('order').href='mailto:'+CONFIG.email+'?subject=Bulk%20filament%20quote'
 }
 document.querySelector('.calc').addEventListener('input',update);update();return update
}
const updateCalc=SHOP?null:calc();
if(LAB){
 $('grades').innerHTML=DB.goods.map((x,i)=>'<details '+(i?'':'open')+'><summary>'+esc(x.name)+'</summary><p>'+esc(x.desc)+' '+esc(x.hint)+'</p><a class="text" href="'+url('store','#item/'+x.id)+'">View options ↗</a></details>').join('');
 all('#grades details').forEach((d,i)=>d.ontoggle=()=>{if(d.open){all('#grades details').forEach(k=>{if(k!==d)k.open=false});$('reel').src='assets/'+DB.goods[i].img}})
}
function gear(n,r,light,deep,id,cx,cy,phase){
 const pt=(a,d)=>[Math.cos(a)*d,Math.sin(a)*d].map(n=>n.toFixed(2)).join(' ');
 let edge=repeat(n,k=>[[-.5,-10],[-.35,-10],[-.19,3],[-.12,8],[.12,8],[.19,3],[.35,-10]].map(([t,d])=>pt((k+t)*2*Math.PI/n,r+d)).join(' ')+' ');
 let shape='<polygon points="'+edge+'"/>'+repeat(6,k=>'<circle cx="'+(r*.61*Math.cos(k*Math.PI/3))+'" cy="'+(r*.61*Math.sin(k*Math.PI/3))+'" r="'+r*.19+'" fill="#101a34"/>')+'<circle r="'+(r*.28)+'" fill="none" stroke="'+deep+'" stroke-width="4"/><circle r="'+(r*.145)+'" fill="#101a34"/>';
 return '<g transform="translate('+cx+' '+cy+')"><g transform="rotate('+phase+')">'+repeat(11,k=>'<g transform="translate(0 '+(10-k)+')"><g class="'+id+'" fill="'+(k===10?light:deep)+'">'+shape+(k===10?'<circle r="5" cy="-'+r*.85+'" fill="#77f4d3"/>':'')+'</g></g>')+'</g></g>'
}
function gears(){
 $('gears').innerHTML=gear(18,77,'#e5edfa','#819cc9','smallGear',125,164,0)+gear(36,154,'#3868ff','#183cb6','bigGear',356,164,5);
 const s=all('.smallGear'),b=all('.bigGear');
 function turn(){let n=+$('turn').value;s.forEach(x=>x.setAttribute('transform','rotate('+n+')'));b.forEach(x=>x.setAttribute('transform','rotate('+(-n/2)+')'));$('deg').textContent=n+'° / '+(-n/2)+'°'}
 $('turn').oninput=turn;
 $('play').onclick=()=>{playing=!playing;$('play').textContent=playing?'Ⅱ':'▶';$('play').setAttribute('aria-label',playing?'Pause gear motion':'Start gear motion');let last=0;
 function frame(t){if(!playing)return;if(t-last>25){$('turn').value=(+$('turn').value+2)%720;turn();last=t}requestAnimationFrame(frame)}if(playing)requestAnimationFrame(frame)};
}
// Small schematic illustrations represent component families, not specific PCB layouts.
function diagram(x){
 let art='',screen=['Display','E-paper','Education'].includes(x.family);
 
 if(x.cat==='Boards'){
 let clr=({Display:'#172641','E-paper':'#3f516a',Controller:'#096c79',Vision:'#2746a1',Education:'#125da4',Motion:'#252f44',Linux:'#128261'})[x.family]||'#2b7093';
 art='<rect x="36" y="24" width="168" height="112" rx="9" fill="'+clr+'"/>'+repeat(2,i=>repeat(15,j=>'<circle cx="'+(50+10*j)+'" cy="'+(34+i*92)+'" r="3" fill="#ecc275"/><circle cx="'+(50+10*j)+'" cy="'+(34+i*92)+'" r="1.6" fill="#24313f"/>'))+'<rect x="27" y="65" width="26" height="30" rx="4" fill="#bfcae0"/>';
 if(screen)art+='<rect x="61" y="42" width="122" height="76" rx="6" fill="#0e1424"/><rect x="68" y="49" width="108" height="62" rx="2" fill="'+(x.family==='E-paper'?'#fff':'#2354fa')+'"/><path d="M80 87l20-16 16 14 19-22 18 11 12-14" stroke="#64dbbd" stroke-width="4" fill="none"/>';
 else art+='<rect x="68" y="54" width="53" height="52" rx="3" fill="#101a2c"/>'+repeat(9,j=>'<path d="M'+(73+5*j)+' 54v-7m0 59v7" stroke="#d4dfed" stroke-width="2"/>')+repeat(4,j=>'<rect x="'+(134+j*13)+'" y="56" width="7" height="18" fill="#e4e9f4"/><rect x="'+(134+j*13)+'" y="85" width="7" height="18" fill="#111d32"/>');
 if(x.family==='Vision')art+='<circle cx="95" cy="80" r="32" fill="#1a2633" stroke="#455979" stroke-width="6"/><circle cx="95" cy="80" r="15" fill="#205387"/><circle cx="90" cy="74" r="5" fill="white"/>';
 }else if(x.cat==='Cables'||x.id==='tie')art=repeat(5,j=>'<g transform="translate('+(j*8)+' '+(-j*5)+')"><path d="M37 62C28 174 184 174 172 62" stroke="'+['#162136','#2364e2','#e4a932','#e23f61','#137960'][j]+'" fill="none" stroke-width="6"/>'+repeat(2,k=>'<rect x="'+(32+k*135)+'" y="38" width="10" height="26" fill="#152033"/>')+'</g>');
 else if(x.cat==='Motion')art='<path d="M90 110C170 145 25 165 32 89" stroke="#152231" fill="none" stroke-width="5"/><rect x="54" y="54" width="132" height="57" rx="8" fill="#214bba"/><rect x="48" y="55" width="140" height="10" rx="3" fill="#386dff"/><circle cx="146" cy="80" r="43" fill="#162034"/><circle cx="146" cy="80" r="32" fill="#2868e9"/><circle cx="146" cy="80" r="12" fill="#dae3fb"/>';
 else if(x.id==='temp'||x.id==='ir')art='<rect x="60" y="34" width="120" height="90" rx="9" fill="#176887"/><rect x="84" y="49" width="45" height="43" rx="4" fill="#a9c5d9"/><circle cx="109" cy="68" r="5" fill="#1e3458"/>'+repeat(5,i=>'<rect x="'+(79+i*20)+'" y="107" width="7" height="31" fill="#d1ae5b"/>');
 else if(x.cat==='Sensors')art='<rect x="39" y="46" width="162" height="76" rx="3" fill="#0a709f"/>'+repeat(2,j=>'<circle cx="'+(82+j*77)+'" cy="82" r="31" fill="#333f52" stroke="#b3c2db" stroke-width="8"/><circle cx="'+(82+j*77)+'" cy="82" r="20" stroke="#6982a2" stroke-dasharray="1 3" fill="none" stroke-width="14"/>');
 else if(x.id==='bread'||x.id==='micro')art='<rect x="30" y="26" width="180" height="108" fill="white" rx="5"/>'+repeat(10,j=>repeat(20,i=>'<rect x="'+(40+8.3*i)+'" y="'+(33+j*9+(j>=5?9:0))+'" width="3" height="3" fill="#4c6595"/>'));
 else art=repeat(3,j=>'<g transform="translate('+(58+j*60)+' '+(95-j%2*23)+')"><path d="M-30 -16l30 -16 30 16v32L0 32l-30 -16z" fill="'+(x.id==='insert'?'#dbaa56':'#7e96bb')+'"/><path d="M-30 -16L0 0l30 -16L0 -32z" fill="#d4e2fa"/><ellipse cy="-16" rx="13" ry="7" fill="#23375a"/></g>');
 return '<svg aria-hidden="true" viewBox="0 0 240 160"><g transform="rotate(-12 120 80)">'+art+'</g></svg>'
}
const showRefs=CONFIG.showReferencePhotos!==false;
// Spool photos already carry the printed logo. Third-party reference photos stay unbranded.
const printed=x=>x.colors||x.id==='bundle';
function visual(x){if(x.photo&&!showRefs)return '<div class="visual">'+diagram(x)+'</div>';if(x.photo&&showRefs)return '<div class="visual reference"><img loading="lazy" src="assets/'+esc(x.img)+'" alt="'+esc(x.name)+' reference image"><span>Reference image</span></div>';return '<div class="visual">'+(x.img?'<img loading="lazy" src="assets/'+esc(x.img)+'" class="'+(x.code||x.concept||printed(x)?'':'part')+'" alt="">'+(printed(x)?'':'<i class="made"></i>'):diagram(x))+'</div>'}
let filter='',limit=12,onlySaved=false,boardLimit=5;
const cats=AI?Object.values(DB.div):['Prototype kits','Boards','Filament','Motion','Sensors','Hardware','Cables','Printer parts','Equipment','Bulk packs','Accessories'];
const covers=['A22','R03','M09','E01','b01','pla','sg90','hc','wire','hotend'];
function sub(){
 let opt=AI?['Prototype design','Concept']:filter==='Boards'?unique(DB.goods.filter(x=>x.cat==='Boards').map(x=>x.family||'Controller')).sort():Object.values(DB.div);
 $('sub').innerHTML='<option value="">'+(AI?'All stages':filter==='Boards'?'All board types':'All divisions')+'</option>'+opts(opt);
 $('sub').hidden=SHOP&&!!filter&&!['Boards','Prototype kits'].includes(filter);
}
function reset(f='',only=false){
 filter=f;onlySaved=only;limit=12;$('find').value='';$('sort').value='';sub();render()
}
function render(){
 const term=$('find').value.trim().toLowerCase(),sort=$('sort').value,refine=$('sub').value;
 $('chips').innerHTML=['',...cats].map(c=>{const inside=(AI?DB.projects:DB.goods).filter(x=>!c||c===(AI?x.div:x.cat)),cover=inside.find(x=>covers.includes(x.id))||inside[0];
 return '<button class="chip" aria-pressed="'+(filter===c&&!onlySaved)+'" data-category="'+esc(c)+'">'+(c&&cover?visual(cover).replace(/alt="[^"]*"/,'alt=""').replace('<span>Reference image</span>',''):'')+'<span>'+esc(c||(AI?'All projects':'All parts'))+'<small>'+inside.length+(AI?' project':' item')+(inside.length===1?'':'s')+'</small></span></button>'}).join('');
 const mapDiv={'Machines':DB.div.M,'Robotics':DB.div.R,'Education':DB.div.E};
 let a=(AI?DB.projects:DB.goods).filter(x=>{let div=mapDiv[x.div]||x.div||x.cat;
 return (!onlySaved||saved.includes(x.id))&&(!filter||filter===(AI?x.div:x.cat))&&(!refine||refine===(AI?(x.concept?'Concept':'Prototype design'):filter==='Boards'?x.family||'Controller':div))&&[x.name,x.id,x.cat,x.desc,x.family,x.spec,x.div,...(x.parts||[])].join(' ').toLowerCase().includes(term)});
 if(!sort&&!filter){let priority=AI?['E01','R03','A22','M09','arm','E02','M05','R04','bot','M08','A01','weather']:['pla','R03','b01','E01','petg','M09','b41','A22','bundle','hc','sg90','wire'];a.sort((a,b)=>rank(a)-rank(b));function rank(x){return priority.includes(x.id)?priority.indexOf(x.id):1000}}
 if(sort==='az')a.sort((x,y)=>x.name.localeCompare(y.name));
 if(sort==='low'||sort==='high')a.sort((x,y)=>!x.price&&!y.price?0:!x.price?1:!y.price?-1:(x.price-y.price)*(sort==='low'?1:-1));
 $('status').textContent=(onlySaved?'Saved • ':'')+a.length+(AI?' projects':' items')+' / '+Math.min(limit,a.length)+' shown';
 $('grid').innerHTML=a.slice(0,limit).map(x=>'<button class="card" data-item="'+x.id+'">'+visual(x)+'<div class="meta"><div class="kind">'+esc(AI?(x.concept?'Concept':'Prototype')+' / '+x.div:x.cat==='Boards'?'Boards / '+(x.family||'Controller'):x.cat)+'</div><h3>'+esc(x.name)+'</h3><p>'+esc(x.spec)+'</p>'+(x.colors?'<div class="dots">'+x.colors.map(i=>'<i style="background:'+DB.colors[i][1]+'"></i>').join('')+'<small>'+x.colors.length+(x.colors.length===1?' colour':' colours')+'</small></div>':'')+'<div class="price">'+(AI?'Open project':x.price?'<b>'+money(x.price)+' <small>est.</small></b>':'<small>Price by quote</small>')+' <span class="cta">'+(AI?'→':'View &amp; add')+'</span></div></div></button>').join('')||'<p class="full">'+(onlySaved?'No matching saved projects. Open a project and select Save project.':'No matches. Try a broader term or clear the filters.')+'</p>';
 $('more').hidden=a.length<=limit;
}
function findBoard(){
 let q=$('bn').value.toLowerCase().trim();
 let a=DB.goods.filter(x=>x.family&&(!$('bf').value||x.family===$('bf').value)&&(!$('skill').value||x.hint.includes($('skill').value+' integration'))&&[x.name,x.spec,x.desc].join(' ').toLowerCase().includes(q));
 $('matches').innerHTML='<p>'+a.length+' matching options</p>'+a.slice(0,boardLimit).map(x=>'<div class="listrow"><div class="boardline">'+(showRefs?'<img class="boardpic" loading="lazy" src="assets/'+esc(x.img)+'" alt="Reference image">':'')+'<div><b>'+esc(x.name)+'</b><small>'+esc(x.spec)+' · '+esc(x.desc)+'</small></div></div><a class="text" href="'+url('store','#item/'+x.id)+'">View board ↗</a></div>').join('');
 $('moreboards').hidden=a.length<=boardLimit
}
function share(id){
 const a=CONFIG[page]+(AI?'#project/':'#item/')+id;
 const wrap=document.createElement('div');wrap.className='permalink';
 wrap.innerHTML='<button class="text" type="button">Copy public link</button><input aria-label="Public link" readonly hidden>';
 const b=wrap.querySelector('button'),field=wrap.querySelector('input');
 if(!b||!field)return;
 b.onclick=async()=>{try{await navigator.clipboard.writeText(a);b.textContent='Link copied'}catch{field.hidden=false;field.value=a;field.select();b.textContent='Select and copy this link'}};
 $('content').append(wrap)
}
function supportBox(x){
 return '<div class="assist"><strong>Live help is included</strong><p>Ask us to check this part before you order. We’ll help you set it up and troubleshoot it in use. Live sessions are scheduled by email.</p><a class="text" href="'+url('studio','#support/'+x.id)+'">Ask about '+esc(x.id.toUpperCase())+' ↗</a></div>'
}
function openProject(x){
 if(!x)return;
 let idea=x.concept,ed=x.code==='E'&&!idea;
 show((idea?'Concept':x.id)+' / '+x.div,x.name,visual(x)+'<p>'+esc(x.desc)+'</p><div class="actions"><a class="btn" href="#workspace/'+x.id+'">Use in workspace</a><button class="outline" id="star" data-save="'+x.id+'">'+(saved.includes(x.id)?'♥ Saved':'♡ Save project')+'</button><button class="outline" data-bom="'+x.id+'">Download parts list</button></div><h3>'+(idea?'Suggested parts':'Printed parts per set')+'</h3><ul>'+x.parts.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul><p>'+esc(x.extra)+'</p>'+(idea?'<p>Planning example · '+x.grams+' g of material per set.</p>':'<p>Starting slicer profile · '+esc(x.profile)+'</p><h3>Assembly notes</h3><p>'+esc(x.assembly)+'</p>')+'<div class="box"><b>Before you build</b><p>'+esc(x.check)+' '+esc(x.hint)+'</p></div>'+(ed?'<a class="text" href="assets/'+x.id+'-Student.html" target="_blank" rel="noopener">Open printable worksheet ↗</a>':'')+'<div class="actions">'+(idea?'<button class="btn" data-design="'+x.id+'">Ask the lab</button>':'<a class="btn" href="'+url('store','#item/'+x.id)+'">View kit in store ↗</a>')+'<button class="outline" data-plan="'+x.id+'">Plan a batch</button></div>'+(x.related.length?'<h3>Related parts</h3><small>Optional examples, quoted separately. Confirm fit before ordering.</small>'+x.related.map(i=>'<div class="listrow"><div>'+esc(lookup(i).name)+'</div><a class="text" href="'+url('store','#item/'+i)+'">View ↗</a></div>').join(''):'')+'<p class="muted">Prototype preview. Physical validation is pending.</p><a class="text" href="#support/'+x.id+'">Get project support ↗</a>');share(x.id);
}
if(AI){gears();drawDrafts();$('bf').innerHTML='<option value="">All board types</option>'+opts(unique(DB.goods.map(x=>x.family)).sort());['bf','skill','bn'].forEach(id=>$(id).oninput=()=>{boardLimit=5;findBoard()});findBoard()}
if(!LAB){['find','sort','sub'].forEach(id=>$(id).oninput=()=>{limit=12;render()});reset()}
function count(){if(SHOP)$('count').textContent=cart.reduce((a,r)=>a+r.qty,0)}
function persist(){count();return save('quote',cart)}
function product(x,q=1){
 if(!x)return;
 let color=x.colors?.[0],blend=[0,0,0,5,0,0],mix=x.id==='bundle';
 show(x.cat+' / '+x.id,x.name,visual(x)+(x.photo&&showRefs?'<p class="sourcehint">Reference image only. Revision and included parts may differ. <a href="'+esc(x.photo)+'" target="_blank" rel="noopener noreferrer">Image source ↗</a></p>':'')+'<div class="by"><b>'+esc(x.spec)+'</b><b class="price">'+(x.price?'Est. '+money(x.price):'Price on request')+'</b></div><p>'+esc(x.desc)+'</p>'+(x.hint?'<p class="muted">'+esc(x.hint)+'</p>':'')+(x.url?'<a class="text" href="'+esc(x.url)+'" target="_blank" rel="noopener">Manufacturer reference ↗</a>':'')+(x.code?'<a class="text" href="'+url('studio','#project/'+x.id)+'">Project &amp; test plan ↗</a>':'')+(x.colors?'<label id="selected"></label><div class="choices">'+x.colors.map(i=>'<button class="swatch" title="'+esc(DB.colors[i][0])+'" aria-label="'+esc(DB.colors[i][0])+'" data-color="'+i+'" style="background:'+DB.colors[i][1]+'"></button>').join('')+'</div>':'')+(x.opts?'<label>Option<select id="variant">'+opts(x.opts)+'</select></label>':'')+(mix?'<h3>Choose five spools</h3><p>Reduce a colour to make room for another.</p><div id="blend"></div>':'')+''+supportBox(x)+'<div class="actions"><label class="qty">'+(mix?'Packs':'Quantity')+'<input id="number" type="number" min="1" max="99999" value="'+clamp(q,99999)+'"></label><b id="subtotal"></b></div><div class="error" id="err"></div><div class="actions"><button class="btn" id="add">Add to quote list ＋</button><button class="outline" data-act="close">Keep browsing</button></div><p class="muted">Illustrative image. All specifications and prices need confirmation.</p>');
 share(x.id);
 const update=()=>{$('subtotal').textContent=x.price?'Est. '+money(clamp($('number').value,99999)*x.price):'Quoted by email'};update();$('number').oninput=update;
 if(x.colors){
 function paint(){$('selected').textContent='Colour · '+DB.colors[color][0];all('.swatch').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.color===color));document.querySelector('#content img').src='assets/'+(x.spool==='light'?'reel-light-':'reel-')+color+'.webp'}
 all('.swatch').forEach(b=>b.onclick=()=>{color=+b.dataset.color;paint()});paint()
 }
 if(mix){
 $('blend').innerHTML=DB.colors.map(([n,c],i)=>'<div class="listrow"><div><span class="dot" style="background:'+c+'"></span>'+n+'</div><div class="controls"><button class="circle" aria-label="Reduce '+n+'" data-blend="'+i+'">−</button><b id="mix'+i+'"></b><button class="circle" aria-label="Increase '+n+'" data-plus="'+i+'">+</button></div></div>').join('')+'<p id="mixed" aria-live="polite"></p>';
 function refresh(){blend.forEach((v,j)=>$('mix'+j).textContent=v);$('mixed').textContent=blend.reduce((a,b)=>a+b)+' / 5 selected'}
 refresh();all('[data-blend],[data-plus]').forEach(b=>b.onclick=()=>{let i=b.dataset.blend??b.dataset.plus;if(b.dataset.plus!=null){if(blend.reduce((a,b)=>a+b)>=5){$('mixed').textContent='Remove a spool before adding a different colour.';return}blend[i]++}else if(blend[i])blend[i]--;refresh();$('err').textContent=''})
 }
 $('add').onclick=()=>{
 const qty=+$('number').value;if(qty!==clamp(qty,99999)){$('err').textContent='Enter a whole quantity from 1 to 99,999.';return}
 if(mix&&blend.reduce((a,b)=>a+b)!==5){$('err').textContent='Choose exactly five spools.';return}
 let variant=mix?blend.map((v,j)=>v?v+' × '+DB.colors[j][0]:'').filter(Boolean).join(', '):x.colors?DB.colors[color][0]:$('variant')?.value||'';
 let target=cart.find(r=>r.id===x.id&&r.variant===variant);if(target){if(target.qty+qty>99999){$('err').textContent='This exceeds the quantity limit.';return}target.qty+=qty}else cart.push({id:x.id,qty,variant});persist();quote()
 }
}
function summary(){
 let sum=0,tbd=0;
 const lines=cart.map(r=>{let x=lookup(r.id);if(!x.price)tbd++;else sum+=x.price*r.qty;return r.qty+' × '+x.name+' ['+x.id+']'+(r.variant?' — '+r.variant:'')+(x.price?' · est. '+money(x.price*r.qty):' · price requested')});
 return {lines,total:'Estimated subtotal '+money(sum)+(tbd?' + '+tbd+' unpriced line'+(tbd===1?'':'s'):'')}
}
let requestNote='';
function quote(){
 const a=summary();
 show('Cellio Store / CAD','Your quote list',cart.length?cart.map((r,i)=>{let x=lookup(r.id);return '<div class="listrow"><div><b>'+esc(x.name)+'</b><small>'+esc(r.variant||x.spec)+' · '+(x.price?money(x.price*r.qty):'Request price')+'</small><button class="remove" data-remove="'+i+'">Remove</button></div><div class="controls"><button class="circle" aria-label="Decrease quantity" data-less="'+i+'">−</button><b>'+r.qty+'</b><button class="circle" aria-label="Increase quantity" data-add="'+i+'">+</button></div></div>'}).join('')+'<div class="box"><b>'+a.total+'</b><p>Excludes tax and shipping. This is an inquiry only.</p><p><b>Before you commit</b> we’ll confirm compatibility, availability, full price, timing, return terms and what live and operational support covers.</p></div><label>Destination, timing and project details (optional)<textarea id="note" maxlength="1500" placeholder="City, quantity deadline, printer model or school purchasing requirements">'+esc(requestNote)+'</textarea></label><div class="actions"><button class="btn" data-act="send">Review request →</button><button class="outline" data-act="list">Download list</button><button class="text" data-act="close">Keep browsing</button></div><p class="muted" id="storage"></p>':'<p>Choose a part or kit and add it here. We’ll confirm timing and pricing by email.</p><button class="btn" data-act="browse">Browse catalogue</button>','quote');
 if(cart.length){$('note').oninput=()=>requestNote=$('note').value;$('storage').textContent=persist()?'Items are saved in this browser. Notes last only for this visit.':'Browser storage unavailable. Download your list before leaving.'}
}
function quoteBody(){let a=summary();return ['Please confirm fit, total price with shipping and tax, timing, warranty, returns and the live setup and operational support included for these items.',...a.lines,'',a.total+' CAD, before tax and delivery.',requestNote].join('\n')}
count();
function go(hash){if(location.hash===hash)route();else location.hash=hash}
function at(id){$(id)?.scrollIntoView({block:'start'})}
function route(){
 const [h,k,q]=location.hash.slice(1).split('/');
 closeModal();
 if(AI){
 const app=['workspace','login','signup','support','community','inbox'].includes(h);
 $('homeView').hidden=app;$('studioApp').hidden=!app;
 if(app){if(playing)$('play').click();if(typeof window.studioRoute==='function')window.studioRoute();return}
 if(typeof window.stopRoom==='function')window.stopRoom()
 }
 if(!h)return;
 if(LAB){at(({guide:'materials',divisions:'projects',build:'custom',prototype:'custom',prototyping:'custom','custom-builds':'custom','material-guide':'materials',filaments:'materials',farms:'schools','print-farms':'schools',school:'schools',calculator:'schools'})[h]||h);return}
 if(AI){
 if(h==='project'&&project(k)){openProject(project(k));return}
 if(h==='new'){brief();return}
 if(['studio','farms','planner'].includes(h)){at('planner');return}
 if(h==='boards'||h==='market'){at(h);return}
 if(h==='home'){scrollTo(0,0);return}
 reset(h==='division'?DB.div[k]||'':'',h==='saved');at('explore')
 }else{
 if(h==='item'&&lookup(k)){product(lookup(k),q);return}
 if(h==='quote'){quote();return}
 if(h==='division'&&DB.div[k]){reset('Prototype kits');$('sub').value=DB.div[k];render();at('catalogue');return}
 if(lookup(h)&&h!=='bundle'){product(lookup(h));return}
 reset(({boards:'Boards',kits:'Prototype kits',parts:'Printer parts',equipment:'Equipment',filaments:'Filament',filament:'Filament',packs:'Bulk packs',bulk:'Bulk packs',bundles:'Bulk packs',bundle:'Bulk packs'})[h]||'');at('catalogue')
 }
}
function slide(direction){
 const a=[['roverlab','Two-wheel rover concept'],['education','Classroom experiments'],['engineering','Workshop prototypes']];index=(index+direction+3)%3;
 $('slide').src='assets/'+a[index][0]+'.webp';$('slide').className=index?'replace':'';$('slide').alt=a[index][1];$('slidetitle').textContent='0'+(index+1)+' / 03  ·  '+a[index][1]
}
document.addEventListener('click',e=>{
 const hit=e.target.closest('button,a');if(!hit)return;
 const d=hit.dataset,act=d.act;
 if(act==='menu'){hit.setAttribute('aria-expanded',String($('nav').classList.toggle('open')));return}
 $('nav').classList.remove('open');document.querySelector('.hamb').setAttribute('aria-expanded','false');
 if(hit.tagName==='A'){if(hit.getAttribute('href')?.startsWith('#')&&hit.hash===location.hash){e.preventDefault();route()}return}
 if(d.category!==undefined){
  filter=d.category;onlySaved=false;limit=12;sub();render();return
 }
 if(d.item){AI?openProject(project(d.item)):product(lookup(d.item));return}
 if(d.save){saved=saved.includes(d.save)?saved.filter(i=>i!==d.save):[...saved,d.save];let ok=save('saved',saved);hit.textContent=(saved.includes(d.save)?'♥ Saved':'♡ Save project')+(ok?'':' (this visit)');render();return}
 if(d.bom){let x=project(d.bom);download('Cellio-'+x.id+'.txt',[x.name,x.spec,'',...x.parts,x.extra,x.profile||'',x.assembly||'',x.hint||'',x.check,'Prototype preview. Confirm specifications and fit before building.',CONFIG.studio+'#project/'+x.id].join('\n'));return}
 if(d.design){let x=project(d.design);message('Concept review — '+x.name,[x.desc,...x.parts,'Please review feasibility, parts and pricing.'].join('\n'));return}
 if(d.plan){let x=project(d.plan);closeModal();$('planner').querySelector('h2').textContent='Plan a print run · '+x.name;$('qty').value=1;$('grams').value=x.grams||'';$('mins').value='';updateCalc();go('#planner');toast('Enter the missing values from your slicer.');return}
 if(d.edit!=null){brief(+d.edit);return}
 if(d.drop!=null&&confirm('Delete this saved draft?')){drafts.splice(+d.drop,1);save('briefs',drafts);drawDrafts();return}
 if(d.remove!=null||d.add!=null||d.less!=null){let i=+(d.remove??d.add??d.less),r=cart[i];if(d.remove!=null)cart.splice(i,1);else r.qty=clamp(r.qty+(d.add!=null?1:-1),99999);let pos=$('modal').scrollTop;persist();quote();$('modal').scrollTop=pos;return}
 switch(act){
 case 'prev':slide(-1);break;case 'next':slide(1);break;
 case 'close':closeModal();break;
 case 'privacy':show('Your device','Privacy & local data','<p>Quote items, favourites, project briefs and guest builds stay in this browser. Builds stay local even when you sign in. Saving a cloud copy sends the full build to your account. Sign out and remove local builds on shared devices. Only post information you want other members to read in Community. Private support messages are visible to you and designated staff. Keep sensitive information out of drafts on shared devices. Clear site data in your browser to erase local records.</p><p>Only you can send a prepared email. Links to external sites are governed by their own policies. The hosting provider may log visits. This build uses no third-party analytics or payment scripts. Contact sales@celliolab.com about data access or deletion.</p>');break;
 case 'brief':brief();break;case 'submit':brief(-1,true);break;
 case 'saved':go('#saved');break;case 'quote':quote();break;case 'browse':closeModal();go('#catalogue');break;
 case 'send':message('Cellio Store quote request',quoteBody());break;
 case 'list':download('Cellio-Quote.txt',quoteBody());break;
 case 'download':download('Cellio-Request.txt',$('message').value);break;
 case 'copy':$('message').select();navigator.clipboard?.writeText($('message').value).then(()=>hit.textContent='Copied').catch(()=>hit.textContent='Press Ctrl/Cmd + C');break;
 case 'class':case 'farm':$('qty').value=act==='farm'?100:24;$('printers').value=act==='farm'?5:2;updateCalc();break;
 case 'clear':reset();break;case 'more':limit+=12;render();break;case 'moreboards':boardLimit+=8;findBoard();break;
 }
});
window.addEventListener('hashchange',route);
if(location.hash)route();
else if(SHOP&&location.search){
 const legacy=new URLSearchParams(location.search);
 const item=lookup(legacy.get('product'));
 if(item){product(item,legacy.get('qty'));if(legacy.has('colour'))all('.swatch').find(b=>b.dataset.color===legacy.get('colour'))?.click()}
 else if(legacy.has('group')){reset(({Filaments:'Filament',Engineering:'Filament',Bundles:'Bulk packs',Equipment:'Equipment',Parts:'Printer parts'})[legacy.get('group')]||'');at('catalogue')}
}
