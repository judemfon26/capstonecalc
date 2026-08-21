// Browser UI. Concatenated after export-stripped grades.js by build.js.
(function(){
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function toast(m){var t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t);}
  t.textContent=m;t.classList.remove("show");void t.offsetWidth;t.classList.add("show");
  clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show")},1500);}
function tone(p){return p>=80?"good":p>=60?"warn":"bad";}
function num(el){var v=parseFloat(el&&el.value);return isNaN(v)?null:v;}
function showVerdict(calc,html,cls){
  var v=$(".verdict",calc);
  if(!v){v=document.createElement("div");v.className="verdict";$(".calc-body",calc).appendChild(v);}
  v.className="verdict "+(cls||"");v.innerHTML=html;
  v.classList.remove("pop");void v.offsetWidth;v.classList.add("pop");
}
function calcFinal(calc){
  var cur=num($(".in-current",calc)),w=num($(".in-weight",calc)),tgt=num($(".in-target",calc));
  if(cur===null||w===null||tgt===null||w<=0||w>=100){toast("Fill in all three fields");return;}
  var need=neededOnFinal(cur,w/100,tgt);
  var cls=need<=100?(need<=85?"good":"warn"):"bad";
  var msg;
  if(need<=0) msg="You've already locked in a "+tgt+"% — even a 0 on the final keeps it. Breathe.";
  else if(need<=100) msg="Score <strong>"+need+"%</strong> or higher on the final and the "+letterFor(tgt)+" is yours.";
  else msg="A "+tgt+"% overall isn't reachable — even a perfect final lands at "+round1(cur*(1-w/100)+100*(w/100))+"%. Aim for "+letterFor(round1(cur*(1-w/100)+100*(w/100)))+" instead.";
  showVerdict(calc,'<div class="big">You need <span class="grade">'+(need<=0?"0%":need+"%")+'</span></div><div class="sub">'+msg+'</div>',cls);
}
function calcAverage(calc){
  var vals=$$(".score-row input",calc).map(num).filter(function(v){return v!==null});
  if(!vals.length){toast("Enter at least one score");return;}
  var avg=round2(vals.reduce(function(a,b){return a+b},0)/vals.length);
  showVerdict(calc,'<div class="big"><span class="grade">'+avg+'%</span> — '+letterFor(avg)+'</div><div class="sub">Average of '+vals.length+' score'+(vals.length>1?"s":"")+' · '+gradeWord(avg)+'</div>',tone(avg));
}
function calcWeighted(calc){
  var rows=$$(".w-row",calc),tw=0,sum=0,used=0;
  rows.forEach(function(r){
    var g=num($(".w-grade",r)),w=num($(".w-weight",r));
    if(g!==null&&w!==null&&w>0){sum+=g*w;tw+=w;used++;}
  });
  if(!used){toast("Enter grades and weights");return;}
  var avg=round2(sum/tw);
  var note=Math.abs(tw-100)>0.01?" · weights total "+round1(tw)+"% (normalized)":"";
  showVerdict(calc,'<div class="big"><span class="grade">'+avg+'%</span> — '+letterFor(avg)+'</div><div class="sub">Weighted average across '+used+' categories'+note+'</div>',tone(avg));
}
function calcGpa(calc){
  var rows=$$(".g-row",calc),pts={ "A+":4,"A":4,"A-":3.7,"B+":3.3,"B":3,"B-":2.7,"C+":2.3,"C":2,"C-":1.7,"D+":1.3,"D":1,"D-":0.7,"F":0 },tot=0,cr=0;
  rows.forEach(function(r){
    var g=$(".g-grade",r).value,c=num($(".g-credits",r));
    if(g&&c!==null&&c>0){tot+=pts[g]*c;cr+=c;}
  });
  if(!cr){toast("Add at least one course");return;}
  var gpa=Math.round((tot/cr)*100)/100;
  showVerdict(calc,'<div class="big"><span class="grade">'+gpa.toFixed(2)+'</span> GPA</div><div class="sub">'+cr+' credits · roughly a '+gpaLetter(gpa)+' average ('+gpaPercent(gpa)+'%)</div>',gpa>=3?"good":gpa>=2?"warn":"bad");
}
document.addEventListener("click",function(e){
  var go=e.target.closest(".go");
  if(go){var calc=go.closest(".calc");go.classList.add("rolling");
    setTimeout(function(){
      if(calc.dataset.kind==="final")calcFinal(calc);
      else if(calc.dataset.kind==="average")calcAverage(calc);
      else if(calc.dataset.kind==="weighted")calcWeighted(calc);
      else if(calc.dataset.kind==="gpa")calcGpa(calc);
      go.classList.remove("rolling");
    },320);return;}
  var add=e.target.closest(".addrow");
  if(add){var tpl=$(add.dataset.tpl,add.closest(".calc"));
    if(tpl){var c2=tpl.cloneNode(true);$$("input",c2).forEach(function(i){i.value=""});
      tpl.parentNode.insertBefore(c2,add.closest(".rowbtn"));toast("Row added");}return;}
  var pill=e.target.closest(".pills li[data-copy]");
  if(pill){if(navigator.clipboard)navigator.clipboard.writeText(pill.dataset.copy).catch(function(){});
    pill.classList.add("copied");setTimeout(function(){pill.classList.remove("copied")},600);
    toast("Copied");return;}
  var fab=e.target.closest("#fab");
  if(fab){var c=$(".calc");
    if(c){window.scrollTo({top:Math.max(0,c.getBoundingClientRect().top+scrollY-80),behavior:"instant"});
      var g=$(".go",c);if(g)g.click();}return;}
});
document.addEventListener("keydown",function(e){
  if(e.key==="Enter"&&e.target.closest(".calc input")){e.preventDefault();
    var g=$(".go",e.target.closest(".calc"));if(g)g.click();}
});
var goBtn=$(".calc .go"),fabEl=$("#fab");
if(goBtn&&fabEl){
  var updFab=function(){var r=goBtn.getBoundingClientRect();fabEl.classList.toggle("show",r.bottom<0)};
  addEventListener("scroll",updFab,{passive:true});addEventListener("resize",updFab,{passive:true});updFab();
}
})();
