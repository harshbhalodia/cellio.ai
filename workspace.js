'use strict';
(()=>{
const root=$('studioApp'),configured=!!(STUDIO.url&&STUDIO.publishableKey),key='builds-v1';
let api,user,staff=false,roomTimer,seq=0,tab='',ref='',pending='',room='',topic='Build help',reply='',messages=[],cloud=[],startup='';
const topics=['Build help','Robotics','Automation','Classroom','Show your build'];
const safe=b=>b&&typeof b.uid==='string'&&typeof b.name==='string'&&(!b.template||project(b.template))&&Array.isArray(b.parts)&&b.parts.every(p=>p&&typeof p.label==='string')&&Array.isArray(b.tasks)&&b.tasks.every(t=>t&&typeof t.label==='string')&&Array.isArray(b.tests)&&b.tests.every(t=>t&&typeof t.actual==='string');
let builds=read(key).filter(safe), volatile=false;
const makeId=()=>crypto.randomUUID?crypto.randomUUID():('10000000-1000-4000-8000-100000000000').replace(/[018]/g,v=>(v^crypto.getRandomValues(new Uint8Array(1))[0]&15>>v/4).toString(16));
const current=()=>builds[0], stamp=()=>new Date().toISOString(),time=t=>esc(new Date(t).toLocaleString());
const btn=(w,label,i='',style='text')=>'<button type="button" class="'+style+'" data-w="'+w+'" data-i="'+esc(i)+'">'+esc(label)+'</button>';
const link=(s,t,c='text')=>'<a class="'+c+'" href="#'+esc(s)+'">'+esc(t)+'</a>';
const area=(id,label,v='',req=false)=>'<label>'+label+'<textarea id="'+id+'" maxlength="1800" rows="3" '+(req?'required':'')+'>'+esc(v)+'</textarea></label>';
const input=(id,label,v='',req=false)=>'<label>'+label+'<input id="'+id+'" value="'+esc(v)+'" maxlength="180" '+(req?'required':'')+'></label>';
const select=(id,label,arr)=>'<label>'+label+'<select id="'+id+'">'+arr.map(([v,l])=>'<option value="'+esc(v)+'">'+esc(l)+'</option>').join('')+'</select></label>';
const panel=(title,body)=>'<div class="panel"><h2>'+esc(title)+'</h2>'+body+'</div>';
const head=(title,desc,act='')=>'<div class="deskhead"><div><div class="eyebrow">Cellio Studio</div><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></div>'+act+'</div>';
const val=id=>$(id).value.trim();
function persist(){
 volatile=!save(key,builds);
 if($('savedNow'))$('savedNow').textContent=notice();
}
function notice(){return volatile?'This visit only. Browser storage failed. Export your project before leaving.':'Autosaved on this browser. Anyone using this browser profile can open local builds. Export a backup before clearing site data.'}
function newBuild(x,title){
 const item=label=>({label,done:false});
 const b={uid:makeId(),template:x?.id||'',name:title||x.name,goal:x?.desc||'',parts:(x?.parts||[]).map(item),tasks:(x?['Confirm the dimensions and hardware. '+(x.extra||''),x.assembly||'Build a small test version and check the fit.',x.check||'Test the result against your goal.']:['Define a measurable success criterion','Check parts and assemble a prototype','Run and record a repeatable test']).map(item),tests:[],note:'',expected:x?.check||'',actual:'',fix:'',verdict:'Pending',updated:stamp()};
 builds.unshift(b);persist()
}
function summary(b){return [b.name,b.goal,'Parts',...b.parts.map(x=>(x.done?'[x] ':'[ ] ')+x.label),'Steps',...b.tasks.map(x=>(x.done?'[x] ':'[ ] ')+x.label),'Tests',...b.tests.map(x=>[x.date,x.verdict,'Expected — '+x.expected,'Observed — '+x.actual,'Action — '+x.fix].join('\n')),b.note].join('\n')}
function nav(){
 const entries=[['workspace','My builds'],['explore','Projects'],['support','Support'],['community','Community']];
 if(staff)entries.push(['inbox','Team inbox']);
 return '<nav class="subnav" aria-label="Studio">'+entries.map(([k,l])=>link(k,l,k===tab?'on':'')).join('')+'<span class="who">'+(user?'Signed in · '+btn('out','Log out'):'Guest · '+link('login','Log in')+' / '+link('signup','Sign up'))+'</span></nav>'
}
function vault(){
 return panel('Private cloud copies',!user?'<p class="minor">Your local builds stay here. '+(configured?'Sign in to save a copy to your account.':'Account access is by request while we set up online storage.')+'</p>'+link('login','Account access'):'<p class="minor">Save the full build and notes to your account. Saving again replaces that copy. Opening a copy makes a new local build on this browser.</p><div class="actions">'+(current()?btn('sync','Save cloud copy','','outline'):'')+btn('list','Refresh list')+'</div><div id="cloudList"></div>')
}
function workspace(){
 const b=current(),x=project(b?.template);
 const add=panel('Start a build','<form id="createBuild">'+select('template','Choose a starting point',[['','Blank project'],...DB.projects.map(p=>[p.id,p.name])])+input('newName','Build name (optional)')+'<div class="actions"><button class="btn">Create build</button>'+link('explore','Browse projects')+'</div></form>');
 if(!b)return head('My workspace','Start from a Cellio design or plan your own build.')+'<div class="desk"><div>'+add+'</div><div class="panel"><div class="eyebrow">Try an experiment</div><h2>How does a gear ratio work?</h2><p>Open a starter plan, check the parts, then turn the small gear and record how far the larger gear moves.</p><div class="actions">'+link('workspace/E01','Use the gear project','outline')+link('home','See the simulator ↗')+'</div></div></div><br>'+vault();
 const done=a=>a.filter(i=>i.done).length,pass=b.tests.filter(t=>t.verdict==='Passed').length,latest=b.tests[0];
 const missing=b.parts.find(i=>!i.done),task=b.tasks.find(i=>!i.done);
 const next=latest?.verdict==='Blocked'?'Recheck the last issue. '+(latest.fix||latest.actual):missing?'Check availability and fit for '+missing.label:task?task.label:latest?.verdict==='Passed'?'Record the setup that worked and share the result with another builder.':'Record a test against your goal before using the build.';
 const metric=(k,n)=>'<div><small>'+k+'</small><b>'+n+'</b></div>';
 const rows=(list,kind)=>list.map((p,i)=>'<div class="stackrow"><label><input type="checkbox" data-check="'+kind+'" data-i="'+i+'" '+(p.done?'checked':'')+'><span>'+esc(p.label)+'</span></label>'+(lookup(p.sku)?'<a class="text" href="'+url('store','#item/'+lookup(p.sku).id)+'">View</a>':'')+btn('del'+kind,'Remove',i,'remove')+'</div>').join('');
 const extra=(kind,ph)=>'<form class="picker" id="'+kind+'"><input required maxlength="250" id="'+kind+'Name" placeholder="'+ph+'" aria-label="'+ph+'"><button class="outline">Add</button></form>';
 return head('My workspace','Check parts, test your build and record what worked.',btn('export','Export build','','outline'))+
 '<div class="metrics">'+metric('Parts ready',done(b.parts)+' / '+b.parts.length)+metric('Steps done',done(b.tasks)+' / '+b.tasks.length)+metric('Tests passed',pass+' / '+b.tests.length)+'</div><div class="desk"><div>'+
 panel('Build details',select('switchBuild','Current build',builds.map((j,i)=>[i,j.name]))+input('name','Name',b.name)+area('goal','What should it do?',b.goal)+'<p id="savedNow" class="minor" role="status">'+notice()+'</p>')+
 panel('Parts checklist',rows(b.parts,'parts')+'<form class="picker" id="attach"><select aria-label="Select a catalogue item" id="partSku">'+[...DB.goods].sort((a,c)=>(x?.related.includes(c.id)||0)-(x?.related.includes(a.id)||0)).map(v=>'<option value="'+v.id+'">'+esc(v.name)+' · '+v.id+'</option>').join('')+'</select><button class="outline">Add from store</button></form>'+extra('parts','Custom part and quantity')+'<p class="minor">Check off parts you have verified. Adding a part here does not place an order or confirm compatibility.</p>')+
 panel('Build steps','<progress aria-label="Steps completed" value="'+done(b.tasks)+'" max="'+(b.tasks.length||1)+'"></progress>'+rows(b.tasks,'tasks')+extra('tasks','New step'))+
 panel('Test & debug','<form id="record">'+area('expected','Expected result',b.expected,true)+area('actual','What happened?',b.actual,true)+area('fix','What changed or what will you try next?',b.fix)+'<label>Result<select id="verdict">'+['Pending','Blocked','Passed'].map(v=>'<option '+(v===b.verdict?'selected':'')+'>'+v+'</option>').join('')+'</select></label><div class="actions"><button class="btn">Record test</button></div></form><div class="recent">'+b.tests.map(t=>'<div class="post"><small>'+time(t.date)+'</small><strong>'+esc(t.verdict)+'</strong><div>'+esc([t.expected,t.actual,t.fix].join('\n'))+'</div></div>').join('')+'</div>')+
 panel('Operating notes',area('note','Settings, checks and maintenance',b.note)+'<div class="actions">'+btn('remove','Delete local build','','remove')+'</div>')+'</div><div>'+
 '<div class="insight"><div class="eyebrow">Suggested next step</div><p>'+esc(next)+'</p>'+link('support','Get help for this build ↗')+'</div>'+
 (x?panel(x.name,'<img class="asideimage" src="assets/'+esc(x.img)+'" alt="'+esc(x.name)+' concept"><p>'+esc(x.hint||x.spec)+'</p><div class="actions">'+link('project/'+x.id,'Project notes')+link('community','Ask the community')+'</div>'):'')+add+vault()+'</div></div>'
}
function support(){
 const p=lookup(ref)||project(ref),b=current(),title=p?p.id+' · '+p.name:b?.name||'',last=!p&&b?.tests[0];
 return head('Get help with a build','Ask before buying, during setup or when something stops working.')+
 '<div class="desk"><div>'+panel('Request a live session','<p>Tell us what success looks like and suggest a time. We’ll confirm the appointment, format and scope by email.</p><form id="help">'+input('subject','Product, build or quote reference',title,true)+select('stage','I need help with',['Choosing compatible parts','Assembly and first use','Debugging a test','Operation and maintenance','Follow-up after a fix'].map(s=>[s,s]))+area('issue','What do you need help with?',last?'Expected — '+last.expected+'\nObserved — '+last.actual+'\nTried — '+last.fix:'',true)+input('when','Preferred dates, times and time zone')+'<p class="minor">Review the draft and send it from your email app. Omit passwords and private data. No session is booked until we confirm.</p><div class="actions"><button class="btn">Review email request ↗</button></div></form>')+'</div><div>'+
 panel('Our support commitment','<p>We’ll help you choose a fit, work through setup and troubleshoot the build in everyday use. If the first fix fails, reply on the same thread with the result so we can keep working with you.</p><p>Live help is scheduled. We’ll put included support, limits and any extra engineering fees in your quote before you commit.</p><p>'+esc(CONFIG.email)+'</p>')+
 (user?chat(false):panel('Private messages','<p>'+(configured?'Sign in for your private conversation with the lab.':'Studio messaging isn’t open yet. Use the session request or contact the lab by email.')+'</p>'+link('login','Account access')))+'</div></div>'
}
function auth(){
 const up=tab==='signup';
 return '<div class="auth panel"><div class="eyebrow">Cellio Studio</div><h1>'+(user?'Your account':up?'Sign up':'Log in')+'</h1>'+
 (user?'<p>'+esc(user.email)+'</p>'+btn('out','Log out','','outline'):!api?'<p>'+esc(startup||'Online accounts are not open yet. Start a local workspace now or ask the lab for access by email.')+'</p>'+btn('invite','Request Studio access','','btn'):pending?'<p>Enter the code sent to '+esc(pending)+'.</p><form id="verify"><label>One-time code<input id="code" inputmode="numeric" autocomplete="one-time-code" required pattern="[0-9]{6,10}"></label><button class="btn">Verify email</button></form>'+btn('again','Use another address'):'<p>'+(up?'Create a private account to save build copies and join discussions.':'Use the email linked to your account.')+'</p><form id="identify"><label>Email<input id="email" type="email" autocomplete="email" required></label><button class="btn">Send sign-in code</button></form>'+link(up?'login':'signup',up?'Already registered? Log in':'Create an account'))+'<div class="actions">'+link('workspace',user?'Open workspace':'Continue as guest')+'</div></div>'
}
function chat(inbox){
 return panel(inbox?'Reply to a builder':'Message the lab','<p class="minor">Private thread with Cellio support. Messages refresh every five seconds while open. Staff reply during staffed sessions. For appointments, include your time zone.</p><div id="talk" class="scrollmsg" aria-live="polite"></div><form id="send">'+area('chatBody','Your message','',true)+'<div class="actions"><button class="btn">Send message</button></div></form>')
}
function community(){
 return head('Build together','Share a test, ask a question or show how you solved a problem.')+'<div class="topics">'+topics.map((v,i)=>btn('topic',v,i,'chip'+(topic===v?' on':''))).join('')+'</div><div class="talkgrid"><div>'+
 panel('Start a discussion','<form id="post">'+area('question','Your question or result',read('questions')[topics.indexOf(topic)]||'',true)+'<p class="minor">'+(user?'Visible to all signed-in members. Leave out personal data.':'Draft saved locally when storage is available. Review your email before sending it to the lab.')+'</p><div class="actions"><button class="btn">'+(user?'Post to '+esc(topic):'Suggest by email')+'</button></div></form>')+panel('Help someone reproduce it','<p>Include the part number, what you expected, what happened and one change you tried. Come back and tell others which fix worked.</p><p>Keep customer details, keys and private designs out of discussions. Report concerns to '+esc(CONFIG.email)+'.</p>')+
 '</div><div>'+panel(topic,user?'<div id="thread">Loading discussions…</div><div id="respond"></div>':'<p>'+(configured?'Sign in to see member posts and replies.':'Member discussions will open with Studio accounts. You can send the lab a topic suggestion today.')+'</p><div class="actions">'+link('login','Log in','outline')+link('signup','Sign up')+'</div>')+'</div></div>'
}
function inbox(){
 return !staff?auth():head('Support inbox','Private builder conversations')+'<div class="talkgrid">'+panel('Recent conversations','<div class="threads" id="threads"></div>')+'<div>'+(room?chat(true):panel('Choose a conversation','<p>Open a thread to read and reply.</p>'))+'</div></div>'
}
function alertMsg(str){
 if($('wsStatus'))$('wsStatus').textContent=str;
 toast(str)
}
function check(r){if(r.error)throw Error(r.error.message);return r.data}
const protect=async(fn)=>{const at=seq;try{await fn()}catch(e){if(at===seq)alertMsg(e.message||'Connection unavailable. Try again or contact the lab.')}};
async function getCloud(){
 if(!user||!$('cloudList'))return;
 const at=seq;
 const rows=check(await api.from('cellio_builds').select('payload,updated_at').eq('owner',user.id).order('updated_at',{ascending:false}));
 if(seq!==at)return;
 cloud=rows.filter(r=>safe(r.payload));
 $('cloudList').innerHTML='<div class="recent">'+(cloud.map((r,i)=>btn('load',r.payload.name+' · '+new Date(r.updated_at).toLocaleDateString(),i)).join('')||'<p>No saved copies.</p>')+'</div>'
}
async function refresh(){
 if(!user||root.hidden)return;
 const at=seq,uid=user.id;
 if(tab==='community'){
  const rows=check(await api.from('cellio_posts').select('*').eq('topic',topic).order('created_at',{ascending:false}).limit(200));
  if(at!==seq)return;
  const render=p=>'<div class="post"><small>'+(p.author===uid?'You':'Builder '+esc(p.author.slice(0,6)))+' · '+time(p.created_at)+'</small><div>'+esc(p.body)+'</div>'+(p.author===uid||staff?btn('deletepost','Remove',p.id,'remove'):'')+'</div>';
  $('thread').innerHTML=rows.filter(r=>!r.parent).map(r=>render(r)+'<div class="replies">'+rows.filter(t=>t.parent===r.id).reverse().map(render).join('')+btn('reply','Reply',r.id)+'</div>').join('')||'<p>There are no new posts here. Start a discussion.</p>';
  return
 }
 if(tab==='inbox'&&staff){
  const rows=check(await api.from('cellio_messages').select('owner,created_at').order('created_at',{ascending:false}).limit(500));
  if(at!==seq)return;
  $('threads').innerHTML=unique(rows.map(r=>r.owner)).map(v=>btn('room','Builder '+v.slice(0,8),v,room===v?'on':'')).join('')||'<p>Your inbox is empty.</p>'
 }
 if(!room||!$('talk'))return;
 const rows=check(await api.from('cellio_messages').select('*').eq('owner',room).order('created_at',{ascending:false}).limit(100));
 if(at!==seq||rows[0]?.id===messages[0]?.id&&messages.length)return;
 messages=rows;
 const el=$('talk'),end=el.scrollHeight-el.scrollTop-el.clientHeight<54;
 el.innerHTML=rows.slice().reverse().map(p=>'<div class="post '+(p.author===uid?'mine':'')+'"><small>'+(p.author===uid?'You':p.author===p.owner?'Builder':'Cellio support')+' · '+time(p.created_at)+'</small><div>'+esc(p.body)+'</div></div>').join('')||'<p>No messages yet.</p>';
 if(end)el.scrollTop=el.scrollHeight
}
window.stopRoom=()=>{clearInterval(roomTimer);seq++;messages=[]};
function draw(){
 window.stopRoom();
 const screen=({workspace,support,community,inbox,signup:auth,login:auth})[tab];
 if(!screen||root.hidden)return;
 root.innerHTML='<div class="wrap">'+nav()+'<div class="statusbar" id="wsStatus" role="status"></div>'+screen()+'</div>';
 if(tab==='support'&&!ref&&current()?.tests[0]?.verdict==='Blocked')$('stage').value='Debugging a test';
 if(user&&tab==='workspace')protect(getCloud);
 if(user&&(['support','community'].includes(tab)||tab==='inbox'&&staff)){
  protect(refresh);roomTimer=setInterval(()=>{if(!document.hidden)protect(refresh)},5000)
 }
}
window.studioRoute=()=>{
 [tab,ref]=location.hash.slice(1).split('/');
 room=tab==='support'?user?.id:'';pending='';reply='';
 if(tab==='workspace'&&project(ref)){
  const found=builds.findIndex(b=>b.template===ref);
  if(found<0)newBuild(project(ref));else{builds.unshift(builds.splice(found,1)[0]);persist()}
  try{history.replaceState(null,'','#workspace')}catch{}
 }
 draw();window.scrollTo(0,0)
};
root.addEventListener('input',e=>{
 const id=e.target.id,b=current();
 if(b&&['goal','name','note','actual','expected','fix','verdict'].includes(id)){
  b[id]=e.target.value;b.updated=stamp();persist();
  if(id==='name')$('switchBuild').options[0].textContent=b.name
 }
 if(id==='question'){const a=read('questions');a[topics.indexOf(topic)]=e.target.value;save('questions',a)}
});
root.addEventListener('change',e=>{
 const el=e.target,b=current();
 if(el.id==='switchBuild'){builds.unshift(builds.splice(+el.value,1)[0]);persist();draw();return}
 if(el.dataset.check){b[el.dataset.check][+el.dataset.i].done=el.checked;b.updated=stamp();persist();draw()}
});
root.addEventListener('click',e=>{
 const hit=e.target.closest('[data-w]');if(!hit)return;
 const {w,i}=hit.dataset,b=current();
 protect(async()=>{
  if(w==='out'){check(await api.auth.signOut());user=null;staff=false;room='';cloud=[];accountNav();location.hash='#login';draw();return}
  if(w==='again'){pending='';draw();return}
  if(w==='invite')return message('Studio access request','Please let me know when I can open a Cellio Studio account.\nMy project is …')
  if(w==='topic'){topic=topics[+i];draw();return}
  if(w==='room'){room=i;draw();return}
  if(w==='reply'){reply=i;$('respond').innerHTML='<form id="replyForm">'+area('answer','Reply to this discussion','',true)+'<div class="actions"><button class="btn">Post reply</button>'+btn('cancel','Cancel')+'</div></form>';$('answer').focus();return}
  if(w==='cancel'){$('respond').innerHTML='';return}
  if(w==='deletepost'){if(confirm('Delete this post and its replies?')){check(await api.from('cellio_posts').delete().eq('id',i));await refresh()}return}
  if(w==='list')return getCloud();
  if(w==='load'){const copy=JSON.parse(JSON.stringify(cloud[+i].payload));copy.uid=makeId();copy.name+=' (copy)';builds.unshift(copy);persist();draw();return}
  if(w==='sync'){
   check(await api.from('cellio_builds').upsert({owner:user.id,id:b.uid,payload:b,updated_at:stamp()}));
   alertMsg('Private copy saved.');await getCloud();return
  }
  if(w==='export'){download('Cellio-build.txt',summary(b)+'\n\nUnrecorded test\n'+[b.expected,b.actual,b.fix].join('\n'));return}
  if(w==='remove'){if(!confirm('Delete this local build? Cloud copies remain.'))return;builds.shift()}
  else if(w==='delparts'||w==='deltasks'){b[w.slice(3)].splice(+i,1);b.updated=stamp()}
  else return;
  persist();draw()
 })
});
root.addEventListener('submit',e=>{
 e.preventDefault();
 const f=e.target.id,b=current(),button=e.submitter;
 if(button)button.disabled=true;
 protect(async()=>{
  if(f==='help')return message('Project support — '+val('subject'),[val('subject'),val('stage'),val('issue'),'Preferred times and zone — '+(val('when')||'Please suggest a time.'),'Please confirm next steps by email.'].join('\n\n'));
  if(f==='createBuild'){const x=project(val('template'));newBuild(x,val('newName')||x?.name||'My build '+(builds.length+1));draw();window.scrollTo(0,0);return}
  if(f==='attach'){const x=lookup(val('partSku'));b.parts.push({sku:x.id,label:x.name,done:false})}
  else if(f==='parts'||f==='tasks'){if(!val(f+'Name'))return;b[f].push({label:val(f+'Name'),done:false})}
  else if(f==='record'){b.tests.unshift({date:stamp(),expected:b.expected,actual:b.actual,fix:b.fix,verdict:b.verdict});b.actual='';b.fix='';b.verdict='Pending'}
  else if(f==='identify'){
   const email=val('email');
   check(await api.auth.signInWithOtp({email,options:{shouldCreateUser:tab==='signup'}}));
   pending=email;draw();return
  }else if(f==='verify'){
   const data=check(await api.auth.verifyOtp({email:pending,token:val('code'),type:'email'}));pending='';
   await setUser(data.user);location.hash='#workspace';return
  }else if(f==='send'){
   if(!val('chatBody'))return;
   check(await api.from('cellio_messages').insert({owner:room,author:user.id,body:val('chatBody')}));
   if($('chatBody'))$('chatBody').value='';await refresh();return
  }else if(f==='post'||f==='replyForm'){
   const body=val(f==='post'?'question':'answer');
   if(!body)return;
   if(!user)return message('Community topic — '+topic,body);
   check(await api.from('cellio_posts').insert({author:user.id,topic,body,parent:f==='post'?null:reply}));
   if(f==='post'){const a=read('questions');a[topics.indexOf(topic)]='';save('questions',a)}
   draw();return
  }else return;
  b.updated=stamp();persist();draw()
 }).finally(()=>{if(button)button.disabled=false})
});
function accountNav(){
 $('accountLink').textContent=user?'My account':'Log in';$('signupLink').hidden=!!user
}
async function setUser(u){
 user=u;staff=false;cloud=[];
 if(u){const {data}=await api.from('cellio_staff').select('id').eq('id',u.id).maybeSingle();staff=!!data}
 accountNav()
}
async function connect(){
 startup='Connecting to Studio…';
 try{
  await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';s.onload=ok;s.onerror=no;document.head.append(s)});
  api=window.supabase.createClient(STUDIO.url,STUDIO.publishableKey);
  await setUser(check(await api.auth.getSession()).session?.user);
  api.auth.onAuthStateChange(event=>{if(event==='SIGNED_OUT'){user=null;staff=false;cloud=[];room='';accountNav();draw()}})
 }catch{api=null;startup='Online services are unavailable. Continue locally or request help by email.'}
 if(!root.hidden){if(tab==='support')room=user?.id;draw()}
}
if(configured)connect();
if(!root.hidden)window.studioRoute()
})();
