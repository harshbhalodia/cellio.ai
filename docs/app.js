"use strict";
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const dlg = $("#dialog");
const strings = {
  plus:"M5 12h14M12 5v14",
  save:"M6 3h12a1 1 0 0 1 1 1v17l-7-4.6L5 21V4a1 1 0 0 1 1-1Z",
  bag:"M4 7h16l1 13a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1L4 7Zm4 2V6a4 4 0 1 1 8 0v3",
  menu:"M3 6h18M3 12h18M3 18h18",close:"M6 6l12 12M18 6 6 18",
  prev:"m15 6-6 6 6 6",next:"m9 6 6 6-6 6",down:"m6 9 6 6 6-6",
  cube:"M12 2 2.8 7v10l9.2 5 9.2-5V7L12 2Zm0 20V12m-9-5 9 5 9-5M7.5 4.5l9.2 5",
  box:"M12 2 2.8 7v10l9.2 5 9.2-5V7L12 2Zm0 20V12m-9-5 9 5 9-5",
  level:"M4 20v-4m5 4v-9m5 9V7m5 13V3",
  time:"M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0ZM12 6v6l4 2",
  tag:"M3 3h9l9.3 9.3-9 9L3 12V3Zm6 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",
  search:"M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Zm-2 5.5 5 5",
  filters:"M3 7h4m5 0h9M3 17h10m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm6 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  bot:"M9 3h3v4M6 7h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2ZM1 12v4m22-4v4M9 12v3m6-3v3",
  chip:"M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  wrench:"M20 5.5 16 9.5 14 9l-.5-2L17 3a6 6 0 0 0-8 7.5L2.5 17a3 3 0 0 0 4.5 4l6.5-6.5A6 6 0 0 0 20 5.5Z",
  home:"M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9",
  education:"m1 9 11-5 11 5-11 5L1 9Zm5 3v5q6 5 12 0v-5m4-2v7",
  grid:"M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z",
  heart:"M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z",
  copy:"M9 9h12v12H9zM15 5V3H3v12h2",check:"m4 13 5 5L20 6",
  printer:"M6 9V3h12v6M6 18H3V9h18v9h-3m-12-4h12v7H6zm11-2h1"
};
const icon=(key,size=20,fill=false)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?"currentColor":"none"}" stroke="currentColor" stroke-width="${key==="level"?2.6:1.8}" stroke-linecap="round" stroke-linejoin="round"><path d="${strings[key]}"/></svg>`;
const esc = x => String(x??"").replace(/[<>&"']/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;","'":"&#39;"}[c]));
const price=n=>new Intl.NumberFormat("en-CA",{style:"currency",currency:"CAD",minimumFractionDigits:Number.isInteger(n)?0:2}).format(n);
const read=(key,d=[])=>{try{return JSON.parse(localStorage.getItem("cellio1."+key))??d}catch{return d}};
function write(key,value){try{localStorage.setItem("cellio1."+key,JSON.stringify(value));return true}catch{return false}}
let toastTimer;
function toast(msg){
  const el=$("#toast");
  (dlg.open?dlg:document.body).append(el);
  el.textContent=msg;el.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),3000);
}
let saved=read("saved"),likes=read("likes"),mine=read("mine"),bag=read("bag");
const all=()=>[...mine,...projects];
const byId=new Map(projects.map(p=>[p.id,p]));
const find=id=>byId.get(id)||mine.find(p=>p.id===id);
const photo=p=>esc(p.image||`assets/${p.id}.webp`);
const base=p=>Math.round(p.grams*materials[0].rate*100)/100+p.parts.reduce((s,[,n,v])=>s+n*v,0);
const options=(arr,v)=>arr.map(a=>`<option ${a===v?"selected":""}>${esc(a)}</option>`).join("");
const categories={"All projects":"grid",Robotics:"bot",Electronics:"chip","3D Printing":"box",Tools:"wrench","Home & Living":"home",Education:"education"};
const levels=["Beginner","Intermediate","Advanced"];
const featured=["arm","rover","lamp"];
const defaultFilters=()=>({cat:"All projects",q:"",level:"",max:"",sort:"Trending",limit:12});
let slide=0,filters=defaultFilters(),current="",draft,studioState;
function counters(){
  $("#saved").innerHTML=icon("save",22)+(saved.length?`<b>${saved.length}</b>`:"");
  $("#bag").innerHTML=icon("bag",22)+(bag.length?`<b>${bag.length}</b>`:"");
}
function bookmark(id){
  let on=saved.includes(id);
  return `<button class="bookmark iconbtn" data-act="save" data-id="${id}" title="${on?"Unsave":"Save"} project" aria-label="${on?"Unsave":"Save"} ${esc(find(id).name)}" aria-pressed="${on}">${icon("save",19,on)}</button>`;
}
function closeModal(){
  document.body.append($("#toast"));dlg.close();dlg.innerHTML="";document.body.classList.remove("locked");
}
function modal(title,body,wide=false){
  document.body.append($("#toast"));
  dlg.className=wide?"wide":"";
  dlg.innerHTML=`<div class="modalHead"><h2 id="heading">${esc(title)}</h2><button class="iconbtn" data-act="close" aria-label="Close">${icon("close",23)}</button></div><div class="modalBody">${body}</div>`;
  if(!dlg.open)dlg.showModal();
  dlg.scrollTop=0;document.body.classList.add("locked");
}
const meta=p=>`<div class="meta"><span>${icon("level",18)}${p.level}</span><span>${icon("time",18)}${p.hours} hr build</span><span>${icon("cube",18)}Kit from ${price(base(p))}</span></div>`;
function hero(){
 const p=find(featured[slide]);
 const points=[
   [[70.7,13.5,"Metal gear servo","Six motors position the arm. Allow $90 for the set."],[47.3,63,"Modular gripper","A replaceable end effector for pick-and-place experiments."],[84.5,81,"Printed base","The turntable houses the base drive and supports the first joint."]],
   [[42,17,"Distance sensor","Measures the distance to objects in front of the rover."],[75,66,"Drive wheels","Each wheel has its own geared motor."]],
   [[48,22,"Spiral diffuser","Light-coloured filament lets more light through."],[49,79,"Lamp base","The base holds a USB light module and dimmer cable."]]
 ][slide];
 $("#feature").innerHTML=`<div class="wrap heroWrap">
 <div class="heroCopy">
 <div class="eyebrow">Featured project</div>
 <h1>${p.name}<em>.</em></h1>
 <p>${p.description}</p>
 ${meta(p)}
 <div class="row heroButtons"><button class="pill primary" data-act="project" data-id="${p.id}">${icon("box",20)}View project</button>${bookmark(p.id)}</div>
 </div>
 <div class="visual ${slide?"other":""}"><img alt="${p.name}" src="${slide?photo(p):"assets/atlas.webp"}" fetchpriority="high">
 ${points.map(([x,y,name,copy])=>`<button style="left:${x}%;top:${y}%" class="hotspot ${x>66?"right":""} ${y<30?"low":""}" data-act="point" aria-expanded="false" aria-label="${esc(name)}">${icon("plus",16)}<span><strong>${name}</strong>${copy}</span></button>`).join("")}
 </div>
 <div class="slider"><button class="iconbtn" aria-label="Previous project" data-act="prev">${icon("prev",18)}</button>
 ${featured.map((id,i)=>`<button class="dot ${i===slide?"active":""}" aria-label="Show ${find(id).name}" data-act="slide" data-id="${i}"></button>`).join("")}
 <button class="iconbtn" aria-label="Next project" data-act="next">${icon("next",18)}</button></div>
 </div>`;
}
function card(p){
 const liked=likes.includes(p.id);
 return `<article class="card">
 <a class="image" href="#project/${p.id}" aria-label="View ${esc(p.name)}">${p.local&&!p.image?icon(categories[p.category],66):`<img loading="lazy" alt="" src="${photo(p)}">`}</a>
 ${bookmark(p.id)}
 <div class="row cardName"><h3><a href="#project/${p.id}">${esc(p.name)}</a></h3><button data-act="like" data-id="${p.id}" aria-label="Like ${esc(p.name)}" aria-pressed="${liked}">${icon("heart",17,liked)}${p.likes+Number(liked)}</button></div>
 <div class="creator">${p.local?"On this device · ":""}${esc(p.author)}</div>
 <div class="row cardFoot"><strong>Kit from ${price(base(p))}</strong><span>${icon("level",15)}${p.level}</span></div>
 </article>`;
}
function catalog(){
 return `<section class="wrap catalog" id="explore">
 <div class="row catalogHead"><h2>${current==="market"?"Project kits":"Explore projects"}</h2>
 <div class="row controls"><label class="search">${icon("search",20)}<input id="query" aria-label="Search projects" type="search" placeholder="Search projects..." value="${esc(filters.q)}"><kbd>/</kbd></label>
 <button class="pill outline" data-act="filters" id="filterBtn"></button></div></div>
 <div class="row catRow"><div id="cats">${Object.entries(categories).map(([cat,key])=>`<button class="chip" data-act="cat" data-id="${esc(cat)}">${icon(key,17)}${esc(cat)}</button>`).join("")}</div>
 <label class="sort"><select aria-label="Sort projects" id="sort">${options(["Trending","Most liked","Price low to high","Price high to low","My projects"],filters.sort)}</select>${icon("down",16)}</label></div>
 <div id="result" aria-live="polite"></div></section>`;
}
function results(){
 if(!$("#result"))return;
 const f=filters;
 $$(".chip").forEach(el=>el.setAttribute("aria-pressed",el.dataset.id===f.cat));
 const n=Number(!!f.level)+Number(f.max!=="");
 $("#filterBtn").innerHTML=icon("filters",18)+"Filters"+(n?` (${n})`:"");
 let list=all().filter(p=>(f.cat==="All projects"||[p.category,...p.tags].includes(f.cat))&&(!f.level||f.level===p.level)&&(f.max===""||base(p)<=+f.max)&&(f.sort!=="My projects"||p.local)&&f.q.toLowerCase().trim().split(/\s+/).every(w=>[p.name,p.description,p.author,p.category,...p.tags,...p.parts.map(a=>a[0]),p.tools].join(" ").toLowerCase().includes(w)));
 if(f.sort==="Most liked")list.sort((a,b)=>b.likes-a.likes);
 if(f.sort.startsWith("Price"))list.sort((a,b)=>(base(a)-base(b))*(f.sort.includes("low to")?1:-1));
 $("#result").innerHTML=(n||f.q||f.sort==="My projects"?`<div class="matches">${list.length} matching project${list.length===1?"":"s"} <button class="text" data-act="reset">Clear all</button></div>`:"")+(list.length?`<div class="grid">${list.slice(0,f.limit).map(card).join("")}</div>${list.length>f.limit?'<button class="pill outline more" data-act="more">Show more projects</button>':""}`:`<div class="empty"><h3>${f.sort==="My projects"?"No matching projects on this device":"No matching projects"}</h3><p>Try another keyword or change your filters.</p><button class="pill dark" data-act="${f.sort==="My projects"?"new":"reset"}">${f.sort==="My projects"?"New project":"Show all projects"}</button></div>`);
}
function filterDialog(){
 modal("Filter projects",`<form id="filterForm" class="stack">
 <label>Skill level<select name="level"><option value="">All levels</option>${options(levels,filters.level)}</select></label>
 <label>Maximum kit price (CAD)<input type="number" min="0" step="0.01" name="max" placeholder="No limit" value="${esc(filters.max)}"></label>
 <div class="row spread"><button type="button" class="text" data-act="clearFilters">Clear filters</button><button class="pill primary">Apply filters</button></div></form>`);
}

const link=(url,label)=>`<a class="text" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
const email=(subject,body)=>`mailto:${sales}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const qty=(value=1)=>`<label>Quantity<input type="number" name="qty" value="${value}" min="1" max="1000" required></label>`;
const materialsMenu=(p)=>`<div class="pair"><label>Filament<select name="material">${options(materials.map(m=>m.name),materials[0].name)}</select></label><label>Colour<select name="colour">${options(palette,palette[p.colour||0])}</select></label></div>`;
const item=(i,name,n,v,check=true)=>`<label class="item"><input type="checkbox" name="part" value="${i}" ${check?"checked":""}><span>${esc(name)}${n>1?` × ${n}`:""}</span><b>${price(n*v)}</b></label>`;
function project(id){
 const p=find(id);
 if(!p)return;
 modal(p.name,`<div class="detail">
 <div class="summary">
 ${p.local&&!p.image?"":`<img src="${photo(p)}" alt="${esc(p.name)}">`}
 <div class="row spread"><strong>${esc(p.author)}</strong><div class="row">${p.local?`<button class="text" data-act="edit" data-id="${id}">Edit</button>`:`<button class="text" data-act="share" data-id="${id}">${icon("copy",16)} Copy link</button>`}${bookmark(id)}</div></div>
 <p>${esc(p.description)}</p>${meta(p)}
 <h3>Tools to have on hand</h3><p>${esc(p.tools||"Confirm tools before building.")}</p>
 ${p.url&&/^https:\/\//i.test(p.url)?link(p.url,"View design files"):""}
 <button class="pill outline" data-act="remix" data-id="${id}">${icon("copy",17)}Remix project</button>
 ${p.id==="printer"?'<a class="text" href="#studio">Configure in Printer Studio</a>':""}
 ${p.local?`<p class="small">Visible on this device. Export a copy or email the project for review.</p><div class="row wraprow"><button class="text" data-act="export" data-id="${id}">Export JSON</button><a class="text" href="${email("Project submission – "+p.name,submission(p))}">Submit by email</a><button class="text" data-act="delete" data-id="${id}">Remove</button></div>`:""}
 </div>
 <form id="configure" data-id="${id}" class="stack">
 <h3>Customize your kit</h3>
 ${p.grams?`${materialsMenu(p)}<label>Printed parts<select name="print"><option>Print myself</option><option>Request printing from Cellio Lab</option><option>I have the printed parts</option></select></label>`:""}
 <div><h4>Parts per kit</h4><p class="small">Uncheck anything you already own.</p>
 <div id="filamentLine"></div>
 ${p.parts.map(([name,n,v],i)=>item(i,name,n,v)).join("")}
 ${p.option?item(p.parts.length,p.option[0],1,p.option[1],false):""}</div>
 ${p.tools?'<label class="item"><input type="checkbox" name="includeTools">Quote tools separately</label>':""}
 <label>Custom requirements (optional)<textarea rows="2" name="notes" maxlength="400" placeholder="Dimensions, mounting, school requirements…"></textarea></label>
 <div class="row spread total">${qty()}<div>Estimated total <strong id="cost"></strong></div></div>
 <p class="small" id="storeLink"></p>
 <button class="pill primary" id="add">${icon("bag")}Add to kit list</button>
 <p class="small">Planning estimates in CAD, before tax and shipping. Cellio Lab reviews compatibility, printing and availability. No validated model files are supplied with sample kits.</p>
 </form></div>`,true);
 calculate();
}
function calculate(){
 const form=$("#configure"),p=find(form.dataset.id),f=new FormData(form),mat=materials.find(m=>m.name===f.get("material"));
 const print=f.get("print")||"No printed parts",printing=print.startsWith("Request"),omit=print.startsWith("I have");
 const lines=[],n=Number(f.get("qty"))||1;
 if(mat){
  const color=form.elements.colour;
  const valid=mat.id==="petg"?palette.slice(0,5):palette;
  if(color.options.length!==valid.length)color.innerHTML=options(valid,color.value);
  ["colour","material"].forEach(key=>form.elements[key].disabled=false);
  const amount=Math.round((p.grams*mat.rate+Number.EPSILON)*100)/100;
  const service=Math.max(8,Math.round(p.grams*.045));
  const spoolQty=Math.ceil(p.grams*n/1000);
  const name=`${p.grams} g ${mat.name} · ${color.value}`;
  if(!omit)lines.push([name,1,amount]);
  if(printing)lines.push(["Printing service",1,service]);
  $("#filamentLine").innerHTML=omit?"":lines.map(([k,,v])=>`<div class="item"><span>${k}</span><b>${price(v)}</b></div>`).join("");
  const ci=(mat.id==="matte"?[3,4,5,1,2,0]:[0,1,2,3,4,5])[palette.indexOf(color.value)];
  $("#storeLink").innerHTML=omit?"":printing?"Printing service included in estimate. Send the kit list to request a print review.":`Filament priced by weight. ${link(`${shop}?product=${mat.id}&colour=${ci}&qty=${spoolQty}`,`View ${spoolQty} × 1 kg at Cellio Lab`)}.`;
 }
 f.getAll("part").forEach(i=>lines.push(p.parts[+i]||[p.option[0],1,p.option[1]]));
 const unit=lines.reduce((s,[,q,v])=>s+q*v,0);
 $("#cost").textContent=price(unit*n)+" CAD";
 $("#add").disabled=!lines.length;
 const note=[print,f.get("notes").trim(),p.url].filter(Boolean).join(" · ");
 return {name:p.name,lines,unit,n,note,tools:p.tools,includeTools:f.has("includeTools")};
}
function addToBag(data){
 bag.push(data);
 const ok=write("bag",bag);
 counters();showBag();if(!ok)toast("Kit list available until this tab closes.");
}
const lineText=([name,q,v])=>`${q} × ${name} (${price(q*v)})`;
function brief(){
 return ["Hello Cellio Lab,","Please confirm compatibility, pricing, availability and lead time for the following build request.",...bag.map(k=>`\n${k.n} × ${k.name}\n${k.note}\nPer unit\n${k.lines.map(lineText).join("\n")}\n${k.tools?(k.includeTools?"Please quote these tools separately – ":"Tools on hand (excluded) – ")+k.tools:""}\nEstimated subtotal ${price(k.unit*k.n)} CAD`),`\nEstimated total ${price(total())} CAD before taxes and shipping.`,"Please advise on support and any design files needed.","Delivery city and postal code — "].join("\n");
}
const total=()=>bag.reduce((s,k)=>s+k.n*k.unit,0);
function showBag(){
 if(!bag.length)return modal("Kit list",`<div class="empty"><h3>Your kit list is empty</h3><p>Customize a project or plan a printer to get started.</p><a class="pill dark" href="#explore">Explore projects</a></div>`);
 const text=brief(),long=encodeURIComponent(text).length>1700;
 modal("Kit list",`<div class="stack">${bag.map((k,i)=>`<section class="bagItem">
 <div class="row spread"><h3>${k.n} × ${esc(k.name)}</h3><strong>${price(k.n*k.unit)}</strong></div>
 <p>${esc(k.note)}${k.includeTools?" · Separate tool quote requested":""}</p>
 <div class="row spread"><details><summary>Parts per unit</summary><ul>${k.lines.map(l=>`<li>${esc(lineText(l))}</li>`).join("")}</ul>${k.tools?`<p>${k.includeTools?"Quote tools separately":"Tools excluded"} — ${esc(k.tools)}</p>`:""}</details>
 <button class="text" data-act="remove" data-id="${i}">Remove</button></div></section>`).join("")}
 <div class="row spread"><h3>Estimated total</h3><h3>${price(total())} CAD</h3></div>
 <p class="small">Before shipping and tax. Cellio Lab will need to confirm costs and feasibility. Review the draft in your email app before sending it to ${sales}. No payment is taken here.</p>
 ${long?'<p>Download the full request and attach it to your email.</p>':""}
 <a class="pill primary" href="${email("Cellio.ai kit & print quote",long?"Please quote the attached Cellio.ai build request.":text)}">${long?"Open email draft":"Request quote by email"}</a>
 <div class="row spread wraprow"><button class="text" data-act="brief">Download request</button><button class="text" data-act="copyBrief">Copy list</button>${link(shop,"Cellio Lab store")}</div></div>`);
}
function showSaved(){
 const list=saved.map(find).filter(Boolean);
 modal("Saved projects",list.length?`<div class="grid savedGrid">${list.map(card).join("")}</div>`:`<div class="empty"><h3>No saved projects yet</h3><p>Use the bookmark on a project to save it in this browser.</p><a class="pill dark" href="#explore">Explore projects</a></div>`,true);
}
function save(id){
 saved=saved.includes(id)?saved.filter(x=>x!==id):[id,...saved];
 const ok=write("saved",saved);counters();
 $$('[data-act="save"]').filter(b=>b.dataset.id===id).forEach(b=>b.outerHTML=bookmark(id));
 if($(".savedGrid"))showSaved();
 toast(ok?(saved.includes(id)?"Project saved":"Removed from saved"):"Saved for this tab only");
}
function download(name,data,type="text/plain"){
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
async function copy(text){
 try{await navigator.clipboard.writeText(text);toast("Copied to clipboard")}
 catch{modal("Copy text",`<textarea rows="7" readonly>${esc(text)}</textarea>`);$("dialog textarea").select()}
}

const field=(label,name,choices,value)=>`<label>${label}<select name="${name}">${options(choices,value)}</select></label>`;
const sizes=["220 × 220 × 250 mm","300 × 300 × 300 mm","350 × 350 × 350 mm"];
const accents={"Ember Orange":"#ff611e","Lagoon Teal":"#00867d","Cobalt Blue":"#3354cf","Carbon Black":"#393939","Porcelain White":"#eeeae3"};
function studio(){
 const s=studioState||{};
 return `<section class="wrap page"><div class="eyebrow">Printer Studio</div><h1>Design your printer<em>.</em></h1>
 <p class="intro">Plan a branded CoreXY build for a classroom, a workshop or a print farm.</p>
 <div class="two">
 <div class="preview"><div id="render"></div><div class="row spread"><div><h3 id="model"></h3><p id="spec"></p></div><span class="small">Concept preview</span></div></div>
 <form id="studioForm" class="stack">
 <h3>Hardware & branding</h3>
 <div class="pair"><label>Brand name<input name="brand" maxlength="20" value="${esc(s.brand||"Cellio")}" placeholder="Your name"></label>
 ${field("Accent colour","accent",Object.keys(accents),s.accent)}</div>
 ${field("Build volume","size",sizes,s.size)}
 <div class="pair">${field("Toolhead","head",["Standard 0.4 mm","Hardened 0.6 mm","Dual extruder"],s.head)}
 ${field("Housing","case",["Enclosed","Open frame"],s.case)}</div>
 <h3>Software & deployment</h3>
 <div class="pair">${field("Firmware","os",["Klipper","Marlin"],s.os)}
 ${field("Control software","ui",["Local touchscreen","Web dashboard","Fleet dashboard"],s.ui)}</div>
 <div class="pair">${field("Use case","use",["Personal","School","Print farm"],s.use)}${qty(s.qty||1)}</div>
 <label class="item"><input type="checkbox" name="support" ${s.support?"checked":""}>Include setup and support per printer <b>$60</b></label>
 <div id="studioTotal"></div>
 <div class="row wraprow"><button class="pill primary">${icon("bag")}Add to kit list</button><button type="button" class="pill outline" data-act="spec">Export design</button></div>
 <p class="small">Estimated CAD pricing for planning. Cellio Lab must review hardware, firmware and software compatibility before production.</p>
 </form></div></section>`;
}
function studioPrice(){
 const form=$("#studioForm"),s=Object.fromEntries(new FormData(form));studioState=s;
 const n=Number(s.qty)||1,i=sizes.indexOf(s.size),tone=accents[s.accent],brand=s.brand.trim()||"Custom",enclosed=s.case==="Enclosed";
 const lines=[["CoreXY chassis and motion system · "+s.size,1,[319,429,559][i]],["Electronics, power and heated bed",1,159],[s.head,1,[65,95,185][form.elements.head.selectedIndex]],[s.os+" · "+s.ui+" setup",1,[30,65,105][form.elements.ui.selectedIndex]],["Branding · "+s.accent,1,26]];
 if(enclosed)lines.push(["Enclosure and door",1,85]);
 if(s.support)lines.push(["Setup and support",1,60]);
 const unit=lines.reduce((a,b)=>a+b[2],0);
 $("#model").textContent=brand+" "+s.size.slice(0,3);
 $("#spec").textContent=s.os+" · "+s.ui;
 $("#render").innerHTML=`<svg role="img" aria-label="Printer design preview" viewBox="0 0 500 415">
 <defs><linearGradient id="metal" x2="1" y2="1"><stop stop-color="#545859"/><stop offset=".65" stop-color="#212326"/><stop offset="1" stop-color="#33363a"/></linearGradient><linearGradient id="window" x2=".7" y2="1"><stop stop-color="#a0b3bb" stop-opacity=".48"/><stop offset=".52" stop-color="#ccd5db" stop-opacity=".15"/><stop offset=".53" stop-color="#6f8087" stop-opacity=".12"/><stop offset="1" stop-opacity=".32"/></linearGradient></defs>
 <ellipse cx="260" cy="362" rx="186" ry="16" opacity=".12"/>
 <g transform="translate(250 215) scale(${.87+i*.06} ${.94+i*.03}) translate(-250 -215)">
 <path fill="url(#metal)" d="M81 77 170 34H427L340 77z"/><path fill="#15191c" d="M340 77 427 34v290l-87 44z"/>
 <path fill="${enclosed?"url(#window)":"#d9dcda"}" d="M355 94l58-29v226l-58 29z"/>
 <path fill="url(#metal)" d="M81 77h259v291H81Z"/><path fill="${enclosed?"#191d21":"#d9dcda"}" d="M98 109h225v211H98z"/>
 <path fill="none" stroke="#858889" stroke-width="5" d="M119 109v205m180-205v205M98 156h224"/>
 <path fill="#777d80" d="M107 278l23-29h156l27 29z"/><path fill="#424544" d="M107 278h206v9H107z"/>
 <path fill="#141414" d="M98 157h225v10H98z"/><path stroke="#111" d="M210 157Q144 104 292 105" stroke-width="6" fill="none"/>
 <rect x="187" y="139" width="48" height="46" rx="5" fill="${tone}"/><circle cx="211" cy="162" r="16" fill="#212325"/><circle cx="211" cy="162" r="10" fill="#484d4d"/><path d="M205 185h12l-6 11Z" fill="#d4a450"/>
 <path d="M192 265q-8-10 0-18t-4-22h46q-12 12-4 22t0 18z" fill="${tone}"/>
 ${enclosed?'<rect x="98" y="109" width="225" height="211" fill="url(#window)" stroke="#606668"/><rect x="308" y="190" width="9" height="55" rx="3" fill="#131415"/>':""}
 <path d="M81 77h259v6H81zM81 356h259v7H81z" fill="${tone}"/>
 <text x="210" y="101" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${esc(brand)}</text>
 <rect x="256" y="326" width="63" height="25" rx="4" fill="#0c0d0e"/><path stroke="${tone}" stroke-width="4" d="M264 334h28m-28 8h18"/><circle cx="309" cy="338" r="6" fill="#bbb"/>
 <circle cx="101" cy="338" r="4" fill="${tone}"/></g></svg>`;
 $("#studioTotal").innerHTML=`<details><summary>Per-printer breakdown · ${price(unit)}</summary>${lines.map(([k,,v])=>`<div class="item"><span>${esc(k)}</span><b>${price(v)}</b></div>`).join("")}</details><div class="row spread total"><h3>${n} printer${n===1?"":"s"}</h3><h3>${price(n*unit)} CAD</h3></div>`;
 return {name:`${brand} ${s.size.slice(0,3)} printer`,lines,unit,n,note:`${s.use} · ${s.case} · ${s.os} · ${s.ui}`};
}
function farms(){
 const num=(label,key,v,max,step=1)=>`<label>${label}<input type="number" name="${key}" min="${step}" step="${step}" max="${max}" value="${v}" required></label>`;
 return `<section class="wrap page"><div class="eyebrow">Print Farms</div><h1>Plan your print run<em>.</em></h1>
 <p class="intro">Estimate printer capacity and filament for a batch, or ask Cellio Lab to quote the work.</p>
 <div class="two"><form class="stack" id="farmForm">
 ${field("Project","job",["Custom print",...all().filter(p=>p.grams).map(p=>p.name)])}
 <div class="pair">${num("Units","n",100,100000)}${num("Grams per unit","grams",120,100000,0.1)}</div>
 <div class="pair">${num("Print hours per unit","hours",4,10000,0.1)}${num("Days available","days",7,3650)}</div>
 <div class="pair">${num("Hours per printer per day","daily",16,24,0.5)}${field("Material allowance","waste",["0%","5%","10%","15%","20%"],"10%")}</div>
 ${materialsMenu({})}<p class="small">Replace the sample times with slicer estimates. The calculation assumes identical printers, one part per job and no overlap between jobs.</p></form>
 <div class="panel stack" id="run" aria-live="polite"></div></div>
 <h2>Choose a farm setup</h2><div class="profiles">${[["Classroom",3,"Small group projects and supervised workshops."],["Maker space",8,"Several designs or materials in one batch."],["Production farm",24,"Repeat batches with a fleet dashboard."]].map(([name,n,desc])=>`<div class="panel stack"><h3>${name}</h3><p>${desc}</p><button class="pill outline" data-act="farmSetup" data-id="${n}">Configure ${n} printers</button></div>`).join("")}</div></section>`;
}
function runPlan(){
 const form=$("#farmForm"),f=Object.fromEntries(new FormData(form)),mat=materials.find(m=>m.name===f.material);
 const color=form.elements.colour,valid=mat.id==="petg"?palette.slice(0,5):palette;
 if(color.options.length!==valid.length)color.innerHTML=options(valid,color.value);
 const count=Math.floor(f.days*f.daily/f.hours);
 if(!form.checkValidity()||!count){$("#run").innerHTML="<h3>Check your schedule</h3><p>Use positive numbers within the indicated limits and allow time for at least one full print per machine.</p>";return}
 const machines=Math.ceil(f.n/count),grams=Math.ceil(f.n*f.grams*(100+parseInt(f.waste))/100),spools=Math.ceil(grams/1000);
 const note=`${f.n} × ${f.job}, ${f.grams} g and ${f.hours} print hours each, ${f.days} days at ${f.daily} hours per day. ${f.waste} extra filament. ${mat.name}, ${color.value}. Please quote printing, materials and lead time.`;
 $("#run").innerHTML=`<h3>Estimated capacity</h3>${[["Printers needed",machines],["Total print hours",+(f.n*f.hours).toFixed(1)],["Material with allowance",grams.toLocaleString()+" g"],["1 kg spools",spools],["Filament used",price(Math.round(grams*mat.rate*100)/100)+" CAD"]].map(([k,v])=>`<div class="item"><span>${k}</span><b>${v}</b></div>`).join("")}
 <p class="small">Excludes downtime, labour and machine costs. Allow extra time for setup and maintenance.</p>
 ${machines<=1000?`<button class="pill dark" data-act="farmSetup" data-id="${machines}">Configure ${machines} printer${machines===1?"":"s"}</button>`:""}
 <a class="pill primary" href="${email("Cellio.ai print farm quote",note)}">Request a print quote</a>${link(`${shop}?product=${mat.id}&qty=${spools}&plan=farm`,"Select spool colour at Cellio Lab")}`;
}

function submission(p){
 return `Please review this project for the Cellio catalogue.\n${p.name} by ${p.author}\n${p.description}\n${p.category} · ${p.level} · ${p.hours} hr\nFilament ${p.grams} g\n${p.parts.map(lineText).join("\n")}\nTools – ${p.tools}\nModel or circuit files – ${p.url||"Available on request"}`;
}
function partRow([name="",n=1,cost=""]=[]){
 return `<div class="partRow"><input aria-label="Part name" name="component" required maxlength="70" placeholder="Servo, PCB, rail…" value="${esc(name)}"><input aria-label="Units" name="units" type="number" min="1" max="10000" required value="${n}"><input aria-label="Unit cost" name="cost" type="number" min="0" max="100000" step="0.01" required placeholder="CAD" value="${cost}"><button type="button" class="iconbtn" aria-label="Delete part" data-act="drop">${icon("close")}</button></div>`;
}
function listing(p){
 draft=p;
 modal(p?.id?"Edit project":p?"Remix project":"New project",`<form id="listing" class="stack">
 <p>List a project on this device, then submit it to Cellio Lab for review by email. Local listings are private to this browser.</p>
 <div class="pair"><label>Project name<input required name="name" maxlength="55" value="${esc(p?.name)}"></label><label>Creator<input required name="author" maxlength="40" value="${esc(p?.author)}"></label></div>
 <label>Description<textarea name="description" required maxlength="500" rows="3">${esc(p?.description)}</textarea></label>
 <div class="pair">${field("Category","category",Object.keys(categories).slice(1),p?.category)}${field("Skill level","level",levels,p?.level)}</div>
 <div class="pair"><label>Build time (hours)<input name="hours" required type="number" min=".1" max="10000" step=".1" value="${p?.hours||1}"></label><label>Filament (grams)<input name="grams" required type="number" min="0" max="100000" value="${p?.grams??100}"></label></div>
 <label>Cover image (optional, up to 1 MB)<input type="file" name="image" accept="image/jpeg,image/png,image/webp"></label>
 <label>Design or circuit link (optional)<input type="url" name="url" pattern="https://.+" maxlength="300" placeholder="https://…" value="${esc(p?.url)}"></label>
 <label>Tools required<input name="tools" maxlength="200" placeholder="Hex keys, pliers, multimeter" value="${esc(p?.tools)}"></label>
 <h3>Parts per kit</h3>
 <div id="rows"><div class="partRow small"><span>Component</span><span>Qty</span><span>CAD each</span></div>${(p?.parts||[]).map(partRow).join("")}</div>
 <button type="button" class="text" data-act="part">${icon("plus",17)} Add part</button>
 <p role="alert" id="formError"></p><button class="pill primary">Save to my projects</button></form>`);
}
async function storeListing(form){
 const f=new FormData(form),p={id:draft?.id||"my-"+Date.now(),likes:0,tags:[],local:true,image:draft?.image||"",parts:f.getAll("component").map((name,i)=>[name.trim(),+f.getAll("units")[i],+f.getAll("cost")[i]])};
 for(const k of ["name","author","category","level","description","url","tools"])p[k]=f.get(k).trim();
 for(const k of ["hours","grams"])p[k]=+f.get(k);
 const error=$("#formError");
 if(!p.name||!p.author||!p.description||p.parts.some(a=>!a[0]))return error.textContent="Enter a project name, creator, description and a name for each part.";
 if(!p.grams&&!p.parts.length)return error.textContent="Add a part or enter a filament weight.";
 const image=f.get("image");
 if(image.size){
  if(image.size>1000000||!["image/jpeg","image/png","image/webp"].includes(image.type))return error.textContent="Choose a JPG, PNG or WebP under 1 MB.";
  try{p.image=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=reject;reader.onload=()=>resolve(reader.result);reader.readAsDataURL(image)});const img=new Image();img.src=p.image;await img.decode()}
  catch{return error.textContent="Could not read the selected image."}
 }
 if(!form.isConnected)return;
 const next=[p,...mine.filter(x=>x.id!==p.id)];
 if(!write("mine",next))return error.textContent="Browser storage is full or unavailable. Try a smaller image or enable storage.";
 mine=next;filters=defaultFilters();closeModal();renderHome();project(p.id);toast("Project saved on this device");
}
function market(){
 return `<div class="wrap page market"><div class="eyebrow">Cellio Lab marketplace</div><h1>Parts & materials<em>.</em></h1>
 <p class="intro">Build a kit from a project below or choose individual supplies in the Cellio Lab store.</p>
 <div class="profiles">${[["Filaments","Filaments","PLA Core, PETG Tough and specialty materials.","box"],["Parts & upgrades","Parts","Build plates, hotends and replacement components.","wrench"],["Equipment","Equipment","Dryers and equipment for your workspace.","printer"]].map(([title,group,desc,ico])=>`<a class="panel stack" target="_blank" rel="noopener" href="${shop}?group=${group}">${icon(ico,32)}<h3>${title}</h3><p>${desc}</p><span class="text">Browse at Cellio Lab</span></a>`).join("")}</div></div>${catalog()}`;
}
function renderHome(){
 if(location.hash)history.pushState(null,"",location.pathname+location.search);
 route();
}
function route(){
 const [page,id]=location.hash.slice(1).split("/");
 closeModal();toggleNav(false);
 current=["studio","market","farms"].includes(page)?page:"explore";
 $$("nav a").forEach(a=>a.classList.toggle("selected",a.dataset.nav===current));
 $("#main").innerHTML=current==="studio"?studio():current==="farms"?farms():current==="market"?market():`<section id="feature" aria-label="Featured projects"></section>${catalog()}`;
 if(current==="studio")studioPrice();
 if(current==="farms")runPlan();
 if(current==="explore")hero();
 results();
 if(page==="explore")$("#explore").scrollIntoView();
 else window.scrollTo(0,0);
 if(page==="project"&&find(id))project(id);
}
function toggleNav(on){$("#nav").classList.toggle("open",on);$("#menu").setAttribute("aria-expanded",on);$("#menu").innerHTML=icon(on?"close":"menu")}
function dismiss(){
 closeModal();
 if(location.hash.startsWith("#project/"))history.replaceState(null,"",location.pathname+location.search);
}
const actions={
 close:dismiss,menu:()=>toggleNav(!$("#nav").classList.contains("open")),
 prev:()=>{slide=(slide+2)%3;hero()},next:()=>{slide=(slide+1)%3;hero()},slide:id=>{slide=+id;hero()},
 point:(_,el)=>el.setAttribute("aria-expanded",el.getAttribute("aria-expanded")!=="true"),
 cat:id=>{filters.cat=id;filters.limit=12;results()},more:()=>{filters.limit+=12;results()},
 filters:filterDialog,clearFilters:()=>{filters.level="";filters.max="";results();dismiss()},
 reset:()=>{filters=defaultFilters();$("#query").value="";$("#sort").value=filters.sort;results()},
 save,saved:showSaved,bag:showBag,project,share:id=>copy(location.href.split("#")[0]+"#project/"+id),
 like:id=>{likes=likes.includes(id)?likes.filter(x=>x!==id):[id,...likes];write("likes",likes);results();if($(".savedGrid"))showSaved()},
 remove:id=>{bag.splice(+id,1);write("bag",bag);counters();showBag()},
 copyBrief:()=>copy(brief()),brief:()=>download("cellio-build-request.txt",brief()),
 farmSetup:id=>{studioState={use:+id===3?"School":"Print farm",qty:+id,ui:+id>4?"Fleet dashboard":"Local touchscreen"};location.hash="studio"},
 spec:()=>{if($("#studioForm").reportValidity())download("printer-design.json",JSON.stringify({currency:"CAD",estimate:studioPrice(),configuration:studioState},null,2),"application/json")},
 remix:id=>{
  const p=find(id),f=new FormData($("#configure"));
  const parts=f.getAll("part").map(i=>p.parts[i]||[p.option[0],1,p.option[1]]);
  listing({...p,id:undefined,author:"",name:(p.name+" remix").slice(0,55),description:("Based on "+p.name+" by "+p.author+". "+(f.get("notes").trim()||p.description)).slice(0,500),parts,image:p.local?p.image:photo(p)});
 },new:()=>listing(),edit:id=>listing(find(id)),part:()=>{$("#rows").insertAdjacentHTML("beforeend",partRow([]));$("#rows").lastElementChild.querySelector("input").focus()},
 drop:(_,el)=>el.closest(".partRow").remove(),
 export:id=>download(id+".json",JSON.stringify(find(id),null,2),"application/json"),
 delete:id=>modal("Remove this project?",`<div class="stack"><p>This removes ${esc(find(id).name)} from this browser.</p><div class="row"><button class="pill outline" data-act="project" data-id="${id}">Cancel</button><button class="pill dark" data-act="confirmDelete" data-id="${id}">Remove project</button></div></div>`),
 confirmDelete:id=>{const next=mine.filter(p=>p.id!==id);if(!write("mine",next))return toast("Storage unavailable.");mine=next;saved=saved.filter(x=>x!==id);write("saved",saved);counters();dismiss();results()}
};
document.addEventListener("click",e=>{
 const el=e.target.closest("[data-act]"),a=e.target.closest("a");
 if($("#nav").classList.contains("open")&&!e.target.closest("nav,#menu"))toggleNav(false);
 $$(".hotspot").filter(x=>x!==el).forEach(x=>x.setAttribute("aria-expanded",false));
 if(a&&a.hash&&a.getAttribute("href").startsWith("#")){
   e.preventDefault();const [key,id]=a.hash.slice(1).split("/");
   if(key==="project")return project(id);
   if(a.hash===location.hash)route();else location.hash=a.hash;
   return;
 }
 if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}
 if(el)actions[el.dataset.act]?.(el.dataset.id,el);
});
document.addEventListener("input",e=>{
 const el=e.target;
 if(el.id==="query"){filters.q=el.value;filters.limit=12;results()}
 if(el.id==="sort"){filters.sort=el.value;filters.limit=12;results()}
 if(el.form?.id==="configure")calculate();
 if(el.form?.id==="studioForm")studioPrice();
 if(el.form?.id==="farmForm"){
  if(el.name==="job"&&el.selectedIndex){const p=all().filter(p=>p.grams)[el.selectedIndex-1];el.form.elements.grams.value=p.grams;el.form.elements.hours.value=p.hours}
  runPlan();
 }
});
document.addEventListener("submit",e=>{
 e.preventDefault();
 const form=e.target;
 if(form.id==="filterForm"){Object.assign(filters,Object.fromEntries(new FormData(form)),{limit:12});results();dismiss()}
 if(form.id==="configure")addToBag(calculate());
 if(form.id==="studioForm")addToBag(studioPrice());
 if(form.id==="listing")storeListing(form);
});
document.addEventListener("keydown",e=>{
 if(e.key==="/"&&!dlg.open&&$("#query")&&!e.target.matches("textarea,input,select")){e.preventDefault();$("#query").focus()}
 if(e.key==="Escape"){toggleNav(false);$$(".hotspot").forEach(b=>b.setAttribute("aria-expanded",false))}
});
dlg.addEventListener("cancel",e=>{e.preventDefault();dismiss()});
window.addEventListener("hashchange",route);
$("#create").innerHTML=icon("plus",20)+"<span>New project</span>";
counters();route();

