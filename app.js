/* SyllabusLab — login-free UPSC CSE syllabus tracker + PYQ-linked recall */
"use strict";
var DATA=null, INDEX=null, SHARD_CACHE={}, VIEW="today", LAST={};

var SHARD_MAP={
  "hist-anc":"GS1-gs1-history","hist-med":"GS1-gs1-history","hist-mod":"GS1-gs1-history","art-culture":"GS1-gs1-history",
  "geo-phys":"GS1-gs1-geography","geo-ind":"GS1-gs1-geography","geo-world":"GS1-gs1-geography",
  "polity":"GS1-gs1-polity","agri-schemes":"GS1-gs1-polity",
  "econ":"GS1-gs1-economy","environment":"GS1-gs1-environment","sci-tech":"GS1-gs1-science-tech","ir":"GS1-gs1-ir",
  "csat-comp":"CSAT-csat-rc","csat-lr":"CSAT-csat-lr","csat-gma":"CSAT-csat-gma",
  "csat-dmps":"CSAT-csat-lr","csat-num":"CSAT-csat-numeracy","csat-tdw":"CSAT-csat-numeracy",
  "csat-geom":"CSAT-csat-algebra-geometry","csat-pcp":"CSAT-csat-analytical","csat-di":"CSAT-csat-di"
};
var STAGES=[["prelims","Prelims · Paper I",["gs1"]],["csat","Prelims · Paper II (CSAT)",["csat"]],["mains","Mains · GS Papers",["m-gs1","m-gs2","m-gs3","m-gs4","m-essay"]],["opt","Optionals",["opt"]]];

/* ---------- state ---------- */
function blankState(){return {v:1, sub:{}, activity:{}, mistakes:[], quiz:{answered:{}}, plan:{}, cards:[], streakBest:0};}
function loadState(){
  try{var s=JSON.parse(localStorage.getItem("syllabuslab_v1"));if(s&&s.v)return s;}catch(e){}
  return blankState();
}
var S=loadState();
function save(){localStorage.setItem("syllabuslab_v1",JSON.stringify(S));}
function subRec(id){
  if(!S.sub[id])S.sub[id]={st:"todo",conf:0,lastRev:null,due:[],notes:""};
  return S.sub[id];
}
function todayISO(d){d=d||new Date();return d.toISOString().slice(0,10);}
function isoPlus(days){var d=new Date();d.setDate(d.getDate()+days);return todayISO(d);}
function esc(t){return String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function $(id){return document.getElementById(id);}
function allSubs(){var a=[];DATA.subjects.forEach(function(s){s.topics.forEach(function(t){t.subtopics.forEach(function(x){a.push({sub:x,topic:t,subject:s});});});});return a;}
function isPreSub(s){return s.paper==="gs1"||s.paper==="csat";}

/* ---------- data ---------- */
function setTxt(sel,txt){try{var e=document.querySelector(sel);if(e)e.textContent=txt;}catch(x){}}
function bindChrome(){
  document.querySelectorAll("#nav a").forEach(function(a){a.onclick=function(e){e.preventDefault();VIEW=a.dataset.view;location.hash="#"+VIEW;render();};});
  var imp=$("#importFile");
  if(imp)imp.onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var s=JSON.parse(r.result);if(!s.v)throw 0;S=s;save();alert("Backup imported.");render();}catch(x){alert("That file is not a SyllabusLab backup.");}};r.readAsText(f);};
}
function boot(){
  bindChrome();
  fetch("data/syllabus.json").then(function(r){return r.json();}).then(function(d){
    DATA=d;
    routeFromHash();
    setTxt("#footCount",d.subjects.length+" subjects \u00b7 "+allSubs().length+" subtopics \u00b7 2,808 PYQs (2011-2026)");
    var target=new Date(d.meta.prelimsTarget+"T09:00:00+05:30"), days=Math.ceil((target-Date.now())/86400000);
    setTxt("#countdown",days+" days to Prelims");
  });
  fetch("data/v1/index-slim.json").then(function(r){return r.json();}).then(function(i){INDEX=i;});
}
function routeFromHash(){
  var h=(location.hash||"#today").slice(1);
  if(["today","syllabus","coverage","pyq","recall","progress"].indexOf(h)>-1)VIEW=h;
  window.onhashchange=function(){var hh=(location.hash||"#today").slice(1);if(hh!==VIEW){VIEW=hh;render();}};
  render();
}

/* ---------- helpers ---------- */
function subjectById(id){for(var i=0;i<DATA.subjects.length;i++)if(DATA.subjects[i].id===id)return DATA.subjects[i];return null;}
function subCount(s){
  var done=0,total=0;
  s.topics.forEach(function(t){t.subtopics.forEach(function(x){total++;if(S.sub[x.id]&&S.sub[x.id].st==="done")done++;});});
  return [done,total];
}
function topicCount(t){var done=0;t.subtopics.forEach(function(x){if(S.sub[x.id]&&S.sub[x.id].st==="done")done++;});return done+"/"+t.subtopics.length;}
function markActivity(delta){
  var d=todayISO();if(!S.activity[d])S.activity[d]={min:0,q:0,c:0};
  S.activity[d].q+=(delta.q||0);S.activity[d].c+=(delta.c||0);S.activity[d].min+=(delta.min||0);save();
}
function streak(){
  var n=0,d=new Date();
  for(;;){var k=todayISO(d);if(S.activity[k]&&(S.activity[k].q>0||S.activity[k].min>0||S.subTouched&&S.subTouched[k])){n++;d.setDate(d.getDate()-1);}else break;}
  return n;
}
function revisionsDue(){
  var out=[],today=todayISO();
  DATA.subjects.forEach(function(s){if(!isPreSub(s))return;s.topics.forEach(function(t){t.subtopics.forEach(function(x){
    var r=S.sub[x.id];if(!r)return;
    var due=r.due.filter(function(d){return d<=today;});
    if(due.length&&r.st!=="todo")out.push({sub:x,subject:s,when:due[due.length-1]});
  });});});
  out.sort(function(a,b){return a.when<b.when?-1:1;});
  return out;
}
function weakSpots(){
  var out=[];
  DATA.subjects.forEach(function(s){if(!isPreSub(s))return;s.topics.forEach(function(t){t.subtopics.forEach(function(x){
    var r=S.sub[x.id];if(!r)return;
    var overdue=r.due.length&&r.due.every(function(d){return d<todayISO();});
    if(r.conf===1||(r.st==="prog"&&overdue))out.push({sub:x,subject:s,why:r.conf===1?"low confidence":"revision overdue"});
  });});});
  return out.slice(0,40);
}

/* ---------- render ---------- */
function render(){
  document.querySelectorAll("#nav a").forEach(function(a){a.classList.toggle("on",a.dataset.view===VIEW);});
  var m=$("app");if(!m)return;
  if(VIEW==="today")renderToday(m);
  else if(VIEW==="syllabus")renderSyllabus(m);
  else if(VIEW==="coverage")renderCoverage(m);
  else if(VIEW==="pyq")renderPYQ(m);
  else if(VIEW==="recall")renderRecall(m);
  else renderProgress(m);
}

/* ---------- today ---------- */
function renderToday(m){
  var due=revisionsDue(),weak=weakSpots(),pre=DATA.subjects.filter(isPreSub);
  var h='<span class="kicker">Today · '+todayISO(new Date())+'</span>';
  h+='<h1>What to study today</h1>';
  h+='<div class="grid2"><div class="card"><div class="stat">'+due.length+'</div><div class="statl">revisions due (spaced 3/7/15/30/60)</div></div>';
  h+='<div class="card"><div class="stat">'+streak()+'</div><div class="statl">day streak</div></div>';
  h+='<div class="card"><div class="stat">'+(S.quiz.done||0)+'</div><div class="statl">PYQs drilled here</div></div></div>';
  h+='<div class="card"><h3>Revisions due'+(due.length?" · "+due.length:"")+'</h3>';
  if(due.length){
    h+=due.slice(0,12).map(function(d){return '<div class="subrow"><div class="subname">'+esc(d.sub.name)+'<small>'+esc(d.subject.name)+' · was due '+esc(d.when)+'</small></div><button class="stbtn st-done" onclick="reviseNow(\''+d.sub.id+'\')">Revised ✓</button><button class="stbtn ghost" onclick="VIEW=\'syllabus\';location.hash=\'#syllabus\';render()">Open</button></div>';}).join("");
    if(due.length>12)h+='<p class="footnote">+'+(due.length-12)+' more; they stay due until revised.</p>';
  } else h+='<p class="footnote">Nothing due. Mark subtopics "revised" in the Syllabus tab to start the spaced schedule (3, 7, 15, 30 and 60 days).</p>';
  h+='</div>';
  h+='<div class="card"><h3>Pick today\'s subject</h3><div class="row"><select id="todaySubject">'+pre.map(function(s){return '<option value="'+s.id+'">'+esc(s.name)+' ('+subCount(s)[0]+'/'+subCount(s)[1]+' done)</option>';}).join("")+'</select><button onclick="planToday()">Plan today</button></div><div id="planOut"></div></div>';
  if(weak.length){h+='<div class="card"><h3>Weak spots</h3>'+weak.slice(0,8).map(function(w){return '<div class="row"><span class="tag">'+esc(w.why)+'</span> '+esc(w.sub.name)+' <span class="footnote">('+esc(w.subject.name)+')</span></div>';}).join("")+'</div>';}
  m.innerHTML=h;
  if(LAST.planToday)showPlan(LAST.planToday);
}
function planToday(){var id=$("todaySubject").value;LAST.planToday=id;showPlan(id);}
function showPlan(id){
  var s=subjectById(id),out=$("planOut");if(!s||!out)return;
  var h='<div class="topic">';
  s.topics.forEach(function(t){
    var done=t.subtopics.filter(function(x){var r=S.sub[x.id];return r&&r.st==="done";}).length;
    h+='<details'+(done<t.subtopics.length?"":"")+'><summary>'+esc(t.name)+' · '+done+'/'+t.subtopics.length+'</summary><div>';
    h+=t.subtopics.map(function(x){
      var r=subRec(x.id);
      return '<div class="subrow '+(r.st==="done"?"done":"")+'"><div class="subname">'+esc(x.name)+'</div><button class="stbtn st-'+r.st+'" onclick="cycleStatus(\''+x.id+'\',\'today\')">'+stLabel(r.st)+'</button><button class="stbtn" onclick="reviseNow(\''+x.id+'\')">Revised</button></div>';
    }).join("");
    h+='</div></details>';
  });
  h+='</div><button class="ghost" onclick="logStudy(\'30\')">+30 min studied</button> <button class="ghost" onclick="logStudy(\'60\')">+60 min studied</button>';
  out.innerHTML=h;
}
function stLabel(st){return st==="done"?"done":st==="prog"?"in progress":"not started";}
function cycleStatus(id,view){
  var r=subRec(id);
  r.st=r.st==="todo"?"prog":r.st==="prog"?"done":"todo";
  if(r.st==="done"&&!r.lastRev)r.lastRev=todayISO();
  save();view==="today"?showPlan(LAST.planToday||$("todaySubject").value):render();
}

/* ---------- syllabus ---------- */
var STAGE="prelims";
function renderSyllabus(m){
  var papers=STAGES.filter(function(s){return s[0]===STAGE;})[0][2];
  var subs=DATA.subjects.filter(function(s){return papers.indexOf(s.paper)>-1;});
  var h='<span class="kicker">Syllabus</span><h1>Full CSE syllabus, tracked</h1>';
  h+='<div class="row" style="margin-bottom:10px">'+STAGES.map(function(s){return '<button class="'+(STAGE===s[0]?"on":"")+'" onclick="STAGE=\''+s[0]+'\';render()">'+esc(s[1])+'</button>';}).join("")+'</div>';
  var total=0,done=0;subs.forEach(function(s){var c=subCount(s);done+=c[0];total+=c[1];});
  h+='<p class="footnote">'+done+' of '+total+' subtopics done in this stage.</p>';
  subs.forEach(function(s){
    var c=subCount(s);
    h+='<div class="card"><h3 style="margin-top:0">'+esc(s.name)+' <span class="tag">'+c[0]+'/'+c[1]+' done</span></h3><div class="bar"><i style="width:'+(c[1]?Math.round(c[0]*100/c[1]):0)+'%"></i></div>';
    s.topics.forEach(function(t){
      h+='<div class="topic"><details><summary>'+esc(t.name)+' · '+topicCount(t)+'</summary><div>';
      h+=t.subtopics.map(function(x){
        var r=subRec(x.id);
        return '<div class="subrow '+(r.st==="done"?"done":"")+'"><div class="subname">'+esc(x.name)+'</div>'+
        '<button class="stbtn st-'+r.st+'" onclick="cycleStatus(\''+x.id+'\',\'syl\')">'+stLabel(r.st)+'</button>'+
        '<select onchange="setConf(\''+x.id+'\',this.value)"><option value="0">conf</option><option value="1"'+(r.conf===1?" selected":"")+'>1</option><option value="2"'+(r.conf===2?" selected":"")+'>2</option><option value="3"'+(r.conf===3?" selected":"")+'>3</option></select>'+
        '<button class="stbtn" onclick="reviseNow(\''+x.id+'\')">Revised</button>'+
        '<button class="stbtn ghost" onclick="toggleNotes(\''+x.id+'\')">Notes</button></div>'+
        '<div id="notes-'+x.id+'" style="display:none;padding:0 10px 8px"><textarea onchange="saveNotes(\''+x.id+'\',this.value)" placeholder="Your notes for this subtopic...">'+esc(r.notes||"")+'</textarea></div>';
      }).join("");
      h+='<div class="row" style="margin-top:6px"><input type="text" id="add-'+t.id+'" placeholder="Add your own subtopic..."><button onclick="addCustom(\''+t.id+'\')">Add</button></div>';
      h+='</div></details></div>';
    });
    h+='</div>';
  });
  m.innerHTML=h;
}
function setConf(id,v){subRec(id).conf=parseInt(v,10)||0;save();}
function saveNotes(id,v){subRec(id).notes=v;save();}
function toggleNotes(id){var e=$("notes-"+id);e.style.display=e.style.display==="none"?"block":"none";}
function addCustom(tid){
  var inp=$("add-"+tid);if(!inp.value.trim())return;
  var topic=null;DATA.subjects.forEach(function(s){s.topics.forEach(function(t){if(t.id===tid)topic=t;});});
  var id=tid+"-c"+Date.now()%100000;
  topic.subtopics.push({id:id,name:inp.value.trim()});inp.value="";
  S.customCount=(S.customCount||0)+1;save();render();
}
function reviseNow(id){
  var r=subRec(id);
  r.lastRev=todayISO();
  r.due=[isoPlus(3),isoPlus(7),isoPlus(15),isoPlus(30),isoPlus(60)];
  if(r.st==="todo")r.st="prog";
  markActivity({min:0});save();
  if(VIEW==="today")renderToday($("app"));else render();
}
function logStudy(min){markActivity({min:parseInt(min,10)});renderToday($("app"));}

/* ---------- coverage ---------- */
function renderCoverage(m){
  var h='<span class="kicker">Coverage</span><h1>How much of the syllabus is behind you</h1>';
  h+='<div class="card"><h3>By subject (Prelims)</h3>';
  DATA.subjects.filter(isPreSub).forEach(function(s){var c=subCount(s),p=c[1]?Math.round(c[0]*100/c[1]):0;
    h+='<div style="margin:9px 0"><div class="row" style="justify-content:space-between"><b style="font-size:14px">'+esc(s.name)+'</b><span class="footnote">'+c[0]+'/'+c[1]+' · '+p+'%</span></div><div class="bar"><i style="width:'+p+'%"></i></div></div>';});
  h+='</div>';
  var days=112,cells="";
  for(var i=days-1;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);var k=todayISO(d),a=S.activity[k]||{};
    var l=a.q>19||a.min>59?3:a.q>0||a.min>0?2:0;cells+='<i class="'+(l?'l'+l:'')+'" title="'+k+': '+(a.min||0)+' min, '+(a.q||0)+' questions"></i>';}
  h+='<div class="card"><h3>Last 16 weeks</h3><div class="heat">'+cells+'</div><p class="footnote">Green grows with questions drilled and minutes logged.</p></div>';
  var weak=weakSpots();
  h+='<div class="card"><h3>Weak spots ('+weak.length+')</h3>';
  h+=weak.length?weak.map(function(w){return '<div class="row"><span class="tag">'+esc(w.subject.name)+'</span> '+esc(w.sub.name)+' <span class="footnote">'+esc(w.why)+'</span></div>';}).join(""):'<p class="footnote">Nothing flagged yet. Confidence 1 and overdue revisions land here.</p>';
  h+='</div>';
  m.innerHTML=h;
}

/* ---------- pyq ---------- */
var PYQ_STATE={subject:"hist-mod",qs:null,i:0,score:0,shown:false,mode:"drill"};
function renderPYQ(m){
  var pre=DATA.subjects.filter(function(s){return s.paper==="gs1"||s.paper==="csat";});
  var h='<span class="kicker">PYQs · 2,808 official questions, 2011-2026</span><h1>Quick drill with negative marking</h1>';
  h+='<div class="card"><div class="row"><select id="pyqSubject">'+pre.map(function(s){var sm=SHARD_MAP[s.id];return '<option value="'+s.id+'"'+(PYQ_STATE.subject===s.id?" selected":"")+'>'+esc(s.name)+'</option>'+(sm?"":"<!--noshard-->");}).join("")+'</select><select id="pyqN"><option value="10">10 questions</option><option value="20">20 questions</option></select><button onclick="startDrill()">Start drill</button><a href="https://alonefounder.github.io/prelimslab/" target="_blank"><button class="ghost">Full timed practice → PrelimsLab</button></a></div><p class="footnote">GS marking: +2 / −0.66 · CSAT: +2.5 / −0.83. Wrong answers go to your mistakes log.</p></div>';
  if(PYQ_STATE.qs)h+='<div id="drillArea">'+drillHTML()+'</div>';
  if(S.mistakes.length){
    h+='<div class="card"><h3>Mistakes log ('+S.mistakes.length+')</h3>'+S.mistakes.slice(-8).reverse().map(function(x){return '<div class="row" style="margin:5px 0"><span class="tag">'+x.paper+' '+x.year+'</span><span style="flex:1">'+esc(String(x.stem).slice(0,90))+'…</span><span class="footnote">yours: '+esc(x.mine||"—")+' · correct: '+esc(x.correct)+'</span></div>';}).join("")+'<button class="ghost" onclick="S.mistakes=[];save();render()">Clear log</button></div>';
  }
  m.innerHTML=h;
}
function drillHTML(){
  var st=PYQ_STATE;
  if(st.i>=st.qs.length)return '<div class="card"><h3>Drill done</h3><p>Score: <b>'+st.score.toFixed(2)+' / '+st.max.toFixed(2)+'</b></p><div class="row"><button onclick="PYQ_STATE.qs=null;render()">Back to subjects</button></div></div>';
  var q=st.qs[st.i],opts=q.options||{},letters=Object.keys(opts);
  var h='<div class="qcard"><div class="qmeta">'+q.paper+' '+q.year+' · Q'+q.questionNumber+' · '+(q.subjectId||"")+' · '+(q.difficulty||"")+'</div><p><b>'+esc(q.stem||q.snippet)+'</b></p>';
  if(q.statements&&q.statements.length)h+='<ul>'+q.statements.map(function(s){return '<li>'+esc(typeof s==="string"?s:s.text||"")+'</li>';}).join("")+'</ul>';
  h+=letters.map(function(L){return '<button class="opt" onclick="answer(\''+L+'\')">'+L+'. '+esc(opts[L])+'</button>';}).join('');
  h+='<p class="footnote">Q '+(st.i+1)+' of '+st.qs.length+' · running score '+st.score.toFixed(2)+'</p></div>';
  return h;
}
function startDrill(){
  var sid=$("pyqSubject").value,n=parseInt($("pyqN").value,10);
  PYQ_STATE.subject=sid;
  var shard=SHARD_MAP[sid];
  if(!shard){alert("No Prelims PYQ shard maps to this subject; use PrelimsLab for full practice.");return;}
  loadShard(shard).then(function(qs){
    var pool=qs.slice();for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=pool[i];pool[i]=pool[j];pool[j]=t;}
    PYQ_STATE.qs=pool.slice(0,n);PYQ_STATE.i=0;PYQ_STATE.score=0;PYQ_STATE.max=n*(sid.indexOf("csat-")===0?2.5:2);
    var area=$("drillArea")||document.createElement("div");area.id="drillArea";
    if(!area.parentNode){var card=document.querySelector("#app .card");card.parentNode.insertBefore(area,card.nextSibling);}
    area.innerHTML=drillHTML();
  });
}
function loadShard(shard){
  if(SHARD_CACHE[shard])return Promise.resolve(SHARD_CACHE[shard]);
  return fetch("data/v1/shards/"+shard+".json").then(function(r){return r.json();}).then(function(qs){SHARD_CACHE[shard]=qs;return qs;});
}
function answer(L){
  var st=PYQ_STATE,q=st.qs[st.i],correct=q.correctOption||q.answer;
  if(st.shown)return;
  st.shown=true;
  var right=L===correct;
  var pos=q.paper==="CSAT"?2.5:2,neg=q.paper==="CSAT"?0.833:0.667;
  if(right)st.score+=pos;else st.score-=neg;
  S.quiz.done=(S.quiz.done||0)+1;S.quiz.answered[q.id]=right?1:0;
  markActivity({q:1,c:right?1:0});
  if(!right&&q.id)S.mistakes.push({qid:q.id,year:q.year,paper:q.paper,subject:q.subjectId,stem:(q.stem||q.snippet||"").slice(0,140),mine:L,correct:correct||"?",at:todayISO()});
  if(S.mistakes.length>200)S.mistakes=S.mistakes.slice(-200);
  save();
  var btns=document.querySelectorAll("#drillArea .opt");
  btns.forEach(function(b){
    var l=b.textContent.slice(0,1);
    if(l===correct)b.classList.add("ok");
    else if(l===L)b.classList.add("wrong");
  });
  var exp=q.explanation&&q.explanation.summary?esc(q.explanation.summary):"";
  var foot=document.createElement("p");foot.className="footnote";foot.innerHTML=(right?"Correct. ":"Wrong. Correct answer: "+correct+". ")+(exp?"<br>"+exp:"")+' <button onclick="PYQ_STATE.i++;PYQ_STATE.shown=false;$(\'drillArea\').innerHTML=drillHTML()">Next →</button>';
  document.querySelector("#drillArea .qcard").appendChild(foot);
  var g=$("pyqSummary");if(g)g.textContent=st.score.toFixed(2);
}

/* ---------- recall ---------- */
var RC={subject:"hist-mod",i:0,deck:null,flipped:false};
function renderRecall(m){
  var pre=DATA.subjects.filter(function(s){return s.paper==="gs1"||s.paper==="csat";});
  var h='<span class="kicker">Active recall</span><h1>Flip cards from real PYQs</h1>';
  h+='<div class="card"><div class="row"><select id="rcSubject">'+pre.map(function(s){return '<option value="'+s.id+'"'+(RC.subject===s.id?" selected":"")+'>'+esc(s.name)+'</option>';}).join("")+'</select><select id="rcN"><option value="10">10 cards</option><option value="20">20 cards</option></select><button onclick="buildDeck()">Build deck</button></div><p class="footnote">Prompt on the front, the answer choice on the back, straight from official PYQs. Say the answer out loud before you flip.</p></div><div id="rcArea"></div>';
  h+='<div class="card"><h3>Custom cards ('+S.cards.length+')</h3><div class="row"><input type="text" id="cardQ" placeholder="Front: the question..."><input type="text" id="cardA" placeholder="Back: the answer..."><button onclick="addCard()">Add</button></div>'+(S.cards.length?S.cards.map(function(c,i){return '<div class="row" style="margin:5px 0"><span style="flex:1">'+esc(c.q)+' → <b>'+esc(c.a)+'</b></span><button class="stbtn ghost" onclick="S.cards.splice('+i+',1);save();render()">Remove</button></div>';}).join(""):"")+'</div>';
  m.innerHTML=h;
  if(RC.deck&&RC.i<RC.deck.length)showCard();
}
function buildDeck(){
  RC.subject=$("rcSubject").value;var n=parseInt($("rcN").value,10);
  var shard=SHARD_MAP[RC.subject];
  if(!shard){alert("Pick a Prelims subject for PYQ cards.");return;}
  loadShard(shard).then(function(qs){
    var pool=qs.filter(function(q){return q.options&&q.correctOption;});
    for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=pool[i];pool[i]=pool[j];pool[j]=t;}
    RC.deck=pool.slice(0,n).map(function(q){return {q:q,front:(q.stem||q.snippet||""),back:(q.correctOption?". "+q.options[q.correctOption]:""),year:q.year,exp:q.explanation&&q.explanation.summary||""};});
    RC.i=0;showCard();
  });
}
function showCard(){
  var c=RC.deck[RC.i],area=$("rcArea");if(!c){$("rcArea").innerHTML='<p class="footnote">Deck done. Build another.</p>';return;}
  area.innerHTML='<div class="flip'+(RC.flipped?" on":"")+'" onclick="RC.flipped=!RC.flipped;this.classList.toggle(\'on\')"><div class="flipin">'+
    '<div class="face"><div><p>'+esc(c.front)+'</p><p class="footnote">'+c.year+' · tap to flip</p></div></div>'+
    '<div class="face back"><div><b>'+esc(c.back)+'</b>'+(c.exp?'<p class="footnote" style="margin-top:8px">'+esc(c.exp)+'</p>':"")+'</div></div></div></div>'+
    '<div class="row"><button onclick="rcNext()">Next card →</button><span class="footnote">card '+(RC.i+1)+' of '+RC.deck.length+'</span></div>';
}
function rcNext(){RC.i++;RC.flipped=false;markActivity({min:1});showCard();}
function addCard(){
  var q=$("cardQ").value,a=$("cardA").value;if(!q||!a)return;
  S.cards.push({q:q,a:a});$("cardQ").value="";$("cardA").value="";save();render();
}

/* ---------- progress ---------- */
function renderProgress(m){
  var total=0,done=0,all=allSubs();
  all.forEach(function(x){var r=S.sub[x.sub.id];if(r&&r.st==="done")done++;});
  total=all.length;
  var answered=Object.keys(S.quiz.answered).length,correct=0;S.quiz.answered&&Object.keys(S.quiz.answered).forEach(function(k){if(S.quiz.answered[k])correct++;});
  var mins=0;Object.keys(S.activity).forEach(function(k){mins+=S.activity[k].min||0;});
  var h='<span class="kicker">Progress</span><h1>Your numbers</h1>';
  h+='<div class="grid2"><div class="card"><div class="stat">'+done+'/'+total+'</div><div class="statl">subtopics done (all stages)</div></div>';
  h+='<div class="card"><div class="stat">'+answered+'</div><div class="statl">PYQs answered here</div></div>';
  h+='<div class="card"><div class="stat">'+(answered?Math.round(correct*100/answered):0)+'%</div><div class="statl">accuracy on drills</div></div>';
  h+='<div class="card"><div class="stat">'+mins+'</div><div class="statl">minutes logged</div></div></div>';
  var byYear={};Object.keys(S.quiz.answered).forEach(function(k){var m=k.match(/UPSC-(\d{4})-/);if(m){byYear[m[1]]=byYear[m[1]]||[0,0];byYear[m[1]][0]++;if(S.quiz.answered[k])byYear[m[1]][1]++;}});
  var yrs=Object.keys(byYear).sort();
  if(yrs.length){h+='<div class="card"><h3>Accuracy by year</h3><table><tr><th>Year</th><th>Answered</th><th>Correct</th><th>%</th></tr>'+yrs.map(function(y){var b=byYear[y];return '<tr><td>'+y+'</td><td>'+b[0]+'</td><td>'+b[1]+'</td><td>'+Math.round(b[1]*100/b[0])+'%</td></tr>';}).join("")+'</table></div>';}
  h+='<div class="card"><h3>Backups</h3><p class="footnote">All state is in this browser. Export a JSON backup before clearing data or switching devices.</p><div class="row"><button onclick="exportState()">Export backup</button><button onclick="document.getElementById(\'importFile\').click()">Import backup</button><button class="danger" onclick="resetState()">Reset everything</button></div></div>';
  m.innerHTML=h;
}
function exportState(){
  var blob=new Blob([JSON.stringify(S)],{type:"application/json"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="syllabuslab-backup-"+todayISO()+".json";a.click();
}
function resetState(){if(confirm("Erase all tracked progress in this browser?")){S=blankState();save();render();}}

/* ---------- go ---------- */
document.addEventListener("DOMContentLoaded",boot);
