window._appCss="";window._SN_loadCss=function(){if(!window._appCssPromise)window._appCssPromise=fetch("assets/app.css").then(function(r){return r.text()}).then(function(t){window._appCss=t;return t},function(){return""});return window._appCssPromise};window.SN_API=function(){var user=null,pending=null,cases=[],nextId=1,boundEmail="",device=null,resetCode="",counted={},exportsTotal=0,lastAt=0,active=0;function err(m){return Promise.reject(Error(m))}function me(){if(!user)return null;var used=Object.keys(counted).length;return{name:user.name,email:user.email,whatsapp:user.whatsapp,isAdmin:!1,verified:!0,createdAt:user.createdAt,devices:device?[device]:[],freeUsed:used,freeLeft:Math.max(0,3-used),shajrasMade:used,savedCases:cases.length,exportsTotal,lastShajraAt:lastAt,subscriptionActive:!1,subscriptionUntil:0,activeSeconds:active}}function code(){return String(Math.floor(1e5+Math.random()*900000))}function parse(c){try{return JSON.parse(c.dataJson)}catch(e){return{fields:{},people:[],branches:[]}}}return{authState:function(){return Promise.resolve({me:me(),adminSetupNeeded:!1,isOwner:!1,adminOtpEnabled:!1})},appUpdateStatus:function(a){return Promise.resolve({updateAvailable:!1,latestVersion:a.currentVersion,releasedDate:"23/12/2026",releasedTime:"12:15 AM",notes:"",downloadUrl:""})},heartbeat:function(a){active+=a.seconds||0;return Promise.resolve({activeSeconds:active})},register:function(a){var em=(a.email||"").trim().toLowerCase();if(!a.name||!em||em.indexOf("@")<1)return err("نام اور درست ای میل لکھیں۔");if((a.password||"").length<8)return err("پاس ورڈ کم از کم 8 حروف کا رکھیں۔");if(boundEmail&&boundEmail!==em)return err("یہ ڈیمو پہلی ای میل ("+boundEmail+") سے بندھ چکا ہے، دوسری ای میل اس ٹیب میں نہیں چلے گی۔");boundEmail=em;pending={name:a.name,email:em,whatsapp:a.whatsapp||"",password:a.password,createdAt:Date.now(),code:code()};return Promise.resolve({message:"ڈیمو ای میل نہیں بھیج سکتا، آزمائش کا تصدیقی کوڈ یہ ہے: "+pending.code+" — نیچے یہی کوڈ درج کریں۔ ریفریش پر اکاؤنٹ ختم ہو جائے گا۔"})},verifyEmail:function(a){if(!pending)return err("پہلے اکاؤنٹ بنائیں، کوڈ یہیں اسکرین پر آئے گا۔");if((a.email||"").trim().toLowerCase()!==pending.email||a.code!==pending.code)return err("کوڈ یا ای میل درست نہیں ہے۔");user=pending;pending=null;device=a.device?{kind:a.device.kind,label:a.device.label}:null;return Promise.resolve({token:"demo",me:me()})},login:function(a){var em=(a.email||"").trim().toLowerCase();if(boundEmail&&boundEmail!==em)return err("یہ ڈیمو پہلی ای میل ("+boundEmail+") سے بندھ چکا ہے۔");if(!user||user.email!==em)return err("اس ٹیب میں یہ اکاؤنٹ نہیں ہے۔ ڈیمو میں ریفریش سے اکاؤنٹ ختم ہو جاتا ہے، نیچے نیا اکاؤنٹ بنا لیں۔");if(a.password!==user.password)return err("پاس ورڈ درست نہیں ہے۔");if(!device&&a.device)device={kind:a.device.kind,label:a.device.label};return Promise.resolve({token:"demo",me:me()})},logout:function(){return Promise.resolve({})},logoutEverywhere:function(){return Promise.resolve({killed:1})},changePassword:function(a){if(!user||a.currentPassword!==user.password)return err("موجودہ پاس ورڈ درست نہیں۔");user.password=a.newPassword;return Promise.resolve({token:"demo"})},requestPasswordReset:function(a){if(!user||user.email!==(a.email||"").trim().toLowerCase())return err("اس ٹیب میں یہ اکاؤنٹ نہیں ملا۔");resetCode=code();return Promise.resolve({message:"ڈیمو کا بحالی کوڈ یہ ہے: "+resetCode})},resetPassword:function(a){if(!resetCode||a.code!==resetCode)return err("بحالی کا کوڈ درست نہیں۔");user.password=a.newPassword;resetCode="";return Promise.resolve({})},redeem:function(){return err("یہ اسٹیٹک ڈیمو ہے، Redeem Code یہاں فعال نہیں ہوتا۔ کوڈ اصل سرور والے نظام میں جانچا اور فعال ہوگا۔")},authorizeExport:function(a){var used=Object.keys(counted).length;if(counted[a.caseKey]&&used>=3)return Promise.resolve({allowed:!1,countedNew:!1,me:me(),message:"تینوں مفت شجرے پورے ہو چکے ہیں۔"});if(!counted[a.caseKey]&&used>=3)return Promise.resolve({allowed:!1,countedNew:!1,me:me(),message:"تینوں مفت شجرے پورے ہو چکے ہیں۔"});var isNew=!counted[a.caseKey];counted[a.caseKey]=1;exportsTotal++;lastAt=Date.now();return Promise.resolve({allowed:!0,countedNew:isNew,me:me(),message:""})},saveCase:function(a){var c=cases.find(function(x){return x.id===a.caseId});if(c){c.title=a.title;c.dataJson=a.dataJson;c.updatedAt=Date.now()}else{c={id:nextId++,title:a.title,dataJson:a.dataJson,updatedAt:Date.now()};cases.push(c)}return Promise.resolve({id:c.id,bytes:c.dataJson.length})},listCases:function(){return Promise.resolve({cases:cases.map(function(c){return{id:c.id,title:c.title,updatedAt:c.updatedAt,bytes:c.dataJson.length}})})},getCase:function(a){var c=cases.find(function(x){return x.id===a.id});return c?Promise.resolve({id:c.id,title:c.title,dataJson:c.dataJson,ownerEmail:user?user.email:""}):err("کیس اس ٹیب میں نہیں ملا۔")},deleteCase:function(a){cases=cases.filter(function(x){return x.id!==a.id});return Promise.resolve({})},searchCases:function(a){var q=(a.query||"").trim(),qd=q.replace(/\D/g,""),results=[];cases.forEach(function(c){var s=parse(c),f=s.fields||{},people=[{name:f.name,role:"متوفی",cnic:f.cnic}];(s.people||[]).forEach(function(p){people.push({name:p.name,role:p.relation||"وارث",cnic:p.cnic})});(s.branches||[]).forEach(function(b){people.push({name:b.name,role:"شاخ",cnic:""});(b.sons||[]).concat(b.daughters||[]).forEach(function(n){people.push({name:typeof n==="string"?n:n.name,role:"وارث",cnic:""})})});var matches=[];people.forEach(function(p){if(!p.name)return;if(qd.length>=6&&p.cnic&&p.cnic.replace(/\D/g,"").indexOf(qd)>=0)matches.push({name:p.name,role:p.role,cnic:p.cnic,by:"شناختی کارڈ"});else if(q&&p.name.indexOf(q)>=0)matches.push({name:p.name,role:p.role,cnic:p.cnic||"",by:"نام"})});if(qd&&qd===String(f.intiqal||"").replace(/\D/g,""))matches.unshift({name:f.name,role:"متوفی",cnic:"",by:"انتقال نمبر"});if(matches.length)results.push({demo:!1,id:c.id,title:c.title,updatedAt:c.updatedAt,ownerEmail:"",deceased:f.name,father:f.father,death:f.death,matches:matches.slice(0,6),heirs:people.slice(1).map(function(p){return p.name}).filter(Boolean),reference:{intiqal:f.intiqal,khewat:f.khewat,mauza:f.mauza,hadbast:f.hadbast,tehsil:f.tehsil,district:f.district,caste:f.caste}})});return Promise.resolve({results,searched:cases.length,scope:"demo"})},lookupWitness:function(a){var q=(a.query||"").trim(),qd=q.replace(/\D/g,""),out=[],seen={};cases.forEach(function(c){var f=parse(c).fields||{};[["w1",f.w1Role||"gawah"],["w2","gawah"]].forEach(function(pair){var k=pair[0],name=f[k],cnic=f[k+"cnic"]||"";if(!name)return;var ok=a.mode==="cnic"?qd&&cnic.replace(/\D/g,"")===qd:name.indexOf(q)>=0;if(ok&&!seen[name+cnic]){seen[name+cnic]=1;out.push({name,cnic,cnicType:f[k+"cnicType"]||"cnic",role:pair[1],mauza:f.mauza||"",deceased:f.name||"",times:1,exact:name===q})}})});return Promise.resolve({candidates:out})},visitorPing:function(){return Promise.resolve({})},adminVisitors:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminLogin:function(){return Promise.resolve({otpRequired:!0,challengeId:"demo"})},adminSetup:function(){return Promise.resolve({otpRequired:!0,challengeId:"demo"})},adminVerifyOtp:function(){return err("ڈیمو میں ایڈمن پینل نہیں کھلتا۔ اصل پینل صرف سرور پر ہوگا۔")},adminOverview:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminOtpStatus:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminRecoverRequest:function(){return err("ڈیمو میں ایڈمن بحالی نہیں ہے۔")},adminChangePassword:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminGenerateCode:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminMarkAlertsRead:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminOtpDisable:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminOtpEnable:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminOtpSaveConfig:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminOtpTest:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminRecover:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminResetDevice:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminResetFree:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminRestoreCase:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminRevokeCode:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminRevokeSessions:function(){return err("ڈیمو میں ایڈمن پینل نہیں ہے۔")},adminSaveUpdateDownload:function(){return err("ڈیمو میں یہ نہیں ہوتا۔")}}}();

"use strict";
/* ================================================================
   Faraid engine (Hanafi) — exact fractions, hajb, awl, radd
   ================================================================ */
//ENGINE_START
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t}return a||1}
function F(n,d){d=(d===undefined?1:d);if(d<0){n=-n;d=-d}var g=gcd(n,d);return{n:n/g,d:d/g}}
function fadd(a,b){return F(a.n*b.d+b.n*a.d,a.d*b.d)}
function fsub(a,b){return F(a.n*b.d-b.n*a.d,a.d*b.d)}
function fmul(a,b){return F(a.n*b.n,a.d*b.d)}
function fdiv(a,b){return F(a.n*b.d,a.d*b.n)}
function fzero(a){return a.n===0}
function fgt(a,b){return a.n*b.d>b.n*a.d}
function fnum(a){return a.n/a.d}
function fstr(a){return a.d===1?String(a.n):a.n+"/"+a.d}
function lcm(a,b){return a/gcd(a,b)*b}

var RELS = {
  husband:      {label:"شوہر",            tier:2, max:1, gender:"female"},
  wife:         {label:"بیوہ",            tier:2, max:4, gender:"male"},
  son:          {label:"بیٹا",            tier:3},
  daughter:     {label:"بیٹی",            tier:3},
  father:       {label:"والد",            tier:1, max:1},
  mother:       {label:"والدہ",           tier:1, max:1},
  grandfather:  {label:"دادا",            tier:0, max:1},
  pGrandmother: {label:"دادی",            tier:0, max:1},
  mGrandmother: {label:"نانی",            tier:0, max:1},
  grandson:     {label:"پوتا (بیٹے کا بیٹا)", tier:4},
  granddaughter:{label:"پوتی (بیٹے کی بیٹی)", tier:4},
  fullBrother:  {label:"سگا بھائی",       tier:2},
  fullSister:   {label:"سگی بہن",         tier:2},
  patBrother:   {label:"باپ شریک بھائی",  tier:2},
  patSister:    {label:"باپ شریک بہن",    tier:2},
  matBrother:   {label:"ماں شریک بھائی",  tier:2},
  matSister:    {label:"ماں شریک بہن",    tier:2}
};
/* Rao's rule, 20 Dec 2026: wherever a woman's name comes, both options
   come with it, her husband or her father. These are the relations that
   are always a woman, so the form knows when to open the two options
   and the case knows whose name may carry one of them. A case saved
   before this rule kept only a daughter's husband, and womanRef()
   reads that older shape as the husband option, so nothing is lost. */
var FEMALE_RELS={wife:true,daughter:true,mother:true,pGrandmother:true,
                 mGrandmother:true,granddaughter:true,fullSister:true,
                 patSister:true,matSister:true};
function isWomanRel(rel){ return !!FEMALE_RELS[rel] }
function womanRef(x){
  x=x||{};
  var name=x.refName!=null ? x.refName : x.husband;
  return {type:x.refType==="father" ? "father" : "husband",
          name:String(name||"").trim()};
}
function refLabel(type){ return type==="father" ? "والد" : "خاوند" }
function refText(d){ return d&&d.refName ? refLabel(d.refType)+": "+d.refName : "" }
function refChip(d){
  return d&&d.refName
    ? ' <span class="person-husband">'+refLabel(d.refType)+': <b>'+esc(d.refName)+'</b></span>' : "";
}
/* Rao's addition, 20 Dec 2026: the حیثیت box says the whole truth, and
   it gets written wherever the person is. زندہ is alive now, مرحوم سے
   پہلے فوت شدہ died before the deceased and does not inherit, and
   مرحوم کے بعد فوت شدہ was alive at the death, so the share is theirs
   all the same and passes to their own heirs; Rao wants that person's
   identity card with it, which is why the card box stands out when the
   choice is made and the number travels into the list, the table and
   the print sheet. Older cases kept only alive-or-not, and lifeOf()
   reads them as زندہ or پہلے فوت شدہ. */
/* Rao, 20 Dec 2026: "مرحوم کی جگہ پہ مرحومہ آ جائے جب عورت کا ہم ٹیب
   دبائیں تو۔" The word for the deceased follows the عورت tab everywhere
   the software speaks about this case's own deceased — the name box,
   مرحومہ سے رشتہ, the حیثیت choices, the branch, the tree legend and the
   writing the case generates — and مرد brings مرحوم straight back. */
function deceasedWord(){
  return (typeof state!=="undefined" && state && state.gender==="female") ? "مرحومہ" : "مرحوم";
}
function lifeOf(x){
  if(x && (x.life==="alive"||x.life==="before"||x.life==="after")) return x.life;
  return x && x.alive===false ? "before" : "alive";
}
function lifeLabel(d){
  return {alive:"زندہ",before:deceasedWord()+" سے پہلے فوت شدہ",after:deceasedWord()+" کے بعد فوت شدہ"}[lifeOf(d)];
}
function lifeShort(d){
  return {alive:"زندہ",before:"پہلے فوت شدہ",after:"بعد میں فوت شدہ"}[lifeOf(d)];
}
function lifeBadge(d){
  return '<span class="badge '+(lifeOf(d)==="alive"?"heir":"dead")+'">'+lifeShort(d)+'</span>';
}
/* Her own card first, then the husband or father the tab chose, then
   that man's separate card: Rao's order, and a daughter's own card is
   never the thing that gives way. */
function identityChips(d){
  if(!d) return "";
  return (d.cnic ? ' <span class="person-cnic">'+esc(cnicLabel(d.cnicType))+': '+cnicHtml(d.cnic)+'</span>' : "")
    + refChip(d)
    + (d.refCnic ? ' <span class="person-cnic">'+esc(refLabel(d.refType)+" کا "+cnicLabel(d.refCnicType))+': '+cnicHtml(d.refCnic)+'</span>' : "");
}
function identityText(d){
  if(!d) return "";
  var parts=[];
  if(d.cnic) parts.push(cnicLabel(d.cnicType)+": "+d.cnic);
  if(d.refName) parts.push(refText(d));
  if(d.refCnic) parts.push(refLabel(d.refType)+" کا "+cnicLabel(d.refCnicType)+": "+d.refCnic);
  return parts.join("، ");
}
/* The deceased's own identification. A man keeps ولد and his father's
   name. A woman is دختر of the name in the دختر / زوجیت box. Rao had
   the separate husband name and husband identity card boxes deleted
   on 20 Dec 2026 — "جب عورت کا ٹیب کھولتے ہیں تو اس کا خاوند کا نام اور
   خاوند کا شناختی کارڈ نمبر یہ دونوں حذف کر دیں" — because that one
   دختر / زوجیت box already carries what the shajra needs, so nothing
   here reads a husband box any more. Her husband as an heir is a
   different thing entirely and stays in the heirs, شوہر, with his share. */
function deceasedRefText(){
  if(state && state.gender==="female")
    return field("father") ? " دختر "+field("father") : "";
  return field("father") ? " ولد "+field("father") : "";
}

/* persons: [{id, relation}] — alive at the death only.
   Returns {results: Map id->{share, reason, status}, awl, radd, unallocated}
   status: "heir" | "blocked" | "zero"                                        */
function calculateFaraid(persons){
  var g={}; Object.keys(RELS).forEach(function(k){g[k]=[]});
  persons.forEach(function(p){ if(g[p.relation]) g[p.relation].push(p) });
  var res=new Map();
  persons.forEach(function(p){ res.set(p.id,{share:F(0),reason:"",status:"heir"}) });
  var blocked=new Set();
  function block(list,reason){ list.forEach(function(p){
    if(!blocked.has(p.id)){ blocked.add(p.id); var r=res.get(p.id); r.status="blocked"; r.reason=reason; }
  })}
  function ok(k){ return g[k].filter(function(p){return !blocked.has(p.id)}) }
  function has(k){ return g[k].length>0 }

  var child = has("son")||has("daughter")||has("grandson")||has("granddaughter");
  var maleDesc = has("son")||has("grandson");
  var siblingCount = g.fullBrother.length+g.fullSister.length+g.patBrother.length+
                     g.patSister.length+g.matBrother.length+g.matSister.length;

  /* ---- hajb (exclusion) ---- */
  if(has("father")){
    block(g.grandfather,"محجوب، والد کی موجودگی میں دادا وارث نہیں بنتا");
    block(g.pGrandmother,"محجوب، والد کی موجودگی میں دادی کو حصہ نہیں ملتا");
  }
  if(has("mother")){
    block(g.pGrandmother,"محجوب، والدہ کی موجودگی میں دادی کو حصہ نہیں ملتا");
    block(g.mGrandmother,"محجوب، والدہ کی موجودگی میں نانی کو حصہ نہیں ملتا");
  }
  if(has("son")){
    block(g.grandson,"محجوب، بیٹے کی موجودگی میں پوتا وارث نہیں بنتا");
    block(g.granddaughter,"محجوب، بیٹے کی موجودگی میں پوتی وارث نہیں بنتی");
  }
  var blocker = has("son") ? "بیٹے" : has("grandson") ? "پوتے" :
                has("father") ? "والد" : has("grandfather") ? "دادا" : null;
  if(blocker){
    ["fullBrother","fullSister","patBrother","patSister"].forEach(function(k){
      block(g[k],"محجوب، "+blocker+" کی موجودگی میں بھائی بہن وارث نہیں بنتے");
    });
  }
  if(child) block(g.matBrother.concat(g.matSister),"محجوب، اولاد کی موجودگی میں ماں شریک بھائی بہن وارث نہیں بنتے");
  else if(has("father")||has("grandfather"))
    block(g.matBrother.concat(g.matSister),"محجوب، "+(has("father")?"والد":"دادا")+" کی موجودگی میں ماں شریک بھائی بہن وارث نہیں بنتے");

  if(!has("son") && !has("grandson") && g.daughter.length>=2)
    block(g.granddaughter,"محجوب، دو یا زیادہ بیٹیوں نے دو تہائی مکمل کر لیا اور پوتا موجود نہیں");

  var femaleDesc = ok("daughter").length>0 || ok("granddaughter").length>0;

  if(ok("fullBrother").length)
    block(ok("patBrother").concat(ok("patSister")),"محجوب، سگے بھائی کی موجودگی میں باپ شریک بھائی بہن وارث نہیں بنتے");
  else if(femaleDesc && ok("fullSister").length)
    block(ok("patBrother").concat(ok("patSister")),"محجوب، بیٹی کے ساتھ سگی بہن عصبہ بن گئی، اس لیے باپ شریک بھائی بہن وارث نہیں بنتے");
  else if(!femaleDesc && ok("fullSister").length>=2 && !ok("patBrother").length)
    block(ok("patSister"),"محجوب، دو یا زیادہ سگی بہنوں نے دو تہائی مکمل کر لیا");

  /* ---- fixed shares (fard) ---- */
  var fixed=[]; /* {people, total, reason, spouse} */
  function addFixed(people,total,reason,spouse){
    if(people.length) fixed.push({people:people,total:total,reason:reason,spouse:!!spouse});
  }
  if(has("husband")) addFixed(g.husband, child?F(1,4):F(1,2),
    child?"اولاد کی موجودگی میں شوہر کا مقررہ حصہ چوتھائی":"اولاد نہ ہونے پر شوہر کا مقررہ حصہ نصف", true);
  if(has("wife")) addFixed(g.wife, child?F(1,8):F(1,4),
    (child?"اولاد کی موجودگی میں بیوہ کا مقررہ حصہ آٹھواں":"اولاد نہ ہونے پر بیوہ کا مقررہ حصہ چوتھائی")+
    (g.wife.length>1?"، تمام بیواؤں میں برابر":""), true);

  if(has("mother")){
    if(child) addFixed(g.mother,F(1,6),"اولاد کی موجودگی میں والدہ کا مقررہ حصہ چھٹا");
    else if(siblingCount>=2) addFixed(g.mother,F(1,6),"دو یا زیادہ بھائی بہن ہونے پر والدہ کا مقررہ حصہ چھٹا");
    else if((has("husband")||has("wife")) && has("father")){
      var spouseShare = has("husband")?F(1,2):F(1,4);
      addFixed(g.mother, fmul(F(1,3),fsub(F(1),spouseShare)),
        "میاں بیوی اور والد کے ساتھ والدہ کو بقایا کا ایک تہائی (مسئلہ عمریہ)");
    } else addFixed(g.mother,F(1,3),"اولاد اور دو بھائی بہن نہ ہونے پر والدہ کا مقررہ حصہ ایک تہائی");
  }

  var elder = has("father") ? g.father[0] : (ok("grandfather")[0]||null);
  var elderName = has("father") ? "والد" : "دادا";
  if(elder && child)
    addFixed([elder],F(1,6), maleDesc
      ? "نرینہ اولاد کی موجودگی میں "+elderName+" کا مقررہ حصہ چھٹا"
      : "صرف بیٹیاں ہونے پر "+elderName+" کو چھٹا مقررہ حصہ");

  addFixed(ok("pGrandmother").concat(ok("mGrandmother")),F(1,6),
    "والدہ نہ ہونے پر دادی نانی کا مقررہ حصہ چھٹا"+
    (ok("pGrandmother").length+ok("mGrandmother").length>1?"، دونوں میں برابر":""));

  if(!has("son") && has("daughter"))
    addFixed(g.daughter, g.daughter.length===1?F(1,2):F(2,3),
      g.daughter.length===1?"اکیلی بیٹی کا مقررہ حصہ نصف":"دو یا زیادہ بیٹیوں کا مقررہ حصہ دو تہائی، برابر تقسیم");

  if(!has("son") && !has("grandson") && ok("granddaughter").length){
    if(g.daughter.length===0)
      addFixed(ok("granddaughter"), ok("granddaughter").length===1?F(1,2):F(2,3),
        "بیٹی نہ ہونے پر پوتی بیٹی کی جگہ وارث ہے");
    else if(g.daughter.length===1)
      addFixed(ok("granddaughter"),F(1,6),"ایک بیٹی کے ساتھ پوتی کو چھٹا، تاکہ دو تہائی پورا ہو جائے");
  }

  if(ok("fullSister").length && !ok("fullBrother").length && !femaleDesc)
    addFixed(ok("fullSister"), ok("fullSister").length===1?F(1,2):F(2,3),
      ok("fullSister").length===1?"اکیلی سگی بہن کا مقررہ حصہ نصف":"سگی بہنوں کا مقررہ حصہ دو تہائی، برابر تقسیم");

  if(ok("patSister").length && !ok("patBrother").length && !femaleDesc){
    if(ok("fullSister").length===0)
      addFixed(ok("patSister"), ok("patSister").length===1?F(1,2):F(2,3),
        "سگی بہن نہ ہونے پر باپ شریک بہن اس کی جگہ وارث ہے");
    else if(ok("fullSister").length===1)
      addFixed(ok("patSister"),F(1,6),"ایک سگی بہن کے ساتھ باپ شریک بہن کو چھٹا، تاکہ دو تہائی پورا ہو جائے");
  }

  var mat = ok("matBrother").concat(ok("matSister"));
  if(mat.length) addFixed(mat, mat.length===1?F(1,6):F(1,3),
    mat.length===1?"ماں شریک بھائی بہن کا مقررہ حصہ چھٹا"
                  :"ماں شریک بھائی بہن کا مقررہ حصہ ایک تہائی، مرد عورت برابر");

  /* ---- residuary (asaba), nearest first ---- */
  var asaba=null; /* [{p, w, reason}] */
  function pairs(males,females,mr,fr){
    return males.map(function(p){return{p:p,w:2,reason:mr}})
      .concat(females.map(function(p){return{p:p,w:1,reason:fr}}));
  }
  if(has("son")) asaba=pairs(g.son,g.daughter,
    "عصبہ، مقررہ حصوں کے بعد بقایا، بیٹی سے دگنا","بھائی کے ساتھ عصبہ، بھائی کا نصف");
  else if(has("grandson")) asaba=pairs(ok("grandson"),ok("granddaughter"),
    "عصبہ، مقررہ حصوں کے بعد بقایا، پوتی سے دگنا","پوتے کے ساتھ عصبہ، پوتے کا نصف");
  else if(elder) asaba=[{p:elder,w:1,reason:"عصبہ، مقررہ حصوں کے بعد سارا بقایا "+elderName+" کو"}];
  else if(ok("fullBrother").length) asaba=pairs(ok("fullBrother"),ok("fullSister"),
    "عصبہ، مقررہ حصوں کے بعد بقایا، بہن سے دگنا","بھائی کے ساتھ عصبہ، بھائی کا نصف");
  else if(ok("fullSister").length && femaleDesc)
    asaba=ok("fullSister").map(function(p){return{p:p,w:1,reason:"بیٹی کے ساتھ عصبہ، مقررہ حصوں کے بعد بقایا"}});
  else if(ok("patBrother").length) asaba=pairs(ok("patBrother"),ok("patSister"),
    "عصبہ، مقررہ حصوں کے بعد بقایا، بہن سے دگنا","بھائی کے ساتھ عصبہ، بھائی کا نصف");
  else if(ok("patSister").length && femaleDesc)
    asaba=ok("patSister").map(function(p){return{p:p,w:1,reason:"بیٹی کے ساتھ عصبہ، مقررہ حصوں کے بعد بقایا"}});

  /* ---- put it together: awl / residue / radd ---- */
  var fixedTotal=F(0);
  fixed.forEach(function(f){
    fixedTotal=fadd(fixedTotal,f.total);
    var each=fdiv(f.total,F(f.people.length));
    f.people.forEach(function(p){ var r=res.get(p.id); r.share=each; r.reason=f.reason; r.spouse=f.spouse; });
  });
  var awl=false, radd=false, unallocated=F(0);
  var residue=fsub(F(1),fixedTotal);

  if(fgt(fixedTotal,F(1))){
    awl=true;
    res.forEach(function(r){ if(!fzero(r.share)){ r.share=fdiv(r.share,fixedTotal);
      r.reason+="۔ حصے بڑھ گئے تھے، عول سے سب اسی نسبت سے کم ہوئے"; }});
    if(asaba) asaba.forEach(function(a){ var r=res.get(a.p.id);
      if(fzero(r.share)){ r.status="zero"; r.reason="عصبہ تھا مگر عول کے بعد بقایا کچھ نہ بچا"; }});
  } else if(fgt(residue,F(0))){
    if(asaba && asaba.length){
      var tw=asaba.reduce(function(s,a){return s+a.w},0);
      asaba.forEach(function(a){
        var r=res.get(a.p.id), part=fmul(residue,F(a.w,tw));
        r.reason = fzero(r.share) ? a.reason : r.reason+"، اور بقایا بھی بطور عصبہ";
        r.share=fadd(r.share,part);
      });
    } else {
      var eligible=[], eligTotal=F(0);
      res.forEach(function(r){ if(!fzero(r.share)&&!r.spouse){ eligible.push(r); eligTotal=fadd(eligTotal,r.share) }});
      if(eligible.length){
        radd=true;
        eligible.forEach(function(r){
          r.share=fadd(r.share, fmul(residue,fdiv(r.share,eligTotal)));
          r.reason+="۔ عصبہ کوئی نہیں تھا، ردّ سے بقایا بھی اسی نسبت سے ملا";
        });
      } else unallocated=residue;
    }
  } else if(asaba){
    asaba.forEach(function(a){ var r=res.get(a.p.id);
      if(fzero(r.share)){ r.status="zero"; r.reason="عصبہ تھا مگر مقررہ حصوں کے بعد بقایا کچھ نہ بچا"; }});
  }
  return {results:res, awl:awl, radd:radd, unallocated:unallocated, fixedTotal:fixedTotal};
}

/* ================================================================
   Rao, 20 Dec 2026: the deceased's maslak is not optional, because
   it is the maslak that decides the shares. A case must say حنفی,
   اہلِ تشیع جعفریہ or عیسائی (Succession Act 1925) before any share,
   print sheet or PDF comes out of it, and the law that was applied
   travels with the division onto the paper. The Hanafi engine above
   is untouched; these two stand beside it and return exactly the
   same shape, so the tree, the table and the sheet never need to
   know which law did the counting.
   ================================================================ */
var MASLAKS={
  hanafi:{label:"حنفی", law:"فقہ حنفی",
    note:"حصے فقہ حنفی کے مطابق نکلیں گے: ذوی الفروض، پھر عصبہ، عول اور ردّ سمیت، اور قرآن، ملا کی محمدن لا باب 6 اور مسلم عائلی قوانین 1961 دفعہ 4 کے حوالے اسکرین پر ساتھ نظر آئیں گے۔"},
  jafaria:{label:"اہلِ تشیع جعفریہ", law:"فقہ جعفریہ",
    note:"حصے فقہ جعفریہ کے طبقوں سے نکلیں گے: پہلا طبقہ (والدین اور اولاد) ہو تو دادا دادی اور بھائی بہن وارث نہیں بنتے، اکیلی بیٹی بقایا سمیت سارا لے سکتی ہے، عول نہیں ہوتا، اور شیٹ پر قرآن، ملا کے شیعہ وراثت والے باب اور 1961 دفعہ 4 کے حوالے آئیں گے۔"},
  christian:{label:"عیسائی (Succession Act 1925)", law:"Succession Act 1925",
    note:"حصے Succession Act 1925 کی دفعہ 33 سے 48 کے مطابق نکلیں گے: بیوہ یا خاوند کو اولاد کے ساتھ ایک تہائی، اولاد کو بیٹا بیٹی برابر، اور شیٹ پر ہر حصے کے ساتھ اسی ایکٹ کی دفعہ لکھی آئے گی۔"}
};
function maslakOf(st){
  var m=st && st.fields ? st.fields.maslak
      : (typeof state!=="undefined" && state && state.fields ? state.fields.maslak : "");
  return MASLAKS[m] ? m : "";
}
function engineBase(persons){
  var g={}; Object.keys(RELS).forEach(function(k){g[k]=[]});
  persons.forEach(function(p){ if(g[p.relation]) g[p.relation].push(p) });
  var res=new Map();
  persons.forEach(function(p){ res.set(p.id,{share:F(0),reason:"",status:"heir"}) });
  return {g:g,res:res,
    has:function(k){ return g[k].length>0 },
    block:function(list,reason){ list.forEach(function(p){
      var r=res.get(p.id);
      if(r.status!=="blocked" && fzero(r.share)){ r.status="blocked"; r.reason=reason } }) },
    set:function(p,share,reason){ var r=res.get(p.id); r.share=share; r.reason=reason; r.status="heir" },
    equal:function(list,total,reason){ if(!list.length) return;
      var each=fdiv(total,F(list.length));
      list.forEach(function(p){ this.set(p,each,reason) },this) },
    weighted:function(items,total){ /* [{p,w,reason}] */
      if(!items.length) return;
      var tw=items.reduce(function(s,a){return s+a.w},0);
      items.forEach(function(a){ this.set(a.p,fmul(total,F(a.w,tw)),a.reason) },this) }};
}

/* ---- اہلِ تشیع جعفریہ: three classes, no awl, radd without the
   spouse. Class I is parents and descendants, class II grandparents
   and brothers and sisters, class III uncles and aunts, who this
   form does not collect, so a residue with nobody in class I or II
   is left named as unallocated rather than guessed at. Within
   class II the paternal grandfather counts with the brothers and
   the paternal grandmother with the sisters, which is how Mulla
   states it, and a tangled class II case still deserves a scholar's
   eye, which the print sheet says. ---- */
function calculateJafaria(persons){
  var E=engineBase(persons), g=E.g, res=E.res;
  var radd=false, unallocated=F(0);
  var children=g.son.concat(g.daughter);
  if(children.length)
    E.block(g.grandson.concat(g.granddaughter),
      "محجوب، جعفریہ میں قریبی درجہ دور والے کو روک دیتا ہے، اولاد کی موجودگی میں پوتا پوتی وارث نہیں بنتے");
  var desc=children.length?children:g.grandson.concat(g.granddaughter);
  var maleDesc=children.length?g.son:g.grandson;
  var femDesc=children.length?g.daughter:g.granddaughter;
  var parents=g.father.concat(g.mother);
  var siblings=g.fullBrother.concat(g.fullSister,g.patBrother,g.patSister,g.matBrother,g.matSister);
  var class2=g.grandfather.concat(g.pGrandmother,g.mGrandmother,siblings);
  var spouse=g.husband.length?g.husband:g.wife;
  var spouseTotal=F(0);
  if(g.husband.length){
    spouseTotal=desc.length?F(1,4):F(1,2);
    E.equal(g.husband,spouseTotal,desc.length
      ? "اولاد کی موجودگی میں شوہر کا مقررہ حصہ چوتھائی (قرآن 4:12)"
      : "اولاد نہ ہونے پر شوہر کا مقررہ حصہ نصف (قرآن 4:12)");
  } else if(g.wife.length){
    spouseTotal=desc.length?F(1,8):F(1,4);
    E.equal(g.wife,spouseTotal,(desc.length
      ? "اولاد کی موجودگی میں بیوہ کا مقررہ حصہ آٹھواں (قرآن 4:12)"
      : "اولاد نہ ہونے پر بیوہ کا مقررہ حصہ چوتھائی (قرآن 4:12)")
      +(g.wife.length>1?"، تمام بیواؤں میں برابر":""));
  }
  function returnSurplus(surplus,people){
    /* radd in the proportions of the fixed shares, spouse never */
    var tot=F(0); people.forEach(function(p){ tot=fadd(tot,res.get(p.id).share) });
    if(fzero(surplus)||fzero(tot)||!people.length) return surplus;
    radd=true;
    people.forEach(function(p){ var r=res.get(p.id);
      r.share=fadd(r.share,fmul(surplus,fdiv(r.share,tot)));
      r.reason+="۔ بقایا ردّ سے ذوی الفروض کو اسی نسبت سے واپس ملا، میاں بیوی کے سوا"; });
    return F(0);
  }
  if(parents.length||desc.length){
    E.block(class2,"محجوب، جعفریہ میں پہلا طبقہ (والدین یا اولاد) موجود ہو تو دوسرا طبقہ، دادا دادی نانی اور بھائی بہن، وارث نہیں بنتا");
    if(desc.length){
      var fixed=spouseTotal;
      if(g.father.length){ E.equal(g.father,F(1,6),"اولاد کی موجودگی میں والد کا مقررہ حصہ چھٹا (قرآن 4:11)"); fixed=fadd(fixed,F(1,6)) }
      if(g.mother.length){ E.equal(g.mother,F(1,6),"اولاد کی موجودگی میں والدہ کا مقررہ حصہ چھٹا (قرآن 4:11)"); fixed=fadd(fixed,F(1,6)) }
      if(maleDesc.length){
        var residue=fsub(F(1),fixed);
        E.weighted(maleDesc.map(function(p){return{p:p,w:2,reason:"پہلا طبقہ، مقررہ حصوں کے بعد بقایا، بیٹی سے دگنا (قرآن 4:11)"}})
          .concat(femDesc.map(function(p){return{p:p,w:1,reason:"پہلا طبقہ، بھائی کے ساتھ بقایا، بھائی کا نصف (قرآن 4:11)"}})),residue);
      } else {
        var dTotal=femDesc.length===1?F(1,2):F(2,3);
        E.equal(femDesc,dTotal,femDesc.length===1
          ? "اکیلی بیٹی کا مقررہ حصہ نصف (قرآن 4:11)"
          : "دو یا زیادہ بیٹیوں کا مقررہ حصہ دو تہائی، برابر تقسیم (قرآن 4:11)");
        var all=fadd(fixed,dTotal);
        if(fgt(all,F(1))){
          /* no awl: spouses and parents keep theirs whole, the
             shortfall falls on the daughters alone */
          var cut=fsub(dTotal,fsub(all,F(1)));
          femDesc.forEach(function(p){ var r=res.get(p.id);
            r.share=fdiv(cut,F(femDesc.length));
            r.reason+="۔ حصے ترکہ سے بڑھ گئے تھے؛ جعفریہ میں عول نہیں ہوتا، میاں بیوی اور والدین پورا لیتے ہیں اور کمی بیٹیوں پر پڑتی ہے"; });
        } else unallocated=returnSurplus(fsub(F(1),all),parents.concat(femDesc));
      }
    } else {
      /* parents alone with the spouse. Brothers and sisters take
         nothing, but enough of them still bring the mother from a
         third to a sixth, and there is no مسئلہ عمریہ here: her
         third is a third of the whole estate. */
      var B=g.fullBrother.length+g.patBrother.length, S=g.fullSister.length+g.patSister.length;
      var hajb=B>=2||(B===1&&S>=2)||S>=4;
      var taken=spouseTotal;
      if(g.mother.length){
        E.equal(g.mother,hajb?F(1,6):F(1,3),hajb
          ? "بھائی بہن اتنے ہیں کہ والدہ کا حصہ ایک تہائی سے چھٹا ہو گیا (حجبِ نقصان)، خود بھائی بہن وارث نہیں (قرآن 4:11)"
          : "اولاد نہ ہونے پر والدہ کا مقررہ حصہ پورے ترکہ کا ایک تہائی، جعفریہ میں مسئلہ عمریہ نہیں ہوتا (قرآن 4:11)");
        taken=fadd(taken,hajb?F(1,6):F(1,3));
      }
      if(g.father.length)
        E.equal(g.father,fsub(F(1),taken),"پہلا طبقہ، اولاد نہ ہونے پر والد بقایا لیتا ہے");
      else unallocated=returnSurplus(fsub(F(1),taken),g.mother);
    }
  } else if(class2.length){
    var taken2=spouseTotal;
    var uterine=g.matBrother.concat(g.matSister);
    if(uterine.length){
      var uT=uterine.length===1?F(1,6):F(1,3);
      E.equal(uterine,uT,"دوسرا طبقہ، ماں شریک بھائی بہن کا مقررہ حصہ "
        +(uterine.length===1?"چھٹا":"ایک تہائی، مرد عورت برابر")+" (قرآن 4:12)");
      taken2=fadd(taken2,uT);
    }
    if(g.mGrandmother.length){
      E.equal(g.mGrandmother,F(1,6),"دوسرا طبقہ، نانی کا حصہ چھٹا");
      taken2=fadd(taken2,F(1,6));
    }
    var full=g.fullBrother.concat(g.fullSister);
    if(full.length)
      E.block(g.patBrother.concat(g.patSister),
        "محجوب، سگے بھائی بہن کی موجودگی میں باپ شریک بھائی بہن وارث نہیں بنتے");
    var bro=full.length?g.fullBrother:g.patBrother;
    var sis=full.length?g.fullSister:g.patSister;
    var paternal=g.grandfather.map(function(p){return{p:p,w:2,reason:"دوسرا طبقہ، دادا سگے بھائی کی جگہ بقایا میں شریک"}})
      .concat(g.pGrandmother.map(function(p){return{p:p,w:1,reason:"دوسرا طبقہ، دادی سگی بہن کی جگہ بقایا میں شریک"}}))
      .concat(bro.map(function(p){return{p:p,w:2,reason:"دوسرا طبقہ، بقایا، بہن سے دگنا (قرآن 4:176)"}}))
      .concat(sis.map(function(p){return{p:p,w:1,reason:"دوسرا طبقہ، "+(bro.length||g.grandfather.length?"بھائی کے ساتھ بقایا، بھائی کا نصف":"بقایا بہنوں کو، کمی بیشی بھی انہی پر")+" (قرآن 4:176)"}}));
    var rest=fsub(F(1),taken2);
    if(paternal.length){
      if(fgt(rest,F(0))) E.weighted(paternal,rest);
      else paternal.forEach(function(a){ var r=res.get(a.p.id);
        r.status="zero"; r.reason="مقررہ حصوں کے بعد بقایا کچھ نہ بچا؛ جعفریہ میں عول نہیں ہوتا، کمی بہنوں والے حصے پر پڑتی ہے" });
    } else unallocated=returnSurplus(rest,uterine.concat(g.mGrandmother));
  } else if(spouse.length){
    if(g.husband.length){
      radd=true;
      E.equal(g.husband,F(1),"اکیلا شوہر، نصف مقررہ اور بقایا بھی ردّ سے شوہر ہی کو (قرآن 4:12)");
    } else {
      unallocated=fsub(F(1),spouseTotal);
      g.wife.forEach(function(p){ res.get(p.id).reason+=
        "۔ اکیلی بیوہ کو جعفریہ میں چوتھائی ملتا ہے، بقایا کا فیصلہ حاکمِ شرع اور قانون کے مطابق ہوگا" });
    }
  } else unallocated=F(1);
  return {results:res,awl:false,radd:radd,unallocated:unallocated,fixedTotal:F(0)};
}

/* ---- عیسائی، Succession Act 1925, Part V, sections 33-48.
   The spouse is counted first, sons and daughters take alike, a
   predeceased child's branch stands in that child's place under
   section 40, and with no descendants the kindred take in the
   Act's own order: father, then mother with the brothers and
   sisters, then the nearest in degree. Section 33A's fixed sum
   for a widow does not apply to a Pakistan Christian, so it is
   not counted, and the sheet says so. ---- */
function calculateChristian(persons){
  var E=engineBase(persons), g=E.g, res=E.res;
  var unallocated=F(0);
  var spouse=g.husband.length?g.husband:g.wife;
  var spouseWord=g.husband.length?"خاوند":"بیوہ";
  var children=g.son.concat(g.daughter);
  var grand=g.grandson.concat(g.granddaughter);
  var siblings=g.fullBrother.concat(g.fullSister,g.patBrother,g.patSister,g.matBrother,g.matSister);
  var grandparents=g.grandfather.concat(g.pGrandmother,g.mGrandmother);
  var kindred=g.father.concat(g.mother,siblings,grandparents);
  function spouseGets(total,why){
    E.equal(spouse,total,why+(g.husband.length?" (دفعہ 35، خاوند کو وہی حق جو بیوہ کو)":" (دفعہ 33)")
      +(spouse.length>1?"، درج شدہ تمام میں برابر":""));
  }
  if(children.length||grand.length){
    E.block(kindred,"حصہ نہیں ملتا، Succession Act 1925 میں اولاد موجود ہو تو ترکہ میاں بیوی اور اولاد ہی کو جاتا ہے (دفعہ 33)");
    var descPortion=F(1);
    if(spouse.length){ spouseGets(F(1,3),"اولاد کی موجودگی میں "+spouseWord+" کو ایک تہائی"); descPortion=F(2,3) }
    if(children.length){
      E.block(grand,"حصہ نہیں ملتا، زندہ اولاد موجود ہے؛ فوت شدہ بیٹے یا بیٹی کی اولاد اس کی شاخ سے درج کریں تو دفعہ 40 کے تحت اس کا حصہ انہیں ملے گا");
      E.equal(children,descPortion,"اولاد کو "+(spouse.length?"بقایا دو تہائی":"سارا ترکہ")
        +" برابر برابر، بیٹا اور بیٹی میں کوئی فرق نہیں (دفعہ 37)");
    } else {
      E.equal(grand,descPortion,"کوئی بیٹا بیٹی زندہ نہیں، پوتے پوتیاں برابر برابر (دفعہ 38)");
    }
  } else if(kindred.length){
    var portion=F(1);
    if(spouse.length){ spouseGets(F(1,2),"اولاد نہیں، رشتے دار موجود ہیں، اس لیے "+spouseWord+" کو نصف"); portion=F(1,2) }
    if(g.father.length){
      E.equal(g.father,portion,"اولاد نہ ہونے پر والد زندہ ہو تو رشتے داروں کا سارا حصہ والد کو (دفعہ 42)");
      E.block(g.mother.concat(siblings,grandparents),
        "حصہ نہیں ملتا، والد زندہ ہے اور دفعہ 42 کے تحت سارا اسی کو جاتا ہے");
    } else if(g.mother.length&&siblings.length){
      E.equal(g.mother.concat(siblings),portion,
        "والد نہیں، اس لیے والدہ ہر بھائی اور ہر بہن کے برابر ایک حصہ لیتی ہے، سگے اور سوتیلے سب برابر (دفعہ 43)");
      E.block(grandparents,"حصہ نہیں ملتا، والدہ اور بھائی بہن قریب تر ہیں (دفعہ 43)");
    } else if(g.mother.length){
      E.equal(g.mother,portion,"والد، بھائی بہن، بھتیجا بھتیجی کوئی نہیں، سارا والدہ کو (دفعہ 46)");
      E.block(grandparents,"حصہ نہیں ملتا، والدہ قریب تر ہے (دفعہ 46)");
    } else if(siblings.length){
      E.equal(siblings,portion,"والدین نہیں، بھائی بہن برابر برابر، سگے اور سوتیلے سب برابر (دفعہ 47)");
      E.block(grandparents,"حصہ نہیں ملتا، بھائی بہن قریب تر ہیں (دفعہ 47)");
    } else {
      E.equal(grandparents,portion,"قریب تر رشتے دار یہی ہیں، ایک ہی درجے والے برابر برابر (دفعہ 48)");
    }
  } else if(spouse.length){
    spouseGets(F(1),"نہ اولاد ہے نہ کوئی رشتے دار، سارا ترکہ "+spouseWord+" کو");
  } else unallocated=F(1);
  return {results:res,awl:false,radd:false,unallocated:unallocated,fixedTotal:F(0)};
}
function calculateByMaslak(m,persons){
  if(m==="jafaria") return calculateJafaria(persons);
  if(m==="christian") return calculateChristian(persons);
  return calculateFaraid(persons);
}

//ENGINE_END

/* ================================================================
   State
   ================================================================ */
var uid=1;
function newId(p){ return (p||"p")+(uid++)+"_"+Math.random().toString(36).slice(2,7) }
var state=null;

function blankCase(){
  return { gender:"male", fields:{marlaStd:"272.25",areaV2:"1"}, people:[], branches:[] };
}
/* The Tutorial case. Rao settled it on 20 Dec 2026: the screen opens
   on a blank new case, every box empty, and this filled example comes
   only when the Tutorial button is tapped, so nobody has to clear
   somebody else's family out before typing their own. The example is
   ظہیر احمد خاں ولد چودھری رشید احمد خان and his own nasab, exactly as Rao entered it,
   with the one
   correction he named, all three Yasmeen are daughters rather than sons.
   Only what Rao gave is here: the names and relations, and the details
   he added the same day, قوم راجپوت, the date of death 07/04/1997 (kept
   as 1997-04-07 for the date box, written DD/MM/YYYY everywhere it
   shows) and a holding of 500 kanal, whose کل مربع فٹ migrateArea()
   fills in from the marla standard. Identity card numbers stay out of
   the default on purpose, and so does everything Rao did not give, the
   mauza, the khewat and the witnesses, so nothing invented ever stands
   in this family's name.
   Rao fills those in on his own phone as he needs them.
   Rao, 20 Dec 2026: "ٹیوٹوریل میں حاضر وارث عتیق احمد خان کر دیں" — the
   Tutorial's حاضر وارث is عتیق احمد خان himself, in the case data, so
   every way into the Tutorial opens with him already standing there:
   the Tutorial button, the papers' sample and the demo record alike.
   Before this only the papers' sample filled an empty box, so the
   Tutorial opened from its own button showed the حاضر وارث box, the
   print sheet and the درخواست still dotted. He is a son already in
   the shajra and the box carries him in the same "نام (بیٹا)" shape the
   heir list offers, so his ولدیت and his share come from the tree by
   themselves. No identity card and no age are made up for him; those
   stay Rao's to type.
   Rao, the same breath: "اور نمبردار میں ریاست علی اور گواہ کے اندر
   شفیق احمد" — so the Tutorial's first signatory is ریاست علی with the
   نمبردار role actually chosen, which is what makes the form, the
   print sheet and both papers head his line نمبردار and the second
   man's simply گواہ, شفیق احمد, rather than گواہ 1 and گواہ 2. Rao
   gave the two names and nothing more, so no ولدیت and no identity
   card stand beside either of them until he types his own.
   Rao, 20 Dec 2026: "مرحوم کی والدہ کا نام رفیقاں کر دیں" — the
   deceased's mother is رفیقاں in the Tutorial now, in the والدہ کا
   نام box itself, so she stands by her own name beside چودھری رشید
   احمد خان at the head of the tree instead of as a bare والدہ, and
   the print sheet and the درخواست carry the name with her. The box
   names her; it does not enter her among the وارثان, so no share
   moves.
   Rao, 20 Dec 2026: "پٹوار خانہ تلمبہ قانونگوئی تلمبہ" — both stand
   in the Tutorial's own fields now. The حلقہ would have read تلمبہ
   anyway, because the papers lift it from the موضع, but the case
   form's پٹوار حلقہ box sat empty and سرکل / قانون گوئی has no such
   fallback, so the درخواست and بیانِ حلفی samples listed سرکل
   among the empty fields and printed a pen line where قانون گوئی
   تلمبہ belongs.
   Rao, 20 Dec 2026: "ناصریہ کے بجائے ناصرہ کریں" — the eldest
   daughter stands as ناصرہ یاسمین now, in the case data itself, so
   the tree, the print sheet, the درخواست and the بیانِ حلفی all
   carry the corrected name from the one entry.
   Rao, 20 Dec 2026: feed the Tutorial present heir mobile
   03006376316. It stands in the case data (written 0300 6376316,
   the eleven-digit form the box keeps), so the present-heir box,
   the درخواست, the بیانِ حلفی and the print sheet all open with
   it already filled.
   Rao, same day: he gave a dummy identity card number for the
   present heir, 3610404458297, and asked for dummy numbers for
   ریاست علی نمبردار and شفیق احمد the same way, so the Tutorial
   papers look complete. The present heir's number stands on his
   son entry in the shajra too, since he is the same man, and the
   two witness numbers are plain dummy runs (1234567, 7654321) on
   the same 36104 prefix, so nobody can mistake them for real
   cards. Tutorial only; a blank new case still opens empty. */
function exampleCase(){
  uid=1;
  return {
    tutorial:true,
    gender:"male",
    fields:{maslak:"hanafi",name:"ظہیر احمد خاں",father:"چودھری رشید احمد خان",mother:"رفیقاں",caste:"راجپوت",death:"1997-04-07",cnic:"",
      mauza:"تلمبہ",hadbast:"39",halqa:"تلمبہ",circle:"تلمبہ",tehsil:"میاں چنوں",district:"خانیوال",
      khewat:"کھاتہ نمبر 18",intiqal:"1253",kanal:"500",marla:"0",sqft:"0",sqftTotal:"",areaV2:"1",marlaStd:"272.25",sihaam:"",value:"",
      presentHeir:"عتیق احمد خان (بیٹا)",presentHeirCnic:"",presentHeirMobile:"",
      w1Role:"numberdar",w1:"ریاست علی",w1cnic:"",w2:"شفیق احمد",w2cnic:""},
    people:[
      {id:newId(),name:"سروری بیگم",relation:"wife",alive:true,cnic:""},
      {id:newId(),name:"نصیر احمد خان",relation:"son",alive:true,cnic:""},
      {id:newId(),name:"مسعود احمد خان",relation:"son",alive:true,cnic:""},
      {id:newId(),name:"عتیق احمد خان",relation:"son",alive:true,cnic:""},
      {id:newId(),name:"افتخار احمد خان",relation:"son",alive:true,cnic:""},
      {id:newId(),name:"توقیر احمد خان",relation:"son",alive:true,cnic:""},
      {id:newId(),name:"عدنان احمد خان",relation:"son",alive:true,cnic:""},
      {id:newId(),name:"ناصرہ یاسمین",relation:"daughter",alive:true,cnic:""},
      {id:newId(),name:"صابرہ یاسمین",relation:"daughter",alive:true,cnic:""},
      {id:newId(),name:"محمودہ یاسمین",relation:"daughter",alive:true,cnic:""}
    ],
    branches:[]
  };
}

/* Rao, 20 Dec 2026, about Naseer Ahmed Khan, the son who died before
   the deceased: the line used to close with وارث نہیں بنتے, and that
   is the wrong thing to read there. Section 4 of the Muslim Family
   Laws Ordinance 1961 is what applies, so the software now writes
   that detail in its place, light and small, in the heirs' list,
   under the branch, in the shares table and on the print sheet. The
   section reaches only a predeceased son's or daughter's own living
   children, per stirpes, so no other relation who died first gains
   it, and the share itself still comes from the branch below. */
function section4Text(gender){
  var son=gender!=="daughter";
  return "مسلم عائلی قوانین آرڈیننس 1961 کی دفعہ 4 کے تحت "+deceasedWord()+" سے پہلے فوت شدہ "
    +(son?"بیٹے":"بیٹی")+" کی اولاد ہو اور "+deceasedWord()+" کی وفات کے وقت زندہ ہو تو اسے شاخ وار وہی حصہ ملتا ہے جو "
    +(son?"بیٹے":"بیٹی")+" کو زندہ ہونے پر ملتا؛ شاخ کے اندر "
    +(son?"پوتے کو پوتی":"نواسے کو نواسی")
    +" سے دگنا ملتا ہے۔ یہ حق صرف اس "+(son?"بیٹے":"بیٹی")+" کی اولاد تک ہے۔";
}
function lawNoteHtml(gender, extra){
  return '<div class="law-note"><span class="cite" dir="ltr">MFLO 1961 · Sec. 4</span>'
    +esc(section4Text(gender)+(extra?" "+extra:""))+'</div>';
}

/* Rao, 20 Dec 2026: a son who died before the deceased was coming
   into the PDF twice, once among the heirs where his number falls
   and again as the head of his section 4 branch, because the case
   quite naturally carries both entries. They are one person, so
   they are one entry now, standing where his number falls among
   his brothers, with his branch share made there and his widow and
   children under him. The two entries are recognised as the same
   person by identity card when both carry one, by the name itself
   once spelling habits are evened out (راؤ and راو, علی and على, a
   shadda or a tatweel here and there), and by one name sitting
   whole inside the other, نذیر احمد inside نذیر احمد خان, when
   only one predeceased child of that kind could be meant. Two
   different sons never merge on a guess: an ambiguous short name
   stays its own entry. */
function nameKey(s){
  return String(s||"")
    .replace(/[ً-ٰٟـ‌‍]/g,"")
    .replace(/[يىئ]/g,"ی").replace(/ك/g,"ک")
    .replace(/[هة]/g,"ہ").replace(/[أإآ]/g,"ا").replace(/ؤ/g,"و")
    .replace(/[۔،؛؟.,:;()\[\]"'«»\-–—\/]/g," ")
    .replace(/\s+/g," ").trim()
    .split(" ").filter(function(w){
      return w && ["مرحوم","مرحومہ","جناب","محترم","محترمہ"].indexOf(w)<0;
    }).join(" ");
}
function branchPersonAt(display,b,used){
  var at=[];
  display.forEach(function(d,i){
    if(d.kind==="person" && d.life==="before" && d.relation===b.gender && !used[i]) at.push(i);
  });
  if(!at.length) return -1;
  function digits(v){ return String(v||"").replace(/\D/g,"") }
  var card=digits(b.cnic);
  if(card){
    var byCard=at.filter(function(i){ return digits(display[i].cnic)===card });
    if(byCard.length===1) return byCard[0];
  }
  var key=nameKey(b.name);
  var exact=at.filter(function(i){ return nameKey(display[i].name)===key });
  if(exact.length) return exact[0];
  var bt=key.split(" ").filter(Boolean);
  var inside=at.filter(function(i){
    var pt=nameKey(display[i].name).split(" ").filter(Boolean);
    var small=bt.length<=pt.length ? bt : pt, big=bt.length<=pt.length ? pt : bt;
    return small.length && (small.length>1 || small[0].length>=3)
        && small.every(function(w){ return big.indexOf(w)>=0 });
  });
  return inside.length===1 ? inside[0] : -1;
}

/* Expand branches (MFLO 1961 s.4): a predeceased child is counted as if
   alive, then that share passes to their children 2:1. */
function computeCase(st){
  var display=[];   /* everyone shown, with tier + label */
  var engineInput=[];
  st.people.forEach(function(p){
    var woman=isWomanRel(p.relation);
    var wr=woman ? womanRef(p) : {type:"husband",name:""};
    var life=lifeOf(p);
    display.push({id:p.id,name:p.name,relation:p.relation,label:RELS[p.relation].label,
      tier:RELS[p.relation].tier,life:life,alive:life!=="before",
      cnic:p.cnic||"",cnicType:cnicTypeOf(p.cnic,p.cnicType),
      refType:wr.type,refName:wr.name,
      /* the husband's card shows for a بیٹی only, Rao 20 Dec 2026, so a
         number an older case kept for the widow or a sister does not
         come back on the list, the tree or the print sheet */
      refCnic:p.relation==="daughter" ? (p.refCnic||"") : "",refCnicType:cnicTypeOf(p.refCnic,p.refCnicType),
      kind:"person"});
    /* alive at the death is what inherits, whether the heir is living
       now or died after the deceased */
    if(life!=="before") engineInput.push({id:p.id,relation:p.relation});
  });
  var branchKids=[], mergedAt={};
  st.branches.forEach(function(b){
    var kids=b.sons.map(function(n,i){return{name:n,male:true,ref:(b.sonDetails||[])[i]}})
      .concat(b.daughters.map(function(n,i){
        return {name:n,male:false,ref:(b.daughterRefs||[])[i]};
      }));
    if(!kids.length) return;
    var bid="branch:"+b.id;
    var bwr=b.gender==="daughter" ? womanRef(b) : {type:"husband",name:""};
    /* one person, one entry, in the place his number already holds
       among the children; whatever either entry knew about him, his
       card or his wife's father's name, the one entry keeps */
    var at=branchPersonAt(display,b,mergedAt);
    var person=at>=0 ? display[at] : null;
    if(person) mergedAt[at]=true;
    var head={id:bid,
      name:person && String(person.name).length>=String(b.name).length ? person.name : b.name,
      relation:b.gender,
      label:(b.gender==="son"?"بیٹا":"بیٹی")+"، پہلے فوت شدہ",tier:3,life:"before",alive:false,
      cnic:(person && person.cnic) || b.cnic || "",
      cnicType:person && person.cnic ? person.cnicType : cnicTypeOf(b.cnic,b.cnicType),
      refType:person && person.refName ? person.refType : bwr.type,
      refName:(person && person.refName) || bwr.name,
      refCnic:(person && person.refCnic) || (b.gender==="daughter" ? (b.refCnic||"") : ""),
      refCnicType:person && person.refCnic ? person.refCnicType : cnicTypeOf(b.refCnic,b.refCnicType),
      kind:"branchChild",personId:person ? person.id : null};
    if(person) display[at]=head; else display.push(head);
    engineInput.push({id:bid,relation:b.gender});
    /* Rao, 20 Dec 2026: a predeceased son's whole nasab goes below him,
       his widow with it. She stands beside him in the paan leaf the way
       every wife does, and his potay and potiyan come under them. She
       is in the shajra and the table with her own card, but section 4
       gives the branch to the children, so she takes no share here. */
    if(b.gender==="son" && String(b.widow||"").trim())
      display.push({id:bid+":widow",name:String(b.widow).trim(),relation:null,
        label:"فوت شدہ بیٹے کی بیوہ",tier:3,life:"alive",alive:true,
        cnic:b.widowCnic||"",cnicType:cnicTypeOf(b.widowCnic,b.widowCnicType),
        refType:"husband",refName:head.name,refCnic:head.cnic||"",
        refCnicType:cnicTypeOf(b.cnic,b.cnicType),
        kind:"branchWidow",branchId:bid,branchName:head.name});
    kids.forEach(function(k,i){
      var relLabel = b.gender==="son" ? (k.male?"پوتا":"پوتی") : (k.male?"نواسا":"نواسی");
      var det=k.ref||{};
      var kwr=!k.male ? womanRef(det) : {type:"husband",name:""};
      var kid={id:bid+":"+i,name:k.name,relation:null,
        label:relLabel+"، "+head.name+" کی اولاد",tier:4,life:"alive",alive:true,
        cnic:det.cnic||"",cnicType:cnicTypeOf(det.cnic,det.cnicType),kind:"branchKid",
        refType:kwr.type,refName:kwr.name,
        refCnic:!k.male ? (det.refCnic||"") : "",refCnicType:cnicTypeOf(det.refCnic,det.refCnicType),
        branchId:bid,branchName:head.name,male:k.male};
      display.push(kid); branchKids.push(kid);
    });
  });
  /* Rao's order for the deceased's children, 20 Dec 2026: sons first,
     the eldest son at the head of them, and daughters after the sons.
     The case carries no ages, so each group keeps the order it was typed
     in, which is why the form asks for sons from the eldest down. A
     predeceased son or daughter with a branch of their own stands with
     their own group. Only the children's own places in the list are
     permuted, so the widow, the parents and everyone else keep theirs,
     and the tree, the shares table and the print sheet all inherit the
     same order. */
  var childSlots=[], children=[];
  display.forEach(function(d,i){ if(d.tier===3){ childSlots.push(i); children.push(d) } });
  var branchWidows=children.filter(function(d){return d.kind==="branchWidow"});
  children=children.filter(function(d){return d.relation==="son"})
    .concat(children.filter(function(d){return d.relation==="daughter"}))
    .concat(children.filter(function(d){
      return d.relation!=="son" && d.relation!=="daughter" && d.kind!=="branchWidow";
    }));
  /* Each widow stays with her own husband, in the shajra and the table.
     Rao, 20 Dec 2026: Hanifa Begum was standing on Naseer Ahmed's left,
     and a widow belongs on her husband's right, the same side the
     first wife takes beside the deceased and the mother beside the
     father. The children's row is reversed to draw it from the right,
     so she goes in just before her husband here and the drawing puts
     her leaf on his right, stalk turned toward him. The table reads
     the same either way, because the branch itself is filtered out
     of it and she keeps the very same place among the children. */
  branchWidows.forEach(function(w){
    var i=children.findIndex(function(d){return d.id===w.branchId});
    children.splice(i<0 ? children.length : i,0,w);
  });
  childSlots.forEach(function(slot,i){ display[slot]=children[i] });
  var maslak=maslakOf(st);
  var calc=maslak ? calculateByMaslak(maslak,engineInput)
    : {results:new Map(engineInput.map(function(p){return [p.id,
        {share:F(0),status:"zero",reason:"پہلے متوفی کا مسلک چنیں، حصے اسی قانون سے نکلیں گے"}]})),
       awl:false,radd:false,unallocated:F(0)};
  var out=new Map();
  display.forEach(function(d){
    if(d.kind==="branchWidow")
      out.set(d.id,{share:F(0),status:"zero",
        reason:maslak==="christian"
          ? "شجرے کے لیے درج ہیں؛ Succession Act 1925 دفعہ 40 کا حصہ فوت شدہ بیٹے کی اولاد کو ملتا ہے، اس کی بیوہ کو اس ترکہ سے حصہ نہیں ملتا"
          : "شجرے کے لیے درج ہیں؛ مسلم عائلی قوانین 1961 دفعہ 4 کا حصہ فوت شدہ بیٹے کی اولاد کو ملتا ہے، بیوہ کو اس ترکہ سے حصہ نہیں ملتا"});
    else if(d.kind==="person" && !d.alive)
      out.set(d.id,(d.relation==="son"||d.relation==="daughter")
        ? {share:F(0),status:"dead",section4:maslak!=="christian",
           reason:maslak==="christian"
             ? "Succession Act 1925 دفعہ 40: فوت شدہ بیٹے یا بیٹی کی اولاد اس کی شاخ سے درج ہو تو وہ اسی کی جگہ ایک حصہ لیتی ہے اور شاخ کے اندر برابر برابر بانٹتی ہے۔"
             : section4Text(d.relation)}
        : {share:F(0),status:"dead",reason:deceasedWord()+" سے پہلے وفات پا چکے تھے، وارث نہیں بنتے"});
    else if(d.kind==="branchKid"){
      var parent=calc.results.get(d.branchId)||{share:F(0),status:"blocked",reason:""};
      var sibs=branchKids.filter(function(x){return x.branchId===d.branchId});
      var wt=function(x){ return maslak==="christian" ? 1 : (x.male?2:1) };
      var tw=sibs.reduce(function(s,x){return s+wt(x)},0);
      var share=fmul(parent.share,F(wt(d),tw));
      out.set(d.id,{share:share,
        status:fzero(share)?"zero":"heir",
        reason:fzero(share)
          ? "والد یا والدہ کی شاخ کو حصہ نہ ملا"
          : maslak==="christian"
            ? "Succession Act 1925 دفعہ 40، فوت شدہ "+d.branchName
              +" کی جگہ ان کی اولاد، شاخ کا حصہ سب کو برابر برابر"
            : "مسلم عائلی قوانین 1961 دفعہ 4، "+deceasedWord()+" سے پہلے فوت شدہ "+d.branchName
              +" کا وہی حصہ جو زندہ ہونے پر انہیں ملتا، ان کی اولاد کو، "+
              (sibs.length>1?"مرد اولاد کو عورت اولاد سے دگنا":"اکیلی اولاد کو سارا")});
    }
    else if(d.kind==="branchChild"){
      var r=calc.results.get(d.id)||{share:F(0),status:"zero",reason:""};
      out.set(d.id,{share:r.share,status:"branch",reason:r.reason});
    }
    else {
      var pr=calc.results.get(d.id)||{share:F(0),status:"zero",reason:""};
      if(d.kind==="person" && lifeOf(d)==="after" && !fzero(pr.share))
        pr={share:pr.share,status:pr.status,
            reason:(pr.reason?pr.reason+"؛ ":"")+deceasedWord()+" کے بعد فوت ہوئے، یہ حصہ ان کے اپنے وارثان کو جائے گا"};
      out.set(d.id,pr);
    }
  });
  /* tashih: smallest whole sihaam that pays every real heir a whole number */
  var L=1;
  display.forEach(function(d){
    if(d.kind==="branchChild") return;
    var r=out.get(d.id); if(r && !fzero(r.share)) L=lcm(L,r.share.d);
  });
  if(!fzero(calc.unallocated)) L=lcm(L,calc.unallocated.d);
  return {display:display,results:out,awl:calc.awl,radd:calc.radd,maslak:maslak,
          unallocated:calc.unallocated,totalSihaam:L};
}

/* ================================================================
   Formatting helpers
   ================================================================ */
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c] }) }
function num(n){ return Number(n).toLocaleString("en-US") }
function trimNum(n,dp){ var s=Number(n).toFixed(dp===undefined?2:dp);
  return s.replace(/\.?0+$/,"").replace(/\B(?=(\d{3})+(?!\d))/g,",") }
/* Rao's correction, 20 Dec 2026: square feet never carry a thousands
   comma, the digits stay together as one number, 174240 SQ FT, never
   a comma inside it. Every square-foot figure on the page, the print
   sheet, the CSV and the copied summary goes through this, not trimNum. */
function sqFtNum(n){ return Number(n).toFixed(2).replace(/\.?0+$/,"") }
function pct(f){ return (fnum(f)*100).toFixed(2).replace(/\.?0+$/,"")+"%" }
function field(k){ return (state.fields[k]||"").toString().trim() }

/* Identity card numbers. A Pakistani CNIC is exactly thirteen digits written
   5-7-1, XXXXX-XXXXXXX-X, and the ordinary tab will not accept a fourteenth,
   so a stray digit simply cannot get in. The overseas tab keeps the same
   grouping but lets the last group run on to twenty digits in total, because
   the number an overseas Pakistani carries on the record is often longer and
   truncating it would quietly spoil the intiqal. Urdu and Arabic digits are
   read as the same digits, since a phone keyboard may offer either. */
var CNIC_MAX={cnic:13, overseas:20};
function cnicDigits(v){
  return String(v==null?"":v)
    .replace(/[۰-۹]/g,function(c){ return "۰۱۲۳۴۵۶۷۸۹".indexOf(c) })
    .replace(/[٠-٩]/g,function(c){ return "٠١٢٣٤٥٦٧٨٩".indexOf(c) })
    .replace(/\D/g,"");
}
function formatCnic(value,type){
  var d=cnicDigits(value).slice(0,CNIC_MAX[type]||13), parts=[];
  if(d.length) parts.push(d.slice(0,5));
  if(d.length>5) parts.push(d.slice(5,12));
  if(d.length>12) parts.push(d.slice(12));
  return parts.join("-");
}
/* A number longer than thirteen digits can only be an overseas one, whatever
   an older saved case says, so it is kept whole rather than cut on opening. */
function cnicTypeOf(value,saved){
  return (saved==="overseas"||cnicDigits(value).length>13) ? "overseas" : "cnic";
}
function cnicLabel(type){
  return type==="overseas" ? "اوورسیز پاکستانی شناختی کارڈ" : "شناختی کارڈ";
}
function cnicHtml(value){ return '<span class="cnic-num" dir="ltr">'+esc(value)+'</span>' }

/* The marks Rao wants in sight: five digits, a dash, seven, a dash,
   one. An overseas number may run past the thirteenth digit, and
   once it does the marks are simply finished, because the number
   itself is showing where it goes. */
var CNIC_MASK="_____-_______-_";
function cnicMaskOf(input){
  var box=input.parentNode;
  if(!box||!box.classList||!box.classList.contains("cnic-box")){
    box=document.createElement("div"); box.className="cnic-box";
    input.parentNode.insertBefore(box,input); box.appendChild(input);
  }
  var mask=box.querySelector(".cnic-mask");
  if(!mask){
    mask=document.createElement("span"); mask.className="cnic-mask";
    mask.setAttribute("aria-hidden","true");
    mask.appendChild(document.createElement("span"));
    box.appendChild(mask);
    /* a long overseas number scrolls inside its box; the marks
       travel with it instead of standing still under the digits */
    input.addEventListener("scroll",function(){
      mask.firstChild.style.transform="translateX("+(-input.scrollLeft)+"px)";
    });
  }
  return mask;
}
function refreshCnicMask(input){
  var mask=cnicMaskOf(input), typed=input.value.length, html="";
  for(var i=0;i<CNIC_MASK.length;i++){
    if(i<typed) html+=" ";
    else if(CNIC_MASK[i]==="-") html+="<i>-</i>";
    else html+="_";
  }
  mask.firstChild.innerHTML=html;
  mask.firstChild.style.transform="translateX("+(-input.scrollLeft)+"px)";
}
function refreshCnicField(input){
  var wrap=input.closest(".cnic-field"); if(!wrap) return;
  var type=input.dataset.cnicType==="overseas"?"overseas":"cnic";
  var n=cnicDigits(input.value).length, max=CNIC_MAX[type];
  wrap.querySelectorAll("[data-cnic-tab]").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.cnicTab===type ? "true" : "false");
  });
  input.maxLength = max+2;   /* the digits plus the two dashes */
  refreshCnicMask(input);
  /* the deceased's own card carries no note under it any more, so a
     field without one is simply left alone */
  var hint=wrap.querySelector(".cnic-hint"); if(!hint) return;
  hint.className="cnic-hint"+(type==="cnic"&&n===13 ? " ok" : (type==="cnic"&&n>0 ? " warn" : ""));
  hint.textContent = type==="overseas"
    ? (n ? n+" ہندسے درج ہیں، "+max+" تک آ سکتے ہیں" : "لمبا اوورسیز نمبر یہاں لکھیں، "+max+" ہندسوں تک")
    : (n===13 ? "✓ 13 ہندسے مکمل ہیں، فالتو نمبر نہیں آئے گا"
              : n ? n+" از 13 ہندسے درج ہیں" : "ڈیش خود لگیں گے، کل 13 ہندسے");
}
function persistCnicField(input){
  var wrap=input.closest(".cnic-field"), key=wrap&&wrap.dataset.cnicKey;
  if(key&&state){ state.fields[key]=input.value; state.fields[key+"Type"]=input.dataset.cnicType; }
  return key;
}
function setCnicField(input,value,type){
  input.dataset.cnicType=cnicTypeOf(value,type);
  input.value=formatCnic(value,input.dataset.cnicType);
  refreshCnicField(input);
}
function initCnicField(wrap){
    if(!wrap || wrap.dataset.cnicWired) return;
    wrap.dataset.cnicWired="1";
    var input=wrap.querySelector(".cnic-input");
    wrap.querySelectorAll("[data-cnic-tab]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var type=btn.dataset.cnicTab;
        if(input.dataset.cnicType===type){ input.focus(); return; }
        var dropped=cnicDigits(input.value).length>CNIC_MAX[type];
        input.dataset.cnicType=type;
        input.value=formatCnic(input.value,type);
        refreshCnicField(input);
        if(persistCnicField(input)) renderAll();
        if(dropped) toast("عام شناختی کارڈ میں صرف پہلے 13 ہندسے رکھے گئے ہیں، لمبے نمبر کے لیے اوورسیز والا ٹیب ہے");
        input.focus();
      });
    });
    /* Backspace just after a dash should take the digit before it, otherwise
       the dash keeps coming back and the number feels stuck. */
    input.addEventListener("keydown",function(e){
      var caret=input.selectionStart;
      if(caret==null||caret!==input.selectionEnd) return;
      if(e.key==="Backspace"&&caret>1&&input.value[caret-1]==="-"){
        e.preventDefault();
        input.value=input.value.slice(0,caret-2)+input.value.slice(caret);
        input.setSelectionRange(caret-2,caret-2);
        input.dispatchEvent(new Event("input",{bubbles:true}));
      } else if(e.key==="Delete"&&input.value[caret]==="-"){
        e.preventDefault();
        input.value=input.value.slice(0,caret)+input.value.slice(caret+2);
        input.setSelectionRange(caret,caret);
        input.dispatchEvent(new Event("input",{bubbles:true}));
      }
    });
    /* Registered before the case-field listeners, so what they save and print
       is already dashed and already the right length. The caret is put back
       after the same digit it was after, which keeps editing in the middle
       of a number sane. */
    input.addEventListener("input",function(e){
      var raw=input.value, type=input.dataset.cnicType;
      var caret=input.selectionStart==null ? raw.length : input.selectionStart;
      var before=Math.min(cnicDigits(raw.slice(0,caret)).length, CNIC_MAX[type]||13);
      var formatted=formatCnic(raw,type);
      if(formatted!==raw){
        input.value=formatted;
        var pos=0, seen=0;
        while(pos<formatted.length&&seen<before){ if(/\d/.test(formatted[pos])) seen++; pos++; }
        if(e.inputType&&e.inputType.indexOf("insert")===0&&formatted[pos]==="-") pos++;
        try{ input.setSelectionRange(pos,pos) }catch(err){}
      }
      refreshCnicField(input);
      persistCnicField(input);
    });
    refreshCnicField(input);
}
function initCnicFields(){
  document.querySelectorAll(".cnic-field").forEach(initCnicField);
}
/* Area, in the standard the user's area uses. A kanal is always 20 marla;
   what changes from place to place is how many square feet a marla holds,
   so every conversion goes through marlaStandard(). Whichever side the user
   Rao's rule, 20 Dec 2026, governs the rest: kanal, marla and
   square feet are taken as three separate parts and are never added
   up inside those three boxes. The only place the whole area is
   summed is the extra box at the end, کل مربع فٹ, and the matching
   extra column in the heirs' table. */
var MARLA_STANDARDS=[272.25,272,250,225];
/* Rao's addition, 20 Dec 2026: a person can also type the standard
   by hand. مینوئل in the list opens a box for the square feet in
   one marla, decimals allowed, and that figure then drives every
   conversion exactly as a listed standard does, because they all
   come through here: کل مربع فٹ, each heir's K · M · SQ FT, the
   dim bracketed standard, the print sheet and the CSV alike. It is
   saved with the case, so reopening one brings its own standard
   back. Until a usable figure is typed the standard 272.25 stands
   in, and the note beside the box says so rather than leaving the
   arithmetic quietly wrong. */
function customMarlaStandard(){
  var s=parseFloat(field("marlaStdCustom"));
  return isFinite(s) && s>0 && s<=10000 ? s : 0;
}
function marlaStandard(){
  if(field("marlaStd")==="custom") return customMarlaStandard() || 272.25;
  var s=parseFloat(field("marlaStd"));
  return MARLA_STANDARDS.indexOf(s)>=0 ? s : 272.25;
}
function syncMarlaStdCustom(){
  var row=document.getElementById("marlaStdCustomRow");
  if(!row) return;
  var custom=field("marlaStd")==="custom";
  row.hidden=!custom;
  if(!custom) return;
  var note=document.getElementById("marlaStdCustomNote"), ok=!!customMarlaStandard();
  note.className="manual-std-note span2"+(ok?"":" warn");
  note.innerHTML=ok
    ? "اسی معیار سے سارا حساب ہو رہا ہے: <b>"+esc(standardText())+"</b>"
    : "فی مرلہ مربع فٹ لکھیں، مثلاً 270 یا 272.5۔ تب تک حساب معیاری 272.25 سے ہو رہا ہے۔";
}
function standardText(){
  return "1 مرلہ = "+sqFtNum(marlaStandard())+" مربع فٹ، 1 کنال = 20 مرلہ = "
       + sqFtNum(marlaStandard()*20)+" مربع فٹ";
}
/* The same standard for the area box: in brackets, dim, and running on
   from the area rather than starting underneath it. */
function standardHtml(){
  return ' <span class="area-standard">(معیار: '+esc(standardText())+')</span>';
}
function enteredMarla(){
  var k=parseFloat(field("kanal"))||0, m=parseFloat(field("marla"))||0;
  return Math.max(0,k)*20+Math.max(0,m);
}
/* The three parts exactly as written, for the arithmetic only. This
   summed figure is never shown in the kanal, marla or square-foot
   box itself; it appears solely as کل مربع فٹ. */
function totalSqFt(){
  var sq=parseFloat(field("sqft"))||0;
  return enteredMarla()*marlaStandard() + Math.max(0,sq);
}
function totalMarla(){ return totalSqFt()/marlaStandard() }
function plainNum(n,dp){ return Number(n).toFixed(dp).replace(/\.?0+$/,"") }
function setAreaFromTotal(total){
  if(!(total>0)){
    state.fields.kanal=""; state.fields.marla="";
    state.fields.sqft=""; state.fields.sqftTotal=""; return;
  }
  var a=areaParts(total);
  state.fields.kanal=String(a.kanal);
  state.fields.marla=String(a.marla);
  state.fields.sqft=plainNum(a.sqft,2);
  state.fields.sqftTotal=plainNum(total,3);
}
function convertArea(source){
  if(source==="total"){
    /* only کل مربع فٹ known: split it back into its three parts */
    setAreaFromTotal(parseFloat(field("sqftTotal"))||0);
  }else{
    var t=totalSqFt();
    state.fields.sqftTotal=t>0 ? plainNum(t,3) : "";
  }
}
/* Cases saved before 20 Dec 2026 kept the summed square feet in the
   square-foot box itself, 32 kanal beside 174240. Reading that as a
   part now would count the holding twice, so an old case is split
   once into kanal, marla and the square feet left under a marla,
   with the summed figure moved to کل مربع فٹ where it belongs. */
function migrateArea(){
  if(state.fields.areaV2) { convertArea("parts"); return; }
  var oldSqft=parseFloat(field("sqft"))||0;
  var km=enteredMarla()*marlaStandard();
  if(state.fields.areaSource==="sqft" || !km) setAreaFromTotal(oldSqft);
  else { state.fields.sqft="0"; convertArea("parts"); }
  delete state.fields.areaSource;
  state.fields.areaV2="1";
}
function areaCell(share){
  var a=areaText(share); if(!a) return "—";
  return '<span class="area-units" dir="ltr" lang="en">'+esc(a)+'</span>';
}
/* کل مربع فٹ, the one summed figure, always in its own box or
   column at the end: an heir's whole share added up in square feet,
   and the whole holding in the total row. No thousands comma. */
function sqFtTotalText(share){
  var t=totalSqFt(); if(!t||fzero(share)) return "";
  return sqFtNum(t*fnum(share))+" SQ FT";
}
function sqFtTotalCell(share){
  var a=sqFtTotalText(share); if(!a) return "—";
  return '<span class="area-units" dir="ltr" lang="en">'+esc(a)+'</span>';
}
function totalSqFtHtml(){
  var t=totalSqFt(); if(!t) return "";
  return '<span class="area-total-sep"><b>کل مربع فٹ:</b> '
       + '<span class="area-units" dir="ltr" lang="en">'+esc(sqFtNum(t)+" SQ FT")+'</span></span>';
}
/* Rao's rule for the deceased's whole holding, 20 Dec 2026: write
   the total area exactly the way an heir's area is written, kanal,
   marla and the square feet left under a marla, each in its English
   unit and none of them added into another. So 32 kanal is
   32K · 0M · 0 SQ FT here, in the summary and in the table's total
   row alike, and 174240 appears only in the separate کل مربع فٹ box
   or column at the end. A zero stays written, because 32K with no M
   beside it leaves the marla in doubt. */
function totalAreaParts(){
  var s=totalSqFt(); if(!s) return null;
  return areaParts(s);
}
function totalAreaText(){
  var a=totalAreaParts(); if(!a) return "";
  return a.kanal+"K · "+a.marla+"M · "+sqFtNum(a.sqft)+" SQ FT";
}
function totalAreaHtml(){
  var t=totalAreaText();
  return t?'<span class="area-units" dir="ltr" lang="en">'+esc(t)+'</span>':"";
}
/* The label Rao wants in front of it, with the mauza named in it:
   متوفی کا کل رقبہ موضع تلمبہ میں, just that, with no extra word
   in between. A mauza the user already
   wrote as موضع or چک keeps the word they wrote, and on paper a
   blank mauza leaves dots to fill in by hand. */
function totalAreaLabel(paper){
  var m=field("mauza");
  var where=m ? " "+(/^(موضع|چک)(\s|$)/.test(m)?m:"موضع "+m)+" میں"
              : (paper?" موضع ……………… میں":"");
  return (state.gender==="female"?"متوفیہ":"متوفی")+" کا کل رقبہ"+where;
}
/* An heir's own area, in the three English units Rao named on
   20 Dec 2026 and in nothing else: K for kanal, M for marla and
   SQ FT for what is left under a marla, all on one line. The
   formula is the one he gave: 272.25 SQ FT makes a marla at the
   standard rate and 30.25 SQ FT makes a sarsai, but the sarsai
   itself is never written, that remainder stays in SQ FT. So
   17/72 of 32K reads 7K · 11M · 30.25 SQ FT rather than 7 kanal,
   11 marla, 1 sarsai, and فاطمہ بی بی's 1/8 reads 4K · 0M · 0 SQ FT.
   Those three parts are never added up in this column; the share
   summed in square feet, 21780 SQ FT for her, sits only in the
   extra کل مربع فٹ column Rao asked for beside it, and the whole
   holding's 174240 SQ FT closes that column in the total row.
   A zero stays written in every place, so no unit is left in doubt,
   and the chosen marla standard still drives the arithmetic when
   an area uses a different marla. */
function areaParts(s){
  var std=marlaStandard();
  var kanal=Math.floor(s/(std*20)+1e-9);
  s-=kanal*std*20;
  var marla=Math.floor(s/std+1e-9);
  s-=marla*std;
  var sqft=Math.round(s*100)/100;
  if(sqft<0.005) sqft=0;
  if(sqft>=std){ sqft=0; marla++; }
  if(marla>=20){ marla=0; kanal++; }
  return {kanal:kanal, marla:marla, sqft:sqft};
}
function areaText(share){
  var t=totalSqFt(); if(!t||fzero(share)) return "";
  var a=areaParts(t*fnum(share));
  return a.kanal+"K · "+a.marla+"M · "+sqFtNum(a.sqft)+" SQ FT";
}

/* Dates are written the way Rao asked for them, in English digits as
   DD/MM/YYYY: 04/11/2016. The entered YYYY-MM-DD is parsed directly, so no
   timezone can shift the day. HTML uses the dir="ltr" span so the Urdu
   around it cannot reorder the day and the year. */
function englishDate(iso){
  var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso||"");
  if(!m) return "";
  var mo=+m[2], d=+m[3];
  if(mo<1||mo>12||d<1||d>31) return "";
  return m[3]+"/"+m[2]+"/"+m[1];
}
function dateHtml(iso){
  var d=englishDate(iso);
  return d?'<span class="en-date" dir="ltr" lang="en">'+d+'</span>':"";
}
/* The box itself obeys the same rule. A native date box takes its order
   from the phone's locale, so 7 April came back as 04/07/1997 on a
   US-locale phone whatever lang said. This box is ours: digits go in,
   the slashes land by themselves as DD/MM/YYYY, and the case keeps the
   ISO value underneath, so the sheet, the copy and the saved file all
   carry the same day. A pasted ISO date is understood too. */
function maskDmy(raw){
  var iso=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(raw||"").trim());
  if(iso) return ("0"+iso[3]).slice(-2)+"/"+("0"+iso[2]).slice(-2)+"/"+iso[1];
  var d=String(raw||"").replace(/\D/g,"").slice(0,8);
  if(d.length<=2) return d;
  if(d.length<=4) return d.slice(0,2)+"/"+d.slice(2);
  return d.slice(0,2)+"/"+d.slice(2,4)+"/"+d.slice(4);
}
function isoFromDmy(text){
  var m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text||"");
  if(!m) return "";
  var d=+m[1], mo=+m[2], y=+m[3];
  if(y<1000||mo<1||mo>12||d<1) return "";
  var leap=(y%4===0&&y%100!==0)||y%400===0;
  var days=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31][mo-1];
  return d<=days ? m[3]+"-"+m[2]+"-"+m[1] : "";
}
/* Rao, 20 Dec 2026: the writing under تاریخِ وفات is gone — no
   "تاریخ درج ہو گئی ہے", no note about the calendar, nothing. The
   date stands in its box beside مرد / عورت and speaks for itself.
   The one thing left is silent: a complete date that cannot exist,
   31/02 and its kind, turns the box's own edge red and marks it
   invalid for a screen reader, because quietly treating it as no
   date at all would leave somebody wondering where it went. */
function updateDeathHint(){
  var el=document.getElementById("c_death");
  if(!el) return;
  var v=el.value.trim();
  var bad=v.length===10 && !isoFromDmy(v);
  el.classList.toggle("date-warn",bad);
  if(bad) el.setAttribute("aria-invalid","true");
  else el.removeAttribute("aria-invalid");
}
/* The calendar behind the death date. Every click on the box opens
   it, Rao's word on 20 Dec 2026, and what it hands back is always
   DD/MM/YYYY through the box's own input event, so the case, the
   sheet and the saved file cannot tell a picked date from a typed
   one. The view starts on the date already in the box, or on today
   when the box is empty. */
var CAL_MONTHS=["جنوری","فروری","مارچ","اپریل","مئی","جون","جولائی","اگست","ستمبر","اکتوبر","نومبر","دسمبر"];
var CAL_WEEK=["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"];
var calView=null;   /* {y, m} the month on show, m 0-11 */
function calPad(n){ return ("0"+n).slice(-2) }
function calDmy(y,m,d){ return calPad(d)+"/"+calPad(m+1)+"/"+y }
function calSelected(){
  var iso=isoFromDmy(maskDmy(document.getElementById("c_death").value.trim()));
  if(!iso) return null;
  var p=iso.split("-"); return {y:+p[0],m:+p[1]-1,d:+p[2]};
}
function renderCal(){
  var cal=document.getElementById("deathCal"); if(!cal||!calView) return;
  var y=calView.y, m=calView.m, sel=calSelected(), now=new Date();
  document.getElementById("calMonth").value=String(m);
  document.getElementById("calYear").value=String(y);
  document.getElementById("calChosen").textContent=
    sel ? calDmy(sel.y,sel.m,sel.d) : "DD/MM/YYYY";
  var first=new Date(y,m,1), start=first.getDay();
  var days=new Date(y,m+1,0).getDate(), prevDays=new Date(y,m,0).getDate();
  var cells=[], i, d, cy, cm, out;
  for(i=0;i<42;i++){
    d=i-start+1; cy=y; cm=m; out=false;
    if(d<1){ d=prevDays+d; cm=m-1; out=true; }
    else if(d>days){ d=d-days; cm=m+1; out=true; }
    if(cm<0){ cm=11; cy=y-1; } else if(cm>11){ cm=0; cy=y+1; }
    /* a sixth row only when the month really reaches it */
    if(i>=35 && out && cm!==m && i-start+1>days && start+days<=35) break;
    cells.push({y:cy,m:cm,d:d,out:out});
  }
  document.getElementById("calDays").innerHTML=cells.map(function(c){
    var on=sel && sel.y===c.y && sel.m===c.m && sel.d===c.d;
    var today=now.getFullYear()===c.y && now.getMonth()===c.m && now.getDate()===c.d;
    return '<button type="button" data-cal-day="'+c.y+"-"+c.m+"-"+c.d+'"'
      +' class="'+(c.out?"cal-out":"")+(today?" cal-today":"")+'"'
      +' aria-pressed="'+(on?"true":"false")+'"'
      +' aria-label="'+calDmy(c.y,c.m,c.d)+'">'+c.d+'</button>';
  }).join("");
}
function placeCal(){
  var cal=document.getElementById("deathCal"), el=document.getElementById("c_death");
  if(!cal||cal.hidden) return;
  var r=el.getBoundingClientRect(), w=cal.offsetWidth, h=cal.offsetHeight;
  var left=Math.min(Math.max(8,r.right-w), Math.max(8,window.innerWidth-w-8));
  var top=r.bottom+8;
  if(top+h>window.innerHeight-8 && r.top-h-8>8) top=r.top-h-8;
  top=Math.max(8,Math.min(top,Math.max(8,window.innerHeight-h-8)));
  cal.style.left=left+"px"; cal.style.top=top+"px";
}
function closeCal(){
  var cal=document.getElementById("deathCal"); if(!cal) return;
  cal.hidden=true;
  document.getElementById("c_death").setAttribute("aria-expanded","false");
}
function openCal(){
  var cal=document.getElementById("deathCal"); if(!cal) return;
  var sel=calSelected(), now=new Date();
  calView=sel ? {y:sel.y,m:sel.m} : {y:now.getFullYear(),m:now.getMonth()};
  renderCal();
  cal.hidden=false;
  document.getElementById("c_death").setAttribute("aria-expanded","true");
  placeCal();
}
function initDeathCal(){
  var cal=document.getElementById("deathCal"), el=document.getElementById("c_death");
  if(!cal||!el) return;
  cal.querySelector(".cal-week").innerHTML=CAL_WEEK.map(function(w,i){
    return '<span'+(i===5?' class="cal-fri"':"")+'>'+w+'</span>';
  }).join("");
  document.getElementById("calMonth").innerHTML=CAL_MONTHS.map(function(n,i){
    return '<option value="'+i+'">'+n+'</option>';
  }).join("");
  /* a death can be a century back, so the years run well past memory
     in both directions and the list opens on the year on show */
  var thisYear=new Date().getFullYear(), years="";
  for(var y=thisYear+5;y>=1500;y--) years+='<option value="'+y+'">'+y+'</option>';
  document.getElementById("calYear").innerHTML=years;
  function step(n){
    var m=calView.m+n;
    calView={y:calView.y+Math.floor(m/12), m:((m%12)+12)%12};
    renderCal(); placeCal();
  }
  document.getElementById("calPrev").addEventListener("click",function(){ step(-1) });
  document.getElementById("calNext").addEventListener("click",function(){ step(1) });
  document.getElementById("calMonth").addEventListener("change",function(e){
    calView.m=+e.target.value; renderCal(); placeCal();
  });
  document.getElementById("calYear").addEventListener("change",function(e){
    calView.y=+e.target.value; renderCal(); placeCal();
  });
  function put(value){
    el.value=value;
    el.dispatchEvent(new Event("input",{bubbles:true}));
  }
  document.getElementById("calDays").addEventListener("click",function(e){
    var b=e.target.closest("[data-cal-day]"); if(!b) return;
    var p=b.dataset.calDay.split("-");
    put(calDmy(+p[0],+p[1],+p[2]));
    closeCal(); el.focus();
  });
  document.getElementById("calToday").addEventListener("click",function(){
    var n=new Date(); put(calDmy(n.getFullYear(),n.getMonth(),n.getDate()));
    closeCal(); el.focus();
  });
  document.getElementById("calClear").addEventListener("click",function(){
    put(""); closeCal(); el.focus();
  });
  /* every click opens it, including a click on a date already there,
     and typing underneath it still works and the calendar follows */
  el.addEventListener("click",openCal);
  el.addEventListener("input",function(){
    if(cal.hidden) return;
    var sel=calSelected();
    if(sel) calView={y:sel.y,m:sel.m};
    renderCal(); placeCal();
  });
  document.addEventListener("pointerdown",function(e){
    if(cal.hidden) return;
    if(!cal.contains(e.target) && e.target!==el) closeCal();
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape" && !cal.hidden){ closeCal(); el.focus(); }
  });
  window.addEventListener("scroll",placeCal,true);
  window.addEventListener("resize",placeCal);
}
function toast(msg){
  var t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(t._h); t._h=setTimeout(function(){t.classList.remove("show")},2600);
}
var TRASH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15M10 11v6M14 11v6"/></svg>';
var PENCIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>';

/* ================================================================
   Tree (SVG). Tiers: grandparents / parents / deceased+kin /
   children / grandchildren. Orthogonal bus connectors.
   ================================================================ */
function treeSvg(c, paper, standalone){
  /* the downloaded picture stands alone and carries its own
     @font-face; the tree on screen and on the print sheet must not,
     because a second face under the same name sent the browser off
     to fetch the 7 MB CDN copy of a font the page already had */
  var FF=standalone ? "'Jameel Noori Nastaleeq',serif" : "var(--urdu)";
  var name=field("name")||deceasedWord();
  var rows=[[],[],[],[],[]];
  c.display.forEach(function(d){ if(d.tier!==2) rows[d.tier].push(d) });
  var sibs=c.display.filter(function(d){return d.tier===2 && d.relation!=="wife" && d.relation!=="husband"});
  var deceased={id:"__deceased",name:name,label:state.gender==="female"?"متوفیہ":"متوفی",tier:2,kind:"deceased"};
  /* Rao's arrangement around the deceased, who stands in the centre: the
     first wife on his right, the second on his left, and a third and a
     fourth wife continuing outward on that same left side, leaf after
     leaf. The siblings keep the far end of the row. A deceased woman's
     husband stands on her right. */
  var wives=c.display.filter(function(d){return d.relation==="wife"});
  var husband=c.display.filter(function(d){return d.relation==="husband"});
  rows[2]=wives.length
    ? sibs.concat(wives.slice(1).reverse()).concat([deceased,wives[0]])
    : sibs.concat([deceased]).concat(husband);
  /* Rao, 20 Dec 2026, for the shajra and above all the PDF: the
     deceased's box carries only his own name, never "ظہیر احمد خاں
     ولد چودھری رشید احمد خان" in one box. The father stands in a box
     of his own directly above the deceased, in the middle place the
     mother used to hold on her own, and the mother stands on his
     right in the paan leaf, exactly the way a widow stands beside
     her husband. Both show whether or not they were entered among
     the heirs: a father or mother who was entered keeps their share
     and حیثیت in that same place, and one who was not comes from the
     walidiyat and the والدہ کا نام box beside it. No mother's name
     entered means her leaf simply says والدہ, because a name is
     never invented for her, and neither parent gains a share or a
     زندہ/فوت شدہ claim from standing here. */
  var fatherShown=c.display.find(function(d){return d.relation==="father"});
  var motherShown=c.display.find(function(d){return d.relation==="mother"});
  if(!fatherShown && field("father")){
    fatherShown={id:"__father",name:field("father"),relation:"father",
                 label:"والد",tier:1,kind:"parent"};
    rows[1].push(fatherShown);
  }
  if(!motherShown && (field("mother") || fatherShown)){
    motherShown={id:"__mother",name:field("mother")||"والدہ",relation:"mother",
                 label:"والدہ",tier:1,kind:"parent",unnamed:!field("mother")};
    rows[1].push(motherShown);
  }
  /* a couple stands together, the wife beside her husband, whatever order
     they were typed in: father then mother, dada then dadi. In SVG x
     that puts the mother on the father's right, the same side the
     first wife takes beside the deceased. */
  var coupleOrder={mGrandmother:0,grandfather:1,pGrandmother:2,father:1,mother:2};
  [0,1].forEach(function(t){
    rows[t].sort(function(a,b){ return (coupleOrder[a.relation]||0)-(coupleOrder[b.relation]||0) });
  });
  /* The children arrive in reading order, eldest son first, then the
     rest of the sons, then the daughters. A nasab is read from the
     right, the way Urdu runs, while SVG x grows from the left, so the
     row is reversed to draw it: the eldest son lands at the right-hand
     end where the eye starts, his brothers follow him leftward, and the
     daughters come after them. The grandchildren keep their parent's
     place, branch children staying under the son or daughter they
     belong to, and that row is reversed with the one above it, so a
     branch's sons still read before its daughters. */
  var childPlace={};
  rows[3].forEach(function(d,i){ childPlace[d.id]=i+1 });
  rows[4]=rows[4].map(function(d,i){ return {d:d,i:i} })
    .sort(function(a,b){
      var ka=childPlace[a.d.branchId]||0, kb=childPlace[b.d.branchId]||0;
      return ka!==kb ? ka-kb : a.i-b.i;
    })
    .map(function(x){ return x.d });
  rows[3].reverse();
  rows[4].reverse();

  /* Paper uses one standard box size and is never stretched to fill the
     page, so a small family stays small and five people fit across a row at
     full size. A wider nasab scales down through max-width on the SVG below,
     and fitSheetToPaper() then scales the whole sheet so the tree and
     everything under it always land on one page of the chosen paper. The screen tree keeps
     its larger, easy-to-read boxes. */
  var BW=paper?118:158, BH=paper?55:78, GX=paper?10:16,
      ROWH=paper?76:144, PAD=paper?6:14;
  /* Rao's sketch of the wife: one long paan leaf, round at the stalk end
     with a short straight stalk, tapering a long way to its point, with
     her name written inside it. Rao flipped the leaf on 20 Dec 2026: the
     stalk, the dum behind the leaf, faces her husband, and the point,
     the leaf's munh, faces the other way. The leaf
     is a little taller than a box, so the row she stands in grows to hold
     it and the boxes beside her sit in the middle of that row. The
     connectors meet in the middle of the gap between rows, so no line
     ever crosses the leaf. */
  var LW=paper?122:164, LH=paper?68:92, STEM=paper?8:12;
  /* Rao's own sketch for the daughter, sent 20 Dec 2026: a short stem
     coming down from the line of descent, then two straight sides
     sloping away from its foot to left and right, open at the bottom
     like a tent, with her name written inside it. The sketch is about
     three parts tall to four wide, the stem a quarter of the sloping
     part, and the mark keeps those proportions, which is why the
     children's row grows when a daughter stands in it: a name needs
     the wide lower half of the tent, not the narrow part under the
     point. */
  /* Rao's correction, 20 Dec 2026: the daughters had dropped below the
     sons, because the tent was taller than a box and the boxes sat in
     the middle of the row. Now the whole children's row shares one
     cell. A son's box and a daughter's mark take the same width and
     the same height, they start on the same line and they finish on
     the same line, and the name and the share sit on the same two
     lines in both, so the row reads as one lining whichever children
     are in it. The mark itself is the one Rao drew; only its size
     changed, and the box grew to meet it rather than the tent
     shrinking until the name would not fit inside it. */
  var DH=paper?84:114, DSTEM=paper?12:16, DOVER=0;
  function isDaughter(d){ return d.tier===3 && d.relation==="daughter" }
  /* A daughter whose husband or father was entered carries that name
     under her mark, because that is the name her identity card shows.
     It sits
     below the tent rather than inside it: the tent's wide part already
     holds her own name and her share on the same two lines as her
     brothers, and squeezing a third line in would push her name up
     into the narrow part under the point. So the children's row grows
     by one line whenever a husband is there, while every box and mark
     in it still starts and finishes on the same lines as before. */
  var HUSB=paper?19:27;
  function hasRef(d){ return isDaughter(d) && !!d.refName }
  /* Rao's rule, and it holds everywhere in the nasab, not just beside the
     deceased: wherever a woman is shown with her husband, wife or widow,
     she stands inside the paan leaf. So every wife of the deceased gets a
     leaf, the living widow and the wife who died before him alike; the
     mother gets one when the father is in the tree, and the dadi when the
     dada is. A deceased woman whose husband is shown is a wife beside her
     husband too, so she takes the leaf as well, in the deceased's dark
     green. A woman whose husband is not in the tree at all, a nani or
     a sister, keeps her box, and a daughter takes Rao's tent mark
     below instead. */
  var shown={};
  c.display.forEach(function(d){ shown[d.relation]=true });
  if(fatherShown) shown.father=true;
  if(motherShown) shown.mother=true;
  function inLeaf(d){
    if(d.kind==="deceased") return state.gender==="female" && !!shown.husband;
    if(d.relation==="wife") return true;              /* her husband is the deceased */
    if(d.relation==="mother") return !!shown.father;
    if(d.relation==="pGrandmother") return !!shown.grandfather;
    if(d.kind==="branchWidow") return true;   /* beside her husband, his children below */
    return false;
  }
  var used=rows.map(function(r,i){return{r:r,i:i}}).filter(function(x){return x.r.length});
  var maxN=Math.max.apply(null,used.map(function(x){return x.r.length}).concat([1]));
  var W=paper ? maxN*(BW+GX)-GX+PAD*2
              : Math.max(720, maxN*(BW+GX)-GX+PAD*2);
  /* the deceased stands in the centre of the nasab, so the canvas grows
     on whichever side is shorter rather than letting him drift. The
     father is anchored on that same centre line, directly above the
     deceased with the mother's leaf on his right, instead of the
     pair being centred as a pair and the father drifting off to one
     side; the dada keeps the same line when he is there. */
  var anchorOf={2:rows[2].indexOf(deceased)};
  [[0,"grandfather"],[1,"father"]].forEach(function(a){
    var i=rows[a[0]].findIndex(function(d){return d.relation===a[1]});
    if(i>=0) anchorOf[a[0]]=i;
  });
  Object.keys(anchorOf).forEach(function(t){
    var i=anchorOf[t];
    W=Math.max(W, 2*(Math.max(i,rows[t].length-i-1)*(BW+GX)+BW/2+PAD));
  });
  var GAP=ROWH-BH, cursor=PAD;
  used.forEach(function(x){
    x.h=Math.max(BH, x.r.some(inLeaf)?LH:0,
                 x.i===3 ? DH+(x.r.some(hasRef)?HUSB:0) : 0);
    x.top=cursor; cursor+=x.h+GAP;
  });
  var H=cursor-GAP+PAD;
  var pos={};
  used.forEach(function(x,ri){
    var totalW=x.r.length*(BW+GX)-GX, startX=(W-totalW)/2;
    /* the deceased, the father above him and the dada above that all
       stand on the one centre line of the nasab */
    if(anchorOf[x.i]!=null){
      var ideal=W/2-BW/2-anchorOf[x.i]*(BW+GX);
      startX=Math.max(PAD,Math.min(W-PAD-totalW,ideal));
      if(totalW+PAD*2>W) startX=(W-totalW)/2;
    }
    x.r.forEach(function(d,i){
      var h=inLeaf(d) ? LH : d.tier===3 ? DH : BH;
      pos[d.id]={x:startX+i*(BW+GX),
                 /* the children keep to the top of their row, so the
                    extra line a husband earns falls underneath the
                    row and never moves a son or a daughter */
                 y:d.tier===3 ? x.top+(inLeaf(d)?(DH-h)/2:0) : x.top+(x.h-h)/2,
                 h:h, rowTop:x.top, rowBottom:x.top+x.h,
                 tier:x.i, d:d};
    });
  });

  function cx(p){return p.x+BW/2}
  var lines="";
  function bus(sources,targets){
    /* the line of descent runs through the husband, so a wife's leaf hangs
       free on its own stalk and no connector runs into it. The deceased is
       the exception: even in a leaf, the nasab runs through her. */
    function wired(d){ return pos[d.id] && !(inLeaf(d) && d.kind!=="deceased") }
    sources=sources.filter(wired);
    targets=targets.filter(wired);
    if(!sources.length||!targets.length) return;
    /* the bus runs through the middle of the gap between the two rows */
    var y1=Math.max.apply(null,sources.map(function(d){return pos[d.id].rowBottom}));
    var y2=Math.min.apply(null,targets.map(function(d){return pos[d.id].rowTop}));
    var mid=(y1+y2)/2;
    var xs=sources.map(function(d){return cx(pos[d.id])}).concat(targets.map(function(d){return cx(pos[d.id])}));
    var stroke=paper?"#7a8a7d":"var(--muted)";
    var s='<g stroke="'+stroke+'" stroke-width="'+(paper?1.2:1.6)+'" fill="none">';
    sources.forEach(function(d){ s+='<path d="M'+cx(pos[d.id])+' '+(pos[d.id].y+pos[d.id].h)+' V'+mid+'"/>' });
    if(Math.min.apply(null,xs)!==Math.max.apply(null,xs))
      s+='<path d="M'+Math.min.apply(null,xs)+' '+mid+' H'+Math.max.apply(null,xs)+'"/>';
    targets.forEach(function(d){ s+='<path d="M'+cx(pos[d.id])+' '+mid+' V'+pos[d.id].y+'"/>' });
    lines+=s+"</g>";
  }
  var kin=sibs.concat([deceased]);
  if(rows[1].length){ bus(rows[0],rows[1]); bus(rows[1],kin); }
  else bus(rows[0],kin);
  if(rows[3].length) bus([deceased],rows[3]);
  /* each branch hangs from its own predeceased son or daughter, so a
     son's potay and potiyan read as his, not as everybody's */
  rows[3].filter(function(d){return d.kind==="branchChild"}).forEach(function(d){
    bus([d],rows[4].filter(function(k){return k.branchId===d.id}));
  });
  var looseKids=rows[4].filter(function(d){return !d.branchId});
  if(looseKids.length) bus(rows[3].length?rows[3]:[deceased],looseKids);

  function shortLabel(d){
    if(d.relation==="wife" && lifeOf(d)==="before") return "بیوی";
    var t=d.label.split("،")[0];
    return paper ? t.split(" (")[0] : t;
  }
  /* The wife does not get a box, and she does not get a decorated leaf
     either. She gets the leaf Rao drew, lying on its side: a plain long
     outline in green with a soft tint inside, round at the stalk end with
     a short straight stalk, widest a third of the way along, then a long
     taper to the point. The leaf is flipped the way Rao asked on
     20 Dec 2026: the stalk behind the leaf, its dum, always faces her
     husband, almost touching his box, and the point, the leaf's munh,
     faces the other way. A wife on his right has her stalk on the left,
     toward him, and her point to the right; a wife on his left is the
     mirror of that. The mother beside the father and the dadi beside
     the dada follow the same rule, because the direction is read from
     where the husband actually stands. Her name is written inside the
     broad part. */
  function leafDir(d,p){
    var h=null;
    if(d.kind==="deceased") h=c.display.find(function(x){return x.relation==="husband"});
    else if(d.relation==="wife") h=deceased;
    else if(d.relation==="mother") h=fatherShown;
    else if(d.relation==="pGrandmother") h=c.display.find(function(x){return x.relation==="grandfather"});
    else if(d.kind==="branchWidow") h=c.display.find(function(x){return x.id===d.branchId});
    if(!h || !pos[h.id]) return -1;
    /* dir is the way the point faces, which is away from the husband,
       so the stalk at the other end is the end turned toward him */
    return cx(pos[h.id])>=cx(p) ? -1 : 1;
  }
  function paanLeaf(p, look, dir){
    var c=p.x+BW/2, mid=p.y+LH/2;
    /* f runs along the leaf, 0 at the round stalk end and 1 at the point;
       g runs across it. dir is the way the point faces, away from the
       husband, so the stalk drawn behind f=0 is turned toward him. */
    function pt(f,g){
      return (Math.round((c+dir*(f-.5)*LW)*10)/10)+" "+(Math.round((mid+g*LH)*10)/10);
    }
    var d="M"+pt(0,0)
      +" C"+pt(.002,.20)+" "+pt(.05,.38)+" "+pt(.15,.465)
      +" C"+pt(.20,.505)+" "+pt(.27,.51)+" "+pt(.36,.50)
      +" C"+pt(.52,.485)+" "+pt(.69,.405)+" "+pt(.815,.285)
      +" C"+pt(.915,.185)+" "+pt(.975,.075)+" "+pt(1,0)
      +" C"+pt(.975,-.075)+" "+pt(.915,-.185)+" "+pt(.815,-.285)
      +" C"+pt(.69,-.405)+" "+pt(.52,-.485)+" "+pt(.36,-.50)
      +" C"+pt(.27,-.51)+" "+pt(.20,-.505)+" "+pt(.15,-.465)
      +" C"+pt(.05,-.38)+" "+pt(.002,-.20)+" "+pt(0,0)+" Z";
    var base=c-dir*LW/2;
    return '<path d="M'+(base-dir*STEM)+' '+mid+' H'+(base+dir*2)+'" fill="none" stroke="'+look.edge
          +'" stroke-width="'+(paper?2.2:2.8)+'" stroke-linecap="round"/>'
      +'<path d="'+d+'" fill="'+look.fill+'" stroke="'+look.edge
      +'" stroke-width="'+look.width+'" stroke-linejoin="round"'+look.dash+'/>';
  }
  /* The daughter's mark, drawn the way Rao sketched it: the stem drops
     from the connector above, the two sides slope down and out from the
     foot of that stem, and the bottom stays open, with no line closing
     it. Nothing fills the tent, Rao wants it blank inside, so the
     stem and the two sides are the whole of it, exactly the three
     strokes of the sketch. */
  function daughterMark(p, look){
    var c=p.x+BW/2, apex=p.y+DSTEM, foot=p.y+DH;
    var lx=p.x-DOVER, rx=p.x+BW+DOVER;
    return '<path d="M'+c+' '+apex+' L'+lx+' '+foot+' L'+rx+' '+foot+' Z" fill="'+look.fill+'" stroke="none"/>'
      +'<path d="M'+c+' '+p.y+' V'+(apex+1)+'" fill="none" stroke="'+look.edge
      +'" stroke-width="'+(paper?2:2.6)+'" stroke-linecap="round"/>'
      +'<path d="M'+lx+' '+foot+' L'+c+' '+apex+' L'+rx+' '+foot+'" fill="none" stroke="'+look.edge
      +'" stroke-width="'+look.width+'" stroke-linecap="round" stroke-linejoin="round"'+look.dash+'/>';
  }
  /* Rao's rule for names in the nasab too, 20 Dec 2026: a name is
     written whole on one line in its place, never split with بی بی
     or any other word dropped underneath. A longer name simply
     eases down in size until it fits the leaf, the box or the
     daughter's mark, so every name sits on the same line as the
     names beside it. */
  function nameSize(len, steps){
    for(var i=0;i<steps.length;i++) if(len<=steps[i][0]) return steps[i][1];
    return steps[steps.length-1][1];
  }
  var boxes="";
  Object.keys(pos).forEach(function(id){
    var p=pos[id], d=p.d;
    var r=c.results.get(id);
    var fill, stroke, dash="", tcol, sub="";
    if(d.kind==="deceased"){ fill="#0b4f36"; stroke="#0b4f36"; tcol="#ffffff"; }
    else if(d.kind==="parent"){ fill=paper?"#eef3ee":"var(--green-soft)"; stroke=paper?"#0b4f36":"var(--green)"; tcol=paper?"#141414":"var(--ink)"; }
    else if(d.kind==="branchChild"){ fill=paper?"#fdf6e3":"var(--gold-soft)"; stroke="#c9a24a"; dash=' stroke-dasharray="5 4"'; tcol=paper?"#141414":"var(--ink)"; }
    else if(r && !fzero(r.share)){ fill=paper?"#ffffff":"var(--panel)"; stroke="#0f7250"; tcol=paper?"#141414":"var(--ink)"; }
    else { fill=paper?"#f0f1f0":"var(--chip)"; stroke=paper?"#9aa79d":"var(--line)"; dash=' stroke-dasharray="4 4"'; tcol=paper?"#666":"var(--muted)"; }
    /* only his own name in the box, Rao's correction: the walidiyat is
       not written under it any more, because the father stands in his
       own box directly above. The sheet's heading and statement still
       carry the full ولد name, where the revenue paper needs it. */
    if(d.kind==="deceased") sub=d.label;
    else if(d.kind==="parent") sub=d.unnamed ? "" : d.label;
    else if(r && d.kind==="branchChild") sub=d.label+(fzero(r.share)?"":"  ·  شاخ "+fstr(r.share));
    else if(d.kind==="branchWidow") sub="بیوہ  ·  زندہ";
    else if(r && !fzero(r.share)) sub=shortLabel(d)+"  ·  "+lifeShort(d)+"  ·  "+fstr(r.share);
    else sub=shortLabel(d)+"  ·  "+lifeShort(d)+(r&&r.status==="blocked"?"  ·  محجوب":"");
    var subCol = d.kind==="deceased" ? "#bcd6c6" : (paper?"#0b4f36":"var(--green)");
    if(!(r&&!fzero(r.share)) && d.kind!=="deceased" && d.kind!=="parent") subCol=paper?"#888":"var(--muted)";
    var leaf=inLeaf(d), daughter=!leaf && isDaughter(d), look=null, dir=leaf?leafDir(d,p):-1;
    if(daughter){
      /* Rao, 20 Dec 2026: no colour around a daughter's name at all,
         no green and no light green, the mark stays blank inside the
         way he drew it, three strokes and nothing else. Only the line
         itself still says where she stands, green when she inherits,
         gold dashed for the predeceased daughter whose children take
         her share, and grey dashed when no share reaches her. */
      if(d.kind==="branchChild")
        look={fill:"none", edge:"#c9a24a",
              dash:' stroke-dasharray="5 4"', width:paper?1.8:2.2};
      else if(r && !fzero(r.share))
        look={fill:"none", edge:paper?"#0f5c3d":"var(--green)",
              dash:"", width:paper?1.9:2.4};
      else{
        look={fill:"none", edge:paper?"#8a9a8e":"var(--muted)",
              dash:' stroke-dasharray="5 4"', width:paper?1.6:2};
        tcol=paper?"#555":"var(--muted)"; subCol=paper?"#888":"var(--muted)";
      }
    }
    if(leaf && d.kind==="deceased"){
      /* the deceased in her leaf keeps the deceased's dark green, so the
         centre of the nasab still reads at a glance */
      look={fill:"#0b4f36", edge:"#a87b24", dash:"", width:paper?2:2.5};
      tcol="#ffffff"; subCol="#bcd6c6";
    } else if(leaf && (d.kind==="parent" || (r && !fzero(r.share)))){
      look={fill:paper?"#eaf3ec":"var(--green-soft)", edge:paper?"#0f5c3d":"var(--green)",
            dash:"", width:paper?1.8:2.2};
      tcol=paper?"#141414":"var(--ink)"; subCol=paper?"#0b4f36":"var(--green)";
    } else if(leaf){
      /* died before him, or blocked: the shape is still the leaf, drawn in
         the dashed grey every other non-heir wears */
      look={fill:paper?"#f0f1f0":"var(--chip)", edge:paper?"#8a9a8e":"var(--muted)",
            dash:' stroke-dasharray="5 4"', width:paper?1.6:2};
      tcol=paper?"#555":"var(--muted)"; subCol=paper?"#888":"var(--muted)";
    }
    boxes+='<g>'
      +(leaf ? paanLeaf(p, look, dir)
        : daughter ? daughterMark(p, look)
              : '<rect x="'+p.x+'" y="'+p.y+'" width="'+BW+'" height="'+p.h+'" rx="'+(paper?8:12)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(d.kind==="deceased"?(paper?2:2.5):(paper?1.4:1.8))+'"'+dash+'/>')
      +(d.kind==="deceased" && !leaf?'<rect x="'+(p.x+4)+'" y="'+(p.y+4)+'" width="'+(BW-8)+'" height="'+(BH-8)+'" rx="'+(paper?6:9)+'" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1"/>':"");
    var sfs = paper ? (sub.length>18?9.5:10.5) : 13.5;
    if(leaf){
      if(sub.length>14) sfs=paper?9.5:12;
      var wfs = paper
        ? nameSize(d.name.length,[[11,15.5],[14,14],[17,12.5],[21,11.5],[26,10.5],[999,9.5]])
        : nameSize(d.name.length,[[11,19],[14,17],[17,15.5],[21,14],[26,12.5],[999,11]]);
      var subGap=paper?23:32;
      /* the writing sits in the broad part of the leaf, away from the
         point, and the long taper facing outward stays clear; a long
         name moves a little toward the centre so it stays inside */
      var tx=cx(p)-dir*LW*(d.name.length>16?.04:.09);
      /* no line under the name, an unnamed mother's والدہ, means the
         name itself sits in the middle of the leaf */
      var first=sub ? p.y+LH/2-subGap/2+(paper?4:6) : p.y+LH/2+(paper?5:7);
      boxes+='<text x="'+tx+'" y="'+Math.round(first)+'" text-anchor="middle" font-size="'+wfs+'" font-weight="400" fill="'+tcol+'" style="font-family:'+FF+'">'+esc(d.name)+'</text>';
      if(sub) boxes+='<text x="'+tx+'" y="'+Math.round(first+subGap)+'" text-anchor="middle" font-size="'+sfs+'" fill="'+subCol+'" style="font-family:'+FF+'">'+esc(sub)+'</text>';
    } else if(d.tier===3){
      /* One writing pattern for the whole row, son and daughter alike.
         Her name goes inside the mark, as Rao asked, low in the tent
         where the sides have opened out enough to hold it, and a son's
         name is written on exactly that same line in his box, with the
         share under both of them on one line too. A long name eases
         down in size on that same line rather than breaking across
         two, and a son with a long name follows the same rule. */
      if(sub.length>15) sfs=paper?9.5:12;
      var dfs = paper
        ? nameSize(d.name.length,[[7,15.5],[10,14.5],[13,13],[17,11.5],[22,10.5],[999,9.5]])
        : nameSize(d.name.length,[[7,19.5],[10,18],[13,16],[17,14],[22,12.5],[999,11]]);
      var dlast=p.y+DH-(paper?28:38);
      boxes+='<text x="'+cx(p)+'" y="'+Math.round(dlast)+'" text-anchor="middle" font-size="'+dfs+'" font-weight="400" fill="'+tcol+'" style="font-family:'+FF+'">'+esc(d.name)+'</text>';
      boxes+='<text x="'+cx(p)+'" y="'+(p.y+DH-(paper?8:10))+'" text-anchor="middle" font-size="'+sfs+'" fill="'+subCol+'" style="font-family:'+FF+'">'+esc(sub)+'</text>';
      if(hasRef(d)){
        var ht=refText(d);
        var hfs = paper
          ? nameSize(ht.length,[[16,10.5],[20,9.5],[25,8.5],[999,7.5]])
          : nameSize(ht.length,[[16,13.5],[20,12],[25,11],[999,9.5]]);
        /* the descent line to her own children runs down the middle of
           this line, so the letters carry a halo of the background and
           the line steps around them instead of crossing the name */
        boxes+='<text x="'+cx(p)+'" y="'+(p.y+DH+(paper?14:19))+'" text-anchor="middle" font-size="'+hfs+'" fill="'+(paper?"#444":"var(--muted)")+'" style="font-family:'+FF+';paint-order:stroke;stroke:'+(paper?"#ffffff":"var(--panel2)")+';stroke-width:4px;stroke-linejoin:round">'+esc(ht)+'</text>';
      }
    } else {
      var nfs = paper
        ? nameSize(d.name.length,[[12,15.5],[16,14],[20,12.5],[25,11.5],[999,10.5]])
        : nameSize(d.name.length,[[13,19],[18,16.5],[23,14.5],[999,12.5]]);
      boxes+='<text x="'+cx(p)+'" y="'+(p.y+(paper?25:34))+'" text-anchor="middle" font-size="'+nfs+'" font-weight="400" fill="'+tcol+'" style="font-family:'+FF+'">'+esc(d.name)+'</text>'
        +'<text x="'+cx(p)+'" y="'+(p.y+(paper?47:65))+'" text-anchor="middle" font-size="'+sfs+'" fill="'+subCol+'" style="font-family:'+FF+'">'+esc(sub)+'</text>';
    }
    boxes+='</g>';
  });
  return '<svg viewBox="0 0 '+W+' '+H+'"'
       + (paper?' width="'+W+'" height="'+H+'" style="width:'+W+'px;max-width:100%;height:auto;display:block;margin:0 auto"':"")
       + ' role="img" aria-label="شجرہ نسب" xmlns="http://www.w3.org/2000/svg">'
       + (standalone
           ? '<style>@font-face{font-family:\'Jameel Noori Nastaleeq\';src:local(\'Jameel Noori Nastaleeq\'),url("https://cdn.jsdelivr.net/gh/tariq-abdullah/urdu-web-font-CDN/JameelNooriNastaleeq.woff") format("woff");font-weight:400 700;size-adjust:155%} text{font-family:\'Jameel Noori Nastaleeq\',serif}</style>'
           : "")
       + lines + boxes + '</svg>';
}

/* ================================================================
   Rendering
   ================================================================ */
function heirsOf(c){
  return c.display.filter(function(d){
    var r=c.results.get(d.id); return d.kind!=="branchChild" && r && !fzero(r.share);
  });
}
function statusBadge(d,r){
  if(!maslakOf()) return "";
  if(d.kind==="branchChild") return '<span class="badge dead">فوت شدہ شاخ</span>';
  if(!fzero(r.share)) return '<span class="badge heir">وارث</span>';
  if(r.status==="blocked") return '<span class="badge blocked">محجوب</span>';
  if(r.status==="dead") return "";   /* the حیثیت badge already says it */
  return '<span class="badge">حصہ نہیں ملا</span>';
}



/* ================================================================
   The running slides, Rao 20 Dec 2026. Two of them, and both earn
   their place. Beside متوفی کا مسلک لازمی, in the space that stood
   empty there, the chosen maslak's whole law starts running the
   moment it is chosen — the Qur'an, Mulla's paras, the 1961
   ordinance, or the Succession Act's sections, whichever law is
   actually dividing this case — and it keeps running while the
   patwari works, so nobody has to leave the case to remember
   whose rules these shares obey. Beside Login the other slide
   carries everything about the account itself: the three free
   shajras, the 1000 rupees, how to make an account and how the
   software is used step by step, and once somebody is logged in
   it greets him by his own name and runs his own information with
   the guidance, his days or his free shajras, his saved cases and
   his devices. The text is the software's own law
   wording, the same sentences the references and the print sheet
   carry, never a second version of the law invented for a ticker.
   ================================================================ */
var LAW_TICKER={
  hanafi:{tag:"حنفی قانون", items:[
    ["","تقسیم فقہ حنفی کے مطابق ہوگی: ذوی الفروض، پھر عصبہ، عول اور ردّ سمیت، اور قرآن، ملا کی محمدن لا باب 6 اور مسلم عائلی قوانین 1961 دفعہ 4 کے حوالے اسکرین پر ساتھ نظر آئیں گے"],
    ["Qur'an 4:11","سورہ النساء آیت 11: اولاد اور والدین کے حصے، بیٹے کو بیٹی سے دگنا"],
    ["Qur'an 4:12","سورہ النساء آیت 12: میاں بیوی اور ماں شریک بھائی بہن کے حصے، اور تقسیم سے پہلے قرض و وصیت کی ادائیگی"],
    ["Qur'an 4:176","سورہ النساء آیت 176: اولاد اور والد نہ ہونے پر سگے اور باپ شریک بھائی بہن کے حصے"],
    ["","بیوہ کو اولاد کے ساتھ آٹھواں حصہ ملتا ہے اور اولاد نہ ہو تو چوتھائی، خاوند کو اولاد کے ساتھ چوتھائی اور اولاد نہ ہو تو نصف"],
    ["","بیٹا ہو تو بیٹی عصبہ بن کر بیٹے کے نصف کے برابر لیتی ہے، اکیلی بیٹی کو نصف اور دو یا زیادہ بیٹیوں کو دو تہائی، جب بیٹا نہ ہو"],
    ["","والد کو اولاد کے ساتھ چھٹا حصہ، والدہ کو اولاد یا دو یا زیادہ بھائی بہن کے ساتھ چھٹا اور ورنہ تہائی"],
    ["Mulla, Para 61","وارثوں کی تین قسمیں، ذوی الفروض، عصبہ اور ذوی الارحام، اور ان کی ترتیب"],
    ["Mulla, Para 63","ذوی الفروض کی جدول: ہر مقررہ حصے کی شرط، اور اسی جدول کی شرائط سے بعض رشتے دار محجوب ہوتے ہیں۔ تقسیم تجہیز، قرض اور وصیت کے بعد ہوتی ہے"],
    ["Mulla, Para 64","عول: مقررہ حصے ترکہ سے بڑھ جائیں تو مخرج بڑھا کر سب حصے اسی نسبت سے کم کیے جاتے ہیں"],
    ["Mulla, Para 65","عصبہ اور ان کی ترتیب: مقررہ حصوں کے بعد بقایا قریب ترین عصبہ کو ملتا ہے، قریبی دور والے کو محجوب کرتا ہے"],
    ["Mulla, Para 66","ردّ: عصبہ کوئی نہ ہو تو بقایا ذوی الفروض کو ان کے حصوں کی نسبت سے واپس ملتا ہے، میاں بیوی کے سوا"],
    ["MFLO 1961, Sec. 4","مسلم عائلی قوانین 1961 دفعہ 4: مرحوم سے پہلے فوت شدہ بیٹے یا بیٹی کی وہ اولاد جو وفات کے وقت زندہ ہو، شاخ وار وہی حصہ پاتی ہے جو ان کے والد یا والدہ کو زندہ ہونے پر ملتا، شاخ کے اندر مرد اولاد کو عورت اولاد سے دگنا"],
    ["Mulla, Paras 67-68","ذوی الارحام بھی نہ ہوں تو بقایا بیت المال کی طرف جاتا ہے، اس کی تصدیق تحصیل دار اور مستند وکیل سے ضروری ہے"],
    ["","زرعی زمین میں بھی عورت وارث کا پورا شرعی حق ہے، حتمی تصدیق ہمیشہ محکمہ مال کے ریکارڈ سے کریں"]
  ]},
  jafaria:{tag:"جعفریہ قانون", items:[
    ["","تقسیم فقہ جعفریہ کے طبقوں سے ہوگی: پہلا طبقہ والدین اور اولاد، دوسرا دادا دادی نانی اور بھائی بہن، تیسرا چچا پھوپھی ماموں خالہ"],
    ["Qur'an 4:11-12, 4:176","سورہ النساء آیات 11، 12 اور 176: اولاد، والدین، میاں بیوی اور بھائی بہن کے مقررہ حصے، جنہی پر فقہ جعفریہ کی تقسیم کھڑی ہے"],
    ["Mulla, Shia Law","قریبی طبقہ موجود ہو تو دور والا پورا طبقہ وارث نہیں بنتا، اسی لیے اولاد کے ہوتے بھائی بہن اور دادا دادی کو حصہ نہیں ملتا اور اکیلی بیٹی بقایا سمیت سارا لے سکتی ہے"],
    ["","بیوہ کو اولاد کے ساتھ آٹھواں اور اولاد نہ ہو تو چوتھائی، خاوند کو اولاد کے ساتھ چوتھائی اور اولاد نہ ہو تو نصف، اور ردّ میں میاں بیوی شامل نہیں ہوتے"],
    ["","جعفریہ میں عول نہیں ہوتا: حصے بڑھ جائیں تو میاں بیوی اور والدین اپنا پورا لیتے ہیں اور کمی بیٹیوں یا بہنوں پر پڑتی ہے"],
    ["","بقایا بچے تو ردّ سے ذوی الفروض کو ان کی نسبت سے واپس ملتا ہے، میاں بیوی کے سوا"],
    ["MFLO 1961, Sec. 4","مسلم عائلی قوانین 1961 دفعہ 4: مرحوم سے پہلے فوت شدہ بیٹے یا بیٹی کی اولاد شاخ وار وہی حصہ پاتی ہے جو ان کے والد یا والدہ کو زندہ ہونے پر ملتا، شاخ کے اندر مرد اولاد کو عورت اولاد سے دگنا"],
    ["Shariat Act 1962","مسلم پرسنل لا (شریعت) اپلیکیشن ایکٹ 1962 کے تحت مسلمان کا ترکہ اس کے اپنے مسلک کے قانون سے بٹتا ہے، اس کیس میں فقہ جعفریہ سے، اور زرعی زمین میں بھی عورت وارث کا پورا حق ہے"],
    ["","دادا دادی اور بھائی بہن ایک ساتھ ہوں تو تفصیل نازک ہو جاتی ہے، دادا سگے بھائی اور دادی سگی بہن کی جگہ آتے ہیں۔ ایسا کیس ہو تو حتمی تصدیق مستند عالمِ دین یا وکیل سے ضرور کروائیں"],
    ["","تیسرا طبقہ، چچا پھوپھی ماموں خالہ، اس فارم میں درج نہیں ہوتا۔ بقایا کا کوئی وارث نہ ہو تو فیصلہ حاکمِ شرع اور قانون کے مطابق ہوگا"]
  ]},
  christian:{tag:"عیسائی قانون", items:[
    ["Succession Act 1925","تقسیم Succession Act 1925 کے حصہ پنجم، بلا وصیت وراثت، کے تحت ہوگی، جو پاکستان میں عیسائی متوفی پر لاگو ہوتا ہے۔ وصیت موجود ہو تو تقسیم وصیت کے مطابق ہوگی"],
    ["Sec. 33","دفعہ 33: اولاد ہو تو بیوہ کو ایک تہائی اور اولاد کو دو تہائی، اولاد نہ ہو اور رشتے دار ہوں تو بیوہ کو نصف، اور کوئی رشتے دار نہ ہو تو سارا بیوہ کو"],
    ["Sec. 35","دفعہ 35: خاوند کو بیوی کے ترکہ میں وہی حق ہے جو بیوہ کو خاوند کے ترکہ میں"],
    ["Sec. 37","دفعہ 37: اولاد کا حصہ زندہ بیٹوں اور بیٹیوں میں برابر برابر بٹتا ہے، بیٹا اور بیٹی میں کوئی فرق نہیں"],
    ["Sec. 38","دفعہ 38: کوئی بیٹا بیٹی زندہ نہ ہو تو پوتے پوتیاں برابر برابر لیتے ہیں"],
    ["Sec. 40","دفعہ 40: فوت شدہ بیٹے یا بیٹی کی اولاد اس کی جگہ کھڑی ہوتی ہے، ہر زندہ اولاد اور ہر فوت شدہ شاخ کو ایک حصہ، اور شاخ کے اندر اولاد برابر برابر"],
    ["Secs. 42-48","دفعات 42 تا 48: اولاد نہ ہو تو رشتے دار ایکٹ کی ترتیب سے لیتے ہیں، پہلے والد، پھر والدہ بھائی بہن کے برابر، پھر بھائی بہن، اور آخر میں قریب تر رشتے دار برابر برابر۔ سگے اور سوتیلے بھائی بہن برابر ہیں"],
    ["Sec. 33A","دفعہ 33A کی مقررہ رقم پاکستانی عیسائی پر لاگو نہیں ہوتی، اس لیے اس حساب میں شامل نہیں کی گئی"],
    ["Sec. 34","دفعہ 34: نہ میاں بیوی ہوں نہ کوئی رشتے دار، تو ترکہ سرکار کو جاتا ہے۔ اس کی تصدیق تحصیل دار اور مستند وکیل سے ضروری ہے"],
    ["","پرنٹ شیٹ پر ہر حصے کے ساتھ اسی ایکٹ کی دفعہ لکھی آئے گی، حتمی تصدیق محکمہ مال کے ریکارڈ سے کریں"]
  ]},
  hindu:{tag:"ہندو قانون", items:[
    ["","اس ٹیب میں صرف ہدایات اور قانون ہے، حساب نہیں۔ پاکستان میں ہندو وراثت کی کوئی ایک طے شدہ جدول نہیں جسے ہر کیس پر لگا دیا جائے"],
    ["Succession Act 1925, Sec. 29","دفعہ 29 بلا وصیت وراثت والا حصہ ہندوؤں پر لاگو نہیں کرتی، اس لیے وراثت عام طور پر ہندو پرسنل لا اور خاندانی رواج سے طے ہوتی ہے"],
    ["Mitakshara / Dayabhaga","خاندان کا مکتب، آبائی جائیداد کی نوعیت اور خاندانی رواج، ان میں سے ایک بھی بدل جائے تو وارث اور حصے دونوں بدل سکتے ہیں"],
    ["","وصیت کے معاملے میں Succession Act 1925 کی کچھ دفعات لاگو ہوتی ہیں، اور مسلمانوں والی ایک تہائی کی حد ہندوؤں پر نہیں لگتی"],
    ["Hindu Marriage Act 2017","شادی کے ثبوت کے لیے وفاقی Hindu Marriage Act 2017 اور سندھ کا 2016 کا ہندو شادی ایکٹ اہم ہیں"],
    ["","سندھ میں برابر وراثت کا مسودہ زیرِ بحث ہے، مگر مسودہ قانون نہیں ہوتا اور اسے پنجاب کا موجودہ قانون نہ سمجھیں"],
    ["","حساب اگلی اپڈیٹ کا فیصلہ ہے: پنجاب کا رواج، Mitakshara کے اصول، سندھ کی صورت، یا مستند وکیل کا فیصلہ۔ بنیاد طے ہونے کے بعد ہی حساب شامل ہوگا"]
  ]}
};
/* Rao caught his own number looking wrong in the معلومات slide on
   20 Dec 2026, and he was right to: the digits were written
   correctly, but a phone number standing bare inside an Urdu
   sentence gets its two groups turned around by the right-to-left
   ordering, so 0300 6376316 showed as 6376316 0300. Numbers that
   carry their own order — the phone, and the subscription date in
   a logged-in customer's slide — now stand in a left-to-right box
   of their own, the way the banner and the print sheet always had
   them, so they read as Rao gave them: 03006376316. */
function tickerTextHtml(text){
  return esc(text).replace(/(\b0\d{3} \d{7}\b|\b\d{2}\/\d{2}\/\d{4}\b)/g,
    '<span class="lt-num" dir="ltr">$1</span>');
}
function tickerGroupHtml(items){
  return '<div class="lt-group">'+items.map(function(it){
    return '<span class="lt-item">'
      +(it[0]?'<span class="lt-cite" dir="ltr" lang="en">'+esc(it[0])+'</span>':"")
      +'<span>'+tickerTextHtml(it[1])+'</span><span class="lt-dot" aria-hidden="true"></span></span>';
  }).join("")+'</div>';
}
/* one slide builder behind both slides. It only rebuilds when the
   key changes — a new maslak, a login, a logout — because a slide
   that jumps back to its start on every keystroke in the case form
   is worse than no slide at all. The speed comes from the measured
   width of one copy of the text, so a long law and a short greeting
   both travel at the same comfortable reading pace. */
function renderTicker(el, key, tag, items){
  if(!el) return;
  if(el.dataset.tickerKey===key) return;
  el.dataset.tickerKey=key;
  var group=tickerGroupHtml(items);
  el.innerHTML='<span class="lt-tag">'+esc(tag)+'</span>'
    +'<div class="lt-window"><div class="lt-track">'+group
    +group.replace('class="lt-group"','class="lt-group" aria-hidden="true"')
    +'</div></div>';
  el.hidden=false;
  var track=el.querySelector(".lt-track"), first=el.querySelector(".lt-group");
  function pace(){
    var w=first?first.scrollWidth:0;
    if(w>0) track.style.animationDuration=Math.max(28,Math.min(260,w/63))+"s";
  }
  if(window.requestAnimationFrame) requestAnimationFrame(pace); else pace();
}
/* No voice and no button, Rao's decisions on 20 Dec 2026. First the
   voice option came out after he weighed a man's Pakistani voice
   reading the slide at the slide's own speed, and later the same
   day he had the play / pause button taken off too: "یہ بس سلائیڈ
   مستقل چلتی رہیں." So neither slide speaks, neither carries a
   control, and nothing here or in the styling can stop one; both
   just run. */
function renderLawTicker(m){
  var el=document.getElementById("lawTicker"); if(!el) return;
  if(!m || !LAW_TICKER[m]){ el.hidden=true; el.dataset.tickerKey=""; return; }
  renderTicker(el, "law:"+m, LAW_TICKER[m].tag, LAW_TICKER[m].items);
}
/* the slide beside Login. Logged out it sells nothing it cannot
   keep: the three free shajras, the 1000 rupees, the account, the
   devices and how the work goes step by step. Logged in it becomes
   his own slide, greeting him by name and running his own days,
   cases and devices with the same guidance, because a customer
   who is told where he stands does not have to ring Rao to ask. */
function infoTickerItems(){
  var guide=["","رہنمائی: نمبر 1 پر پرانا شجرہ تلاش کریں، نمبر 2 پر متوفی کا مسلک چن کر کیس اور وارثان درج کریں، نمبر 3 پر شجرہ نسب دیکھیں، نمبر 4 پر حصوں کی تقسیم اور نمبر 6 پر پرنٹ شیٹ نکالیں"];
  var maslak=["","متوفی کا مسلک لازمی ہے، حنفی، اہلِ تشیع جعفریہ، عیسائی یا ہندو، اور حصے اسی مسلک کے قانون سے نکلیں گے۔ ہندو ٹیب میں صرف ہدایات اور قانون ہے، حساب اگلی اپڈیٹ میں بنیاد طے ہونے کے بعد آئے گا۔ مسلک چنتے ہی اس کا قانون اوپر سلائیڈ میں چلنے لگتا ہے"];
  var search=["","پرانا شجرہ نام، شناختی کارڈ یا انتقال نمبر سے دوبارہ نکل آتا ہے، نیا فارم بھرنے کی ضرورت نہیں، اور بند کر دیں دباتے ہی خالی اسکرین سامنے آ جاتی ہے"];
  var help=["","مدد چاہیے تو راؤ عتیق احمد خان سے واٹس ایپ پر رابطہ کریں، 0300 6376316"];
  var me=(typeof SN_ME!=="undefined")?SN_ME:null;
  if(!me) return [
    ["","خوش آمدید! شجرہ نسب، سہام اور شرعی تقسیمِ وراثت کے سافٹ ویئر میں آپ کا خیرمقدم ہے"],
    ["","پہلے 3 شجرے بالکل مفت ہیں، اس کے بعد 1000 روپے فی مہینہ"],
    ["","شجرہ نکالنے سے پہلے Login پر اپنا ذاتی اکاؤنٹ بنائیں، تاکہ آپ کے کیس آپ کے نام سرور پر محفوظ رہیں اور کبھی حذف نہ ہوں"],
    ["","اسکرین پر حساب اور شجرہ دیکھنا مفت ہے، گنتی صرف پرنٹ یا PDF نکلنے پر ہوتی ہے"],
    guide, maslak, search,
    ["","تینوں مفت شجرے پورے ہوتے ہی پرنٹ اور PDF بند ہو جائے گا، 1000 روپے کی سبسکرپشن سے پورا ایک مہینہ کھل جائے گا اور آپ کے پرانے کیس کہیں نہیں جائیں گے"],
    ["","ادائیگی جاز کیش، میزان بینک یا سادہ پے سے کریں اور ثبوت واٹس ایپ پر بھیجیں، آپ کا اپنا Redeem Code اسی واٹس ایپ پر آ جائے گا"],
    ["","ایک اکاؤنٹ پر دو ڈیوائسیں درج ہوتی ہیں، ایک موبائل اور ایک کمپیوٹر، اس لیے اپنا اکاؤنٹ کسی اور کو نہ دیں"],
    ["","Tutorial سے بھری ہوئی مثال دیکھ لیں، پھر RESET دبا کر اپنی انٹری شروع کریں"],
    help
  ];
  var name=(me.name||"").trim()||me.email;
  var items=[["","السلام علیکم "+name+"، خوش آمدید! آپ لاگ اِن ہیں اور آپ کا کام آپ کے نام سرور پر محفوظ ہے"]];
  if(me.isAdmin){
    items.push(["","آپ ایڈمن ہیں، سارا سافٹ ویئر کھلا ہے اور مفت گنتی آپ پر نہیں لگتی"]);
  } else if(me.subscriptionActive){
    items.push(["","آپ کی سبسکرپشن فعال ہے، "+SN_daysLeft(me.subscriptionUntil)+" دن باقی ہیں اور "
      +dmyOf(me.subscriptionUntil)+" تک جتنے شجرے چاہیں، پرنٹ اور PDF کی کوئی حد نہیں"]);
    items.push(["","کوڈ وقت سے پہلے ڈال دیں تو دن ضائع نہیں ہوں گے، نیا مہینہ موجودہ مدت کے آخر سے جڑ جائے گا"]);
  } else if(me.freeLeft>0){
    items.push(["","آپ کے "+me.freeLeft+" مفت شجرے باقی ہیں، "+me.freeUsed+" استعمال ہو چکے ہیں۔ تینوں پورے ہوتے ہی پرنٹ اور PDF بند ہو جائے گا، اس لیے آخری شجرہ سوچ سمجھ کر نکالیں"]);
    items.push(["","اس کے بعد 1000 روپے فی مہینہ ہے۔ جاز کیش، میزان بینک یا سادہ پے سے ادائیگی کر کے ثبوت واٹس ایپ پر بھیجیں، آپ کا اپنا Redeem Code اسی واٹس ایپ پر آ جائے گا"]);
  } else {
    items.push(["","آپ کے تینوں مفت شجرے پورے ہو گئے ہیں، اس لیے پرنٹ اور PDF بند ہے۔ آپ کے کیس سرور پر محفوظ ہیں، کچھ حذف نہیں ہوا، اور اسکرین پر حساب اب بھی دیکھ سکتے ہیں"]);
    items.push(["","1000 روپے کی سبسکرپشن سے پورا ایک مہینہ کھل جائے گا۔ ادائیگی کا ثبوت واٹس ایپ پر بھیجیں، Redeem Code درج کرتے ہی پیکیج فعال ہو جائے گا"]);
  }
  items.push(["","سرور پر آپ کے "+(me.savedCases||0)+" کیس محفوظ ہیں، اب تک "+(me.shajrasMade||0)
    +" شجرے بنے اور "+(me.exportsTotal||0)+" پرنٹ یا ایکسپورٹ نکلے"
    +(me.lastShajraAt?"، آخری شجرہ "+dmyOf(me.lastShajraAt)+" کو نکلا":"")]);
  if(!me.isAdmin){
    var kinds={mobile:"موبائل",computer:"کمپیوٹر"};
    items.push(["","آپ کی ڈیوائسیں: "+["mobile","computer"].map(function(k){
      var d=(me.devices||[]).find(function(x){return x.kind===k});
      return kinds[k]+(d?" درج ہے":" کی جگہ خالی ہے");
    }).join("، ")+"۔ ڈیوائس بدلنی ہو تو راؤ صاحب سے واٹس ایپ پر کہیں"]);
  }
  items.push(guide, maslak, search);
  items.push(["","کیس محفوظ کرنا نہ بھولیں، کیس سرور پر محفوظ کریں دباتے ہی وہ آپ کے اکاؤنٹ میں چلا جاتا ہے اور کیس کھولیں سے کبھی بھی واپس آ جاتا ہے"]);
  items.push(help);
  return items;
}
function renderInfoTicker(){
  var el=document.getElementById("infoTicker"); if(!el) return;
  var me=(typeof SN_ME!=="undefined")?SN_ME:null;
  var who=!me ? "out"
    : me.email+":"+(me.isAdmin?"admin":me.subscriptionActive?"paid"+me.subscriptionUntil:"free"+me.freeUsed);
  var key="info:"+who+(!me?"":":"+(me.savedCases||0)+":"+(me.exportsTotal||0));
  renderTicker(el, key, me?"خوش آمدید":"معلومات", infoTickerItems());
}

/* The fourth tab, Rao 21 Dec 2026: ہندو stands with حنفی, اہلِ تشیع
   جعفریہ and عیسائی, but pressing it brings out only the guidance and
   the law, nothing else. That is why "hindu" is deliberately NOT a
   MASLAKS entry and never lands in state.fields.maslak: calculateByMaslak()
   falls back to the Hanafi engine for anything it does not know, and a
   Hanafi table wearing a Hindu label is exactly the harm Rao wants kept
   out of somebody's intiqal. Hindu is a way of looking at the screen
   instead. The case underneath keeps its maslak and every entry, the
   style hides the form, the heirs, the summary and the scanner and
   leaves each of the tree, shares, quick and print panes with only its
   own short Hindu note, and choosing another maslak — or opening,
   resetting or starting any case, which all come through syncForm() —
   brings the real case back untouched. Whether the eventual Hindu
   calculation follows Punjab custom, Mitakshara, Sindh or a lawyer's
   ruling is Rao's next-update decision, and the panel says so. */
var hinduMode=false;
function setHinduMode(on){
  hinduMode=!!on;
  document.body.classList.toggle("hindu-mode",hinduMode);
  var panel=document.getElementById("hinduPanel");
  if(panel) panel.hidden=!hinduMode;
}
function openHinduGuidance(){
  if(hinduMode) return;
  setHinduMode(true);
  syncMaslak();
  toast("ہندو ہدایات کھل گئی ہیں، اس ٹیب میں صرف قانون آئے گا، حساب نہیں");
}
function syncMaslak(){
  var m=maslakOf();
  document.querySelectorAll("[data-maslak]").forEach(function(b){
    b.setAttribute("aria-pressed",
      (hinduMode ? b.dataset.maslak==="hindu" : b.dataset.maslak===m) ? "true" : "false");
  });
  var n=document.getElementById("maslakNote");
  if(n) n.innerHTML=hinduMode
    ? "<b>ہندو</b> — اس ٹیب میں صرف ہدایات اور قانون ہے؛ حساب، شجرہ، سہام اور پرنٹ یہاں سے نہیں نکلیں گے۔"
    : m
    ? "<b>"+esc(MASLAKS[m].label)+"</b> — "+esc(MASLAKS[m].note)
    : "<b>مسلک ابھی منتخب نہیں۔</b> اوپر سے ایک آپشن ضرور چنیں؛ جب تک مسلک نہیں چنا جائے گا، حصے، سہام، پرنٹ شیٹ اور پی ڈی ایف نہیں نکلیں گے، کیونکہ ہر مسلک کا قانون الگ ہے۔";
  var box=document.getElementById("maslakBox");
  if(box) box.classList.toggle("maslak-missing",!m && !hinduMode);
  /* Rao, 21 Dec 2026, later the same morning: "اسکرین کھولنے سے پہلے
     متوفی کے مسلک کا ٹیب Select کرنا لازمی والی اپڈیٹ Remove کر
     دیں۔" The gate that stood in front of the screen is gone whole —
     its dialog, its style and the block here that made the page
     behind it inert — so the software opens straight onto the case
     again, blank, saved or Tutorial alike. Only that update went:
     the maslak box at the start of the case stays exactly as it was
     before, still لازمی for the shares, the print sheet and the PDF,
     and needMaslak() still takes somebody who reaches for them too
     soon back to it. */
  renderLawTicker(hinduMode ? "hindu" : m);
  fitMaslakNote();
}
/* Rao, 20 Dec 2026: "مسلک ابھی منتخب نہیں ہے، اوپر سے ایک آپشن ضرور
   چنیں، اس کے فونٹ چھوٹے کر دیں تھوڑے سے، تاکہ ایک ہی لائن میں سارا
   آ جائے۔" The note's writing is smaller in the style already; this
   measures the sentence that is actually there — the unselected
   warning, or حنفی / جعفریہ / عیسائی once one is chosen — and eases
   it down only as far as that sentence needs to stand on one line.
   Below a size nobody should be asked to read, which is where a
   phone lands, it stops and lets the sentence wrap at its own
   smaller size instead of shrinking it into decoration. */
function fitMaslakNote(){
  var el=document.getElementById("maslakNote"); if(!el) return;
  el.style.fontSize=""; el.style.whiteSpace="";
  var room=el.clientWidth; if(!room) return;
  var w=el.scrollWidth; if(w<=room) return;
  var size=parseFloat(getComputedStyle(el).fontSize)||12.5;
  var fitted=Math.floor(size*room/w*10)/10;
  if(fitted>=8.5) el.style.fontSize=fitted+"px";
  else el.style.whiteSpace="normal";
}
function maslakPromptHtml(paper){
  return '<div class="'+(paper?"maslak-paper-prompt":"note-box maslak-prompt")+'">'
    +'<b>متوفی کا مسلک منتخب کرنا لازمی ہے۔</b> دوسرے نمبر، کیس اور وارثان، کے شروع میں '
    +'حنفی، اہلِ تشیع جعفریہ یا عیسائی (Succession Act 1925) میں سے ایک چنیں؛ '
    +'حصے اور قانونی حوالہ اسی انتخاب کے مطابق آئیں گے۔ چوتھا ٹیب ہندو کا ہے، اس میں صرف ہدایات اور قانون ہے، اس سے حصے نہیں نکلیں گے۔</div>';
}
function needMaslak(){
  if(hinduMode){
    showTab("case");
    toast("ہندو ٹیب میں صرف ہدایات ہیں، حساب کے لیے اوپر سے حنفی، اہلِ تشیع جعفریہ یا عیسائی چنیں");
    return true;
  }
  if(maslakOf()) return false;
  showTab("case");
  var box=document.getElementById("maslakBox");
  if(box) box.scrollIntoView({block:"center"});
  toast("پہلے متوفی کا مسلک چنیں، یہ لازمی ہے");
  return true;
}
function renderAll(){
  var c=computeCase(state);
  window._calc=c;
  /* header */
  var nm=field("name");
  var sub=[nm?(state.gender==="female"?"مرحومہ ":"مرحوم ")+nm+deceasedRefText():"",field("mauza"),field("tehsil")?"تحصیل "+field("tehsil"):"",field("district")?"ضلع "+field("district"):""]
    .filter(Boolean).join("، ");
  document.getElementById("caseSub").textContent = sub || "شجرہ نسب، سہام اور انتقالِ وراثت کی تقسیم، سب ایک ہی جگہ";

  syncMarlaStdCustom(); syncMaslak();
  var at=document.getElementById("areaTotal"), tat=totalAreaText();
  at.hidden=!tat;
  at.innerHTML=tat?("<b>"+esc(totalAreaLabel())+":</b> "+totalAreaHtml()+totalSqFtHtml()+standardHtml()):"";
  renderPeople(c); renderBranches(c); fitPeopleLines(); fitAreaTotal(); fitDeceasedNames(); renderSummary(c);
  document.getElementById("treeBox").innerHTML = c.display.length
    ? treeSvg(c,false)
    : '<div class="empty">ابھی کوئی رشتے دار شامل نہیں۔ دوسرے نمبر، کیس اور وارثان، میں وارثان شامل کریں، شجرہ یہاں خود بن جائے گا۔</div>';
  /* the حاضر وارث box offers the heirs already entered, with their
     relation, and still takes any name typed by hand */
  var dl=document.getElementById("presentHeirList");
  if(dl){
    var opts=heirsOf(c).filter(function(d){ return lifeOf(d)==="alive" })
      .map(function(d){ return d.name+" ("+d.label+")" });
    dl.innerHTML=opts.map(function(o){ return '<option value="'+esc(o)+'"></option>' }).join("");
  }
  renderShares(c);
  /* Rao, 21 Dec 2026, again on the phone: "موبائل پر سافٹ ویئر اب بھی
     کھلنے میں لوڈنگ لے رہا ہے، کمپیوٹر پر آسان کھل گیا۔ موبائل لوڈنگ
     مزید ہلکی/تیز کریں، باقی سیٹنگ نہ چھیڑیں۔" The heaviest work on
     opening was work nobody could see: the whole print sheet, the
     درخواست and the بیانِ حلفی were all being built for a blank case
     behind the loading screen, and so was the quick calculator. The
     case screen now comes first and those hidden papers build in the
     first idle moment after it, from whatever the case holds by then.
     Nothing about them changes — opening the print or quick tab before
     that moment simply builds them on the spot, which is also what
     every later render does exactly as before. */
  if(SN_papersDeferred) SN_scheduleBootPapers();
  else { renderSheet(c); renderDocuments(c); scheduleSheetFit(); }
  fitAyatLine();
}
var SN_papersDeferred=true, SN_quickDeferred=true, SN_bootPapersScheduled=false;
function SN_whenIdle(fn,fallbackMs){
  if(window.requestIdleCallback) requestIdleCallback(fn,{timeout:1500});
  else setTimeout(fn,fallbackMs);
}
function SN_scheduleBootPapers(){
  if(SN_bootPapersScheduled) return;
  SN_bootPapersScheduled=true;
  SN_whenIdle(function(){ SN_flushPapers(); SN_flushQuick(); },400);
}
function SN_flushPapers(){
  if(!SN_papersDeferred) return;
  SN_papersDeferred=false;
  var c=window._calc || computeCase(state);
  renderSheet(c); renderDocuments(c); scheduleSheetFit();
}
function SN_flushQuick(){
  if(!SN_quickDeferred) return;
  SN_quickDeferred=false;
  renderQuick();
}

function renderPeople(c){
  var el=document.getElementById("peopleList");
  if(!state.people.length){
    el.innerHTML='<div class="empty">ابھی کوئی شامل نہیں۔ اوپر نام اور رشتہ چن کر شامل کریں، یا اوپر ایک طرف لگے Tutorial سے بھری ہوئی مثال دیکھ لیں۔</div>';
    return;
  }
  el.innerHTML='<div class="people">'+state.people.map(function(p){
    /* a predeceased son or daughter with a branch is one entry in
       the shajra and the table now, and this list reads that same
       entry, so his line here carries his branch share rather than
       a bare section 4 note beside a second showing of him */
    var d=c.display.find(function(x){return x.id===p.id || x.personId===p.id});
    var r=c.results.get(d.id), branch=d.kind==="branchChild";
    return '<div class="person"><div class="person-line">'
      +'<span class="nm">'+esc(p.name)+'</span> '+lifeBadge(d)
      +(statusBadge(d,r) ? " "+statusBadge(d,r) : "")
      /* her own card, the husband or father, then his separate card,
         so a daughter's card is never the thing that gives way */
      +identityChips(d)
      +' <span class="meta">'+esc(RELS[p.relation].label)
      /* Rao, 20 Dec 2026: the حصہ and سہام stand in a span of
         their own, set smaller than the name and the card, because
         once the شناختی کارڈ نمبر joins the line the whole strip
         grows long and heavy. The name, the card and the رشتہ keep
         their measure; only the figures step back. */
      +(!fzero(r.share) ? ' <span class="share-meta">· '+(branch?"شاخ کا حصہ":"حصہ")+' <span class="share-big">'+fstr(r.share)+'</span> · '+pct(r.share)
                          +' · سہام '+(r.share.n*c.totalSihaam/r.share.d)+"/"+c.totalSihaam
                          +(branch?' · یہی حصہ نیچے ان کی اولاد کو، دفعہ 4':"")+'</span>'
                        : r.section4 ? ' <span class="share-meta">· حصہ ان کی اولاد کو، دفعہ 4</span>'
                        : ' · '+esc(r.reason))
      +'</span></div>'
      +'<div class="icon-btns">'
      +'<button class="icon-btn edit" data-edit="'+p.id+'" title="ترمیم" aria-label="ترمیم '+esc(p.name)+'">'+PENCIL+'</button>'
      +'<button class="icon-btn" data-del="'+p.id+'" title="حذف" aria-label="حذف '+esc(p.name)+'">'+TRASH+'</button>'
      +'</div>'
      +(r.section4 ? lawNoteHtml(p.relation,"نیچے والی شاخ میں شامل اولاد کا حصہ اسی اصول سے نکلتا ہے۔") : "")
      +'</div>';
  }).join("")+'</div>';
}

function renderBranches(c){
  var el=document.getElementById("branchList");
  if(!state.branches.length){ el.innerHTML=""; return; }
  /* Rao, 20 Dec 2026: the widow showed on Naseer Ahmed's line but his
     son Osama never appeared below it, because the children's names
     came last on one crowded line and the phone cut them off. Each
     child now stands in a row of their own underneath the branch,
     name first, then پوتا، پوتی، نواسا یا نواسی, their own card and
     their own share, so whoever gets typed in stays in sight. */
  el.innerHTML='<div class="people">'+state.branches.map(function(b){
    var r=c.results.get("branch:"+b.id);
    var d=c.display.find(function(x){return x.id==="branch:"+b.id});
    var widow=c.display.find(function(x){return x.id==="branch:"+b.id+":widow"});
    var kids=c.display.filter(function(x){
      return x.kind==="branchKid" && x.branchId==="branch:"+b.id;
    });
    var html='<div class="person"><div class="person-line">'
      +'<span class="nm">'+esc(b.name)+'</span> <span class="badge dead">پہلے فوت شدہ '+(b.gender==="son"?"بیٹا":"بیٹی")+'</span>'
      +identityChips(d)
      +(widow ? ' <span class="person-husband">بیوہ: <b>'+esc(widow.name)+'</b></span>'
                +(widow.cnic ? ' <span class="person-cnic">بیوہ کا شناختی کارڈ: '+cnicHtml(widow.cnic)+'</span>' : "") : "")
      +' <span class="meta">اولاد نیچے'
      +(r&&!fzero(r.share)?' · شاخ کا حصہ <span class="share-big">'+fstr(r.share)+'</span>':"")
      +'</span></div>'
      +'<div class="icon-btns"><button class="icon-btn" data-delbranch="'+b.id+'" title="حذف" aria-label="شاخ حذف کریں">'+TRASH+'</button></div>'
      +lawNoteHtml(b.gender)
      +'</div>';
    kids.forEach(function(k){
      var kr=c.results.get(k.id);
      html+='<div class="person branch-kid-row"><div class="person-line">'
        +'<span class="nm">'+esc(k.name)+'</span> '
        +'<span class="badge heir">'+branchChildRelation(b.gender,k.male)+'</span>'
        +identityChips(k)
        +' <span class="meta">'
        +(kr&&!fzero(kr.share)
            ? 'حصہ <span class="share-big">'+fstr(kr.share)+'</span> · '+pct(kr.share)
              +' · سہام '+(kr.share.n*c.totalSihaam/kr.share.d)+"/"+c.totalSihaam
            : esc(kr?kr.reason:""))
        +'</span></div></div>';
    });
    return html;
  }).join("")+'</div>';
}

/* A long name, a blocked heir's reason or an identity card number can
   make one heir's line wider than a phone. Rao wants the line whole, so
   that one line eases down until it fits, and the rest keep their size.
   Nothing wraps underneath and nothing is cut off. */
function fitPeopleLines(){
  document.querySelectorAll(".person-line").forEach(function(el){
    el.style.fontSize="";
    var room=el.clientWidth;
    if(!room) return;
    var size=parseFloat(getComputedStyle(el).fontSize)||16.5;
    for(var i=0;i<4 && el.scrollWidth>room;i++){
      size=Math.max(6.5, size*room/el.scrollWidth);
      el.style.fontSize=size+"px";
      if(size<=6.5) break;
    }
  });
}
/* The deceased's area box, the same idea: the area, the کل مربع فٹ
   chip and the dim bracketed standard share one line, and the line
   eases down until the last مربع فٹ is on it too. The standard is
   sized in em, so it eases with the rest and stays the smaller part. */
/* Rao, 20 Dec 2026: "نام جو ہے وہ پورا نہیں آ رہا اس کے اندر." The
   boxes came back up to about seventy percent and two to a row on a
   phone, which holds an ordinary name whole, but a long one —
   چودھری رشید احمد خان, or a name carrying its title and its ذات —
   still has to stay in sight from end to end, never clipped at the
   edge of its box while somebody checks it against a card. Each of
   the four boxes measures its own writing in the font it is
   actually set in and eases down only as far as that name needs;
   clear the name, or type a shorter one, and the box returns to the
   form's own size at once. */
var _fitCanvas=null;
function fitDeceasedNames(){
  /* Rao, 20 Dec 2026, later the same day: موضع / چک، تحصیل، ضلع and
     حاضر وارث کا نام came down to the same seventy-percent measure
     as the names above them, so they take the same care — a long
     موضع or a حاضر وارث carrying his رشتہ in brackets eases down a
     size instead of losing its end. The headings over these boxes
     are longer than مرحوم کا نام ever was (حاضر وارث کا نام، شجرہ
     بنوانے والا above all), so a heading that does not fit its own
     box eases down the same way, which keeps every heading on one
     line, centred, and every box in a row level with its neighbours. */
  /* Rao, 20 Dec 2026, after looking again: "Tab alignment نہیں ہوئے،
     tab ابھی بھی اوپر نیچے ہیں۔" Every heading over every box now
     takes this care, not only the deceased's names and the place:
     وارثان, the branch, اولاد شامل کریں, the area and گواہان too.
     Each heading stands on one line in a line of fixed height, and
     one that is wider than its own box eases down just far enough to
     fit it whole, so no heading can grow a second line and push its
     box, and the tabs under it, below the boxes beside it. */
  document.querySelectorAll(".fields>.f>span:first-child,"
    +".fields>.f>.f-label,.deceased-fields>.f>span:first-child,"
    +".deceased-fields>.f>.f-label").forEach(function(el){
    el.style.fontSize="";
    if(!el.clientWidth || el.scrollWidth<=el.clientWidth) return;
    var size=parseFloat(getComputedStyle(el).fontSize)||14;
    el.style.fontSize=Math.max(8,Math.floor(size*el.clientWidth/el.scrollWidth*10)/10)+"px";
  });
  ["c_name","c_father","c_mother","c_caste","c_mauza",
   "c_tehsil","c_district","c_presentHeir"].forEach(function(id){
    var el=document.getElementById(id); if(!el) return;
    el.style.fontSize="";
    var v=el.value; if(!v || !el.clientWidth) return;
    var cs=getComputedStyle(el);
    var room=el.clientWidth-(parseFloat(cs.paddingLeft)||0)-(parseFloat(cs.paddingRight)||0)-2;
    if(room<=0) return;
    _fitCanvas=_fitCanvas||document.createElement("canvas");
    var ctx=_fitCanvas.getContext("2d"); if(!ctx) return;
    var size=parseFloat(cs.fontSize)||16;
    ctx.font=cs.fontStyle+" "+cs.fontWeight+" "+size+"px "+cs.fontFamily;
    var w=ctx.measureText(v).width;
    if(w>room) el.style.fontSize=Math.max(9,Math.floor(size*room/w*10)/10)+"px";
  });
}
function fitAreaTotal(){
  var el=document.getElementById("areaTotal");
  if(!el || el.hidden) return;
  el.style.fontSize="";
  var room=el.clientWidth;
  if(!room) return;
  var size=parseFloat(getComputedStyle(el).fontSize)||14.5;
  for(var i=0;i<4 && el.scrollWidth>room;i++){
    size=Math.max(5.5, size*room/el.scrollWidth);
    el.style.fontSize=size+"px";
    if(size<=5.5) break;
  }
}
function summaryHtml(c, compact){
  var heirs=heirsOf(c);
  var blocked=c.display.filter(function(d){
    var r=c.results.get(d.id); return d.kind!=="branchChild"&&fzero(r.share)&&r.status!=="dead" }).length;
  if(!c.display.length)
    return '<h3>خلاصہ</h3><p class="hint">وارثان شامل کرتے ہی سہام اور حصے یہاں نظر آنے لگیں گے۔</p>';
  if(!c.maslak) return '<h3>خلاصہ</h3>'+maslakPromptHtml(false);
  var h='<h3>خلاصہ</h3><div class="stat-grid">'
    +'<div class="stat"><div class="v">'+c.totalSihaam+'</div><div class="k">کل سہام (تصحیح)</div></div>'
    +'<div class="stat"><div class="v">'+heirs.length+'</div><div class="k">حصہ پانے والے وارث</div></div>'
    +'<div class="stat"><div class="v">'+blocked+'</div><div class="k">محجوب یا بے حصہ</div></div>'
    +'<div class="stat"><div class="v" style="font-size:22px;line-height:1.9;font-family:var(--urdu)">'
    +(c.awl?"عول ہوا":c.radd?"ردّ ہوا":"عول ردّ نہیں")+'</div><div class="k">مسئلے کی نوعیت</div></div></div>';
  heirs.slice().sort(function(a,b){return fnum(c.results.get(b.id).share)-fnum(c.results.get(a.id).share)})
    .forEach(function(d){
      var r=c.results.get(d.id);
      h+='<div class="bar-row"><div class="bl"><span>'+esc(d.name)+' <span class="fine">('+esc(d.label.split("،")[0])+')</span></span>'
        +'<b>'+fstr(r.share)+' · '+pct(r.share)+'</b></div>'
        +'<div class="bar"><i style="width:'+Math.max(2,fnum(r.share)*100)+'%"></i></div></div>';
    });
  /* the summary repeats the area, but not the standard: this box is
     too narrow to hold it on the line Rao asked for, and the dim
     bracketed standard already sits with the area in the main box */
  if(totalAreaText())
    h+='<div class="ok-box"><b>'+esc(totalAreaLabel())+':</b> '+totalAreaHtml()+totalSqFtHtml()+'</div>';
  if(!fzero(c.unallocated))
    h+='<div class="note-box">بقایا <span class="frac">'+fstr(c.unallocated)+'</span> کا کوئی وارث موجود نہیں۔ ایسا ترکہ عام طور پر بیت المال یا سرکار کو جاتا ہے، اس کیس میں تحصیل دار اور مفتی سے رائے ضرور لیں۔</div>';
  else if(heirs.length && !compact)
    h+='<div class="ok-box">سارا ترکہ تقسیم ہو گیا ہے، سہام کا مجموعہ '+c.totalSihaam+' بنتا ہے۔</div>';
  return h;
}
function renderSummary(c){ document.getElementById("summaryPanel").innerHTML=summaryHtml(c,false) }

/* A name on one line, always. The span never wraps, and a name long
   enough to crowd the paper table eases down a size or two instead
   of breaking, so بی بی can never fall underneath فاطمہ again.
   Rao, 20 Dec 2026: on paper the heirs' names step up a size
   everywhere they carry the record — the table above all, and the
   tree's boxes in treeSvg() with them — so a name reads cleanly off
   a real printout instead of sitting at the table's own small size.
   The signing grid is the one deliberate exception he settled the
   same day: there the name stands under the line in a smaller size,
   because that part of the paper belongs to the signature or the
   thumb impression above the line, and the name only has to say
   whose mark it is.

   Rao, 20 Dec 2026, later the same day, about this one table in
   the PDF, وارثان اور ان کے سہام under the shajra: "وارثوں کے نام
   کے فونٹ بھی چھوٹے کریں تاکہ شناختی کارڈ نمبر ڈلنے کے بعد ڈبہ
   بڑا نہ ہو، پیج سیٹ اپ ٹھیک رہے۔" The name there stood at 14.5px
   with the labelled card number on the line under it, so entering
   a card grew every heir's box and the one-page fit paid for it
   across the whole sheet. In that table alone the name now stands
   at 12px, easing down by length as before, and the cell's lines
   sit a little closer in the style below, so name and card
   together take about the room the name's box used to need beside
   its وجہ and the page setup does not move when a card arrives.
   The card number itself keeps its size, because a legal number
   is the last thing that should get harder to read.

   Minutes later in the same call Rao settled the other two
   papers, and only the heirs on each. For the درخواست: "نمبر
   شمار، نام وارث، شناختی کارڈ نمبر، رشتہ، حصہ، رقبہ کا جو فونٹ
   ہے نیچے وارثان کا بھی یہی فونٹ رکھیں، ایک ہی فونٹ رکھیں سب
   کا۔" The heading row stands at 12px, so the name here takes no
   size of its own at all in that table — it inherits the table's
   one size, exactly as the card line does through refLine(), and
   the style gives that same 12px to the heading, the serial, the
   relation, the fraction, the سہام, the area and the کل row, on
   Legal and A4 alike. For the بیانِ حلفی he asked for room on
   the stamp paper, "زیادہ سے زیادہ جگہ بچے ورقے پر", and then
   narrowed it himself: "صرف وارثان کا فونٹ چھوٹا رکھیں۔" So that
   list alone stands at 11px, easing down for a long name, while
   the statement, the attendance and the witnesses keep the size
   they had. The tree and the signing grid were not asked to
   change in any of this and keep their measure. */
function heirName(name, paper, signing, list){
  var n=String(name||"").length, fs="";
  if(list==="uniform") fs="";
  else if(list==="affidavit") fs = n>40?"9px" : n>32?"9.5px" : n>24?"10px" : n>18?"10.5px" : "11px";
  else if(list) fs = n>40?"9.5px" : n>32?"10px" : n>24?"10.5px" : n>18?"11px" : "12px";
  else if(signing) fs = n>40?"9px" : n>32?"10px" : n>24?"10.5px" : n>18?"11.5px" : "12px";
  else if(paper) fs = n>40?"10.5px" : n>32?"11.5px" : n>24?"12.5px" : n>18?"13.5px" : "14.5px";
  else fs = n>32?"16px" : n>24?"17px" : "";
  return '<span class="heir-name'+(signing?" sig-name":"")+'"'
    +(fs?' style="font-size:'+fs+'"':"")+'>'+esc(name)+'</span>';
}
/* The husband or father under a woman's name, wherever she is
   identified in full: the shares table on screen and on paper, and the
   signature grid. Her own card comes first, then the husband or father
   and his separate card. Nothing entered means nothing written, so no
   woman ever gains a name or a number on paper that nobody typed. */
/* uniform is the درخواست's table, where Rao wants one size for
   the heading and every heir under it, so the card and the
   husband's or father's line take no size of their own there and
   inherit the table's */
function refLine(d, paper, uniform){
  if(!d) return "";
  var lines=[];
  if(d.cnic) lines.push({h:esc(cnicLabel(d.cnicType))+": "+cnicHtml(d.cnic),
                         n:cnicLabel(d.cnicType).length+d.cnic.length+2});
  if(d.refName) lines.push({h:esc(refText(d)),n:refText(d).length});
  if(d.refCnic) lines.push({h:esc(refLabel(d.refType)+" کا "+cnicLabel(d.refCnicType))+": "+cnicHtml(d.refCnic),
                            n:refLabel(d.refType).length+cnicLabel(d.refCnicType).length+d.refCnic.length+5});
  return lines.map(function(x){
    if(uniform) return '<span class="husband-line">'+x.h+'</span>';
    var fs = paper ? (x.n>38?"8.5px" : x.n>30?"9.5px" : x.n>22?"10.5px" : "11.5px")
                   : (x.n>36?"14.5px" : x.n>26?"15.5px" : "16.5px");
    return '<span class="husband-line" style="font-size:'+fs+'">'+x.h+'</span>';
  }).join("");
}
function sharesTable(c, paper){
  /* Rao, 20 Dec 2026: the predeceased son stands in the table once,
     where his number falls among his brothers, and his share is made
     there once. His widow and then his children follow straight
     underneath him, so the branch reads as one family in its right
     place instead of a dead name among the sons and his children
     stranded at the foot of the table. His row is the branch total
     in gold, and the وجہ says plainly that the children below divide
     that very share, so nobody adds it into the کل a second time. */
  var rows=[];
  c.display.forEach(function(d){
    if(d.kind==="branchKid" || d.kind==="branchWidow") return;
    rows.push(d);
    if(d.kind==="branchChild")
      rows.push.apply(rows,c.display.filter(function(x){
        return x.branchId===d.id && x.kind==="branchWidow";
      }).concat(c.display.filter(function(x){
        return x.branchId===d.id && x.kind==="branchKid";
      })));
  });
  /* a minus sign typed into either box is a slip, not an estate:
     without this the table printed negative sihaam and rupees */
  var khewatSihaam=Math.max(0,parseFloat(field("sihaam"))||0);
  var value=Math.max(0,parseFloat(field("value"))||0);
  var hasArea=totalMarla()>0;
  /* Rao, 20 Dec 2026, with the screenshot in hand: the shajra PDF
     must not carry کل مربع فٹ at all — "یہ بالکل بھی نہیں آنا چاہیے".
     So the paper table drops the whole column, header, every heir
     and the کل row alike, and renderSheet() drops the pill beside
     the holding and the clause inside the statement. The رقبہ
     itself stays exactly as Rao settled it, K · M · SQ FT with
     nothing added into anything else, and the screen keeps its
     کل مربع فٹ box and column for the working arithmetic. */
  var sqFtCol=hasArea&&!paper;
  /* many heirs on paper: the وجہ column gives up a little more size
     first, so the sheet is not pushed onto bigger paper for it */
  var density=!paper ? "" : rows.length>=19 ? " reason-dense"
              : rows.length>=13 ? " reason-compact" : "";
  var h='<table class="responsive'+density+'"><thead><tr><th>وارث</th><th>رشتہ</th><th>حیثیت</th><th class="num">حصہ</th>'
    +'<th class="num">سہام / '+c.totalSihaam+'</th><th class="num">فیصد</th>'
    +(hasArea?'<th class="area-head">رقبہ</th>':"")+(sqFtCol?'<th class="area-head">کل مربع فٹ</th>':"")+(khewatSihaam?'<th class="num">کھیوٹ سہام</th>':"")
    +(value&&!paper?'<th class="num">مالیت (روپے)</th>':"")
    +'<th>وجہ</th></tr></thead><tbody>';
  rows.forEach(function(d){
    var r=c.results.get(d.id), s=r.share;
    var head=d.kind==="branchChild", kid=d.kind==="branchKid"||d.kind==="branchWidow";
    var reason=head
      ? (fzero(s) ? r.reason
         : (r.reason?r.reason+"؛ ":"")
           +"مسلم عائلی قوانین 1961 دفعہ 4 کے تحت یہی شاخ کا حصہ نیچے ان کی اولاد میں تقسیم ہے، کل سہام میں یہ قطار دوبارہ شمار نہیں ہوتی")
      : r.reason;
    h+='<tr'+(head?' class="branch-row"':kid?' class="branch-kid-tr"':"")+'>'
      +'<td class="who">'+(kid?'<span class="kid-elbow" aria-hidden="true"></span>':"")
      +heirName(d.name,paper,false,paper?"shares":"")
      +(head?' <span class="branch-tag">شاخ</span>':"")
      +(paper||head?"":" "+statusBadge(d,r))+refLine(d,paper)+'</td>'
      +'<td data-l="رشتہ">'+esc(d.label)+'</td>'
      +'<td class="life-cell" data-l="حیثیت"><span class="life-text'
        +(lifeOf(d)==="alive"?"":" life-long")+'">'+esc(lifeLabel(d))+'</span></td>'
      +'<td class="num" data-l="حصہ">'+(fzero(s)?"—":'<span class="frac">'+fstr(s)+'</span>')+'</td>'
      +'<td class="num" data-l="سہام">'+(fzero(s)?"—":(s.n*c.totalSihaam/s.d))+'</td>'
      +'<td class="num" data-l="فیصد">'+(fzero(s)?"—":pct(s))+'</td>'
      +(hasArea?'<td class="area-cell" data-l="رقبہ">'+areaCell(s)+'</td>':"")+(sqFtCol?'<td class="sqft-total-cell" data-l="کل مربع فٹ">'+sqFtTotalCell(s)+'</td>':"")
      +(khewatSihaam?'<td class="num" data-l="کھیوٹ سہام">'+(fzero(s)?"—":trimNum(khewatSihaam*fnum(s),2))+'</td>':"")
      +(value&&!paper?'<td class="num" data-l="مالیت">'+(fzero(s)?"—":num(Math.round(value*fnum(s))))+'</td>':"")
      +'<td class="reason-cell"><span class="reason'+(r.section4?" law-reason":"")+'">'+esc(reason)+'</span></td></tr>';
  });
  if(!fzero(c.unallocated)){
    var u=c.unallocated;
    h+='<tr><td class="who">بقایا، کوئی وارث نہیں</td><td data-l="رشتہ">بیت المال</td><td data-l="حیثیت"></td>'
      +'<td class="num" data-l="حصہ"><span class="frac">'+fstr(u)+'</span></td>'
      +'<td class="num" data-l="سہام">'+(u.n*c.totalSihaam/u.d)+'</td>'
      +'<td class="num" data-l="فیصد">'+pct(u)+'</td>'
      +(hasArea?'<td class="area-cell" data-l="رقبہ">'+areaCell(u)+'</td>':"")+(sqFtCol?'<td class="sqft-total-cell" data-l="کل مربع فٹ">'+sqFtTotalCell(u)+'</td>':"")
      +(khewatSihaam?'<td class="num" data-l="کھیوٹ سہام">'+trimNum(khewatSihaam*fnum(u),2)+'</td>':"")
      +(value&&!paper?'<td class="num" data-l="مالیت">'+num(Math.round(value*fnum(u)))+'</td>':"")
      +'<td class="reason-cell"><span class="reason">اس حصے کا شرعی وارث موجود نہیں</span></td></tr>';
  }
  h+='</tbody><tfoot><tr><td class="who">کل</td><td data-l=""></td><td data-l=""></td>'
    +'<td class="num" data-l="حصہ">1</td><td class="num" data-l="سہام">'+c.totalSihaam+'</td>'
    +'<td class="num" data-l="فیصد">100%</td>'
    +(hasArea?'<td class="area-cell" data-l="رقبہ">'+areaCell(F(1))+'</td>':"")+(sqFtCol?'<td class="sqft-total-cell" data-l="کل مربع فٹ">'+sqFtTotalCell(F(1))+'</td>':"")
    +(khewatSihaam?'<td class="num" data-l="کھیوٹ سہام">'+trimNum(khewatSihaam,2)+'</td>':"")
    +(value&&!paper?'<td class="num" data-l="مالیت">'+num(value)+'</td>':"")
    +'<td class="reason-cell"></td></tr></tfoot></table>';
  return h;
}


/* ================================================================
   Muhammadan Law references that actually apply to this case.
   D. F. Mulla, Principles of Mahomedan Law, Chapter 6 (Inheritance, general rules; Hanafi
   Inheritance): 61 classes, 63 sharers + table, 64 increase (aul),
   65 residuaries, 66 return (radd). Plus MFLO 1961 s.4(1).
   ================================================================ */

/* The law on the paper is the law that did the counting. Rao, 20
   Dec 2026: ہر مسلک کے مطابق اس کا قانون اور حوالہ PDF / پرنٹ شیٹ
   پر دکھائیں. The Hanafi references below stay as they were; a
   Jafaria case carries the Qur'an, the classes and the no-awl rule,
   and a Christian case carries the very sections of the Succession
   Act 1925 its shares came from, so the patwari reading the sheet
   never has to guess which law he is looking at. */
function maslakRefs(c){
  var rels={}, branch=false;
  c.display.forEach(function(d){
    var r=c.results.get(d.id)||{};
    if(d.kind==="branchKid" && !fzero(r.share)) branch=true;
    if(d.relation && d.alive) rels[d.relation]=true;
    if(d.kind==="branchChild") rels[d.relation]=true;
  });
  var out=[];
  function add(cite,quran,text){ out.push({cite:cite,quran:!!quran,text:text}) }
  if(c.maslak==="christian"){
    add("Succession Act 1925, Part V",false,"یہ تقسیم Succession Act 1925 کے حصہ پنجم (بلا وصیت وراثت) کے تحت کی گئی ہے، جو پاکستان میں عیسائی متوفی پر لاگو ہوتا ہے۔ وصیت موجود ہو تو تقسیم وصیت کے مطابق ہوگی، یہ جدول بلا وصیت کی ہے۔");
    if(rels.wife||rels.husband)
      add("Sec. 33"+(rels.husband?" + 35":""),false,"دفعہ 33: اولاد ہو تو بیوہ کو ایک تہائی اور اولاد کو دو تہائی، اولاد نہ ہو اور رشتے دار ہوں تو بیوہ کو نصف، اور کوئی رشتے دار نہ ہو تو سارا بیوہ کو۔"
        +(rels.husband?" دفعہ 35 کے تحت خاوند کو بیوی کے ترکہ میں وہی حق ہے جو بیوہ کو خاوند کے ترکہ میں۔":""));
    if(rels.son||rels.daughter)
      add("Sec. 37",false,"دفعہ 37: اولاد کا حصہ زندہ بیٹوں اور بیٹیوں میں برابر برابر بٹتا ہے، بیٹا اور بیٹی میں کوئی فرق نہیں۔");
    if((rels.grandson||rels.granddaughter)&&!rels.son&&!rels.daughter)
      add("Sec. 38",false,"دفعہ 38: کوئی بیٹا بیٹی زندہ نہ ہو تو پوتے پوتیاں برابر برابر لیتے ہیں۔");
    if(branch)
      add("Sec. 40",false,"دفعہ 40: فوت شدہ بیٹے یا بیٹی کی اولاد اس کی جگہ کھڑی ہوتی ہے، ہر زندہ اولاد اور ہر فوت شدہ شاخ کو ایک حصہ، اور شاخ کے اندر اولاد برابر برابر۔");
    if(!rels.son&&!rels.daughter&&!rels.grandson&&!rels.granddaughter)
      add("Secs. 42-48",false,"دفعات 42 تا 48: اولاد نہ ہو تو رشتے دار ایکٹ کی ترتیب سے لیتے ہیں، پہلے والد، پھر والدہ بھائی بہن کے برابر، پھر بھائی بہن، اور آخر میں قریب تر رشتے دار برابر برابر۔ سگے اور سوتیلے بھائی بہن برابر ہیں۔");
    add("Sec. 33A",false,"دفعہ 33A کی مقررہ رقم پاکستان عیسائی پر لاگو نہیں ہوتی، اس لیے اس حساب میں شامل نہیں کی گئی۔");
    if(!fzero(c.unallocated))
      add("Sec. 34",false,"دفعہ 34: نہ میاں بیوی ہوں نہ کوئی رشتے دار، تو ترکہ سرکار کو جاتا ہے۔ اس کی تصدیق تحصیل دار اور مستند وکیل سے ضروری ہے۔");
    return out;
  }
  /* جعفریہ */
  add("Qur'an 4:11-12, 4:176",true,"سورہ النساء آیات 11، 12 اور 176: اولاد، والدین، میاں بیوی اور بھائی بہن کے مقررہ حصے، جنہی پر فقہ جعفریہ کی تقسیم کھڑی ہے۔");
  add("Mulla, Shia Law, Classes",false,"ملا، محمدن لا، شیعہ وراثت کا باب: خونی رشتے دار تین طبقوں میں ہیں، پہلا والدین اور اولاد، دوسرا دادا دادی نانی اور بھائی بہن، تیسرا چچا پھوپھی ماموں خالہ۔ قریبی طبقہ موجود ہو تو دور والا پورا طبقہ وارث نہیں بنتا، اسی لیے اولاد کے ہوتے بھائی بہن اور دادا دادی کو حصہ نہیں ملتا اور اکیلی بیٹی بقایا سمیت سارا لے سکتی ہے۔");
  add("No Awl, Radd",false,"جعفریہ میں عول نہیں ہوتا: حصے بڑھ جائیں تو میاں بیوی اور والدین اپنا پورا لیتے ہیں اور کمی بیٹیوں یا بہنوں پر پڑتی ہے۔ بقایا بچے تو ردّ سے ذوی الفروض کو ان کی نسبت سے واپس ملتا ہے، میاں بیوی کے سوا۔"
    +(c.radd?" اس کیس میں ردّ ہوا ہے۔":""));
  add("Shariat Application Act 1962",false,"مسلم پرسنل لا (شریعت) اپلیکیشن ایکٹ 1962 کے تحت مسلمان کا ترکہ اس کے اپنے مسلک کے قانون سے بٹتا ہے، اس کیس میں فقہ جعفریہ سے، اور زرعی زمین میں بھی عورت وارث کا پورا حق ہے۔");
  if(branch)
    add("MFLO 1961, Sec. 4(1)",false,"مسلم عائلی قوانین آرڈیننس 1961 دفعہ 4(1): "+deceasedWord()+" سے پہلے فوت شدہ بیٹے یا بیٹی کی وہ اولاد جو "+deceasedWord()+" کی وفات کے وقت زندہ ہو، شاخ وار وہی حصہ پاتی ہے جو ان کے والد یا والدہ کو زندہ ہونے پر ملتا، شاخ کے اندر مرد اولاد کو عورت اولاد سے دگنا۔");
  add("Class II note",false,"دادا دادی اور بھائی بہن ایک ساتھ ہوں تو جعفریہ کی تفصیل نازک ہو جاتی ہے، دادا سگے بھائی اور دادی سگی بہن کی جگہ آتے ہیں۔ ایسا کیس ہو تو حتمی تصدیق مستند عالمِ دین یا وکیل سے ضرور کروائیں۔");
  if(!fzero(c.unallocated))
    add("Residue",false,"بقایا کا کوئی وارث اس فہرست میں موجود نہیں، تیسرا طبقہ (چچا پھوپھی ماموں خالہ) اس فارم میں درج نہیں ہوتا۔ اس حصے کا فیصلہ حاکمِ شرع اور قانون کے مطابق ہوگا، تصدیق ضروری ہے۔");
  return out;
}
function refsHeading(c,paper){
  if(c.maslak==="christian") return paper?"قانونی حوالہ جات، Succession Act 1925":"اس کیس پر لاگو Succession Act 1925 کے حوالے";
  if(c.maslak==="jafaria") return paper?"قانونی و شرعی حوالہ جات، فقہ جعفریہ":"اس کیس پر لاگو فقہ جعفریہ کے حوالے";
  return paper?"قانونی و شرعی حوالہ جات، محمدن لا (باب نمبر 6)":"اس کیس پر لاگو محمدن لا کے حوالے (باب نمبر 6)";
}
function refsIntro(c){
  if(c.maslak==="christian")
    return 'تقسیم <span dir="ltr">Succession Act 1925, Part V (Intestate Succession), Sections 33-48</span> کے مطابق کی گئی ہے، کیونکہ متوفی عیسائی تھے اور وصیت درج نہیں۔ اس کیس پر لاگو دفعات یہ ہیں۔';
  if(c.maslak==="jafaria")
    return 'تقسیم فقہ جعفریہ کے مطابق کی گئی ہے، <span dir="ltr">D. F. Mulla, Principles of Mahomedan Law</span> کے شیعہ وراثت والے باب کی ترتیب پر، کیونکہ متوفی اہلِ تشیع تھے۔ اس کیس پر لاگو حوالے یہ ہیں۔';
  return 'تقسیم <span dir="ltr">D. F. Mulla, Principles of Mahomedan Law, Chapter 6 (Inheritance — General Rules)</span> یعنی باب نمبر 6 اور اسی تسلسل کے حنفی تقسیم والے پیرا کے مطابق کی گئی ہے۔ اس کیس پر لاگو حوالے یہ ہیں، پیرا نمبر ایڈیشن بدلنے سے نہیں بدلتا۔';
}
function caseRefs(c){
  if(c.maslak && c.maslak!=="hanafi") return maslakRefs(c);
  var rels={}, heirRels={}, blocked=false, asaba=false, sharer=false, branch=false;
  c.display.forEach(function(d){
    var r=c.results.get(d.id)||{};
    if(d.kind==="branchKid" && !fzero(r.share)) branch=true;
    if(r.section4) branch=true;
    if(d.kind==="branchChild" && !fzero(r.share) && /عصبہ/.test(r.reason||"")) asaba=true;
    if(d.kind!=="person" || !d.alive) return;
    rels[d.relation]=true;
    if(!fzero(r.share)) heirRels[d.relation]=true;
    if(r.status==="blocked") blocked=true;
    if(!fzero(r.share) && /عصبہ/.test(r.reason||"")) asaba=true;
    if(!fzero(r.share) && /مقررہ/.test(r.reason||"")) sharer=true;
  });
  if(c.display.some(function(d){return d.kind==="branchChild"})){
    rels.son = rels.son || c.display.some(function(d){return d.kind==="branchChild"&&d.relation==="son"});
    rels.daughter = rels.daughter || c.display.some(function(d){return d.kind==="branchChild"&&d.relation==="daughter"});
  }
  if(c.radd) asaba=false; /* radd happens only when there is no residuary */
  var out=[];
  function add(cite,quran,text){ out.push({cite:cite,quran:!!quran,text:text}) }

  if(rels.son||rels.daughter||rels.father||rels.mother||rels.grandson||rels.granddaughter)
    add("Qur'an 4:11",true,"سورہ النساء آیت 11: اولاد اور والدین کے حصے، بیٹے کو بیٹی سے دگنا۔");
  if(rels.husband||rels.wife||rels.matBrother||rels.matSister)
    add("Qur'an 4:12",true,"سورہ النساء آیت 12: میاں بیوی"
      +((rels.matBrother||rels.matSister)?" اور ماں شریک بھائی بہن":"")
      +" کے حصے، اور تقسیم سے پہلے قرض و وصیت کی ادائیگی۔");
  if(heirRels.fullBrother||heirRels.fullSister||heirRels.patBrother||heirRels.patSister)
    add("Qur'an 4:176",true,"سورہ النساء آیت 176: اولاد اور والد نہ ہونے پر سگے اور باپ شریک بھائی بہن کے حصے۔");

  add("Mulla, Para 61",false,"وارثوں کی تین قسمیں، ذوی الفروض، عصبہ اور ذوی الارحام، اور ان کی ترتیب۔");
  if(sharer || blocked || rels.grandfather || rels.pGrandmother || rels.mGrandmother || rels.granddaughter)
    add("Mulla, Para 63",false,"ذوی الفروض کی جدول (Table of Sharers): ہر مقررہ حصے کی شرط"
      +(blocked?"، اور اسی جدول کی شرائط سے اس کیس میں بعض رشتے دار محجوب ہوئے":"")
      +"۔ تقسیم تجہیز، قرض اور وصیت کے بعد ہوتی ہے۔");
  if(c.awl)
    add("Mulla, Para 64",false,"عول (Increase): مقررہ حصے ترکہ سے بڑھ گئے تھے، اس لیے مخرج بڑھا کر سب حصے اسی نسبت سے کم کیے گئے۔");
  if(asaba)
    add("Mulla, Para 65",false,"عصبہ اور ان کی ترتیب والی جدول: مقررہ حصوں کے بعد بقایا قریب ترین عصبہ کو ملا، قریبی نے دور والے کو محجوب کیا۔");
  if(c.radd)
    add("Mulla, Para 66",false,"ردّ (Return): عصبہ کوئی نہیں تھا، اس لیے بقایا ذوی الفروض کو ان کے حصوں کی نسبت سے واپس ملا، میاں بیوی کے سوا۔");
  if(branch)
    add("MFLO 1961, Sec. 4(1)",false,"مسلم عائلی قوانین آرڈیننس 1961 دفعہ 4(1): "+deceasedWord()+" سے پہلے فوت شدہ بیٹے یا بیٹی کی وہ اولاد جو "+deceasedWord()+" کی وفات کے وقت زندہ ہو، شاخ وار وہی حصہ پاتی ہے جو ان کے والد یا والدہ کو زندہ ہونے پر ملتا، شاخ کے اندر مرد اولاد کو عورت اولاد سے دگنا۔ یہ حق صرف "+deceasedWord()+" کے بیٹے یا بیٹی کی اولاد تک ہے۔");
  if(!fzero(c.unallocated))
    add("Mulla, Paras 67-68",false,"بقایا کا کوئی وارث اس فہرست میں موجود نہیں۔ ذوی الارحام بھی نہ ہوں تو ایسا ترکہ بیت المال کی طرف جاتا ہے، اس کی تصدیق تحصیل دار اور مستند وکیل سے ضروری ہے۔");
  return out;
}
function refsHtml(c, paper){
  var refs=caseRefs(c);
  if(!refs.length) return "";
  var items=refs.map(function(x){
    return '<div class="'+(paper?"dr-item":"ref-item")+'">'
      +'<span class="cite'+(x.quran?" quran":"")+'" dir="ltr">'+esc(x.cite)+'</span>'
      +'<span class="rt">'+esc(x.text)+'</span></div>';
  }).join("");
  if(paper) return '<div class="doc-refs">'+items+'</div>';
  return '<div class="ref-box"><h3>'+esc(refsHeading(c,false))+'</h3>'
    +'<p class="hint">یہ حوالے اسی کیس کے مسلک اور وارثوں کو دیکھ کر چنے گئے ہیں؛ پرنٹ شیٹ اور پی ڈی ایف پر یہ خانہ نہیں چھپتا۔ '+refsIntro(c)+'</p>'
    +'<div class="ref-list">'+items+'</div>'
    +'<div class="row-actions"><button class="btn ghost small" data-goto="refs" type="button">تمام حوالہ جات اور ذوی الفروض کی جدول دیکھیں</button></div></div>';
}

function renderShares(c){
  var el=document.getElementById("sharesPanel");
  if(!c.display.length){
    el.innerHTML='<h2>حصوں کی تقسیم</h2><div class="empty">دوسرے نمبر، کیس اور وارثان، میں وارثان شامل کریں۔ کسر، سہام، فیصد اور رقبہ، ہر حصے کی وجہ کے ساتھ یہاں آ جائے گا۔</div>';
    return;
  }
  if(!c.maslak){ el.innerHTML='<h2>حصوں کی تقسیم</h2>'+maslakPromptHtml(false); return; }
  el.innerHTML='<h2>حصوں کی تقسیم</h2>'
    +'<p class="hint">تصحیح کے بعد کل سہام <b>'+c.totalSihaam+'</b> ہیں'
    +(c.awl?'، اور اس مسئلے میں عول ہوا ہے':c.radd?'، اور اس مسئلے میں ردّ ہوا ہے':"")
     +'۔ تقسیم <b>'+esc(MASLAKS[c.maslak].label)+'</b> کے قانون سے کی گئی ہے، اور جسے حصہ نہیں ملا، اس کی وجہ بھی ساتھ لکھی ہے تاکہ پٹواری کے سامنے بات صاف رہے۔</p>'
    + sharesTable(c,false)
    + refsHtml(c,false)
    + '<div class="row-actions"><button class="btn" data-goto="print" type="button">پرنٹ شیٹ بنائیں</button>'
    + '<button class="btn ghost" id="btnCsv" type="button">ایکسل فائل (CSV) ڈاؤن لوڈ کریں</button></div>';
}

/* Rao, 20 Dec 2026: four options for the first witness, نمبردار، گواہ،
   کونسلر اور چیئرمین. The one that gets tapped is the word written
   over his signature in the PDF, in the heading above it and on the
   form's own labels, so what was clicked is exactly what shows. گواہ
   keeps the old گواہ 1 and گواہ 2; any other choice stands on its
   own, with the second man simply the گواہ. The choice travels in
   the case file with everything else, and an older case without it
   reads as گواہ. */
var W1_ROLES={numberdar:"نمبردار",gawah:"گواہ",councilor:"کونسلر",chairman:"چیئرمین"};
function w1Role(){ return W1_ROLES[state.fields.w1Role] ? state.fields.w1Role : "gawah" }
function w1Label(){ return w1Role()==="gawah" ? "گواہ 1" : W1_ROLES[w1Role()] }
function w2Label(){ return w1Role()==="gawah" ? "گواہ 2" : "گواہ" }
function syncW1Role(){
  document.querySelectorAll("[data-w1-role]").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.w1Role===w1Role() ? "true" : "false");
  });
  var n=document.getElementById("w1NameLabel"), c=document.getElementById("w1CnicLabel");
  if(n) n.textContent=w1Label()+"، نام ولدیت";
  if(c) c.textContent=w1Label()+"، شناختی کارڈ";
  var n2=document.getElementById("w2NameLabel"), c2=document.getElementById("w2CnicLabel");
  if(n2) n2.textContent=w2Label()+"، نام ولدیت";
  if(c2) c2.textContent=w2Label()+"، شناختی کارڈ";
}

/* ---------- official sheet, Legal or A4, always one page ---------- */
/* When this shajra was created, for the foot of the paper. Rao,
   20 Dec 2026: the AM sat as large as the date itself, so the day
   and the date now carry the line on their own — اتوار، 20/12/2026 —
   and the clock stands small and quiet at one side of them, never
   as large as the date. Day, date and clock all read Pakistan
   Standard Time (Asia/Karachi), whatever country the phone or the
   computer itself is set to, because a sheet taken out in Tulamba
   was coming off a device set to America and said AM in the
   evening. The moment is read again just before printing or
   downloading, so a sheet left open over lunch still carries the
   day it was actually taken out rather than the day the case was
   opened. */
function pkParts(now){
  now=now instanceof Date ? now : new Date(now==null ? Date.now() : now);
  try{
    var p={};
    new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Karachi",year:"numeric",
        month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"})
      .formatToParts(now).forEach(function(x){ p[x.type]=x.value });
    var y=+p.year, m=+p.month, d=+p.day;
    return {year:y,month:m,day:d,hour:(+p.hour)%24,minute:+p.minute,
            weekday:new Date(Date.UTC(y,m-1,d)).getUTCDay()};
  }catch(e){
    return {year:now.getFullYear(),month:now.getMonth()+1,day:now.getDate(),
            hour:now.getHours(),minute:now.getMinutes(),weekday:now.getDay()};
  }
}
function madeDateText(now){
  var p=pkParts(now);
  return CAL_WEEK[p.weekday]+"، "+calPad(p.day)+"/"+calPad(p.month)+"/"+p.year;
}
function madeTimeText(now){
  var p=pkParts(now), h=p.hour, ampm=h<12?"AM":"PM"; h=h%12||12;
  return h+":"+calPad(p.minute)+" "+ampm+" PKT";
}
/* the plain-text summary has no sizes to play with, so there the
   day and date stand first and the Pakistan clock follows in
   brackets, out of their way */
function madeWhenText(now){
  now=now||new Date();
  return madeDateText(now)+" ("+madeTimeText(now)+")";
}
function refreshMadeWhen(){
  var now=new Date(), d=madeDateText(now), t=madeTimeText(now);
  document.querySelectorAll(".made-when").forEach(function(el){ el.textContent=d });
  document.querySelectorAll(".made-time").forEach(function(el){ el.textContent=t });
  return d;
}
function renderSheet(c){
  var f=field, female=state.gender==="female";
  var deceased=(f("name")||"………………")+deceasedRefText();
  var deathDate=dateHtml(f("death"));
  function df(k,v){ return '<div><b>'+k+':</b> '+(v?esc(v):"………………")+'</div>' }
  function dfHtml(k,h){ return '<div><b>'+k+':</b> '+(h||"………………")+'</div>' }
  var heirs=heirsOf(c);
  /* Rao, 20 Dec 2026: who the deceased was stands on one line under
     the title — the name with the parentage, the mother, the caste
     and the date of death — instead of the name alone up here, the
     death date down in the fields grid and the mother nowhere on
     the paper at all. Every part keeps its label even when nobody
     typed it, with dots a hand can fill in, so the line always says
     the same five things in the same order. It never wraps: a long
     family eases the whole line down a size or two, the same rule
     the names in the table follow, because a name broken across
     two lines is exactly what this line exists to avoid. He asked
     to see it this way first and will say what comes next. */
  var dlParts=[
    {k:female?"متوفیہ":"متوفی",
     h:'<span class="dl-name">'+esc(deceased+(f("father")?"":(female?" دختر ………………":" ولد ………………")))+'</span>',
     t:deceased+(f("father")?"":" ولد ………………")},
    {k:"والدہ", h:f("mother")?esc(f("mother")):"………………", t:f("mother")||"………………"},
    {k:"ذات", h:f("caste")?esc(f("caste")):"…………", t:f("caste")||"…………"},
    {k:"تاریخِ وفات", h:deathDate||"………………", t:englishDate(f("death"))||"………………"}
  ];
  var dlLen=dlParts.reduce(function(s,p){ return s+p.k.length+p.t.length+4 },0);
  var dlFs = dlLen<=82?"15.5px" : dlLen<=97?"14.5px" : dlLen<=112?"13.5px"
           : dlLen<=128?"12.5px" : dlLen<=148?"11.5px" : "10.5px";
  var deceasedLine='<div class="deceased-line" style="font-size:'+dlFs+'">'
    +dlParts.map(function(p){
        return '<span class="dl-part"><b>'+p.k+':</b> '+p.h+'</span>';
      }).join('<span class="dl-sep" aria-hidden="true"></span>')
    +'</div>';
  /* Rao, 20 Dec 2026: no بسم اللہ الرحمن الرحیم inside the
     shajra PDF either — "شجرہ نسب کے پی ڈی ایف کے اندر بھی بسم
     اللہ الرحمن الرحیم ہے اس کو ختم کر دیں" — the same call he
     made for the درخواست a little earlier that day. The sheet
     opens straight on its own heading now, on screen, in print
     and in the downloaded PDF file, since all three are this one
     sheet; only the page banner still carries it. */
  var h='<div class="doc-head">'
    +'<h2>شجرہ نسب برائے انتقالِ وراثت</h2>'
    +deceasedLine
    +'<p class="doc-maslak"><b>مسلک: '+(c.maslak?esc(MASLAKS[c.maslak].label):"منتخب نہیں ہوا")+'</b>'
    +(c.maslak?'<span>تقسیم اسی مسلک کے قانون کے مطابق کی گئی ہے</span>':"")+'</p></div>'
    +'<div class="doc-fields">'
    + (f("cnic") ? dfHtml((female?"متوفیہ":"متوفی")+" کا شناختی کارڈ",cnicHtml(f("cnic"))) : "")
    + df("موضع / چک",f("mauza")) + df("حدبست نمبر",f("hadbast")) + df("تحصیل",f("tehsil"))
    + df("ضلع",f("district")) + df("کھیوٹ / کھاتہ",f("khewat")) + df("انتقال نمبر",f("intiqal"))
    + df("کھیوٹ کے کل سہام",f("sihaam"))
    /* Rao, 20 Dec 2026, with a crop of the PDF in hand: "مرلے کا
       معیار: 272.25 مربع فٹ فی مرلہ اس تحریر کو حذف کر دیں اور اس
       کی جگہ متوفی کا کل رقبہ موضع تلمبہ میں یعنی جو سا موضع ہے
       وہ یہاں ایڈ کر دیں۔" So the marla standard is off the paper
       altogether, and the deceased's whole holding stands in the
       very slot it held, named with whatever mauza the case
       carries — متوفی کا کل رقبہ موضع تلمبہ میں: 500K · 0M · 0 SQ
       FT — through the same totalAreaLabel() the boxed line under
       the fields used, so a چک keeps its own word and a blank
       mauza leaves dots for the pen. That boxed line is gone with
       it, because the holding now stands here and the paper
       should not say it twice; the sheet gains the line's height
       back for the shajra below. When no identity card opens the
       fields, the holding takes the two columns left in its row,
       so the label and the area keep to one line; with a card it
       takes the one column that remains and a long mauza simply
       wraps. The screen keeps the standard beside the area box
       and the CSV keeps its column, since Rao took it off the PDF,
       not out of the arithmetic. */
    + '<div class="doc-total-area'+(f("cnic")?"":" doc-total-wide")+'"><b>'
    + esc(totalAreaLabel(true))+':</b> '+(totalAreaHtml()||"………………")+'</div>'
    + '</div>';

  h+='<h3>شجرہ نسب</h3><div class="tree-box">'
    +(c.display.length?treeSvg(c,true):'<p style="text-align:center;color:#777">وارثان شامل کرنے پر شجرہ یہاں چھپے گا</p>')
    +'</div>';

  if(c.display.length && !c.maslak){
    h+='<h3>وارثان اور ان کے سہام</h3>'+maslakPromptHtml(true);
  } else if(c.display.length){
    h+='<h3>وارثان اور ان کے سہام، کل سہام '+c.totalSihaam+'</h3>'+sharesTable(c,true);
    /* Rao, 20 Dec 2026, screenshot in hand: "پی ڈی ایف سے نیچے
       قانونی و شرعی حوالہ جات والا خانہ حذف کر دیں۔" The whole
       references block — heading, intro line and the Mulla/Qur'an
       citation box — is off the printed sheet and the PDF now.
       The screen keeps it in the shares tab and the references
       tab, where it helps check the division; the paper the
       patwari signs stays short and fits one Legal page easier. */
  }

  /* Rao, 20 Dec 2026: the statement itself carries the maslak as a
     note of its own, always, because the heirs and witnesses are
     signing under this paragraph and their signatures should cover
     whose law divided the land, not only who the heirs are. When no
     maslak is chosen the note says that plainly instead of leaving
     a gap, since the choice is compulsory and no shares stand on
     the sheet until it is made. */
  var maslakNote = !c.maslak
      ? "مسلک ابھی منتخب نہیں ہوا۔ مسلک کا انتخاب لازمی ہے، اس کے بغیر نہ حصے نکلتے ہیں نہ اس بیان کے ساتھ کوئی تقسیم درست مانی جائے گی۔ کیس میں متوفی کا مسلک چنیں، پھر یہ شیٹ مکمل ہوگی۔"
    : c.maslak==="christian"
      ? (female?"متوفیہ عیسائی تھیں":"متوفی عیسائی تھے")
        +"، اس لیے اوپر درج تقسیم Succession Act 1925 کی دفعہ 33 سے 48 کے مطابق کی گئی ہے۔ ہم ورثاء و گواہان تصدیق کرتے ہیں کہ "+(female?"متوفیہ":"متوفی")
        +" کا مذہب یہی تھا، اور کسی دوسرے قانون سے یہ حصے درست نہیں مانے جائیں گے۔"
    : c.maslak==="jafaria"
      ? (female?"متوفیہ اہلِ تشیع جعفریہ مسلک سے تعلق رکھتی تھیں":"متوفی اہلِ تشیع جعفریہ مسلک سے تعلق رکھتے تھے")
        +"، اس لیے اوپر درج تقسیم فقہ جعفریہ کے مطابق کی گئی ہے، مسلم عائلی قوانین 1961 کی دفعہ 4 سمیت۔ ہم ورثاء و گواہان تصدیق کرتے ہیں کہ "+(female?"متوفیہ":"متوفی")
        +" کا مسلک یہی تھا، اور کسی دوسرے مسلک کے قانون سے یہ حصے درست نہیں مانے جائیں گے۔"
      : (female?"متوفیہ حنفی مسلک سے تعلق رکھتی تھیں":"متوفی حنفی مسلک سے تعلق رکھتے تھے")
        +"، اس لیے اوپر درج تقسیم فقہ حنفی کے مطابق کی گئی ہے، ملا کی محمدن لا باب نمبر 6 کے حوالوں اور مسلم عائلی قوانین 1961 کی دفعہ 4 سمیت۔ ہم ورثاء و گواہان تصدیق کرتے ہیں کہ "+(female?"متوفیہ":"متوفی")
        +" کا مسلک یہی تھا، اور کسی دوسرے مسلک کے قانون سے یہ حصے درست نہیں مانے جائیں گے۔";
  h+='<h3>بیانِ ورثاء و گواہان</h3>'
    +'<p class="statement">ہم ورثاء و گواہان حلفاً بیان کرتے ہیں کہ '+(female?"متوفیہ":"متوفی")+' '+esc(deceased)
    +(f("caste")?" قوم "+esc(f("caste")):"")
    +(f("mauza")?" ساکن "+esc(f("mauza")):"")
    +(deathDate?" مورخہ "+deathDate+" کو":"")
    +' وفات پا '+(female?"گئی تھیں":"گئے تھے")+'۔ ان کے '+(c.maslak==="christian"?"قانونی":"شرعی")+' وارث صرف وہی ہیں جو اوپر شجرہ نسب اور جدول میں درج ہیں، ان کے علاوہ کوئی وارث موجود نہیں، اور نہ ہی کوئی وارث چھپایا گیا ہے۔ مرحوم'+(female?"ہ":"")+' کی جائیداد'
    +(f("khewat")?"، "+esc(f("khewat")):"")
    +(totalMarla()?"، رقبہ "+totalAreaHtml():"")
    +'، اوپر درج سہام کے مطابق وارثان کے نام انتقال کی جائے۔ ہمیں اس تقسیم پر کوئی اعتراض نہیں۔ اگر ہمارا بیان غلط ثابت ہو تو ہم قانونی کارروائی کے ذمہ دار ہوں گے۔</p>'
    +'<p class="statement-maslak-note"><b>نوٹ — '+(female?"متوفیہ":"متوفی")+' کا مسلک:</b> '+maslakNote+'</p>';

  /* No heir signs the shajra, Rao 20 Dec 2026: "شجرہ نسب کی پی ڈی
     ایف میں سے وارثان کے دستخط اور انگوٹھے ختم کر دیں۔" The ورثاء کے
     دستخط یا انگوٹھے کے نشان grid is gone whole, heading and every
     name with it, on screen, in the print preview, on paper and in
     the downloaded file, because all four are this one sheet. It was
     also the tallest block on the page — a line with room for a thumb
     for every living heir, three across — so the sheet it leaves
     behind stands a good deal larger on one Legal page, which is
     what Rao was looking at when he asked. The گواہان and the officers
     below keep their lines exactly as they were: he named the heirs,
     and a shajra still travels with the men who witnessed it and the
     office that will attest it. */
  h+='<h3>'+(w1Role()==="gawah" ? "گواہان" : W1_ROLES[w1Role()]+" و گواہ")+'</h3><div class="sig-grid">'
    + [1,2].map(function(i){
        var wc=f("w"+i+"cnic");
        return '<div class="sig"><div class="line"></div>'+(i===1 ? w1Label() : w2Label())+': '+esc(f("w"+i)||"………………")
          +'<br>'+cnicLabel(wc?cnicTypeOf(wc,state.fields["w"+i+"cnicType"]):"cnic")+': '
          +(wc?cnicHtml(wc):"………………")+'</div>';
      }).join("")
    + '</div>'
    + '<div class="officers">'
    + ["پٹواری حلقہ","قانون گو / گرداور","تحصیل دار"].map(function(o){
        return '<div class="sig"><div class="line"></div>'+o+'<br>تاریخ: ………………</div>';
      }).join("")
    + '</div>'
    ;
  /* Rao, 20 Dec 2026: the law at the foot of the paper goes small
     and stands on one line where it can — تقسیم فقہ حنفی، ملا کی
     محمدن لا باب نمبر 6 کے مطابق کی گئی ہے — because the sheet
     belongs to the shajra and the heirs, and the law only has to
     say whose rules these shares obey. A longer law, the
     Succession Act with its sections or the missing-maslak
     warning, is allowed its second line rather than being shrunk
     past reading, which is exactly what Rao settled: اگر دوسرا
     کوئی قانون زیادہ ہو تو دو لائنوں میں بھی چل جائے گا، لیکن
     فونٹ چھوٹا کریں۔ The size follows the length of the line
     itself, so no case has to be measured by hand. */
  var footText=((!c.maslak
        ? "مسلک منتخب نہیں ہوا، اس لیے اس شیٹ پر نہ حصے ہیں نہ کسی قانون کا حوالہ۔ کیس میں متوفی کا مسلک چنیں، پھر حصے اور بیان میں اسی مسلک کا نوٹ یہاں چھپیں گے؛ حوالہ جات کا خانہ کاغذ پر نہیں چھپتا۔"
      : c.maslak==="christian"
        ? "تقسیم Succession Act 1925 کی دفعہ 33 سے 48 کے مطابق کی گئی ہے، بلا وصیت کی صورت میں، اور فوت شدہ اولاد کی شاخ کو دفعہ 40 کے تحت اس کی جگہ حصہ دیا گیا ہے۔"
      : c.maslak==="jafaria"
        ? "تقسیم فقہ جعفریہ کے طبقوں کے مطابق کی گئی ہے، عول کے بغیر"+(c.radd?"، اس مسئلے میں ردّ ہوا":"")+"، اور فوت شدہ اولاد کی شاخ کو مسلم عائلی قوانین 1961 کی دفعہ 4 کے تحت حصہ دیا گیا ہے۔"
      : "تقسیم فقہ حنفی، ملا کی محمدن لا باب نمبر 6 کے مطابق کی گئی ہے"
        +(c.awl?"، اس مسئلے میں عول ہوا":"")+(c.radd?"، اس مسئلے میں ردّ ہوا":"")
        +"۔ فوت شدہ اولاد کی شاخ کو مسلم عائلی قوانین 1961 کی دفعہ 4 کے تحت حصہ دیا گیا ہے۔"))
    +" حتمی تصدیق محکمہ مال کے ریکارڈ سے کی جائے۔";
  var footFs = footText.length<=118 ? "11.5px" : footText.length<=150 ? "10.5px"
             : footText.length<=185 ? "9.5px" : footText.length<=225 ? "9px" : "8.5px";
  h+='<div class="foot" style="font-size:'+footFs+'">'+footText+'</div>'
    /* the attendance, then one small credit line and no photograph */
    + '<div class="doc-present">'
    + '<span><b>حاضر وارث:</b> <span class="dp-name">'+esc(f("presentHeir")||"………………")+'</span>'
    + (f("presentHeirCnic") ? '، '+cnicLabel(cnicTypeOf(f("presentHeirCnic"),state.fields.presentHeirCnicType))+': '+cnicHtml(f("presentHeirCnic")) : "")
    + (f("presentHeirMobile") ? '، موبائل: <span class="ph" dir="ltr">'+esc(f("presentHeirMobile"))+'</span>' : "")
    + ' — یہ شجرہ اسی وارث کی حاضری میں، اس کے کہنے پر تیار کیا گیا</span>'
    + '<span class="dp-when"><b>تاریخِ تیاری:</b> <span class="made-when">'+esc(madeDateText())+'</span>'
    + '<span class="made-time" title="پاکستان اسٹینڈرڈ ٹائم">'+esc(madeTimeText())+'</span></span>'
    + '</div>'
    + '<div class="doc-maker">تیار کردہ · ڈیزائن و ایڈیٹر: <b>راؤ عتیق احمد خان</b>، تلمبہ · '
    + '<span class="ph">0300 6376316</span> · <span class="ph">0300 5557114</span><span class="doc-copyright">© راؤ عتیق احمد خان — جملہ حقوق محفوظ ہیں، اس کاغذ کا متن کاپی کرنا یا دوبارہ استعمال کرنا منع ہے</span></div>';
  document.getElementById("sheet").innerHTML=h;
  /* the whole-page view in this same print tab shows the very same
     sheet, so it can never drift from what prints. Its gradient ids
     get their own names, because both copies stand in the page. */
  var full=document.getElementById("fullSheet");
  if(full) full.innerHTML=h.replace(/docBis/g,"fullBis");
  layoutFullSheet();
}


/* ================================================================
   The application and the affidavit, Rao 20 Dec 2026. Both papers
   live inside the print tab beside the sheet, in tabs of their
   own, and neither is ever typed separately: every name, place,
   holding and share comes from the shajra on screen, so the two
   papers write themselves while the case is being filled in and
   can never drift from the tree they travel with. The application
   goes to the تحصیلدار / ریونیو افسر with the حلقہ, سرکل, تحصیل
   and ضلع the case carries, under Rao's own heading, مراد کرائے
   جانے انتقالِ وراثت بحق وارثین, with every heir and their share
   below it. The affidavit is the حاضر وارث's own, with his name,
   parentage and identity card taken from the shajra and his
   attendance at its foot, and it leaves a full two and a half inches blank
   at the top because that is where the stamp paper's own stamp
   stands; the two and a half inches are measured from the top of the paper
   itself, margins included, and the paper is never zoomed down
   to fit, or the blank would not be two and a half inches any more.
   ================================================================ */
var docView="sheet", docPreviewMode="page";
function docBlank(v,dots){ return v ? esc(v) : (dots||"………………") }
/* Rao, 20 Dec 2026: "پٹوار خانہ حلقہ، پٹوار خانے کا مطلب وہ موضع یا
   چک ہے، تو وہ خود آٹو فل کرنا ہے۔" The حلقہ پٹوار خانہ is the موضع
   or چک itself, so the two papers never ask for it separately: they
   take it straight from the case's موضع / چک, and a حلقہ typed in
   the case form only stands in while no موضع has been entered yet.
   The box on this tab shows the value read-only, so what stands on
   the paper is never a surprise and can never go stale behind a
   changed موضع. */
function docHalqa(){ return field("mauza") || field("halqa") }
/* The deceased's NADRA Family Registration Certificate, Rao 20 Dec
   2026: "بیان حلفی کے ساتھ متوفی کا FRC، فیملی رجسٹریشن سرٹیفکیٹ
   نادرا کا، اس کا بھی آپشن دے دینا۔" The certificate itself is
   NADRA's to issue and this software never imitates one; the option
   records only that the real FRC travels with the affidavit, and
   both papers then say so — a paragraph in the بیانِ حلفی and a
   ticked line among the درخواست's منسلکات. Later the same day Rao
   had the FRC نمبر and FRC جاری ہونے کی تاریخ boxes removed
   altogether, screenshot in hand, so the checkbox is all that is
   left here and a number or date saved in an older case never
   reaches either paper. */
function frcInfo(){
  return state.fields.frc ? {} : null;
}
function docRows(c){
  /* the same order the shares table uses: a predeceased child's
     branch stands where their number falls, their children
     straight underneath, and the branch total is never counted
     a second time in the کل */
  var rows=[];
  c.display.forEach(function(d){
    if(d.kind==="branchKid" || d.kind==="branchWidow") return;
    rows.push(d);
    if(d.kind==="branchChild")
      rows.push.apply(rows,c.display.filter(function(x){
        return x.branchId===d.id && x.kind==="branchWidow";
      }).concat(c.display.filter(function(x){
        return x.branchId===d.id && x.kind==="branchKid";
      })));
  });
  return rows;
}
function presentHeirInfo(c){
  var raw=field("presentHeir");
  var clean=raw.replace(/\s*\([^)]*\)\s*$/,"").trim();
  var match=c.display.filter(function(d){
    return (d.name+" ("+d.label+")")===raw || d.name===clean;
  })[0]||null;
  var deceased=field("name");
  var female=!!(match && (isWomanRel(match.relation) || match.kind==="branchWidow"
    || (match.kind==="branchKid" && !match.male)));
  var parentage=field("presentHeirParentage");
  if(!parentage && match){
    if(match.relation==="son") parentage="ولد "+(deceased||"………………");
    else if(match.relation==="daughter")
      parentage="دختر "+(deceased||"………………")
        +(match.refName && match.refType==="husband" ? "، زوجہ "+match.refName : "");
    else if(match.relation==="wife") parentage="بیوہ "+(deceased||"………………");
    else if(match.kind==="branchKid")
      parentage=(match.male?"ولد ":"دختر ")+(match.branchName||"………………")
        +(!match.male && match.refName && match.refType==="husband" ? "، زوجہ "+match.refName : "");
    else if(match.kind==="branchWidow") parentage="بیوہ "+(match.branchName||"………………");
    else if(match.refName)
      parentage=(match.refType==="father"?"دختر ":"زوجہ ")+match.refName;
  }
  return {raw:raw, name:clean, match:match, female:female,
    relation:match ? match.label : "",
    parentage:parentage,
    cnic:field("presentHeirCnic") || (match ? match.cnic : ""),
    age:field("presentHeirAge"), mobile:field("presentHeirMobile")};
}
function docCommon(c){
  var f=field, female=state.gender==="female";
  var dec=female?"متوفیہ":"متوفی";
  var deceased=(f("name")||"………………")+deceasedRefText();
  var place=[f("mauza")?(/^(موضع|چک)(\s|$)/.test(f("mauza"))?f("mauza"):"موضع "+f("mauza")):"",
             f("tehsil")?"تحصیل "+f("tehsil"):"", f("district")?"ضلع "+f("district"):""]
            .filter(Boolean).join("، ");
  var law=!c.maslak ? "" : c.maslak==="christian" ? "Succession Act 1925 کی دفعہ 33 سے 48"
        : c.maslak==="jafaria" ? "فقہ جعفریہ، مسلم عائلی قوانین 1961 کی دفعہ 4 سمیت"
        : "فقہ حنفی، ملا کی محمدن لا باب نمبر 6 اور مسلم عائلی قوانین 1961 کی دفعہ 4";
  var rows=docRows(c);
  var heirs=rows.filter(function(d){
    var r=c.results.get(d.id); return r && !fzero(r.share);
  });
  var noShare=rows.filter(function(d){
    var r=c.results.get(d.id); return c.maslak && r && fzero(r.share);
  });
  return {f:f,female:female,dec:dec,deceased:deceased,place:place,law:law,
    rows:rows,heirs:heirs,noShare:noShare,present:presentHeirInfo(c),
    death:dateHtml(f("death")),
    heirsWord:c.maslak==="christian"?"قانونی وارث":"شرعی وارث"};
}
/* Rao, 20 Dec 2026: "درخواست میں سے مربع فٹ، کل مربع فٹ حذف کر
   دیں، صرف مربع فٹ والا رقبہ درخواست کے اندر نظر نہ آئے۔" The
   درخواست is the revenue office's paper and it speaks the
   record's own units, so no square feet stand anywhere on it —
   neither the کل مربع فٹ line under each heir nor the SQ FT tail
   of the area itself. What is left under a marla is not thrown
   away, because a share quietly short by most of a marla would be
   a wrong درخواست; it is written in سرسائی, nine to the marla,
   which is how the record itself writes it. The shajra sheet, the
   screen tables and the بیانِ حلفی keep Rao's K · M · SQ FT;
   later the same day he had کل مربع فٹ taken off the shajra PDF
   too, and then off the بیانِ حلفی as well, screenshot of the
   2722500 SQ FT tail in hand. The بیانِ حلفی still writes its
   رقبہ in K · M · SQ FT; the summed کل مربع فٹ now lives on the
   screen alone, where the arithmetic is. */
function appAreaText(share){
  var t=totalSqFt(); if(!t||fzero(share)) return "";
  var a=areaParts(t*fnum(share));
  var sarsai=Math.round(a.sqft/(marlaStandard()/9)*100)/100;
  if(sarsai>=9){ sarsai=0; a.marla++; }
  if(a.marla>=20){ a.marla=0; a.kanal++; }
  var bits=[];
  if(a.kanal) bits.push(a.kanal+" کنال");
  if(a.marla || (a.kanal && sarsai)) bits.push(a.marla+" مرلہ");
  if(sarsai) bits.push(sqFtNum(sarsai)+" سرسائی");
  return bits.length ? bits.join("، ") : "0 مرلہ";
}
function appAreaCell(share){
  var a=appAreaText(share); if(!a) return "—";
  return '<span class="app-area">'+esc(a)+'</span>';
}
function docHolding(x,noSqFt){
  var f=x.f, bits=[];
  if(f("khewat")) bits.push(esc(f("khewat")));
  if(totalMarla()) bits.push(noSqFt
    ? "رقبہ "+appAreaCell(F(1))
    : "رقبہ "+totalAreaHtml());
  if(parseFloat(f("sihaam"))>0) bits.push("کھیوٹ کے کل سہام "+esc(f("sihaam")));
  return bits.join("، ");
}
function docSampleTag(){
  return SN_isTutorial()
    ? '<div class="doc-sample-tag no-print">نمونہ — Tutorial والے کیس سے بنا ہے۔ اصل کیس بھریں گے تو یہی کاغذ اسی کیس کے ڈیٹا سے خود ٹائپ ہو جائے گا۔</div>'
    : "";
}
/* The paper itself, with every screen-only strip taken out
   before the file is written. The Tutorial sample strip already
   carries no-print and the print rules hide it, and this is the
   second lock Rao asked for on 20 Dec 2026 — "یہ پرنٹنگ میں نہ
   آئے، یہ صرف ویو کے اندر آئے" — so the downloaded درخواست or
   بیانِ حلفی does not carry the line at all, whichever browser
   or printer opens it. */
function docPaperHtml(el){
  var clone=el.cloneNode(true);
  clone.querySelectorAll(".no-print").forEach(function(n){ n.remove(); });
  return clone.innerHTML;
}
function docCredit(){
  return '<div class="doc-maker">تیار کردہ · ڈیزائن و ایڈیٹر: <b>راؤ عتیق احمد خان</b>، تلمبہ · '
    +'<span class="ph">0300 6376316</span> · <span class="ph">0300 5557114</span><span class="doc-copyright">© راؤ عتیق احمد خان — جملہ حقوق محفوظ ہیں، اس کاغذ کا متن کاپی کرنا یا دوبارہ استعمال کرنا منع ہے</span></div>';
}
/* Rao, 20 Dec 2026, screenshot of the نمبردار و گواہ block in hand:
   "درخواست اور بیان حلفی سے گواہ حذف کردیں۔" The whole block is
   gone from both papers, whatever حیثیت the case chose — گواہ,
   نمبردار, کونسلر or چیئرمین, none of them signs the درخواست or
   the بیانِ حلفی any more, and the settings line above the papers
   no longer lists them either. The گواہان keep their place on the
   shajra sheet itself, which was not asked to change. */
/* Rao, 20 Dec 2026: "درخواست میں العارض کر کے ایک ہی وارث کا نام
   اور اس کی مکمل تفصیل دینی ہے جو حاضر وارث ہے اس کی بس، باقی اور
   کسی کی وہاں پہ انگوٹھے دستخط کی درخواست پہ ضرورت نہیں ہے، اور نہ
   ہی بیانِ حلفی پہ ضرورت ہے۔" One applicant only, on both papers:
   the حاضر وارث, identified in full from the shajra — name,
   parentage, standing, card, age, caste, residence and his own
   share — with the single signature or thumb line that belongs to
   him. The other heirs keep their place in the table above, where
   their shares are, and gain no signature box here, and Rao later
   took the نمبردار و گواہ block off both papers as well. The
   shajra sheet itself still carries every heir's
   signature, which is a different paper and was not asked to
   change. Nothing chosen yet means the same one block with pen
   lines, never a list of whoever happens to be in the tree. */
function docApplicantBlock(c,x,head,attendanceDate,noSign,brief){
  var f=x.f, p=x.present;
  var r=p.match ? c.results.get(p.match.id) : null;
  var rows=[];
  rows.push('<div><b>نام:</b> '+docBlank(p.name,"……………………")+'</div>');
  rows.push('<div><b>ولدیت / زوجیت:</b> '+docBlank(p.parentage)+'</div>');
  /* Rao, 20 Dec 2026: the present heir's two numbers belong on
     the right side — "درخواست میں حاضر وارث کا شناختی کارڈ نمبر
     شجرے سے خود اٹھایا ہے... اور اسی طرح حاضر وارث کا موبائل
     نمبر بھی... دونوں رائٹ سائیڈ پہ ہو جائیں." In this two-column
     detail the right column is where a reader of Urdu starts, so
     the شناختی کارڈ نمبر takes it first and the موبائل نمبر
     stands directly under it, with حیثیت and عمر across from
     them. Both papers carry the same block, so the بیانِ حلفی
     reads the same way, and the boxes above the papers right-align
     the very numbers they lift from the shajra. A pen line stays
     for a mobile nobody typed, the way the age already worked. */
  rows.push('<div><b>شناختی کارڈ نمبر:</b> '
    +(p.cnic?cnicHtml(p.cnic):"……………………")+'</div>');
  /* Rao, 20 Dec 2026, about the بیانِ حلفی: "بیانِ حلفی سے بھی صرف
     حاضر وارث کا نام، ولدیت، شناختی کارڈ نمبر اور موبائل نمبر رکھیں۔
     اور ساکن اس کا موضع، تحصیل، ضلع بس، باقی سب چیز مٹا دیں۔" Five
     things, then, and the block stops there: the name, the ولدیت, the
     card, and ساکن as موضع، تحصیل، ضلع, which is exactly what
     x.place already holds; later the same day he took the موبائل
     نمبر off this paper's writing too — "بیانِ حلفی کی تحریر سے
     موبائل نمبر حذف کریں" — so the brief block carries no mobile
     row and the opening sentence names none either, while the
     درخواست keeps the number where the office can reach him.
     حیثیت, عمر, قوم, the husband's or
     father's card, حصہ و سہام and تاریخِ حاضری all come off that
     paper. The درخواست keeps its full العارض, because he named the
     بیانِ حلفی and not that one, and the affidavit's own sentences
     still say whose heir he is and that he came in person, so nothing
     the stamp paper needs has actually been lost — only the rows
     repeating it. */
  if(!brief) rows.push('<div><b>حیثیت:</b> حاضر وارث'
    +(p.relation?"، "+esc(p.relation)+"ِ "+x.dec:"")+'</div>');
  if(!brief) rows.push('<div><b>موبائل نمبر:</b> '
    +(p.mobile?'<span class="ph" dir="ltr">'+esc(p.mobile)+'</span>':"……………………")+'</div>');
  if(!brief){
    rows.push('<div><b>عمر:</b> '+(p.age?esc(p.age)+" سال":"……… سال")+'</div>');
    if(p.match && p.match.refCnic)
      rows.push('<div><b>'+esc(refLabel(p.match.refType))+' کا '
        +esc(cnicLabel(p.match.refCnicType))+':</b> '+cnicHtml(p.match.refCnic)+'</div>');
    if(f("caste")) rows.push('<div><b>قوم:</b> '+esc(f("caste"))+'</div>');
  }
  rows.push('<div><b>ساکن:</b> '+docBlank(x.place)+'</div>');
  if(!brief && r && !fzero(r.share))
    rows.push('<div><b>حصہ و سہام:</b> <span class="frac">'+fstr(r.share)+'</span>، سہام '
      +(r.share.n*c.totalSihaam/r.share.d)+'/'+c.totalSihaam+' · '+pct(r.share)+'</div>');
  if(!brief && attendanceDate)
    rows.push('<div><b>تاریخِ حاضری:</b> <span class="made-when">'+esc(madeDateText())+'</span>'
      +'<span class="made-time">'+esc(madeTimeText())+'</span></div>');
  /* Rao, 20 Dec 2026, and he went the whole way this time: "درخواست
     میں وارثان کے دستخط اور نشانِ انگوٹھا سارے حذف کر دیں، جتنے
     وارثان کے نام لکھے ہوئے ہیں وہ دستخط والی جگہ پر شو ہی نہ
     ہوں۔" The درخواست never carried a grid of heirs — the one line
     on it was the حاضر وارث's own, under العارض — and that line goes
     now as well, so no heir's name stands anywhere near a signature
     on that paper. His detail stays whole and takes the width the
     line left. The بیانِ حلفی keeps its line, because there the
     حاضر وارث is the حلف دہندہ signing his own affidavit, and Rao
     named the درخواست and the shajra, not that one. */
  return '<div class="aff-attendance doc-applicant'+(noSign?" no-sign":"")+'">'
    +'<div class="aff-att-head">'+head+'</div>'
    +'<div class="aff-att-grid">'
    +(noSign ? "" : '<div class="sig aff-att-sign"><div class="line"></div>'
      +'<div class="sig-under">دستخط / انگوٹھے کا نشان — حاضر وارث</div></div>')
    +'<div class="doc-applicant-detail">'+rows.join("")+'</div>'
    +'</div></div>';
}
/* Rao, 20 Dec 2026: "شجرہ نسب درخواست اور بیانِ حلفی میں ایڈ کر
   دیں۔" The tree itself now stands on both papers where the heir
   table and the numbered list used to be — the same tree the sheet
   prints, shares and all — so whoever reads the درخواست or the
   بیانِ حلفی sees the family at a glance without opening the
   attachment. */
function docTree(c){
  return '<h3>شجرہ نسب</h3><div class="tree-box">'
    +(c.display.length?treeSvg(c,true):'<p style="text-align:center;color:#777">وارثان شامل کرنے پر شجرہ یہاں چھپے گا</p>')
    +'</div>';
}
function renderApplication(c,x){
  var f=x.f, p=x.present;
  var circle=[ "حلقہ پٹوار خانہ "+docBlank(docHalqa()), "سرکل / قانون گوئی "+docBlank(f("circle")),
               "تحصیل "+docBlank(f("tehsil")), "ضلع "+docBlank(f("district")) ].join("، ");
  var from=p.name
    ? '<b>'+esc(p.name)+'</b>'+(p.parentage?" "+esc(p.parentage):"")
      +(p.relation?"، "+esc(p.relation):"")
      +(p.cnic?"، شناختی کارڈ نمبر "+cnicHtml(p.cnic):"")
      +' — حاضر وارث، بابت جملہ وارثانِ '+x.dec+' مذکور'
      +(x.place?"، ساکن "+esc(x.place):"")
    : '……………………، حاضر وارثِ '+x.dec+' <b>'+esc(x.deceased)+'</b>، بابت جملہ وارثان'
      +(x.place?"، ساکن "+esc(x.place):"");
  /* Rao, 20 Dec 2026, screenshot in hand: the heir table on the
     درخواست — نمبر شمار، نام وارث مع شناختی کارڈ، رشتہ، حصہ و
     سہام، رقبہ — comes off the PDF altogether. The attached shajra
     already carries every heir with his share, sihaam and area, so
     the application only points at it instead of repeating the
     whole table. The maslak prompt still stands when no maslak is
     chosen, because then the paper has no shares anywhere. */
  var table=(c.display.length && !c.maslak) ? maslakPromptHtml(true) : "";
  var h=docSampleTag()
    +'<div class="doc-date-row"><span>درخواست برائے انتقالِ وراثت</span>'
    +'<span>مورخہ: <span class="made-when">'+esc(madeDateText())+'</span>'
    +'<span class="made-time">'+esc(madeTimeText())+'</span></span></div>'
    /* Rao, 20 Dec 2026: "درخواست سے ٹکٹ کی جگہ حذف کریں۔" The
       dashed ٹکٹ چسپاں کریں box that stood beside the address is
       gone from the paper altogether, so بخدمت جناب تحصیلدار and
       the منجانب line under it take the head of the درخواست at
       the full width and the statement gains the room. */
    +'<div class="app-head"><div class="app-address">'
    +'<p class="app-to">بخدمت جناب تحصیلدار صاحب / ریونیو افسر،</p>'
    +'<p class="app-circle">'+circle+'</p>'
    +'</div></div>'
    +'<div class="app-address app-from-row">'
    +'<p class="app-from"><b>منجانب:</b> '+from+'</p>'
    +'</div>'
    +'<div class="app-subject"><b>عنوان: مراد کرائے جانے انتقالِ وراثت بحق وارثین</b>'
    +'<span>ترکہ '+x.dec+' '+esc(x.deceased)
    +(f("mauza")?"، "+esc(/^(موضع|چک)(\s|$)/.test(f("mauza"))?f("mauza"):"موضع "+f("mauza")):"")
    +(f("hadbast")?" حدبست نمبر "+esc(f("hadbast")):"")
    +(f("khewat")?"، "+esc(f("khewat")):"")
    +(f("intiqal")?"، انتقال نمبر "+esc(f("intiqal")):"")+'</span></div>'
    +'<p class="app-salute">جنابِ عالی!</p>'
    +'<p class="app-para">مؤدبانہ گزارش ہے کہ:</p>'
    +'<ol class="app-paras">'
    +'<li>یہ کہ '+x.dec+' <b>'+esc(x.deceased)+'</b>'
    +(f("mother")?"، والدہ "+esc(f("mother")):"")
    +(f("caste")?"، قوم "+esc(f("caste")):"")
    +(x.place?"، ساکن "+esc(x.place):"")
    +(f("cnic")?"، شناختی کارڈ نمبر "+cnicHtml(f("cnic")):"")
    +(x.death?" مورخہ "+x.death+" کو":"")
    +' وفات پا '+(x.female?"گئی تھیں":"گئے تھے")
    +(c.maslak?"۔ "+x.dec+" کا مسلک "+esc(MASLAKS[c.maslak].label)+" تھا، اس لیے حصوں کی تقسیم "+esc(x.law)+" کے مطابق کی گئی ہے":"")
    +'۔</li>'
    +'<li>یہ کہ '+x.dec+' کے نام '
    +(f("mauza")?esc(/^(موضع|چک)(\s|$)/.test(f("mauza"))?f("mauza"):"موضع "+f("mauza")):"موضع ………………")
    +(f("hadbast")?" حدبست نمبر "+esc(f("hadbast")):"")
    +(f("tehsil")?"، تحصیل "+esc(f("tehsil")):"")
    +(f("district")?"، ضلع "+esc(f("district")):"")
    +' کے ریکارڈِ مال میں '+(docHolding(x,true)||"کھیوٹ / کھاتہ ………………، رقبہ ………………")
    +' مالکانہ حیثیت میں درج ہے، جس کا انتقالِ وراثت ابھی تک وارثان کے نام درج نہیں ہوا۔</li>'
    +'<li>یہ کہ '+x.dec+' کے '+x.heirsWord+' صرف وہی ہیں جو ساتھ منسلک شجرہ نسب میں درج ہیں، ان کے علاوہ کوئی وارث موجود نہیں اور نہ ہی کوئی وارث چھپایا گیا ہے۔ شجرہ نسب نیچے درج ہے، اور ہر وارث کا حصہ، سہام اور رقبہ منسلک شجرہ شیٹ میں درج ہے۔</li>'
    +'</ol>'
    +table
    +docTree(c)
    +(x.noShare.length
        ? '<p class="app-noshare">شجرے میں درج درج ذیل کو اس ترکہ سے حصہ نہیں ملا، وجہ شجرہ شیٹ پر درج ہے: '
          +x.noShare.map(function(d){ return esc(d.name)+" ("+esc(d.label)+")" }).join("، ")+'۔</p>' : "")
    +'<ol class="app-paras" start="4">'
    +'<li>لہٰذا استدعا ہے کہ پٹواری حلقہ '+(docHalqa()?esc(docHalqa()):"………………")
    +' کو رپورٹ، تصدیقِ شجرہ اور فردِ ملکیت کی جانچ کا حکم دیا جائے، اور ریکارڈِ مال میں '+x.dec
    +' کے نام کا اندراج خارج کر کے منسلک شجرہ نسب میں درج سہام کے مطابق جملہ وارثان کے نام انتقالِ وراثت درج و منظور فرمایا جائے۔ مجھے اس تقسیم پر کوئی اعتراض نہیں، اور اگر میرا بیان غلط ثابت ہو تو میں قانونی کارروائی '+(p.female?"کی ذمہ دار ہوں گی":"کا ذمہ دار ہوں گا")+'۔</li>'
    +'</ol>'
    +'<p class="app-thanks">عین نوازش ہوگی۔</p>'
    +'<div class="app-enclosures"><b>منسلکات:</b>'
    +[{t:"شجرہ نسب"},{t:"کمپیوٹرائزڈ وفات سرٹیفکیٹ", on:!!state.fields.deathCert},
      {t:x.dec+" کا نادرا FRC (فیملی رجسٹریشن سرٹیفکیٹ)", on:!!frcInfo()},
      {t:"وارثان کے شناختی کارڈوں کی نقول"},
      {t:"فردِ ملکیت / جمعبندی کی نقل"},{t:"بیانِ حلفی حاضر وارث (اسٹامپ پیپر پر)"},
      /* Rao, 20 Dec 2026: اخبار اشتہار stands among the منسلکات too,
         with a check box of its own — ticked by itself when its
         option up in the papers' settings is ticked, empty for
         the pen when it is not, exactly like the وفات سرٹیفکیٹ. */
      {t:"اخبار اشتہار", on:!!state.fields.newspaperAd}]
      .map(function(s){ return '<span><i class="'+(s.on?"on":"")+'" aria-hidden="true"></i>'+esc(s.t)+'</span>' }).join("")
    +'</div>'
    +docApplicantBlock(c,x,"العارض — حاضر وارث",false,true)
    +'<div class="app-office"><b>برائے دفتر:</b>'
    +'<span>موصول نمبر: ………………</span><span>تاریخِ وصولی: ………………</span>'
    +'<span class="app-office-wide">حکمِ تحصیلدار / ریونیو افسر: …………………………………………………………………………………………</span>'
    +'<span class="app-office-wide">رپورٹ پٹواری حلقہ: …………………………………………………………………………………………</span>'
    +'</div>'
    +docCredit();
  document.getElementById("applicationSheet").innerHTML=h;
}
function renderAffidavit(c,x){
  var f=x.f, p=x.present, pf=p.female;
  /* the same things in the opening sentence, Rao 20 Dec 2026:
     نام، ولدیت، ساکن موضع تحصیل ضلع اور شناختی کارڈ. قوم, عمر and
     later the موبائل نمبر came off this paper with the rows below,
     so they do not stay
     behind up here either; whose heir he is stays, because the
     sentence after it is about exactly that. */
  var who=(pf?"مسماۃ ":"مسمی ")+'<b>'+docBlank(p.name,"……………………")+'</b>'
    +" "+(p.parentage?esc(p.parentage):(pf?"دختر / زوجہ ……………………":"ولد ……………………"))
    +(p.relation?"، "+esc(p.relation)+"ِ "+x.dec:"")
    +(x.place?"، ساکن "+esc(x.place):"")
    +"، شناختی کارڈ نمبر "+(p.cnic?cnicHtml(p.cnic):"……………………");
  /* Rao, 20 Dec 2026, screenshot in hand: the numbered heir list
     box comes off the بیانِ حلفی PDF too, like the table came off
     the درخواست. The attached shajra carries every heir with his
     share and sihaam; this paper only points at it. */
  var h=docSampleTag()
    +'<div class="stamp-space" aria-label="اسٹامپ پیپر کی جگہ، اوپر ڈھائی انچ خالی">'
    +'<span class="stamp-label no-print">اسٹامپ پیپر کی جگہ — اوپر ڈھائی انچ خالی چھوڑے گئے ہیں، بیانِ حلفی اس کے نیچے سے شروع ہوتا ہے۔ پرنٹ میں یہ جگہ بالکل خالی نکلے گی۔</span></div>'
    +'<h2 class="aff-title">بیانِ حلفی</h2>'
    +'<p class="aff-sub">برائے انتقالِ وراثتِ ترکہ '+x.dec+' '+esc(x.deceased)
    +(f("mauza")?"، "+esc(/^(موضع|چک)(\s|$)/.test(f("mauza"))?f("mauza"):"موضع "+f("mauza")):"")
    +(f("tehsil")?"، تحصیل "+esc(f("tehsil")):"")
    +(f("district")?"، ضلع "+esc(f("district")):"")+'</p>'
    +'<p class="app-para">میں '+who+'، حاضر وارثِ '+x.dec+' مذکور، خدا تعالیٰ کو حاضر ناظر جان کر حلفاً بیان '
    +(pf?"کرتی":"کرتا")+' ہوں کہ:</p>'
    +'<ol class="app-paras">'
    +'<li>یہ کہ '+x.dec+' <b>'+esc(x.deceased)+'</b>'
    +(f("caste")?"، قوم "+esc(f("caste")):"")
    +(x.place?"، ساکن "+esc(x.place):"")
    +(x.death?" مورخہ "+x.death+" کو":"")
    +' وفات پا '+(x.female?"گئی تھیں":"گئے تھے")
    +(c.maslak?"، اور ان کا مسلک "+esc(MASLAKS[c.maslak].label)+" تھا":"")+'۔</li>'
    +'<li>یہ کہ میں '+(p.relation?x.dec+" "+(pf?"کی ":"کا ")+esc(p.relation):"وارثان میں سے ایک")
    +' ہوں اور اسی حیثیت میں بذاتِ خود حاضر ہو کر شجرہ نسب بنوایا ہے اور انتقالِ وراثت کی درخواست دے '
    +(pf?"رہی":"رہا")+' ہوں۔ اس بیانِ حلفی کے آخر میں میری حاضری، دستخط اور شناختی کارڈ نمبر درج ہے۔</li>'
    +'<li>یہ کہ '+x.dec+' کے '+x.heirsWord+' صرف وہی ہیں جو منسلک شجرہ نسب میں درج ہیں، ان کے علاوہ کوئی وارث موجود نہیں'
    +(c.maslak?"، اور حصے "+esc(x.law)+" کے مطابق نکالے گئے ہیں":"")+'۔ شجرہ نسب نیچے درج ہے۔</li>'
    +'</ol>'
    +docTree(c)
    +'<ol class="app-paras" start="4">'
    +(frcInfo()
        ? '<li>یہ کہ '+x.dec+' کا نادرا سے جاری شدہ فیملی رجسٹریشن سرٹیفکیٹ '
          +'<span class="en" dir="ltr">FRC</span>'
          +' اس بیانِ حلفی کے ساتھ منسلک ہے، اور منسلک شجرے میں درج وارثان اسی سرٹیفکیٹ کے مطابق ہیں؛ '
          +'اس میں درج کسی وارث کو چھپایا نہیں گیا اور نہ ہی کوئی اضافی وارث شامل کیا گیا ہے۔</li>'
        : "")
    +'<li>یہ کہ '+x.dec+' کے نام '
    +(f("mauza")?esc(/^(موضع|چک)(\s|$)/.test(f("mauza"))?f("mauza"):"موضع "+f("mauza")):"موضع ………………")
    +(f("hadbast")?" حدبست نمبر "+esc(f("hadbast")):"")
    +' کے ریکارڈِ مال میں '+(docHolding(x)||"کھیوٹ / کھاتہ ………………، رقبہ ………………")
    +' درج ہے، اور یہی جائیداد منسلک شجرے میں درج وارثان کے نام انتقال ہونا ہے۔</li>'
    +'<li>یہ کہ میرے علم کے مطابق کوئی وارث چھپایا نہیں گیا'
    +(state.fields.affNoWill ? '، '+x.dec+' نے اس جائیداد کی کوئی وصیت نہیں کی' : "")
    +(state.fields.affNoDispute ? '، اور اس تقسیم پر وارثان کے درمیان کوئی تنازع موجود نہیں' : "")
    +'۔ اگر بعد میں کوئی بات اس بیان کے خلاف ثابت ہوئی تو اس کی تمام تر ذمہ داری مجھ پر ہوگی اور محکمہ مال میرے خلاف قانونی کارروائی کا حق دار ہوگا۔</li>'
    +'</ol>'
    +'<p class="app-para">لہٰذا یہ بیانِ حلفی لکھ دیا ہے تاکہ سند رہے اور بوقتِ ضرورت کام آئے۔</p>'
    +'<p class="aff-verify"><b>تصدیق:</b> تصدیق کی جاتی ہے کہ اس بیانِ حلفی کے تمام مندرجات میرے علم و یقین کے مطابق درست اور سچ ہیں، اور میں نے کوئی بات چھپائی نہیں ہے۔</p>'
    +docApplicantBlock(c,x,"حاضری حاضر وارث — حلف دہندہ",true,false,true)
    /* Rao, 20 Dec 2026: "نادرا فیملی سرٹیفکیٹ کا already لگا ہوا
       ہے، آپ نے وفات سرٹیفکیٹ کا چیک لگانا ہے بس۔ یہ اوپر بھی اس
       کا چیک خانہ آٹومیٹک آ جائے۔" So the foot of the بیانِ حلفی
       always carries its منسلک line now: the deceased's NADRA FRC
       exactly as it already stood when that option is on, and
       beside it the وفات سرٹیفکیٹ with a check box of its own in
       front of it. The same check box stands up in the papers'
       options, and ticking it there ticks this one by itself,
       here and among the درخواست's منسلکات alike; left unticked,
       the box prints empty for the pen. Later the same day Rao
       asked for the same treatment for the اخبار اشتہار —
       "بیانِ حلفی میں منسلک میں اخبار اشتہار کا چیک بنا دیں" — so
       it stands in this منسلک line too, with its own check box,
       ticked by itself when its option up in the papers' settings
       is ticked and empty for the pen when it is not, exactly the
       way it already behaves among the درخواست's منسلکات. */
    +'<div class="app-enclosures"><b>منسلک:</b>'
    +(frcInfo()
        ? '<span><i class="on" aria-hidden="true"></i>'
          +x.dec+' کا نادرا <span class="en" dir="ltr">FRC</span> (فیملی رجسٹریشن سرٹیفکیٹ)</span>'
        : "")
    +'<span><i class="'+(state.fields.deathCert?"on":"")+'" aria-hidden="true"></i>'
    +x.dec+' کا وفات سرٹیفکیٹ</span>'
    +'<span><i class="'+(state.fields.newspaperAd?"on":"")+'" aria-hidden="true"></i>'
    +'اخبار اشتہار</span></div>'
    +docCredit();
  document.getElementById("affidavitSheet").innerHTML=h;
}
function renderDocuments(c){
  var x=docCommon(c);
  renderApplication(c,x);
  renderAffidavit(c,x);
  /* the handful of boxes this tab carries for the two papers — حلقہ,
     سرکل, the حاضر وارث and the two things the shajra itself does
     not hold, an age and a parentage it cannot work out — write
     straight into the case, so the case form and these papers can
     never hold two different answers */
  /* Rao, 20 Dec 2026: the حاضر وارث's data fills itself in here —
     "حاضر وارث کا یہ آٹومیٹک آپ نے فل کرنا ہے... شناختی کارڈ وہیں سے
     آپ نے خود فل کرنا ہے اور ولدیت کا جو ہے وہ خود اٹھا کے فل کرنا
     ہے اور حاضر وارث کی عمر جو ہے نا وہ مینوئل رہنے دیں۔" So these
     boxes show the very values the papers will print: the حلقہ from
     the موضع, the card and the ولدیت lifted from the shajra entry
     the name matches. The card and ولدیت boxes stay editable for
     the case the tree cannot settle, and picking a different heir
     lifts that heir's own data afresh; the age is manual, always,
     because the shajra does not hold it. */
  var docBox={app_halqa:docHalqa(), app_circle:state.fields.circle||"",
    app_presentHeir:state.fields.presentHeir||"",
    app_presentHeirCnic:x.present.cnic||"",
    app_presentHeirParentage:/…/.test(x.present.parentage||"") ? "" : (x.present.parentage||""),
    app_presentHeirAge:state.fields.presentHeirAge||"",
    app_presentHeirMobile:state.fields.presentHeirMobile||""};
  Object.keys(docBox).forEach(function(id){
    var el=document.getElementById(id);
    if(el && document.activeElement!==el) el.value=docBox[id];
  });
  var frcBox=document.getElementById("app_frc");
  if(frcBox) frcBox.checked=!!state.fields.frc;
  var deathCertBox=document.getElementById("app_deathCert");
  if(deathCertBox) deathCertBox.checked=!!state.fields.deathCert;
  var newspaperAdBox=document.getElementById("app_newspaperAd");
  if(newspaperAdBox) newspaperAdBox.checked=!!state.fields.newspaperAd;
  [["app_noWill","affNoWill"],["app_noDispute","affNoDispute"]].forEach(function(pair){
    var el=document.getElementById(pair[0]);
    if(el) el.checked=!!state.fields[pair[1]];
  });
  /* This line shows who the papers have lifted from the case, so
     the auto-fill is visible before either paper is even opened.
     Since Rao took the نمبردار و گواہ block off both papers on
     20 Dec 2026, only the حاضر وارث stands here; the گواہان belong
     to the shajra sheet alone now, so listing them above these
     papers would only promise lines that never print. */
  var aw=document.getElementById("docAutoWitnesses");
  if(aw){
    aw.innerHTML='<b class="doc-auto-head">کیس اور وارثان والے ٹیب سے خود بھرے ہوئے</b>'
      +'<span><b>حاضر وارث:</b> '
      +(x.present.name
          ? esc(x.present.name)
            +(/…/.test(x.present.parentage||"")||!x.present.parentage?"":" "+esc(x.present.parentage))
            +(x.present.relation?"، "+esc(x.present.relation):"")
            +(x.present.cnic?'، شناختی کارڈ '+cnicHtml(x.present.cnic):'، شناختی کارڈ شجرے میں نہیں ملا')
          : 'ابھی نہیں چنا، اوپر والے خانے یا کیس میں نام چنیں تو اس کا سارا ڈیٹا خود آ جائے گا')
      +'</span>';
  }
  var status=document.getElementById("docStatus");
  if(status){
    var missing=[];
    if(!field("name")) missing.push(x.dec+" کا نام");
    if(!c.maslak) missing.push("مسلک");
    if(!c.display.length) missing.push("وارثان");
    if(!field("circle")) missing.push("سرکل");
    if(!field("mauza")) missing.push("موضع");
    if(!field("khewat")) missing.push("کھیوٹ / کھاتہ");
    if(!totalMarla()) missing.push("رقبہ");
    if(!x.present.name) missing.push("حاضر وارث");
    else if(!x.present.cnic) missing.push("حاضر وارث کا شناختی کارڈ نمبر");
    status.innerHTML=(SN_isTutorial()
        ? "<b>یہ Tutorial والے کیس کا نمونہ ہے۔</b> "
        : "")
      +(missing.length
          ? "ابھی خالی ہیں: <b>"+esc(missing.join("، "))+"</b>۔ یہ شجرے یا اوپر والے خانوں میں بھریں تو درخواست اور بیانِ حلفی میں خود آ جائیں گے، ورنہ ہاتھ سے لکھنے کی لائن رہ جائے گی۔"
          : "<b>دونوں کاغذ مکمل ہیں۔</b> شجرے میں کچھ بدلیں گے تو یہ اسی وقت خود بدل جائیں گے۔");
  }
  layoutDocPreview();
}
/* The two papers stand on the screen the way the shajra does: the
   whole page at once on the same desk, at the chosen paper's real
   size, with بڑا کر کے پڑھیں for reading it closely. The
   application carries the same one-page fit the sheet does; the
   affidavit is never fitted, because its two and a half blank inches have to
   stay two and a half inches, so a very large family simply runs onto a
   second plain page the way a real stamp paper would. */
function layoutDocPreview(){
  var stage=document.getElementById("docStage");
  if(!stage || stage.hidden || docView==="sheet") return;
  var pane=stage.closest("[data-pane]");
  if(pane && pane.hidden) return;
  var el=document.getElementById(docView==="affidavit" ? "affidavitSheet" : "applicationSheet");
  var pg=document.getElementById("docPage");
  if(!el || !pg) return;
  var page=PAPER_PX.legal, margin=page.m||FULL_MARGIN;
  el.dataset.paper="legal";
  pg.style.width=page.w+"px";
  pg.style.padding=margin+"px";
  var fit=parseFloat(el.style.getPropertyValue("--sheet-fit"))||1;
  var useFit=docPreviewMode==="page" ? fit : 1;
  el.style.width=((page.w-margin*2)/useFit)+"px";
  el.style.zoom=useFit;
  pg.style.transform="none";
  var elH=el.getBoundingClientRect().height;
  var pageH=docPreviewMode==="page" ? Math.max(page.h, elH+margin*2) : elH+margin*2;
  pg.style.height=pageH+"px";
  var room=stage.clientWidth-32;
  var tabsH=document.querySelector(".tabs").offsetHeight;
  stage.style.scrollMarginTop=(tabsH+4)+"px";
  var scale=room/page.w;
  if(docPreviewMode==="page") scale=Math.min(scale,(window.innerHeight-tabsH-56)/pageH);
  scale=Math.max(scale,.08);
  pg.style.transform="scale("+scale+")";
  var holder=document.getElementById("docScale");
  holder.style.width=Math.round(page.w*scale)+"px";
  holder.style.height=Math.round(pageH*scale)+"px";
  var meta=document.getElementById("docMeta");
  if(meta) meta.innerHTML=(docView==="affidavit"
      ? "بیانِ حلفی · لیگل کے ایک صفحے پر فٹ، اوپر ڈھائی انچ اسٹامپ پیپر کے لیے خالی"
      : "درخواست برائے انتقالِ وراثت · لیگل کے ایک صفحے پر فٹ")
    +' · کاغذ '+page.label+' <span class="en">'+page.en+'</span> · منظر <span class="en">'
    +Math.round(scale*100)+'%</span>'
    +(docPreviewMode==="page"?" · پورا صفحہ سامنے ہے":" · چوڑائی بھری ہوئی ہے، نیچے سکرول کر کے پڑھیں");
}
function showDocView(view){
  docView=(view==="application"||view==="affidavit") ? view : "sheet";
  document.querySelectorAll("[data-doc-view]").forEach(function(b){
    b.setAttribute("aria-selected", b.dataset.docView===docView ? "true" : "false");
  });
  document.body.classList.toggle("print-doc-application", docView==="application");
  document.body.classList.toggle("print-doc-affidavit", docView==="affidavit");
  var sheetControls=document.getElementById("docSheetControls");
  var paperControls=document.getElementById("docPaperControls");
  var stage=document.getElementById("docStage");
  sheetControls.hidden=docView!=="sheet";
  paperControls.hidden=docView==="sheet";
  /* the لیگل / اے فور picker is the shajra sheet's own; the two
     documents stand on Legal whatever it says, so it steps aside
     while either of them is open and their Legal setting shows in
     its place */
  var picker=document.querySelector(".paper-picker");
  if(picker) picker.hidden=docView!=="sheet";
  var paperHint=document.getElementById("paperHint");
  if(paperHint) paperHint.hidden=docView!=="sheet";
  if(typeof syncPrintPageStyle==="function") syncPrintPageStyle();
  stage.hidden=docView==="sheet";
  document.getElementById("applicationSheet").hidden=docView!=="application";
  document.getElementById("affidavitSheet").hidden=docView!=="affidavit";
  var dl=document.getElementById("btnDownloadDoc");
  if(dl) dl.textContent=docView==="affidavit"
    ? "بیانِ حلفی کی PDF / پرنٹ فائل ڈاؤن لوڈ کریں"
    : "درخواست کی PDF / پرنٹ فائل ڈاؤن لوڈ کریں";
  var pr=document.getElementById("btnPrintDoc");
  if(pr) pr.textContent=docView==="affidavit"
    ? "بیانِ حلفی پرنٹ کریں" : "درخواست پرنٹ کریں";
  if(docView==="sheet"){
    document.getElementById("fullStage").hidden=fullMode==="read";
    document.getElementById("sheet").hidden=fullMode!=="read";
    fitSheetToPaper(); applyFullMode(fullMode);
  }else{
    document.getElementById("fullStage").hidden=true;
    document.getElementById("sheet").hidden=true;
    fitSheetToPaper(document.getElementById(docView==="affidavit" ? "affidavitSheet" : "applicationSheet"));
    layoutDocPreview();
  }
}

/* ================================================================
   Inside the print tab: the whole sheet as one real page. The page carries the
   chosen paper's own size and margins, and the sheet inside it
   wears the same zoom the print fit measured, so this is the page
   that will come out of the printer, not an approximation of it.
   "پورا صفحہ" shrinks that page until all of it stands on the
   screen at once; "بڑا کر کے پڑھیں" fills the width instead.
   ================================================================ */
var PAPER_PX={legal:{w:816,h:1344,m:38,label:"لیگل",en:"Legal 8.5 \u00d7 14 inch"},
              a4:{w:794,h:1123,m:30,label:"اے فور",en:"A4 210 \u00d7 297 mm"}};
var FULL_MARGIN=38;   /* 10 mm at 96 dpi; A4 carries its own 8 mm in PAPER_PX */
var fullMode="page";
/* Rao, 20 Dec 2026: the whole sheet lives inside the print tab now,
   not in a tab of its own. Three ways of looking at the one sheet sit
   under the paper picker: the whole page at once, the page filling
   the width, and the sheet at screen size for comfortable reading.
   Whichever is showing, paper and the download always take #sheet. */
function applyFullMode(mode){
  fullMode=(mode==="width"||mode==="read")?mode:"page";
  document.querySelectorAll("[data-full-mode]").forEach(function(x){
    x.setAttribute("aria-pressed", x.dataset.fullMode===fullMode ? "true" : "false");
  });
  var stage=document.getElementById("fullStage"), sheet=document.getElementById("sheet");
  stage.hidden=fullMode==="read";
  sheet.hidden=fullMode!=="read";
  if(fullMode==="read"){
    var page=PAPER_PX[paperSize()], meta=document.getElementById("fullMeta");
    if(meta) meta.innerHTML='کاغذ '+page.label+' <span class="en">'+page.en+'</span> · شیٹ سکرین کے سائز پر ہے، پرنٹ پھر بھی اسی کاغذ کے ایک صفحے پر آئے گا';
  } else layoutFullSheet();
}
function layoutFullSheet(){
  var stage=document.getElementById("fullStage");
  if(!stage || stage.hidden || stage.closest("[data-pane]").hidden) return;
  var page=PAPER_PX[paperSize()];
  var fit=parseFloat(document.getElementById("sheet").style.getPropertyValue("--sheet-fit"))||1;
  var sheet=document.getElementById("fullSheet"), pg=document.getElementById("fullPage");
  var margin=page.m||FULL_MARGIN;
  sheet.dataset.paper=paperSize();
  pg.style.width=page.w+"px";
  pg.style.padding=margin+"px";
  /* "پورا صفحہ" is the real paper page as it will print: the sheet is
     laid out wider by the factor the print fit zooms it down, so it
     stands at the full text width with smaller type, the way Rao
     asked for A4, rather than shrinking into a column in the middle.
     "بڑا کر کے پڑھیں" drops that fit, so the sheet fills the width at
     its natural size and the page grows to hold it. */
  sheet.style.width=((page.w-margin*2)/(fullMode==="page" ? fit : 1))+"px";
  sheet.style.zoom=fullMode==="page" ? fit : 1;
  var pageH=fullMode==="page" ? page.h : sheet.offsetHeight+margin*2;
  pg.style.height=pageH+"px";
  var room=stage.clientWidth-20;
  /* the tabs stay stuck to the top, and on a phone they are three rows
     tall, so the page has to fit under them rather than behind them */
  var tabsH=document.querySelector(".tabs").offsetHeight;
  stage.style.scrollMarginTop=(tabsH+4)+"px";
  var scale=room/page.w;
  if(fullMode==="page") scale=Math.min(scale,(window.innerHeight-tabsH-56)/pageH);
  scale=Math.max(scale,.08);
  pg.style.transform="scale("+scale+")";
  var holder=document.getElementById("fullScale");
  holder.style.width=Math.round(page.w*scale)+"px";
  holder.style.height=Math.round(pageH*scale)+"px";
  var meta=document.getElementById("fullMeta");
  if(meta) meta.innerHTML='کاغذ '+page.label+' <span class="en">'+page.en+'</span> · منظر <span class="en">'
    +Math.round(scale*100)+'%</span>'+(fullMode==="page"?" · پورا صفحہ سامنے ہے":" · چوڑائی بھری ہوئی ہے، نیچے سکرول کر کے پڑھیں");
}

/* ================================================================
   Quick calculator
   ================================================================ */
var quick={gender:"male",maslak:"hanafi",counts:{wife:1,son:2,daughter:1,mother:1}};
function quickRels(){
  return Object.keys(RELS).filter(function(k){
    return !RELS[k].gender || RELS[k].gender===quick.gender;
  });
}
function renderQuick(){
  SN_quickDeferred=false;
  /* RESET rebuilds quick without a maslak, and ہندو must never land
     here at all, so anything the engines do not know counts as حنفی
     with its tab lit rather than crashing on a missing label */
  if(!MASLAKS[quick.maslak]){
    quick.maslak="hanafi";
    document.querySelectorAll("[data-quick-maslak]").forEach(function(x){
      x.setAttribute("aria-pressed", x.dataset.quickMaslak==="hanafi" ? "true" : "false") });
  }
  document.getElementById("quickGrid").innerHTML=quickRels().map(function(k){
    var n=quick.counts[k]||0;
    return '<div class="stepper'+(n?" on":"")+'"><span class="lab">'+RELS[k].label+'</span>'
      +'<span class="ctl"><button type="button" data-q="-1:'+k+'" aria-label="'+RELS[k].label+' کم کریں">−</button>'
      +'<span class="cnt">'+n+'</span>'
      +'<button type="button" data-q="1:'+k+'" aria-label="'+RELS[k].label+' بڑھائیں">+</button></span></div>';
  }).join("");
  var people=[];
  quickRels().forEach(function(k){
    var n=quick.counts[k]||0;
    for(var i=0;i<n;i++) people.push({id:k+i,relation:k,
      name:RELS[k].label.split(" (")[0]+(n>1?" "+(i+1):"")});
  });
  var el=document.getElementById("quickResult");
  if(!people.length){
    el.innerHTML='<h3>حصے</h3><p class="hint">بائیں طرف سے وارثوں کی تعداد بڑھائیں، حصے یہاں نکل آئیں گے۔</p>';
    return;
  }
  var calc=calculateByMaslak(quick.maslak,people);
  var L=1; people.forEach(function(p){var r=calc.results.get(p.id); if(!fzero(r.share)) L=lcm(L,r.share.d)});
  if(!fzero(calc.unallocated)) L=lcm(L,calc.unallocated.d);
  var h='<h3>حصے، کل سہام '+L+'</h3><p class="hint">قانون: <b>'+esc(MASLAKS[quick.maslak].label)+'</b></p>'
    +(calc.awl?'<p class="hint">اس مسئلے میں عول ہوا ہے۔</p>':calc.radd?'<p class="hint">اس مسئلے میں ردّ ہوا ہے۔</p>':"");
  people.forEach(function(p){
    var r=calc.results.get(p.id);
    if(fzero(r.share)){
      h+='<div class="bar-row"><div class="bl"><span>'+esc(p.name)+'</span><b>—</b></div>'
        +'<div class="fine">'+esc(r.reason)+'</div></div>';
    } else {
      h+='<div class="bar-row"><div class="bl"><span>'+esc(p.name)+' <span class="fine">سہام '+(r.share.n*L/r.share.d)+'</span></span>'
        +'<b>'+fstr(r.share)+' · '+pct(r.share)+'</b></div>'
        +'<div class="bar"><i style="width:'+Math.max(2,fnum(r.share)*100)+'%"></i></div>'
        +'<div class="fine">'+esc(r.reason)+'</div></div>';
    }
  });
  if(!fzero(calc.unallocated))
    h+='<div class="note-box">بقایا <span class="frac">'+fstr(calc.unallocated)+'</span> کا کوئی وارث نہیں، اس کا فیصلہ اسی مسلک کے قانون کے مطابق ہوگا۔</div>';
  el.innerHTML=h;
}

/* ================================================================
   Wiring
   ================================================================ */
var FIELD_IDS=["name","father","mother","caste","death","cnic","mauza","hadbast","tehsil","district",
               "halqa","circle","khewat","intiqal","presentHeir","presentHeirCnic","presentHeirMobile","kanal","marla","sqft","sqftTotal","marlaStd","marlaStdCustom","sihaam","value","w1","w1cnic","w2","w2cnic"];
var editingId=null;

function syncForm(){
  /* a case arriving on the screen — opened, copied, Tutorial, RESET or
     a new one — always ends the Hindu guidance view, because every one
     of those roads comes through here and none of them is a Hindu case */
  setHinduMode(false);
  /* cases saved before square feet existed have no standard and no sq ft;
     a hand-typed standard keeps its own box, and any other figure a case
     carries becomes that case's manual standard instead of being lost */
  if(state.fields.marlaStd!=="custom" && MARLA_STANDARDS.indexOf(parseFloat(state.fields.marlaStd))<0){
    var savedStd=parseFloat(state.fields.marlaStd);
    if(isFinite(savedStd) && savedStd>0 && savedStd<=10000){
      state.fields.marlaStdCustom=String(savedStd); state.fields.marlaStd="custom";
    } else state.fields.marlaStd="272.25";
  }
  migrateArea();
  /* the deleted husband boxes leave nothing behind: a case saved while
     they still stood there opens without their values, so the name and
     card cannot come back on the print sheet or in a search */
  delete state.fields.husband; delete state.fields.husbandCnic;
  delete state.fields.husbandCnicType;
  /* the maslak decides the law, so tapping one recounts the whole
     case at once, shares, references and the print sheet together */
  document.querySelectorAll("[data-maslak]").forEach(function(b){
    b.addEventListener("click",function(){
      /* ہندو opens the guidance and touches nothing in the case; the
         other three close it again, including the maslak the case
         already had, which is how a filled case comes straight back */
      if(b.dataset.maslak==="hindu"){ openHinduGuidance(); return; }
      if(!hinduMode && state.fields.maslak===b.dataset.maslak) return;
      setHinduMode(false);
      state.fields.maslak=b.dataset.maslak;
      renderAll();
      toast("مسلک "+MASLAKS[b.dataset.maslak].label+" منتخب ہو گیا، حصے اسی قانون سے نکلے ہیں");
    });
  });
  document.querySelectorAll("[data-quick-maslak]").forEach(function(b){
    b.addEventListener("click",function(){
      /* the quick calculator carries the same four tabs, and ہندو there
         means the same thing: no counting, just the guidance */
      if(b.dataset.quickMaslak==="hindu"){
        openHinduGuidance(); showTab("case"); return;
      }
      quick.maslak=b.dataset.quickMaslak;
      document.querySelectorAll("[data-quick-maslak]").forEach(function(x){
        x.setAttribute("aria-pressed", x===b ? "true" : "false") });
      renderQuick();
    });
  });
  document.querySelectorAll("[data-hindu-go]").forEach(function(b){
    b.addEventListener("click",function(){ showTab("case") });
  });
  FIELD_IDS.forEach(function(k){
    var el=document.getElementById("c_"+k); if(!el) return;
    /* the death box always reads DD/MM/YYYY, whatever the phone locale */
    el.value = k==="death" ? englishDate(state.fields.death) : (state.fields[k]||"");
  });
  updateDeathHint();
  /* identity numbers come back dashed, on the tab they were typed on */
  ["cnic","presentHeirCnic","w1cnic","w2cnic"].forEach(function(k){
    var el=document.getElementById("c_"+k);
    setCnicField(el,state.fields[k]||"",state.fields[k+"Type"]);
    persistCnicField(el);
  });
  state.fields.presentHeirMobile=SN_formatMobile(state.fields.presentHeirMobile||"");
  var phMobile=document.getElementById("c_presentHeirMobile");
  if(phMobile) phMobile.value=state.fields.presentHeirMobile;
  applyPaperSize(state.fields.paperSize);
  document.querySelectorAll("#genderSeg button").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.g===state.gender ? "true":"false");
  });
  syncW1Role();
  renderRelOptions();
}
function renderRelOptions(){
  var sel=document.getElementById("p_rel"), keep=sel.value;
  sel.innerHTML=Object.keys(RELS).filter(function(k){
    return !RELS[k].gender || RELS[k].gender===state.gender;
  }).map(function(k){ return '<option value="'+k+'">'+RELS[k].label+'</option>' }).join("");
  if(keep && sel.querySelector('option[value="'+keep+'"]')) sel.value=keep;
  syncHusbandFields();
}
/* Rao's rules, 20 Dec 2026, settled over several corrections the same
   day. Wherever a woman's name is entered, the husband and father tabs
   come with it, and the name on her identity card is the one that gets
   chosen. The order never changes: the name and مرحوم سے رشتہ the same
   size, her own identity card next, so a daughter's card is always
   there, then the tabs with the chosen name, that man's own separate
   identity card right beside it, and حیثیت at the very end. A
   predeceased son's whole nasab goes below him, his widow and her card
   first, then his potay and potiyan, each with a card of their own and
   each daughter with the tabs as well. What was typed stays in a box
   while it is hidden, so a slip of the finger does not lose it, but a
   husband or father is only ever saved for a woman. */
function setRefBox(box,type){
  if(!box) return;
  type=type==="father" ? "father" : "husband";
  box.dataset.refType=type;
  box.querySelectorAll("[data-ref-tab]").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.refTab===type ? "true" : "false");
  });
  /* the separate card beside the name belongs to whoever the tab chose */
  var label=box.querySelector("[data-ref-cnic-label]")
    || (box.dataset.cnicLabel ? document.getElementById(box.dataset.cnicLabel) : null);
  if(label) label.textContent=refLabel(type)+" کا شناختی کارڈ نمبر";
}
function setRefField(id,type){ setRefBox(document.getElementById(id),type) }
function refBoxValue(box){
  if(!box) return {refType:"husband",refName:""};
  var input=box.querySelector(".ref-name-input");
  return {refType:box.dataset.refType==="father" ? "father" : "husband",
          refName:input ? input.value.trim() : ""};
}
function refFieldValue(id){ return refBoxValue(document.getElementById(id)) }
function wireRefBox(box){
  box.querySelectorAll("[data-ref-tab]").forEach(function(btn){
    btn.addEventListener("click",function(){
      setRefBox(box,btn.dataset.refTab);
      var input=box.querySelector(".ref-name-input");
      if(input) input.focus();
    });
  });
}
function initRefFields(){
  document.querySelectorAll(".ref-field").forEach(function(box){
    wireRefBox(box); setRefBox(box,box.dataset.refType);
  });
}
function cnicBoxValue(wrap){
  var i=wrap ? wrap.querySelector(".cnic-input") : null;
  return {value:i ? i.value.trim() : "", type:i ? cnicTypeOf(i.value,i.dataset.cnicType) : "cnic"};
}
function branchKidWords(gender){
  var g=gender || (document.getElementById("b_gender")||{}).value;
  return g==="daughter"
    ? {male:"نواسا",maleOf:"نواسے",males:"نواسوں",female:"نواسی",females:"نواسیوں",all:"نواسے نواسیاں"}
    : {male:"پوتا",maleOf:"پوتے",males:"پوتوں",female:"پوتی",females:"پوتیوں",all:"پوتے پوتیاں"};
}
/* Rao, 20 Dec 2026: the branch keeps one name box and nothing more. The
   four options over it say whose child this is and whether a son or a
   daughter, so choosing نواسا or نواسی also settles the parent above as
   بیٹی تھیں, and the two can never disagree. Each child goes in with
   their own identity card, a پوتی or نواسی with her husband-or-father
   tabs as well, and the children already added stand under the box
   until the whole branch is saved. A child stores only male or female,
   because the relation follows the parent: correcting بیٹے تھے to بیٹی
   تھیں turns the same پوتے into نواسے instead of stranding them. */
var branchChildMale=true, pendingBranchKids=[];
function branchChildRelation(gender,male){
  var kw=branchKidWords(gender);
  return male ? kw.male : kw.female;
}
function renderPendingBranchKids(){
  var el=document.getElementById("branchChildList");
  if(!el) return;
  var gender=(document.getElementById("b_gender")||{}).value;
  el.innerHTML=!pendingBranchKids.length ? "" :
    '<div class="branch-kids-head">شامل کی گئی اولاد <span class="cnt">'+pendingBranchKids.length+'</span></div>'
    +'<div class="people">'+pendingBranchKids.map(function(k,i){
      return '<div class="person"><div class="person-line">'
        +'<span class="nm">'+esc(k.name)+'</span> '
        +'<span class="badge heir">'+branchChildRelation(gender,k.male)+'</span>'
        +identityChips(k)
        +'</div><div class="icon-btns"><button class="icon-btn" data-delbranchkid="'+i
        +'" title="حذف" aria-label="حذف '+esc(k.name)+'">'+TRASH+'</button></div></div>';
    }).join("")+'</div>';
  fitPeopleLines();
}
function syncBranchChildFields(){
  var bg=document.getElementById("b_gender");
  if(!bg) return;
  document.querySelectorAll("[data-branch-child]").forEach(function(b){
    var parts=b.dataset.branchChild.split(":");
    b.setAttribute("aria-pressed",
      parts[0]===bg.value && (parts[1]==="male")===branchChildMale ? "true" : "false");
  });
  var kw=branchKidWords(bg.value);
  /* Rao, 20 Dec 2026, calling it a bug: "بچے کے نام پہ جیسے ہم اگر
     پوتے کا ٹیب دبائیں تو پوتے کا نام آئے گا... پوتے کا اگر لکھیں تو
     پوتے کا نام، اگر پوتی پہ کلک کریں تو پوتی کا نام، نواسے پہ تو
     نواسے کا نام، نواسی لکھیں تو نواسی کا نام۔" The card beside it
     always named the relation while the name box kept saying بچے کا
     نام, so the two halves of one line disagreed. Both headings now
     come from the same word, which means the page opens on پوتے کا
     نام, because پوتا is the tab it opens on, and a press on any of
     the four renames the box with the card. */
  var who=branchChildMale ? kw.maleOf : kw.female;
  var nameLabel=document.getElementById("b_childNameLabel");
  if(nameLabel) nameLabel.textContent=who+" کا نام";
  var label=document.getElementById("b_childCnicLabel");
  if(label) label.textContent=who+" کا شناختی کارڈ نمبر";
  ["b_childHusbandField","b_childRefCnicField"].forEach(function(id){
    var el=document.getElementById(id); if(el) el.hidden=branchChildMale;
  });
  renderPendingBranchKids();
}
function clearBranchChildForm(){
  ["b_childName","b_childHusband"].forEach(function(id){
    var el=document.getElementById(id); if(el) el.value="";
  });
  ["b_childCnic","b_childRefCnic"].forEach(function(id){
    var el=document.getElementById(id); if(el) setCnicField(el,"","cnic");
  });
  setRefField("b_childHusbandField","husband");
  var msg=document.getElementById("branchChildMsg");
  if(msg) msg.textContent="";
}
function addPendingBranchChild(quiet){
  var input=document.getElementById("b_childName");
  var name=input ? input.value.trim() : "";
  var msg=document.getElementById("branchChildMsg");
  if(!name){
    if(!quiet && msg){ msg.textContent="پہلے نام لکھیں۔"; input.focus(); }
    return false;
  }
  var own=cnicBoxValue(document.getElementById("b_childCnicField"));
  var wr=branchChildMale ? {refType:"husband",refName:""} : refFieldValue("b_childHusbandField");
  var rc=branchChildMale ? {value:"",type:"cnic"}
                         : cnicBoxValue(document.getElementById("b_childRefCnicField"));
  pendingBranchKids.push({name:name,male:branchChildMale,
    cnic:own.value,cnicType:own.type,
    refType:wr.refType,refName:wr.refName,refCnic:rc.value,refCnicType:rc.type});
  clearBranchChildForm(); renderPendingBranchKids();
  if(!quiet) input.focus();
  return true;
}
function resetBranchChildren(){
  pendingBranchKids=[]; branchChildMale=true; clearBranchChildForm();
}
function clearBranchCardFields(){
  ["b_cnic","b_refCnic","b_widowCnic"].forEach(function(id){
    var el=document.getElementById(id); if(el) setCnicField(el,"","cnic");
  });
  var w=document.getElementById("b_widow"); if(w) w.value="";
}
function syncLifeHint(){
  var sel=document.getElementById("p_alive"), hint=document.getElementById("p_aliveHint");
  var card=document.getElementById("p_cnicField");
  if(!sel) return;
  if(card) card.classList.toggle("needed",sel.value==="after");
  if(!hint) return;
  /* a predeceased son or daughter gets section 4 in light writing
     here too, the moment the choice is made, never وارث نہیں بنتے */
  var rel=document.getElementById("p_rel");
  var s4=sel.value==="before" && rel && (rel.value==="son"||rel.value==="daughter");
  hint.classList.toggle("law-hint",!!s4);
  hint.textContent = sel.value==="after"
    ? "وارث ہیں؛ ان کا شناختی کارڈ اوپر والے خانے میں ضرور لکھیں"
    : s4
      ? "دفعہ 4، مسلم عائلی قوانین آرڈیننس 1961: ان کی زندہ اولاد کو شاخ وار وہی حصہ ملتا ہے جو انہیں زندہ ہونے پر ملتا، مرد اولاد کو عورت اولاد سے دگنا۔ اولاد نیچے والی شاخ میں شامل کریں، حساب خود ہو جائے گا۔"
      : sel.value==="before"
        ? "وارث نہیں بنتے؛ اولاد ہو تو شاخ نیچے الگ شامل کریں"
        : deceasedWord()+" کی وفات کے وقت بھی زندہ تھے";
}
/* Rao, 20 Dec 2026: "حاضر وارث کا نام اس کے آگے ایک ٹیب بنا دیں اسی کے
   شناختی کارڈ کا، جو حاضر وارث کا نام ہے نا اسی کا شناختی کارڈ کا ٹیب
   آگے بنا دیں۔" His own card now stands in the place that stood empty
   beside his name, the same seventy-percent measure and the same kind
   of box as every other card in the software: the dashes come by
   themselves, عام and اوورسیز پاکستانی stand under it, and no note
   hangs below, the way the deceased's own card settled earlier the
   same day. When the name is picked from the heirs already entered
   and that heir's card was typed with him, the number comes across by
   itself, on its own tab, because nobody should type the same
   thirteen digits twice; a name typed by hand leaves the box to be
   filled by hand, and the number stays editable either way. It is
   saved with the case, it comes back dashed on the tab it was typed
   on, the server's search finds a case by it, and the print sheet
   writes it beside the present heir's name at the foot of the paper. */
function syncPresentHeirCnic(){
  var name=document.getElementById("c_presentHeir"),
      card=document.getElementById("c_presentHeirCnic");
  if(!name || !card || !window._calc) return;
  var picked=String(name.value||"").trim();
  var clean=picked.replace(/\s*\([^)]*\)\s*$/,"").trim();
  var heir=window._calc.display.find(function(d){
      return lifeOf(d)==="alive" && d.name+" ("+d.label+")"===picked;
    }) || window._calc.display.find(function(d){
      return lifeOf(d)==="alive" && clean && d.name===clean;
    });
  if(!heir) return;
  /* a different حاضر وارث brings his own card and his own ولدیت:
     a parentage corrected by hand for the previous heir must never
     stand over this one's name on the papers */
  var key=heir.id+"|"+heir.name+"|"+heir.label;
  if(state.fields.presentHeirAutoKey!==key){
    state.fields.presentHeirAutoKey=key;
    delete state.fields.presentHeirParentage;
  }
  setCnicField(card,heir.cnic||"",heir.cnicType);
  persistCnicField(card);
}
/* Each relation as it stands before کا, for the identity card heading:
   a بیٹا becomes بیٹے کا and a پوتا پوتے کا, while the bracketed
   explanation the select needs has no place in a heading. */
var REL_CNIC_OF={husband:"شوہر",wife:"بیوہ",son:"بیٹے",daughter:"بیٹی",
  father:"والد",mother:"والدہ",grandfather:"دادا",pGrandmother:"دادی",
  mGrandmother:"نانی",grandson:"پوتے",granddaughter:"پوتی",
  fullBrother:"سگے بھائی",fullSister:"سگی بہن",patBrother:"باپ شریک بھائی",
  patSister:"باپ شریک بہن",matBrother:"ماں شریک بھائی",matSister:"ماں شریک بہن"};
function relCnicOf(rel){ return REL_CNIC_OF[rel] || (RELS[rel] ? RELS[rel].label : "") }
function syncHusbandFields(){
  var female=!!(state && state.gender==="female");
  /* Rao, 20 Dec 2026: "جب مرحوم کا عورت کا ٹیب ہم آن کریں گے تو اس کی
     ولدیت کے بجائے وہاں پہ دختر اور پھر سلیش ڈال کے زوجیت کا لفظ لازمی
     آئے۔" ولدیت is a man's parentage and it has no business standing
     over a woman's box, so the moment عورت is chosen the heading itself
     reads دختر / زوجیت, both words every time, and choosing مرد again
     brings ولدیت straight back. The box underneath does not move and
     nothing typed in it is touched, and because this runs inside
     syncForm() a saved case reopened as a woman, a reset and the
     Tutorial all open with the heading already right. */
  var fatherLabel=document.getElementById("c_fatherLabel");
  if(fatherLabel) fatherLabel.textContent = female ? "دختر / زوجیت" : "ولدیت";
  /* Rao, the same evening: the husband name and husband identity card
     boxes that used to open under a woman are deleted outright, and
     "مرحوم کی جگہ پہ مرحومہ آ جائے جب عورت کا ہم ٹیب دبائیں تو۔" So the
     عورت tab now changes the word itself wherever this case speaks
     about its own deceased — مرحومہ کا نام over her box, مرحومہ سے رشتہ,
     the حیثیت choices, وہ مرحومہ کے over the branch and مرحومہ in the
     tree legend — and مرد brings مرحوم back in every one of those
     places. This runs inside syncForm(), so a saved case reopened as
     a woman, a reset and the Tutorial all open with the word right. */
  var dw=deceasedWord();
  [["c_nameLabel",dw+" کا نام"],["p_relLabel",dw+" سے رشتہ"],
   ["b_genderLabel","وہ "+dw+" کے"],["treeLegendDeceased",dw]].forEach(function(pair){
    var el=document.getElementById(pair[0]); if(el) el.textContent=pair[1];
  });
  var genderSeg=document.getElementById("genderSeg");
  if(genderSeg) genderSeg.setAttribute("aria-label",dw+" مرد یا عورت");
  [["before",dw+" سے پہلے فوت شدہ"],["after",dw+" کے بعد فوت شدہ"]].forEach(function(pair){
    var opt=document.querySelector('#p_alive option[value="'+pair[0]+'"]');
    if(opt) opt.textContent=pair[1];
  });
  var rel=document.getElementById("p_rel");
  if(rel){
    var woman=isWomanRel(rel.value);
    /* Rao, 20 Dec 2026: "جو جو ہم اس کا چینج کرتے رہیں گے بیوہ کا ہے تو
       بیوہ کا شناختی کارڈ نمبر آئے گا بیٹا تو بیٹے کا ... جو جو ہم نام
       سلیکٹ کریں گے اس کے نام کے ساتھ یہ سارا شناختی کارڈ نمبر لکھا ہوا
       نام ہیڈنگ آئے گی اور جب بیٹی کا کریں گے تو اس کے خاوند کا شناختی
       کارڈ کا آپشن شو کرے گا، Otherwise وہ شو نہیں کرے گا بیوہ پہ بھی
       شو نہیں کرے گا خاوند کا۔" The identity card heading in وارثان اور
       رشتے دار شامل کریں now carries whichever relation مرحوم سے رشتہ
       holds, in the form Urdu wants before کا — بیٹے کا, پوتے کا, سگے
       بھائی کا — instead of standing generic over every man. The
       husband's own identity card box opens for a بیٹی and for nobody
       else, not the widow either, because her husband is the deceased
       himself and his number already stands at the head of the case.
       Every other woman still keeps her خاوند یا والد name tabs, the
       rule Rao settled earlier the same day; only the card beside that
       name is the daughter's alone, and on her it still follows the
       tab, so choosing والد reads والد کا شناختی کارڈ نمبر.
       Rao, later the same evening: "جب ہم بیوہ کو سلیکٹ کریں تو نیچے
       خاوند یا والد کا شناختی کارڈ کا ٹیب ختم کر دیں" and "یہ وارثان
       اور رشتہ دار والے ٹیب کے لیے ہدایت ہے بس" — so in this panel the
       widow gets no خاوند یا والد box below her own card at all, tabs,
       name and all, and the hint that stood under that name ("کارڈ پر
       جو نام بنا ہو، وہی ٹیب چنیں؛ معلوم نہ ہو تو خالی چھوڑ دیں") is
       removed from this panel only; the deceased-child branch below
       keeps its own fields and its own hint exactly as they were. */
    var husbandBox=document.getElementById("p_husbandField");
    if(husbandBox) husbandBox.hidden=!woman || rel.value==="wife";
    var refCardBox=document.getElementById("p_refCnicField");
    if(refCardBox) refCardBox.hidden=rel.value!=="daughter";
    var label=document.getElementById("p_cnicLabel");
    if(label) label.textContent = RELS[rel.value]
      ? relCnicOf(rel.value)+" کا شناختی کارڈ نمبر"
      : "شناختی کارڈ نمبر (اختیاری)";
  }
  syncLifeHint();
  var bg=document.getElementById("b_gender");
  if(bg){
    var daughter=bg.value==="daughter";
    ["b_husbandField","b_refCnicField"].forEach(function(id){
      var el=document.getElementById(id); if(el) el.hidden=!daughter;
    });
    ["b_widowField","b_widowCnicField"].forEach(function(id){
      var el=document.getElementById(id); if(el) el.hidden=daughter;
    });
    var bl=document.getElementById("b_cnicLabel");
    if(bl) bl.textContent=(daughter?"بیٹی":"بیٹے")+" کا شناختی کارڈ نمبر";
    syncBranchChildFields();
  }
  /* the boxes this press just opened get their headings fitted now,
     while they are on screen, or a heading that was hidden when the
     page loaded would stand wider than its box */
  fitDeceasedNames();
}

/* Rao, 20 Dec 2026: the banner's translation stands complete on
   one line — اللہ تعالیٰ تمہیں تمہاری اولاد کے بارے میں حکم کرتا
   ہے کہ ایک لڑکے کا حصہ دو لڑکیوں کے برابر ہے (سورۃ النساء،
   آیت ۱۱) — with the reference on that same line rather than
   dropping underneath it. The box changes width with the screen,
   so the line is measured rather than guessed: it keeps the
   banner's own size where there is room and eases down just
   enough, and no more, where there is not. It is measured again
   when Nastaleeq lands and when the screen turns, because both
   change how wide the words really are. */
function fitAyatLine(){
  var el=document.querySelector(".ayat-ur");
  if(!el || !el.clientWidth) return;
  el.style.fontSize="";
  var size=parseFloat(getComputedStyle(el).fontSize)||14;
  for(var i=0;i<28 && el.scrollWidth>el.clientWidth && size>7.5;i++){
    size-=0.5; el.style.fontSize=size+"px";
  }
}
/* Rao, 22 Dec 2026, late night: "پبلک والے پہ نظر نہیں آ رہا" —
   tab 9 رجسٹری stood in the page all along, but on a phone the
   banner, the logged-out Login bar and the three rows of toolbar
   filled the whole first screen and the nine tabs only peeked in
   at the very bottom edge, so a public visitor opening the page
   never saw رجسٹری at all. On a phone the numbered tabs now stand
   above the toolbar, in the first screen, for everybody — admin,
   customer and public alike; nothing about them is admin-only.
   On a wide screen they keep their old place under the toolbar,
   exactly as they were. The bar itself is moved, never copied,
   so its buttons, their equal size and every listener travel
   with it, and crossing the phone width either way puts it back
   where that width keeps it. */
var SN_tabsHome=null;
function SN_placeTabs(){
  var tabs=document.querySelector("nav.tabs");
  var toolbar=document.querySelector("header.toolbar");
  if(!tabs || !toolbar) return;
  if(!SN_tabsHome){
    SN_tabsHome=document.createComment("tabs-home");
    tabs.parentNode.insertBefore(SN_tabsHome,tabs);
  }
  if(window.matchMedia("(max-width:700px)").matches){
    if(tabs.nextSibling!==toolbar){
      toolbar.parentNode.insertBefore(tabs,toolbar);
      tabs.classList.add("tabs-before-toolbar");
    }
  }else if(tabs.previousSibling!==SN_tabsHome){
    SN_tabsHome.parentNode.insertBefore(tabs,SN_tabsHome.nextSibling);
    tabs.classList.remove("tabs-before-toolbar");
  }
}
function showTab(name){
  document.querySelectorAll("[data-tab]").forEach(function(t){
    t.setAttribute("aria-selected", t.dataset.tab===name?"true":"false");
  });
  document.querySelectorAll("[data-pane]").forEach(function(p){
    p.hidden = p.dataset.pane!==name;
  });
  window.scrollTo({top:0});
  fitPeopleLines(); fitAreaTotal(); fitDeceasedNames(); fitMaslakNote();
  if(name==="update" && typeof SN_ME!=="undefined" && SN_ME && SN_ME.isAdmin && typeof SN_adminRefresh==="function") SN_adminRefresh();
  if(name==="quick") SN_flushQuick();
  if(name==="print" && !hinduMode){
    SN_flushPapers();
    /* paper is the other thing that needs every shape, so opening the
       tab asks for the complete font and refits once it lands */
    SN_loadFullNastaleeq();
    if(docView==="sheet"){ fitSheetToPaper(); applyFullMode(fullMode); } else showDocView(docView);
  }
}
/* Legal or A4, whichever paper is to hand. The choice lives on the sheet
   itself, in data-paper, because the downloaded print file carries the sheet
   and the fitting function and nothing else, and it has to know which paper
   it was made for. It is saved with the case too, so reopening a case brings
   back the paper it was last printed on. */
var PAPER_NAMES={legal:"Legal", a4:"A4"};
function paperSize(){
  var sheet=document.getElementById("sheet");
  return sheet&&sheet.dataset.paper==="a4" ? "a4" : "legal";
}
/* The @page rule follows the paper standing open, not the sheet's
   picker alone: either document prints on Legal with 10 mm margins
   even when the shajra sheet was left on A4, and the sheet gets its
   own chosen paper back the moment its tab opens again. */
function syncPrintPageStyle(){
  var size=(typeof docView!=="undefined" && docView!=="sheet") ? "legal" : paperSize();
  var pageStyle=document.getElementById("pageSizeStyle");
  if(pageStyle) pageStyle.textContent="@media print{@page{size:"+PAPER_NAMES[size]
    +"; margin:"+(size==="a4"?"8mm":"10mm")+"}}";
  return size;
}
function applyPaperSize(size){
  size = size==="a4" ? "a4" : "legal";
  if(state) state.fields.paperSize=size;
  var sheet=document.getElementById("sheet"); if(!sheet) return size;
  sheet.dataset.paper=size;
  /* the whole-page copy wears the same paper, so the A4 setting with
     its smaller type is what the preview shows, not the Legal one */
  var full=document.getElementById("fullSheet");
  if(full) full.dataset.paper=size;
  /* the درخواست and the بیانِ حلفی are Legal papers, always, Rao
     20 Dec 2026: "لیگل پیج پر ان کی سیٹنگ کر دیں۔" This picker
     belongs to the shajra sheet alone now, so leaving the sheet on
     A4 can never send either paper to a page it was not set for. */
  ["applicationSheet","affidavitSheet"].forEach(function(id){
    var el=document.getElementById(id); if(el) el.dataset.paper="legal";
  });
  sheet.style.setProperty("--paper-width", size==="a4" ? "194mm" : "196mm");
  syncPrintPageStyle();
  document.querySelectorAll("[data-paper-opt]").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.paperOpt===size ? "true" : "false");
  });
  var hint=document.getElementById("paperHint");
  if(hint) hint.innerHTML = size==="a4"
    ? 'اے فور چنا ہوا ہے۔ حروف ضرورت کے مطابق خود چھوٹے ہو جائیں گے، مگر شیٹ <span dir="ltr">A4 (210 × 297 mm)</span> کے ایک صفحے پر تقریباً مکمل آئے گی، چوڑائی پوری رہے گی اور شجرہ، جدول، بیان اور دستخط سب اسی صفحے پر ہوں گے، بیچ میں تنگ کالم نہیں بنے گا۔ نیچے پرنٹ کا بٹن دبائیں، پہلے پورے صفحے کا پریویو آئے گا تاکہ پیج کی ایڈجسٹمنٹ نظر آ جائے، وہیں سے پرنٹ کر دیں؛ چاہیں تو ساتھ والی فائل ڈاؤن لوڈ کر کے PDF بھی بنا سکتے ہیں۔ پرنٹ کی کھڑکی میں کاغذ کا سائز بھی <span dir="ltr">A4</span> ہی دیکھ لیں۔'
    : 'لیگل چنا ہوا ہے، شیٹ <span dir="ltr">Legal (8.5 × 14 inch)</span> کے ایک صفحے پر فٹ ہوگی۔ نیچے پرنٹ کا بٹن دبائیں، پہلے پورے صفحے کا پریویو آئے گا تاکہ پیج کی ایڈجسٹمنٹ نظر آ جائے، وہیں سے پرنٹ کر دیں؛ چاہیں تو ساتھ والی فائل ڈاؤن لوڈ کر کے PDF بھی بنا سکتے ہیں۔ پرنٹ کی کھڑکی میں کاغذ کا سائز بھی <span dir="ltr">Legal</span> ہی دیکھ لیں۔';
  var btn=document.getElementById("btnDownloadSheet");
  if(btn) btn.textContent = size==="a4" ? "A4 پرنٹ فائل ڈاؤن لوڈ کریں" : "لیگل پرنٹ فائل ڈاؤن لوڈ کریں";
  return size;
}
/* One page, always, on whichever paper was chosen, and the page is
   used almost whole. Rao's correction, 20 Dec 2026: the fonts may go
   smaller, but the sheet has to come out almost complete on A4. The
   old fit measured the sheet at the paper's width and zoomed the
   whole thing down, so a large case on A4 stood in the middle as a
   narrow column with white on both sides. Now every candidate size
   is measured the way it will really print: the sheet is laid out
   wider than the paper by exactly the factor it is zoomed down, so
   on paper it always stands at the full text width and only the
   type gets smaller. A wider layout also wraps less, which is why
   the size is found by measuring rather than by one division. The
   search keeps the largest size whose whole height is still inside
   the page, so a large nasab almost fills the A4 page instead of
   spilling or shrinking away, and a small family may grow a little
   rather than leaving half the page empty. The function stands
   alone on purpose, sizes and all, because the downloaded print
   file carries its own copy and refits itself on whatever machine
   prints it. */
function fitSheetToPaper(target){
  var sheet=(target && target.nodeType ? target : null)
    ||document.getElementById("sheet")||document.querySelector(".sheet");
  if(!sheet||!document.body) return 1;
  /* Text area. A4 is 210 x 297 mm and Legal is 8.5 x 14 inches, which
     is 215.9 x 355.6 mm, not the 216 x 356 this used to say. Inside
     10 mm margins Legal leaves 195.9 x 335.6 mm, and the old figure
     gave the fit 0.4 mm of page that does not exist — small, and
     exactly the kind of small that puts one line on a second page
     when everything else is right. A4 keeps its 8 mm margins. */
  var paper = sheet.dataset.paper==="a4" ? {w:194,h:281} : {w:195.9,h:335.6};
  sheet.style.setProperty("--paper-width",paper.w+"mm");
  var host=document.createElement("div");
  host.setAttribute("aria-hidden","true");
  /* the host stands where the paper stands: in the flow of the body,
     not absolutely positioned, because an absolutely positioned box
     stops margins collapsing and the copy inside it measures a
     little shorter than the same sheet prints. That difference is
     small and it was enough for the preview to draw its second-page
     line under a sheet the fit had passed. */
  host.style.cssText="position:fixed;left:-12000px;top:0;width:700mm;visibility:hidden;pointer-events:none";
  var ruler=document.createElement("div");
  ruler.style.cssText="width:"+paper.w+"mm;height:"+paper.h+"mm";
  host.appendChild(ruler);
  var clone=sheet.cloneNode(true);
  /* screen-only strips never reach paper, so they must not take
     room in the measurement either: Rao, 20 Dec 2026, the Tutorial
     sample strip is for the view only and the printed page must
     not shrink to make space for a line it will never carry */
  clone.querySelectorAll(".no-print").forEach(function(n){ n.remove(); });
  clone.removeAttribute("id"); clone.removeAttribute("hidden");
  clone.classList.add("paper-layout");
  clone.style.cssText="max-width:none;margin:0;padding:0;border:0;box-shadow:none";
  host.appendChild(clone);
  document.body.appendChild(host);
  var pageH=ruler.getBoundingClientRect().height;
  /* the printed height at a given type size: laid out at paper width
     divided by the size, then zoomed by the size, so the printed
     width is the paper's text width at every size */
  function printedHeight(s){
    clone.style.width=(paper.w/s)+"mm";
    clone.style.zoom=s;
    /* the درخواست's ticket box divides by the fit so it prints a
       full two and a half inches at any type size, and the
       measurement has to see it at the size being tried or the
       page would be fitted around a box smaller than the real one */
    clone.style.setProperty("--sheet-fit",s);
    return clone.getBoundingClientRect().height;
  }
  var scale=1;
  if(pageH){
    /* A clear margin under the exact page, Rao 20 Dec 2026, because
       four pixels was a whisker and a whisker is not a promise. The
       browser rounds a zoomed layout, a printer has its own idea of
       where the text area ends, and a Nastaleeq line that lands a
       hair lower on another machine should not be the thing that
       makes a second page. Three millimetres of slack costs nothing
       anybody can see and it is what makes one page hold.

       The search itself had a worse fault for a large family: it
       started at 0.28 and never checked that 0.28 fitted, so a
       shajra big enough to need less than that came back at 0.28
       whether it fitted or not, and the easing loop below could
       only take another eight percent off it. Now the size walks
       down from natural until it truly fits, however far that is,
       and only then does the bisection find the largest size that
       still does. A small family may still grow a little rather
       than leave half the page empty. */
    var target=pageH-(pageH/paper.h)*3, lo, hi=1.24, i, mid;
    if(printedHeight(hi)<=target) scale=hi;
    else{
      hi=1.24; lo=hi;
      for(i=0;i<24;i++){
        lo*=.82;
        if(printedHeight(lo)<=target) break;
        hi=lo;
      }
      if(printedHeight(lo)>target) scale=lo;
      else{
        for(i=0;i<18;i++){
          mid=(lo+hi)/2;
          if(printedHeight(mid)<=target) lo=mid; else hi=mid;
        }
        scale=lo;
      }
      /* wrapping can make the height jump a little between sizes, so
         the chosen size is checked as it will print and eased down
         until it truly fits */
      for(i=0;i<40 && printedHeight(scale)>target;i++) scale*=.99;
    }
  }
  host.parentNode.removeChild(host);
  sheet.style.setProperty("--sheet-fit",scale);
  sheet.style.setProperty("--sheet-layout-width",(paper.w/scale)+"mm");
  if(sheet.id==="sheet" && typeof layoutFullSheet==="function") layoutFullSheet();
  if((sheet.id==="applicationSheet"||sheet.id==="affidavitSheet") && typeof layoutDocPreview==="function") layoutDocPreview();
  return scale;
}
/* The complete Nastaleeq, fetched when it is needed and not before.
   Rao, 20 Dec 2026: "screen load بہت لے رہی ہے۔" He was right, and
   this was the biggest part of it. The whole font is 5.4 MB, and the
   page asked for it 400 ms after opening whether anybody needed it
   or not. On a phone connection that is the screen arriving and then
   the connection staying busy for another half minute, and when the
   font finally landed the page swapped --urdu over to it and refitted
   the paper, so the whole document was laid out again under whoever
   was already reading it. The small core copy carries everything this
   software writes, the Tutorial, every letter in its joining forms
   and a wide run of Pakistani names, so an ordinary case never needs
   the rest at all.

   What does need it is an uncommon name, and paper. So it is asked
   for the first time somebody types, when the print tab or the print
   preview opens, and otherwise only once the browser has nothing
   better to do — and never in the background on a metered or very
   slow connection, where 5.4 MB nobody asked for is somebody's money.
   Typing or printing still gets it on those connections, because
   then it is the work in hand. A phone that has been here before
   serves it from cache and none of this costs anything. */
var SN_FULL_FONT=null;
function SN_loadFullNastaleeq(){
  if(SN_FULL_FONT) return SN_FULL_FONT;
  if(!document.fonts || !document.fonts.load){ SN_FULL_FONT=Promise.resolve(false); return SN_FULL_FONT; }
  SN_FULL_FONT=document.fonts.load('400 24px "Jameel Noori Nastaleeq Full"',"شجرہ نسب")
    .then(function(faces){
      if(!faces.length) return false;
      document.documentElement.style.setProperty("--urdu",
        '"Jameel Noori Nastaleeq Full","Jameel Noori Nastaleeq",serif');
      /* the two copies share every metric, so nothing moves; only a
         name that gained a shape the core did not carry can change a
         line, and only the paper in front of somebody is refitted */
      fitPeopleLines(); fitAreaTotal(); fitDeceasedNames(); fitAyatLine();
      scheduleSheetFit();
      return true;
    },function(){ return false });
  return SN_FULL_FONT;
}
var sheetFitTimer=null;
/* Rao, 20 Dec 2026: "screen load بہت لے رہی ہے." This was half of it.
   Fitting a sheet means laying the whole paper out somewhere around
   twenty times over, at twenty different type sizes, in Nastaleeq —
   and it ran on opening, again when the fonts landed, again when the
   complete font arrived, and again 220 ms after every keystroke, for
   the shajra and for the درخواست both, while the print tab stood
   hidden and nobody was looking at either paper. On a phone that is
   hundreds of full document layouts before the first tap.

   The paper is fitted when the paper is in front of somebody now:
   opening the print tab, changing the paper, opening the print
   preview, downloading, and the browser's own beforeprint all fit it
   themselves, so nothing anybody sees or prints is ever unfitted.
   Typing a name into the case no longer pays for a page nobody has
   asked for yet, and typing while the print tab stands open still
   refits it the way it always did. */
function printPaneOpen(){
  var pane=document.querySelector('[data-pane="print"]');
  var preview=document.getElementById("printPreview");
  return (pane && !pane.hidden) || (preview && !preview.hidden);
}
function scheduleSheetFit(){
  clearTimeout(sheetFitTimer);
  if(!printPaneOpen()) return;
  sheetFitTimer=setTimeout(function(){
    if(!printPaneOpen()) return;
    if(docView==="sheet") fitSheetToPaper();
    else{
      var doc=document.getElementById(docView==="affidavit" ? "affidavitSheet" : "applicationSheet");
      if(doc) fitSheetToPaper(doc);
    }
    layoutDocPreview();
  },220);
}
function download(filename, content, type){
  var blob=new Blob([content],{type:type||"text/plain;charset=utf-8"});
  var a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download=filename;
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove() },400);
}
function caseFilename(ext){
  var n=(field("name")||"shajra").replace(/[\\/:*?"<>|]/g,"").trim()||"shajra";
  return "شجرہ نسب - "+n+"."+ext;
}

/* ================================================================
   Updates. Rao's numbering, 20 Dec 2026: whole numbers first, 1.0,
   2.0, 3.0, 4.0, then the smaller changes come in points, 4.1, 4.5,
   4.9, before 5.0, and it carries on the same way, 5.1, 5.5, 5.9,
   6.0. Later that day he asked for the update to announce itself,
   so the server keeps its own number and this copy asks it — on
   opening and while it stays open — and one press saves the open
   case, downloads the new copy from the server and opens in it.
   Nothing is published to a public link yet, because Rao has said
   nothing is to be uploaded or shared until he approves it; the
   same watch will run unchanged on the hosting. Bump the version
   here and APP_LATEST_VERSION on the server together, the date
   and the time with them, never one without the others: this
   number says what somebody has, the server's says what there is.
   ================================================================ */
var APP_VERSION="4.1";
var APP_UPDATED_DATE="23/12/2026";
var APP_UPDATED_TIME="12:15 AM";
var VERSION_PATH=["1.0","2.0","3.0","4.0","4.1","4.5","4.9","5.0","5.1","5.5","5.9","6.0"];
function nextVersion(){
  var i=VERSION_PATH.indexOf(APP_VERSION);
  return i>=0 && i+1<VERSION_PATH.length ? VERSION_PATH[i+1] : "";
}
function initUpdate(){
  document.getElementById("appVersion").textContent=APP_VERSION;
  document.getElementById("updateDate").textContent=APP_UPDATED_DATE;
  document.getElementById("updateTime").textContent=APP_UPDATED_TIME;
  document.getElementById("nextVersion").textContent=nextVersion()||"—";
  document.getElementById("footVersion").textContent=APP_VERSION;
  document.getElementById("footUpdated").textContent=APP_UPDATED_DATE+"، "+APP_UPDATED_TIME;
  var now=VERSION_PATH.indexOf(APP_VERSION);
  document.getElementById("versionPath").innerHTML=VERSION_PATH.map(function(v,i){
    var cls=i===now?"vp now":i===now+1?"vp next":"vp";
    var tag=i===now?' title="موجودہ ورژن"':i===now+1?' title="اگلا ورژن"':"";
    return (i?'<span class="arr" aria-hidden="true">→</span>':"")
         + '<span class="'+cls+'"'+tag+'>'+v+'</span>';
  }).join("")+'<span class="arr" aria-hidden="true">→</span><span class="vp">…</span>';
  /* what a user sees comes from the server now, Rao 20 Dec 2026:
     this copy asks what version is running there, and the box
     either says the copy in hand is the latest or offers the new
     one with a button that downloads it. Until the server answers,
     the box says only what this copy knows about itself. */
  document.getElementById("userUpdateBox").innerHTML=
    "<b>آپ کے پاس ورژن "+APP_VERSION+" ہے۔</b> سرور سے پوچھا جا رہا ہے کہ اس سے نئی اپڈیٹ آئی ہے یا نہیں…";
  document.getElementById("btnCheckUpdate").addEventListener("click",async function(){
    var box=document.getElementById("updateStatus");
    document.getElementById("updateCheckedAt").innerHTML="آخری چیک: "
      +'<b>'+esc(madeDateText())+'</b>'
      +'<span class="pk-clock" title="پاکستان اسٹینڈرڈ ٹائم">'+esc(madeTimeText())+'</span>';
    box.hidden=false;
    box.innerHTML="سرور سے پوچھا جا رہا ہے…";
    try{
      var r=await SN_checkAppUpdate(true);
      box.innerHTML=r.updateAvailable
        ? "<b>اپڈیٹ آ گئی ہے — ورژن "+esc(r.latestVersion)+"</b>، "+esc(r.releasedDate)+" کو "+esc(r.releasedTime)+" پر۔ آپ کے پاس ابھی ورژن "+APP_VERSION+" ہے۔ نیچے والی سبز پٹی یا اوپر والے بٹن سے ایک کلک کریں، کھلا کیس پہلے Save ہوگا، پھر نیا ورژن سرور سے خود ڈاؤن لوڈ ہو کر ایپلیکیشن اپڈیٹ ہو جائے گی۔"
        : "<b>کوئی نئی اپڈیٹ نہیں، آپ کا ورژن تازہ ترین ہے۔</b> سرور پر بھی ورژن "+esc(r.latestVersion)+" ہی چل رہا ہے، جو "+esc(r.releasedDate)+" کو "+esc(r.releasedTime)+" پر آیا تھا۔ جب آپ نئی اپڈیٹ سرور پر لگائیں گے تو ہر کھلا موبائل اور کمپیوٹر خود کہہ دے گا کہ اپڈیٹ آ گئی ہے، کسی کو بتانا نہیں پڑے گا۔";
    }catch(e){ box.innerHTML=esc(SN_err(e)) }
  });
  var saveLink=document.getElementById("btnSaveUpdateLink");
  if(saveLink) saveLink.addEventListener("click",async function(){
    var msg=document.getElementById("updateLinkMsg");
    var v=document.getElementById("updateLinkInput").value.trim();
    if(!SN_TOKEN){ msg.textContent="یہ لنک صرف ایڈمن لاگ اِن کے بعد سرور پر رکھا جا سکتا ہے۔"; return; }
    try{
      var r=await SN_api().adminSaveUpdateDownload({token:SN_TOKEN,url:v});
      msg.textContent=r.downloadUrl
        ? "اپڈیٹ فائل کا لنک سرور پر محفوظ ہو گیا ہے۔ اب اپڈیٹ کا بٹن یہی فائل ڈاؤن لوڈ کرے گا۔"
        : "لنک خالی کر دیا گیا ہے۔ اب اپڈیٹ سرور سے خود اترے گی اور ایپلیکیشن اسی میں کھل جائے گی۔";
      SN_checkAppUpdate(false);
    }catch(e){ msg.textContent=SN_err(e) }
  });
  document.getElementById("btnOpenUpdateLink").addEventListener("click",function(){
    var v=document.getElementById("updateLinkInput").value.trim();
    var msg=document.getElementById("updateLinkMsg");
    if(!v){ msg.textContent="پہلے اپڈیٹ فائل کا لنک یہاں لگائیں۔ لنک نہ ہو تو اپڈیٹ سرور سے خود اترتی ہے، اسے کسی لنک کی ضرورت نہیں۔"; return; }
    var u=null;
    try{ u=new URL(v) }catch(err){ u=null }
    if(!u || (u.protocol!=="https:" && u.protocol!=="http:")){
      msg.textContent="یہ لنک ٹھیک نہیں لگتا، پورا لنک https:// سے شروع کر کے لگائیں۔"; return;
    }
    msg.textContent="";
    window.open(u.href,"_blank","noopener");
  });
}



/* --- the update tells you itself, Rao 20 Dec 2026 ----------------
   "جب ہم اپڈیٹ کریں گے تو اپڈیٹ کا بھی شو کرائے گا کہ اپڈیٹ آ گئی
   ہے اپڈیٹ کر لیں، تو اس کو کلک کریں گے تو ڈیٹا ڈاؤن لوڈ ہونا
   شروع ہو جائے گا اور ایپلیکیشن اپڈیٹ ہو جائے گی۔ خود بخود ڈیٹا
   ڈاؤن لوڈ کرے گی سرور سے اور ایپلیکیشن اپڈیٹ ہو جائے گی۔" This
   copy asks the server what version is running there — on opening,
   every few minutes while it stays open, and whenever the phone
   comes back to it — because the copy that needs updating is the
   one nobody has closed. When the server is ahead, a green strip
   stands at the foot of the screen, over whatever tab the work is
   on, with the new version, what changed in it, and one button.
   That button does the whole job by itself: a real case on screen
   is saved to the server first so no work rides on the reload,
   then the application downloads the new copy from the server and
   opens in it, and the first thing the new copy says is which
   version is running now. When Rao has put a file of its own on
   the server, an APK above all, the same button downloads that
   file instead and says to open it. "بعد میں" puts the strip away
   for this sitting only; the update tab keeps offering it. */
var SN_UPDATE_INFO=null, SN_UPDATE_DISMISSED="", SN_UPDATE_TOASTED="",
    SN_UPDATE_CONFIRMED=false, SN_UPDATE_BUSY=false;
function SN_updateStatus(text){
  document.querySelectorAll("[data-update-status]").forEach(function(el){
    el.textContent=text; el.hidden=!text;
  });
}
/* Rao, 22 Dec 2026 late night: "Update slide download MB bytes
   show" — while the new version downloads, the update slide says
   how much has come down and how much there is in all, in MB and
   in bytes, with a bar filling under the words, so nobody stares
   at a still screen wondering whether anything is happening. */
function SN_mbText(bytes){ return (bytes/1048576).toFixed(2)+" MB" }
function SN_bytesText(bytes){ return bytes.toLocaleString("en-US")+" bytes" }
function SN_updateProgress(done,total,label){
  var pct=total?Math.min(100,Math.round(done*100/total)):0;
  var text=label+" "+SN_mbText(done)+(total?" / "+SN_mbText(total):"")
    +" ("+SN_bytesText(done)+(total?" / "+SN_bytesText(total):"")+")"
    +(total?" — "+pct+"%":"");
  document.querySelectorAll("[data-update-status]").forEach(function(el){
    el.hidden=false;
    el.innerHTML='<span dir="ltr" style="unicode-bidi:embed">'+esc(text)+'</span>'
      +(total?'<span class="aub-progress" role="progressbar" aria-valuenow="'+pct+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+pct+'%"></i></span>':"");
  });
}
async function SN_downloadWithProgress(url,label){
  var res=await fetch(url,{cache:"no-store"});
  if(!res.ok) throw new Error("download "+res.status);
  var total=parseInt(res.headers.get("content-length")||"0",10)||0;
  if(!res.body || !res.body.getReader){
    var blob=await res.blob();
    SN_updateProgress(blob.size,total||blob.size,label);
    return blob;
  }
  var reader=res.body.getReader(), chunks=[], done=0, lastShown=0;
  SN_updateProgress(0,total,label);
  for(;;){
    var part=await reader.read();
    if(part.done) break;
    chunks.push(part.value); done+=part.value.length;
    if(done-lastShown>65536 || (total && done>=total)){
      lastShown=done; SN_updateProgress(done,total,label);
    }
  }
  SN_updateProgress(done,total||done,label);
  return new Blob(chunks,{type:res.headers.get("content-type")||"application/octet-stream"});
}
function SN_updateButtonHtml(){
  return '<button class="btn" type="button" data-apply-update>اپڈیٹ کریں — سرور سے خود ڈاؤن لوڈ ہو جائے گی</button>';
}
function SN_wireUpdateButtons(root){
  (root||document).querySelectorAll("[data-apply-update]").forEach(function(b){
    if(b.dataset.wired) return; b.dataset.wired="1";
    b.addEventListener("click",function(){ SN_applyUpdate() });
  });
}
function SN_renderUpdate(info){
  if(!info) return;
  var box=document.getElementById("userUpdateBox");
  if(box){
    box.innerHTML = info.updateAvailable
      ? '<b>اپڈیٹ آ گئی ہے — ورژن <span dir="ltr">'+esc(info.latestVersion)+'</span></b>'
        +'، '+esc(info.releasedDate)+' کو '+esc(info.releasedTime)+' پر۔ آپ کے پاس ابھی ورژن '
        +'<span dir="ltr">'+esc(APP_VERSION)+'</span> ہے۔<br>'+esc(info.notes)
        +'<div class="row-actions" style="margin-top:10px">'+SN_updateButtonHtml()+'</div>'
        +'<p class="fine" data-update-status hidden></p>'
      : '<b>آپ کا ورژن تازہ ترین ہے۔</b> سرور پر بھی ورژن <span dir="ltr">'+esc(info.latestVersion)
        +'</span> ہی چل رہا ہے، جو '+esc(info.releasedDate)+' کو '+esc(info.releasedTime)
        +' پر آیا تھا۔ جب نئی اپڈیٹ آئے گی تو ایپ خود بتا دے گی کہ اپڈیٹ آ گئی ہے، اور ایک کلک پر سرور سے خود ڈاؤن لوڈ کر کے اپڈیٹ ہو جائے گی۔';
    SN_wireUpdateButtons(box);
  }
  var linkBox=document.getElementById("updateLinkBox");
  if(linkBox){
    linkBox.innerHTML = info.downloadUrl
      ? '<b>اپڈیٹ فائل کا ڈاؤن لوڈ لنک سرور پر لگا ہوا ہے:</b> <a href="'+esc(info.downloadUrl)+'" target="_blank" rel="noopener" dir="ltr">'+esc(info.downloadUrl)+'</a><br>اپڈیٹ کا بٹن یہی فائل ڈاؤن لوڈ کرے گا۔ لنک خالی کر کے محفوظ کریں تو ایپ سرور سے نیا ورژن خود ڈاؤن لوڈ کر کے اپڈیٹ ہوگی۔'
      : '<b>اپڈیٹ سرور سے خود اترتی ہے:</b> کوئی الگ فائل یا لنک نہیں لگا ہوا، اس لیے اپڈیٹ کا بٹن دبتے ہی ایپ اسی سرور سے نیا ورژن ڈاؤن لوڈ کر کے اسی میں کھل جائے گی۔ کبھی APK جیسی الگ فائل دینی ہو تو اس کا لنک نیچے لگا کر سرور پر محفوظ کر دیں، پھر وہی بٹن وہ فائل ڈاؤن لوڈ کرے گا۔';
    var input=document.getElementById("updateLinkInput");
    if(input && document.activeElement!==input) input.value=info.downloadUrl||"";
  }
  var banner=document.getElementById("appUpdateBanner");
  if(!banner) return;
  if(!info.updateAvailable || SN_UPDATE_DISMISSED===info.latestVersion){
    banner.hidden=true; banner.innerHTML=""; return;
  }
  banner.hidden=false;
  banner.innerHTML='<div class="aub-text"><b>اپڈیٹ آ گئی ہے — ورژن <span dir="ltr">'
    +esc(info.latestVersion)+'</span>، اپڈیٹ کر لیں۔</b> '
    +'<span class="aub-notes">'+esc(info.notes)+'</span>'
    +'<span class="aub-status" data-update-status hidden></span></div>'
    +'<div class="aub-actions">'+SN_updateButtonHtml()
    +'<button class="btn ghost small" type="button" data-dismiss-update>بعد میں</button></div>';
  SN_wireUpdateButtons(banner);
  banner.querySelector("[data-dismiss-update]").addEventListener("click",function(){
    SN_UPDATE_DISMISSED=info.latestVersion;
    banner.hidden=true; banner.innerHTML="";
    toast("اپڈیٹ کی پٹی اس نشست کے لیے بند کر دی ہے، اپڈیٹ والے ٹیب سے کبھی بھی کر سکتے ہیں");
  });
  if(SN_UPDATE_TOASTED!==info.latestVersion){
    SN_UPDATE_TOASTED=info.latestVersion;
    toast("اپڈیٹ آ گئی ہے، ورژن "+info.latestVersion+"۔ نیچے والے بٹن سے ایک کلک میں اپڈیٹ ہو جائے گی");
  }
}
async function SN_checkAppUpdate(manual){
  try{
    var r=await SN_api().appUpdateStatus({currentVersion:APP_VERSION});
    SN_UPDATE_INFO=r; SN_renderUpdate(r);
    return r;
  }catch(e){
    if(manual) throw e;
    return null;
  }
}
async function SN_applyUpdate(){
  if(SN_UPDATE_BUSY) return;
  SN_UPDATE_BUSY=true;
  try{
    var info=SN_UPDATE_INFO || await SN_checkAppUpdate(false);
    if(!info){ SN_updateStatus("سرور سے رابطہ نہیں ہوا، انٹرنیٹ دیکھ کر دوبارہ اپڈیٹ کریں۔"); return; }
    if(!info.updateAvailable){ SN_renderUpdate(info); toast("آپ کا ورژن پہلے ہی تازہ ترین ہے"); return; }
    if(info.downloadUrl){
      SN_updateStatus("اپڈیٹ فائل سرور سے ڈاؤن لوڈ ہو رہی ہے…");
      try{
        var blob=await SN_downloadWithProgress(info.downloadUrl,"اپڈیٹ فائل ڈاؤن لوڈ ہو رہی ہے:");
        var name=(info.downloadUrl.split("/").pop()||"shajra-nasab-update").split("?")[0];
        var a=document.createElement("a");
        a.href=URL.createObjectURL(blob); a.download=name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function(){ URL.revokeObjectURL(a.href) },4000);
        SN_updateStatus("ڈاؤن لوڈ مکمل: "+SN_mbText(blob.size)+" ("+SN_bytesText(blob.size)+")۔ فائل کھول کر انسٹال کر لیں، آپ کے کیس اور سبسکرپشن سرور پر ویسے ہی رہیں گے۔");
      }catch(e){
        var a2=document.createElement("a");
        a2.href=info.downloadUrl; a2.download=""; a2.target="_blank"; a2.rel="noopener";
        document.body.appendChild(a2); a2.click(); a2.remove();
        SN_updateStatus("اپڈیٹ فائل ڈاؤن لوڈ ہو رہی ہے… ڈاؤن لوڈ مکمل ہو تو فائل کھول کر انسٹال کر لیں، آپ کے کیس اور سبسکرپشن سرور پر ویسے ہی رہیں گے۔");
      }
      return;
    }
    /* the open case rides on the reload unless it is saved first,
       so the update saves it itself; a save the server refuses
       stops the update rather than eating the work */
    var real=!SN_isTutorial() && (field("name") || state.people.length || state.branches.length);
    if(real && SN_TOKEN && SN_ME){
      SN_updateStatus("پہلے آپ کا کھلا کیس سرور پر Save ہو رہا ہے، پھر نیا ورژن اترے گا…");
      if(!await SN_save()){
        SN_updateStatus("کیس Save نہیں ہوا، اس لیے اپڈیٹ روک دی گئی ہے تاکہ آپ کا کام ضائع نہ ہو۔ اوپر والی بات پوری کر کے دوبارہ اپڈیٹ کریں۔");
        return;
      }
    } else if(real && !SN_UPDATE_CONFIRMED){
      SN_UPDATE_CONFIRMED=true;
      SN_updateStatus("آپ لاگ اِن نہیں اور اسکرین پر کیس بھرا ہوا ہے۔ اپڈیٹ کے بعد یہ انٹریاں نہیں رہیں گی، اس لیے بہتر ہے پہلے لاگ اِن کر کے Save کر لیں۔ پھر بھی ابھی اپڈیٹ کرنی ہو تو بٹن دوبارہ دبائیں۔");
      document.querySelectorAll("[data-apply-update]").forEach(function(b){
        b.textContent="پھر بھی اپڈیٹ کریں";
      });
      return;
    }
    SN_updateStatus("سرور سے نیا ورژن "+info.latestVersion+" ڈاؤن لوڈ ہو رہا ہے…");
    var banner=document.getElementById("appUpdateBanner");
    if(banner) banner.classList.add("aub-working");
    document.querySelectorAll("[data-apply-update]").forEach(function(b){ b.disabled=true });
    try{ sessionStorage.setItem("sn_just_updated",info.latestVersion) }catch(e){}
    try{
      var fresh=await SN_downloadWithProgress(window.location.href,
        "نیا ورژن "+info.latestVersion+" ڈاؤن لوڈ ہو رہا ہے:");
      SN_updateStatus("ڈاؤن لوڈ مکمل: "+SN_mbText(fresh.size)+" ("+SN_bytesText(fresh.size)+")۔ ایپلیکیشن اپڈیٹ ہو کر خود کھل رہی ہے…");
    }catch(e){ /* the reload below is still the update */ }
    setTimeout(function(){ window.location.reload() },900);
  }finally{ SN_UPDATE_BUSY=false }
}
function SN_startUpdateWatch(){
  var just="";
  try{
    just=sessionStorage.getItem("sn_just_updated")||"";
    sessionStorage.removeItem("sn_just_updated");
  }catch(e){}
  if(just) setTimeout(function(){
    toast(just===APP_VERSION
      ? "ایپلیکیشن اپڈیٹ ہو گئی ہے، اب ورژن "+APP_VERSION+" چل رہا ہے"
      : "ایپلیکیشن سرور سے دوبارہ اتر آئی ہے، اب ورژن "+APP_VERSION+" چل رہا ہے");
  },600);
  /* the first update check waits a few seconds: on a phone it was one
     more network round trip competing with the font and the screen,
     and an update banner a moment later costs nobody anything */
  setTimeout(function(){ SN_checkAppUpdate(false) },4000);
  setInterval(function(){ SN_checkAppUpdate(false) },3*60000);
  document.addEventListener("visibilitychange",function(){
    if(document.visibilityState==="visible") SN_checkAppUpdate(false);
  });
}

/* ================================================================
   Server system (test build inside Muse, not public). Every real
   decision is made by the server actions: accounts, the one-mobile
   one-computer lock, the 3 free shajras counted at print/export,
   single-use Redeem Codes, and case data that lives only in the
   admin cloud. This file only asks and displays.
   ================================================================ */
var ADMIN_EMAIL="Talhaattique@gmail.com";
var SN_TOKEN=""; try{ SN_TOKEN=localStorage.getItem("sn_token")||"" }catch(e){}
var SN_ME=null, SN_CASE_ID=null, SN_ADMIN_SETUP=false, SN_IS_OWNER=false;
var SN_OTP_ENABLED=false, SN_OTP_CHALLENGE=null, SN_OTP_TEST=null;
function SN_api(){ return window.SN_API }
function SN_err(e){ return (e && e.message) ? String(e.message).replace(/^.*?:\s*(?=[\u0600-\u06FF])/,"") : "سرور سے رابطہ نہیں ہوا، دوبارہ آزمائیں۔" }
function SN_setToken(t){ SN_TOKEN=t||""; try{ t?localStorage.setItem("sn_token",t):localStorage.removeItem("sn_token") }catch(e){} }
function dmyOf(d){ var p=pkParts(d); return calPad(p.day)+"/"+calPad(p.month)+"/"+p.year }
function pkMobile(raw){
  var d=String(raw||"").replace(/\D/g,"");
  if(d.indexOf("0092")===0) d=d.slice(2);
  if(d.indexOf("92")===0 && d.length===12) return d;
  if(d.charAt(0)==="0" && d.length===11) return "92"+d.slice(1);
  if(d.charAt(0)==="3" && d.length===10) return "92"+d;
  return d.length>=10 ? d : "";
}
function subVal(id){ var el=document.getElementById(id); return el ? el.value.trim() : "" }
function goRedeem(){
  document.getElementById("redeemPanel").scrollIntoView({block:"start"});
  setTimeout(function(){ document.getElementById("renewalCode").focus() },60);
}
function showSubStep(n){
  if(n===5){ goRedeem(); return; }
  document.querySelectorAll("[data-sub-step]").forEach(function(b){ b.setAttribute("aria-pressed", +b.dataset.subStep===n?"true":"false") });
  document.querySelectorAll("[data-sub-screen]").forEach(function(p){ p.hidden=+p.dataset.subScreen!==n });
  if(n===4) refreshProofLinks();
}
function openSubscription(step){ showTab("subscription"); if(step===5){ goRedeem(); return; } showSubStep(step||1) }
function payMethod(){ var b=document.querySelector("[data-pay][aria-pressed='true']"); return b?b.dataset.pay:"جاز کیش (JazzCash)" }
function proofText(){
  return "السلام علیکم، میں نے شجرہ نسب سافٹ ویئر کی ایک مہینے کی سبسکرپشن کے 1000 روپے بھیج دیے ہیں۔\n"
    +"نام: "+(subVal("subName")||"—")+"\nای میل: "+(subVal("subEmail")||(SN_ME&&SN_ME.email)||"—")
    +"\nواٹس ایپ نمبر: "+(subVal("subMobile")||"—")+"\nادائیگی کا طریقہ: "+payMethod()
    +"\nٹرانزیکشن آئی ڈی: "+(subVal("subTxid")||"—")
    +"\nاسکرین شاٹ اسی پیغام کے ساتھ لگا رہا ہوں۔ براہ کرم میرا Redeem Code واٹس ایپ پر بھیج دیں۔";
}
function refreshProofLinks(){
  var echo=document.getElementById("subMethodEcho"); if(echo) echo.value=payMethod();
  var t=proofText(), wa=document.getElementById("btnProofWhatsApp"), gm=document.getElementById("btnProofGmail");
  if(wa) wa.href="https://wa.me/923006376316?text="+encodeURIComponent(t);
  if(gm) gm.href="mailto:"+ADMIN_EMAIL+"?subject="+encodeURIComponent("شجرہ نسب سبسکرپشن، 1000 روپے کی ادائیگی کا ثبوت")+"&body="+encodeURIComponent(t);
}
var SN_PAY={
  "جاز کیش (JazzCash)":"<b>جاز کیش:</b> <span dir=\"ltr\">03006376316</span>۔ اسی نمبر پر 1000 روپے بھیجیں اور نوٹ میں اپنی ای میل لکھ دیں۔",
  "میزان بینک (Meezan Bank)":"<b>میزان بینک، تلمبہ برانچ:</b> عتیق احمد خان (Ateeq Ahmad Khan)<br>اکاؤنٹ نمبر <span dir=\"ltr\">12710105309116</span><br>IBAN <span dir=\"ltr\">PK39MEZN0012710105309116</span>",
  "عسکری بینک (Askari Bank)":"<b>عسکری بینک:</b> اس اکاؤنٹ کی تفصیل ابھی باقی ہے، راؤ صاحب نے ابھی نہیں دی۔ جب تک تفصیل نہ آئے اس راستے سے ادائیگی نہ کریں، جاز کیش، میزان یا سادہ پے استعمال کریں۔",
  "سادہ پے (SadaPay)":"<b>سادہ پے:</b> <span dir=\"ltr\">03006376316</span>۔ اسی نمبر پر 1000 روپے بھیجیں اور نوٹ میں اپنی ای میل لکھ دیں۔"
};
function SN_payDetail(){ var el=document.getElementById("payDetail"); if(el) el.innerHTML=SN_PAY[payMethod()]||"" }

/* --- device identity: stable browser traits plus an install id.
   The server stores only hashes and matches either one, so clearing
   the browser alone does not lock a real customer out, and a second
   phone or computer still does not get in. --- */
/* The machine itself, read the same way in every browser, 20 Dec
   2026. Rao: one mobile and one email, and on a computer a changed
   email or a changed browser must still be recognised and blocked.
   A browser's own identity cannot do that, because a new browser
   starts empty. The graphics card, the screen, the processor cores,
   the system and the time zone do not change with the browser, so
   those are what travel, and the server keeps only their hash.

   Two care points. Browsers spell the graphics card differently —
   Chrome wraps it in "ANGLE (… Direct3D11 …)" where Firefox gives
   the card plainly — so only the card's own words survive here.
   And when the card cannot be read at all, nothing is sent: screen
   and cores alone also describe a stranger's similar laptop, and
   blocking an honest customer on that would be worse than the gap.
   Memory and pixel ratio stay out for the opposite reason, one
   browser reports them and another does not. */
function SN_machine(kind){
  try{
    var gpu="";
    var cv=document.createElement("canvas");
    var gl=cv.getContext("webgl")||cv.getContext("experimental-webgl");
    if(gl){
      var ext=gl.getExtension("WEBGL_debug_renderer_info");
      gpu=String((ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))||gl.getParameter(gl.RENDERER)||"");
    }
    var drop={angle:1,direct3d11:1,direct3d:1,d3d11:1,opengl:1,vs:1,ps:1,google:1,inc:1,mozilla:1,apple:1,gpu:1,renderer:1,or:1,similar:1};
    var core=gpu.toLowerCase().replace(/\b(vs|ps)_\d+_\d+\b/g," ").replace(/[^a-z0-9]+/g," ").split(" ")
      .filter(function(w){ return w && !drop[w] && !/^\d+_\d+$/.test(w) && !/^[0-9a-f]{4,}$/.test(w.replace(/^\d+$/,"")) })
      .filter(function(w,i,a){ return a.indexOf(w)===i }).join(" ");
    if(core.replace(/\s/g,"").length<5) return "";
    var ua=navigator.userAgent||"";
    var os=/Android/i.test(ua)?"android":/iPhone|iPad|iPod/i.test(ua)?"ios"
      :/Windows/i.test(ua)?"windows":/Mac OS|Macintosh/i.test(ua)?"macos"
      :/CrOS/i.test(ua)?"chromeos":/Linux/i.test(ua)?"linux":"other";
    var scr=[screen.width||0,screen.height||0].sort(function(a,b){return b-a}).join("x");
    return [kind,os,scr,screen.colorDepth||"",navigator.hardwareConcurrency||"",
      (Intl.DateTimeFormat().resolvedOptions().timeZone||""),
      (navigator.maxTouchPoints||0)>0?"touch":"notouch",core].join("|");
  }catch(e){ return "" }
}
function SN_device(){
  var ua=navigator.userAgent||"";
  var touch=(navigator.maxTouchPoints||0)>0;
  var small=Math.min(screen.width||9999, screen.height||9999)<820;
  var kind=(/Android|iPhone|iPod|Mobile/i.test(ua) || (touch&&small)) ? "mobile" : "computer";
  var canvas="";
  try{
    var cv=document.createElement("canvas"); cv.width=220; cv.height=40;
    var g=cv.getContext("2d"); g.textBaseline="top"; g.font="16px serif";
    g.fillStyle="#0b4f36"; g.fillRect(0,0,220,40); g.fillStyle="#e6c87a";
    g.fillText("شجرہ نسب Shajra 123",6,8); g.beginPath(); g.arc(180,20,12,0,7); g.stroke();
    canvas=cv.toDataURL().slice(-400);
  }catch(e){}
  var fp=[ua, navigator.platform||"", screen.width+"x"+screen.height+"x"+(screen.colorDepth||""),
    (Intl.DateTimeFormat().resolvedOptions().timeZone||""), navigator.language||"",
    navigator.hardwareConcurrency||"", navigator.maxTouchPoints||0, canvas].join("|");
  var install="";
  try{
    install=localStorage.getItem("sn_device_id")||"";
    if(!install){ install=(crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random()); localStorage.setItem("sn_device_id",install) }
  }catch(e){ install="no-storage-"+fp.length }
  return {kind:kind, fingerprint:fp, installId:install, machine:SN_machine(kind),
    label:(kind==="mobile"?"موبائل":"کمپیوٹر")+" · "+(navigator.platform||"")+" · "+screen.width+"×"+screen.height};
}

function SN_daysLeft(until){ return Math.max(0,Math.ceil(((until||0)-Date.now())/86400000)) }
function SN_statusText(){
  if(!SN_ME) return "لاگ اِن نہیں ہوا۔ Tutorial اور حساب کھلا ہے، کیس محفوظ کرنے اور پرنٹ کے لیے اکاؤنٹ چاہیے۔";
  if(SN_ME.isAdmin) return "ایڈمن لاگ اِن ہے، سارا سافٹ ویئر کھلا ہے۔";
  if(SN_ME.subscriptionActive) return "<b>✓ سبسکرپشن فعال ہے</b>، "+SN_daysLeft(SN_ME.subscriptionUntil)+" دن باقی ہیں، <span dir=\"ltr\">"+dmyOf(SN_ME.subscriptionUntil)+"</span> تک۔ اس مدت میں پرنٹ اور ایکسپورٹ کی کوئی حد نہیں، اور صفحہ تازہ کرنے سے نہ لاگ اِن جاتا ہے نہ سبسکرپشن۔";
  return "مفت شجرے: "+SN_ME.freeUsed+" استعمال ہوئے، "+SN_ME.freeLeft+" باقی ہیں۔ گنتی پرنٹ یا ایکسپورٹ پر ہوتی ہے، اسکرین پر حساب دیکھنا مفت ہے اور اسی کیس کی دوبارہ پرنٹ نئی گنتی نہیں لیتی۔";
}

/* --- Who is signed in, how long, and how many shajras --------------
   Rao, 20 Dec 2026: the moment a customer logs in, their own name
   stands at the top and their details stay underneath it — how much
   time they have used, this sitting and in total, and whether they
   have made one shajra, two or all three. The sitting clock ticks
   here; the total is the server's, reported back in small pieces
   only while the page is actually in front of them, so a refresh
   never sends it back to zero and a forgotten open tab never
   inflates it. The free count is also the server's, and the page
   keeps saying it out loud: in the card at all times, in a reminder
   after login, and in a plain dialog every time a free shajra is
   used, so the third one never comes as a surprise. */
var SN_TIME=null;
function SN_timeInit(){
  if(!SN_ME){ SN_TIME=null; return; }
  if(!SN_TIME || SN_TIME.email!==SN_ME.email){
    SN_TIME={email:SN_ME.email, start:Date.now(), sitting:0, base:SN_ME.activeSeconds||0, pending:0, reminded:false};
    /* the login toast gets its moment first, then the free count
       speaks for itself, every single time they come in */
    setTimeout(SN_loginReminder, SN_ME.freeUsed>=3 && !SN_ME.subscriptionActive ? 700 : 3000);
  } else if((SN_ME.activeSeconds||0)>SN_TIME.base) SN_TIME.base=SN_ME.activeSeconds;
}
function SN_fmtDuration(sec){
  sec=Math.max(0,Math.floor(sec));
  var h=Math.floor(sec/3600), m=Math.floor(sec%3600/60), s=sec%60;
  if(h) return h+(h===1?" گھنٹہ ":" گھنٹے ")+m+" منٹ "+s+" سیکنڈ";
  if(m) return m+" منٹ "+s+" سیکنڈ";
  return s+" سیکنڈ";
}
function SN_sittingSeconds(){ return SN_TIME ? Math.max(SN_TIME.sitting||0,(Date.now()-SN_TIME.start)/1000) : 0 }
function SN_totalSeconds(){ return SN_TIME ? SN_TIME.base+SN_TIME.pending : 0 }
setInterval(function(){
  if(!SN_ME || !SN_TIME) return;
  SN_TIME.sitting=(SN_TIME.sitting||0)+1;
  if(document.visibilityState==="visible" && !SN_ME.isAdmin) SN_TIME.pending++;
  document.querySelectorAll("[data-sn-timer]").forEach(function(el){
    el.textContent=SN_fmtDuration(el.dataset.snTimer==="sitting" ? SN_sittingSeconds() : SN_totalSeconds());
  });
},1000);
function SN_heartbeat(){
  if(!SN_TOKEN || !SN_ME || SN_ME.isAdmin || !SN_TIME || SN_TIME.pending<5) return;
  var send=Math.min(SN_TIME.pending,120), who=SN_TIME;
  SN_api().heartbeat({token:SN_TOKEN,seconds:send}).then(function(r){
    who.pending=Math.max(0,who.pending-send);
    if(r.activeSeconds>who.base) who.base=r.activeSeconds;
  }).catch(function(){});
}
setInterval(SN_heartbeat,30000);
document.addEventListener("visibilitychange",function(){ if(document.visibilityState==="hidden") SN_heartbeat() });

/* --- visitors and the online count, Rao 22 Dec 2026 late night:
   "Visitor detail admin, online count banner admin only." Every
   open copy quietly tells the server it is here, once on opening
   and then once a minute while it is in front of somebody, under a
   random id kept in this browser. Nothing comes back from that
   report. The count banner under the toolbar and the visitor
   detail in the admin panel are fetched only while Rao himself is
   signed in as admin, and the server refuses both to anybody else,
   so a visitor or a customer never sees how many others are here. */
var SN_VISITOR_TMP="";
function SN_visitorId(){
  try{
    var id=localStorage.getItem("sn_visitor_id")||"";
    if(!id){
      id=(crypto.randomUUID?crypto.randomUUID():"v"+Date.now()+"-"+Math.random().toString(36).slice(2));
      localStorage.setItem("sn_visitor_id",id);
    }
    return id;
  }catch(e){
    if(!SN_VISITOR_TMP) SN_VISITOR_TMP="tmp-"+Date.now()+"-"+Math.random().toString(36).slice(2);
    return SN_VISITOR_TMP;
  }
}
function SN_visitorPing(newVisit){
  if(document.visibilityState!=="visible" && !newVisit) return;
  var ua=navigator.userAgent||"";
  var touch=(navigator.maxTouchPoints||0)>0;
  var small=Math.min(screen.width||9999,screen.height||9999)<820;
  var kind=(/Android|iPhone|iPod|Mobile/i.test(ua)||(touch&&small))?"mobile":"computer";
  var tab=document.querySelector("[data-tab][aria-selected='true']");
  var args={visitorId:SN_visitorId(),kind:kind,newVisit:!!newVisit,
    page:tab?tab.dataset.tab:"",referrer:(document.referrer||"").slice(0,200),
    label:(kind==="mobile"?"موبائل":"کمپیوٹر")+" · "+(navigator.platform||"")+" · "+screen.width+"×"+screen.height};
  if(SN_TOKEN) args.token=SN_TOKEN;
  try{ SN_api().visitorPing(args).catch(function(){}) }catch(e){}
}
var SN_ONLINE_FETCHED=0;
function SN_onlineBanner(){
  var el=document.getElementById("snOnlineBanner"); if(!el) return;
  if(!(SN_ME&&SN_ME.isAdmin)){ el.hidden=true; el.innerHTML=""; return; }
  if(Date.now()-SN_ONLINE_FETCHED<15000 && !el.hidden) return;
  SN_ONLINE_FETCHED=Date.now();
  SN_api().adminVisitors({token:SN_TOKEN}).then(function(d){
    if(!(SN_ME&&SN_ME.isAdmin)){ el.hidden=true; el.innerHTML=""; return; }
    el.innerHTML='<span class="sn-online-dot" aria-hidden="true"></span>'
      +'اس وقت آن لائن وزٹر: <b>'+d.onlineCount+'</b>'
      +' · پچھلے 24 گھنٹے: <b>'+d.lastDayCount+'</b>'
      +' · کل وزٹر: <b>'+d.totalVisitors+'</b>'
      +' <span class="sn-online-note">(یہ گنتی صرف ایڈمن کو نظر آتی ہے، تفصیل ایڈمن پینل میں ہے)</span>';
    el.hidden=false;
  }).catch(function(){ el.hidden=true; });
}
SN_visitorPing(true);
setInterval(function(){ SN_visitorPing(false); SN_onlineBanner(); },60000);
document.addEventListener("visibilitychange",function(){
  if(document.visibilityState==="visible"){ SN_visitorPing(false); SN_onlineBanner(); }
});

function SN_freeBlocked(){ return !!(SN_ME && !SN_ME.isAdmin && !SN_ME.subscriptionActive && SN_ME.freeUsed>=3) }
function SN_shajraWord(n){ return n===1 ? "1 شجرہ" : n+" شجرے" }
function SN_freeSentence(){
  if(!SN_ME || SN_ME.isAdmin || SN_ME.subscriptionActive) return "";
  if(SN_ME.freeUsed>=3) return "آپ کے تینوں مفت شجرے پورے ہو گئے ہیں";
  if(!SN_ME.freeUsed) return "ابھی کوئی مفت شجرہ استعمال نہیں ہوا، تینوں کے تینوں باقی ہیں";
  return "آپ نے "+SN_shajraWord(SN_ME.freeUsed)+" بنا ل"+(SN_ME.freeUsed===1?"یا ہے":"یے ہیں")
    +"، اب "+(SN_ME.freeLeft===1?"صرف 1 مفت شجرہ باقی ہے":SN_ME.freeLeft+" مفت شجرے باقی ہیں");
}
function SN_loginReminder(){
  if(!SN_ME || SN_ME.isAdmin || SN_ME.subscriptionActive || !SN_ME.freeUsed) return;
  if(SN_freeBlocked()){
    SN_freeModal("تینوں مفت شجرے پورے ہو گئے",
      "<p><b>"+esc(SN_ME.name)+"، آپ نے اپنے تینوں مفت شجرے بنا لیے ہیں، اس لیے پرنٹ، PDF اور ہر ایکسپورٹ اب بند ہے</b>، پرانے شجرے کی دوبارہ پرنٹ بھی نہیں نکلے گی۔</p>"
      +"<p>آپ کے کیس سرور پر محفوظ ہیں، کچھ حذف نہیں ہوا، اور اسکرین پر حساب اب بھی دیکھ سکتے ہیں۔ 1000 روپے مہینے کی سبسکرپشن پر آپ کو اپنا Redeem Code واٹس ایپ پر ملے گا، وہ درج کرتے ہی پورا مہینہ کھل جائے گا۔</p>", true);
    return;
  }
  toast(SN_freeSentence()+"۔ تیسرا شجرہ پورا ہوتے ہی پرنٹ اور PDF بند ہو جائے گا");
}
/* one plain dialog for every free-count moment, because a toast that
   slides away is too easy to miss when the next sheet is the last */
function SN_freeModal(title,bodyHtml,blocked){
  var old=document.getElementById("snFreeModal"); if(old) old.remove();
  var bg=document.createElement("div");
  bg.className="modal-bg show"; bg.id="snFreeModal";
  bg.innerHTML='<div class="modal sn-free-modal" role="alertdialog" aria-labelledby="snFreeTitle">'
    +'<div class="sn-free-dots" aria-hidden="true">'+SN_freeDots()+'</div>'
    +'<h3 id="snFreeTitle">'+esc(title)+'</h3><div class="sn-free-body">'+bodyHtml+'</div>'
    +'<div class="row-actions">'
    +(blocked
      ? '<button class="btn" type="button" data-sn-free-sub>سبسکرپشن دیکھیں، 1000 روپے فی مہینہ</button>'
        +'<button class="btn ghost" type="button" data-sn-free-redeem>Redeem Code درج کریں</button>'
        +'<button class="btn ghost" type="button" data-sn-free-close>اسکرین پر کام جاری رکھیں</button>'
      : '<button class="btn" type="button" data-sn-free-close>سمجھ گیا</button>'
        +'<button class="btn ghost" type="button" data-sn-free-sub>سبسکرپشن دیکھیں</button>')
    +'</div></div>';
  document.body.appendChild(bg);
  function close(){ bg.remove() }
  bg.querySelector("[data-sn-free-close]").addEventListener("click",close);
  var sub=bg.querySelector("[data-sn-free-sub]");
  if(sub) sub.addEventListener("click",function(){ close(); openSubscription(1) });
  var red=bg.querySelector("[data-sn-free-redeem]");
  if(red) red.addEventListener("click",function(){ close(); openSubscription(5) });
  bg.addEventListener("click",function(e){ if(e.target===bg) close() });
  var first=bg.querySelector("button"); if(first) first.focus();
}
function SN_freeDots(){
  var u=SN_ME?Math.min(SN_ME.freeUsed,3):0, out="";
  for(var i=0;i<3;i++) out+='<span class="sn-free-dot'+(i<u?" used":"")+'" title="'+(i<u?"استعمال ہو گیا":"باقی ہے")+'">'+(i+1)+'</span>';
  return out;
}
function SN_userCardHtml(){
  var me=SN_ME, blocked=SN_freeBlocked();
  var badge=me.isAdmin ? '<span class="sn-uc-badge admin">ایڈمن</span>'
    : me.subscriptionActive ? '<span class="sn-uc-badge paid">✓ سبسکرپشن فعال</span>'
    : blocked ? '<span class="sn-uc-badge blocked">مفت شجرے ختم</span>'
    : '<span class="sn-uc-badge">مفت اکاؤنٹ</span>';
  var stats="";
  function stat(label,value,sub,cls){
    return '<div class="sn-uc-stat'+(cls?" "+cls:"")+'"><span class="sn-uc-label">'+label+'</span>'
      +'<b class="sn-uc-value">'+value+'</b>'+(sub?'<span class="sn-uc-sub">'+sub+'</span>':"")+'</div>';
  }
  if(me.isAdmin){
    stats=stat("اس نشست کا وقت",'<span data-sn-timer="sitting">'+SN_fmtDuration(SN_sittingSeconds())+'</span>',"لاگ اِن کے بعد سے")
      +stat("سرور پر میرے کیس",me.savedCases,"ایڈمن کے کلاؤڈ میں")
      +stat("رسائی","سب کھلا ہے","گنتی آپ پر نہیں لگتی");
  } else {
    stats=stat("شجرے بنا لیے",me.shajrasMade,
        me.subscriptionActive ? "سبسکرپشن میں کوئی حد نہیں" : '<span class="sn-free-dots small">'+SN_freeDots()+'</span>',
        blocked?"danger":"")
      +(me.subscriptionActive
        ? stat("سبسکرپشن باقی",SN_daysLeft(me.subscriptionUntil)+" دن",'<span dir="ltr">'+dmyOf(me.subscriptionUntil)+'</span> تک')
        : stat("مفت باقی",me.freeLeft+" / 3", blocked?"پرنٹ اور PDF بند ہے":"تیسرے کے بعد پرنٹ بند ہو گا", blocked?"danger":""))
      +stat("اس نشست کا وقت",'<span data-sn-timer="sitting">'+SN_fmtDuration(SN_sittingSeconds())+'</span>',"اس بار لاگ اِن کے بعد سے")
      +stat("کل استعمال کا وقت",'<span data-sn-timer="total">'+SN_fmtDuration(SN_totalSeconds())+'</span>',"سرور پر محفوظ، ریفریش سے نہیں مٹتا")
      +stat("سرور پر محفوظ کیس",me.savedCases,"کبھی حذف نہیں ہوتے")
      +stat("پرنٹ اور ایکسپورٹ",me.exportsTotal, me.lastShajraAt?'آخری <span dir="ltr">'+dmyOf(me.lastShajraAt)+'</span>':"ابھی کوئی نہیں نکلا");
  }
  var details=[];
  if(me.whatsapp) details.push('واٹس ایپ <span dir="ltr">'+esc(me.whatsapp)+'</span>');
  if(me.createdAt) details.push('اکاؤنٹ بنا <span dir="ltr">'+dmyOf(me.createdAt)+'</span>');
  if(!me.isAdmin) details.push(me.verified?"ای میل ثابت ہے ✓":"ای میل ابھی ثابت نہیں");
  if(!me.isAdmin){
    var kinds={mobile:"موبائل",computer:"کمپیوٹر"};
    details.push(["mobile","computer"].map(function(k){
      var d=(me.devices||[]).find(function(x){return x.kind===k});
      return kinds[k]+(d?" درج ہے":" کی جگہ خالی ہے");
    }).join("، "));
  }
  return '<div class="sn-usercard'+(blocked?" blocked":"")+'">'
    +'<div class="sn-uc-head"><span class="sn-uc-avatar" aria-hidden="true">'+esc((me.name||me.email||"?").trim().charAt(0))+'</span>'
    +'<div class="sn-uc-who"><span class="sn-uc-hello">السلام علیکم، آپ لاگ اِن ہیں</span>'
    +'<b class="sn-uc-name">'+esc(me.name||me.email)+'</b>'
    +'<span class="sn-uc-email" dir="ltr">'+esc(me.email)+'</span></div>'+badge+'</div>'
    +(!me.isAdmin && !me.subscriptionActive
      ? '<div class="sn-uc-reminder'+(blocked?" blocked":me.freeUsed===2?" warn":"")+'" role="status"><b>'+SN_freeSentence()+'۔</b> '
        +(blocked
          ? 'پرنٹ، PDF اور ہر ایکسپورٹ بند ہے، پرانے شجرے کی دوبارہ پرنٹ بھی نہیں نکلے گی۔ <button class="btn small" type="button" data-sn-opensub>سبسکرپشن سے کھولیں</button>'
          : me.freeUsed===2
            ? 'اگلا شجرہ آخری مفت ہوگا، اس کے نکلتے ہی پرنٹ اور PDF مکمل بند ہو جائے گا، اس لیے وہ آخری شجرہ سوچ سمجھ کر نکالیں۔'
            : 'گنتی پرنٹ یا PDF نکلنے پر ہوتی ہے، اسکرین پر حساب مفت ہے۔ تینوں پورے ہوتے ہی پرنٹ اور PDF مکمل بند ہو جائے گا۔')
        +'</div>'
      : me.subscriptionActive && !me.isAdmin
        ? '<div class="sn-uc-reminder paid" role="status"><b>سبسکرپشن چل رہی ہے، '+SN_daysLeft(me.subscriptionUntil)+' دن باقی ہیں۔</b> <span dir="ltr">'+dmyOf(me.subscriptionUntil)+'</span> تک جتنے شجرے چاہیں، پرنٹ اور PDF کی کوئی حد نہیں۔</div>'
        : "")
    +'<div class="sn-uc-grid">'+stats+'</div>'
    +(details.length?'<div class="sn-uc-details">'+details.join(' <span class="sn-uc-sep" aria-hidden="true">·</span> ')+'</div>':"")
    +'</div>';
}
function SN_wireUserCards(){
  document.querySelectorAll("[data-sn-opensub]").forEach(function(b){
    if(b._snWired) return; b._snWired=true;
    b.addEventListener("click",function(){ openSubscription(1) });
  });
}

function SN_renderBar(){
  var bar=document.getElementById("snBar"); if(!bar) return;
  SN_timeInit();
  bar.classList.toggle("sn-bar-user", !!SN_ME);
  bar.innerHTML=(SN_ME
      ? SN_userCardHtml()
      : '<span class="sn-bar-tag">سرور والا آزمائشی ورژن</span><span class="sn-bar-text">'+SN_statusText()+'</span>')
    /* Rao, 20 Dec 2026: one Login, in English, and nothing beside
       it. The toolbar's second لاگ اِن is gone, and Admin Login
       lives at the very foot of the page, out of the customer's way. */
    +'<span class="sn-bar-btns"><button class="btn small'+(SN_ME?"":' btn-en')+'" type="button" id="snBarBtn"'
    +(SN_ME?"":' lang="en" dir="ltr"')+'>'+(SN_ME?"میرا اکاؤنٹ":"Login")+'</button></span>'
    /* the running slide in the space beside Login, Rao 20 Dec 2026:
       the free shajras and the 1000 rupees while nobody is logged
       in, and his own welcome, name, information and guidance the
       moment he is */
    +'<div class="law-ticker info-ticker" id="infoTicker"></div>';
  renderInfoTicker();
  SN_wireUserCards();
  document.getElementById("snBarBtn").addEventListener("click",function(){ showTab("account") });
  document.body.classList.toggle("admin-on", !!(SN_ME&&SN_ME.isAdmin));
  var area=document.getElementById("adminArea");
  if(area) area.hidden=!(SN_ME&&SN_ME.isAdmin);
  var teaser=document.getElementById("adminLoginTeaser");
  if(teaser) teaser.hidden=!!(SN_ME&&SN_ME.isAdmin);
  SN_syncAdminLogin(); SN_renderAdminRecovery(); SN_onlineBanner();
  SN_renderAccount(); SN_wireUserCards();
  var subBox=document.getElementById("subStatus");
  if(subBox){
    if(SN_ME && !SN_ME.isAdmin && SN_ME.subscriptionActive){
      subBox.innerHTML='<div class="sn-sub-active"><b>✓ سبسکرپشن فعال ہے</b>'
        +'<span class="sn-sub-days">'+SN_daysLeft(SN_ME.subscriptionUntil)+' دن باقی</span>'
        +'<span><span dir="ltr">'+dmyOf(SN_ME.subscriptionUntil)+'</span> تک جتنے شجرے چاہیں، پرنٹ اور ایکسپورٹ کی کوئی حد نہیں۔</span></div>';
    } else if(SN_ME && SN_ME.isAdmin){
      subBox.innerHTML='<div class="sn-sub-active"><b>ایڈمن</b><span>سارا سافٹ ویئر کھلا ہے۔</span></div>';
    } else if(SN_ME){
      subBox.innerHTML='<div class="note-box">ابھی سبسکرپشن نہیں چل رہی۔ مفت شجرے: '+SN_ME.freeUsed+' استعمال ہوئے، '+SN_ME.freeLeft+' باقی ہیں۔ Redeem Code نیچے درج کرتے ہی پورے 30 دن یہیں فعال نظر آئیں گے۔</div>';
    } else subBox.innerHTML="";
  }
  /* the meter the HTML carries in its toolbar, except that here the
     count is the server's, so reopening the page does not hand the
     three free shajras back */
  var meter=document.getElementById("freeMeter");
  if(meter){
    /* Rao, 21 Dec 2026: the visitor pricing-and-Login line under
       the header is gone, box and all, so no empty strip is
       left there. The meter only speaks once somebody is
       logged in, and then it is about his own count. */
    meter.hidden=!SN_ME;
    if(!SN_ME){
      meter.innerHTML="";
    } else if(SN_ME.isAdmin){
      meter.innerHTML="السلام علیکم، <b>"+esc(SN_ME.name)+"</b> · <b>ایڈمن</b> · سارا سافٹ ویئر کھلا ہے، مفت گنتی آپ پر نہیں لگتی۔";
    } else if(SN_ME.subscriptionActive){
      meter.innerHTML='السلام علیکم، <b>'+esc(SN_ME.name)+'</b> · <span dir="ltr">'+esc(SN_ME.email)+'</span> · <b>✓ سبسکرپشن فعال ہے</b>، '+SN_daysLeft(SN_ME.subscriptionUntil)+' دن باقی، <span dir="ltr">'+dmyOf(SN_ME.subscriptionUntil)+"</span> تک جتنے شجرے چاہیں۔";
    } else {
      var u=Math.min(SN_ME.freeUsed,3), dots="";
      for(var di=0;di<3;di++) dots+= di<u ? "●" : "○";
      meter.innerHTML='السلام علیکم، <b>'+esc(SN_ME.name)+'</b> · مفت شجرے <b>'+u+" / 3</b> "
        +'<span class="dots">'+dots+"</span>"
        +(u>=3 ? " · <b>تینوں مفت پورے ہو گئے، پرنٹ اور PDF بند ہے</b>، سبسکرپشن سے کھلے گا"
               : u===2 ? " · <b>صرف 1 مفت باقی ہے</b>، اس کے بعد پرنٹ بند ہو جائے گا"
               : u===1 ? " · 1 بنا لیا، 2 مفت باقی ہیں" : " · تینوں مفت شجرے باقی ہیں");
    }
  }
}

/* The admin screen wears one of two faces. Before a password exists
   it asks Rao to set one, twice, so a typing slip cannot lock him
   out of his own panel; after that the same screen is simply the
   login, and the second box goes away. */
function SN_syncAdminLogin(){
  var note=document.getElementById("adminSetupNote"); if(!note) return;
  var confirm=document.getElementById("adminPassConfirmField");
  var btn=document.getElementById("btnAdminLogin");
  var pass=document.getElementById("adminPass");
  var label=document.getElementById("adminPassLabel");
  if(SN_ME&&SN_ME.isAdmin){
    note.innerHTML="<b>آپ ایڈمن کے طور پر لاگ اِن ہیں۔</b> ایڈمن پینل اپڈیٹ والے خانے میں کھلا ہے، اوپر والے پٹے کا ”ایڈمن پینل“ بٹن سیدھا وہیں لے جائے گا۔";
    if(confirm) confirm.hidden=true;
    if(btn) btn.textContent="ایڈمن پینل کھولیں";
    return;
  }
  note.innerHTML=SN_ADMIN_SETUP
    ? "<b>پہلی بار ہے، راؤ:</b> ایڈمن پاس ورڈ ابھی مقرر نہیں ہوا۔ آپ کی Gmail نیچے لکھی ہوئی ہے، بس اپنا مضبوط پاس ورڈ، کم از کم 10 حروف، دو بار لکھ کر بٹن دبا دیں۔ یہی پاس ورڈ سرور پر ہیش کی صورت میں مقرر ہو جائے گا، یہ راہ پھر بند ہو جائے گی، اور آئندہ اسی اسکرین سے اسی پاس ورڈ سے لاگ اِن ہوگا۔ پاس ورڈ کہیں نوٹ کر لیں، یہ سرور پر پڑھا نہیں جا سکتا۔"
    : "<b>ایڈمن پاس ورڈ مقرر ہو چکا ہے۔</b> اپنی Gmail اور وہی پاس ورڈ لکھیں جو آپ نے مقرر کیا تھا۔ صرف Gmail لکھ دینا کافی نہیں ہوتا۔";
  if(confirm) confirm.hidden=!SN_ADMIN_SETUP;
  if(btn) btn.textContent=SN_ADMIN_SETUP ? "پاس ورڈ مقرر کریں اور ایڈمن پینل کھولیں" : "لاگ اِن کریں اور ایڈمن پینل کھولیں";
  if(label) label.textContent=SN_ADMIN_SETUP ? "نیا ایڈمن پاس ورڈ، کم از کم 10 حروف" : "ایڈمن پاس ورڈ";
  document.querySelectorAll("[data-otp-state]").forEach(function(el){
    el.textContent=SN_OTP_ENABLED ? "فعال ہے، ہر لاگ اِن پر لگے گا" : "سروس جڑنی باقی";
  });
  if(SN_OTP_ENABLED && !SN_ADMIN_SETUP){
    note.innerHTML="<b>دوہرا OTP فعال ہے۔</b> درست پاس ورڈ ڈالتے ہی سرور ایک کوڈ آپ کی Gmail پر اور دوسرا الگ کوڈ آپ کے واٹس ایپ پر بھیجے گا۔ دونوں درست ڈالنے پر ہی آپ سرور کے اندر داخل ہوں گے۔";
    if(btn) btn.textContent="پاس ورڈ جانچیں اور دونوں کوڈ بھیجیں";
  }
  if(pass) pass.setAttribute("autocomplete", SN_ADMIN_SETUP ? "new-password" : "current-password");
}
/* The banner and the tabs stand above every pane, so on a phone the
   admin form would open below the fold and look as if nothing had
   happened. Opening it brings the form itself in front of Rao. */
function SN_showAdmin(){
  showTab("admin");
  setTimeout(function(){
    var el=document.getElementById("adminLoginPanel");
    if(el) el.scrollIntoView({behavior:"smooth",block:"start"});
  },60);
}
function SN_msg(id,html,bad){ var el=document.getElementById(id); if(el) el.innerHTML=html?('<div class="'+(bad?"note-box":"ok-box")+'">'+html+"</div>"):"" }

function SN_renderAccount(){
  var out=document.getElementById("snAccountBody"); if(!out) return;
  var dev=SN_device();
  if(SN_ME){
    out.innerHTML='<div class="panel"><h2>میرا اکاؤنٹ</h2>'+SN_userCardHtml()
      +'<p class="hint">'+SN_statusText()+'</p>'
      +'<div class="ok-box">یہ ڈیوائس سرور پر <b>'+(dev.kind==="mobile"?"آپ کا موبائل":"آپ کا کمپیوٹر")+'</b> درج ہے۔ اکاؤنٹ پر بس دو رسائیاں ہیں، ایک موبائل کی اور ایک کمپیوٹر کی۔ دوسرے موبائل یا دوسرے کمپیوٹر پر یہی Gmail اور درست پاس ورڈ کے باوجود لاگ اِن نہیں ہوگا۔ ڈیوائس بدل جائے تو جگہ صرف ایڈمن خالی کر سکتا ہے۔</div>'
      +'<div class="row-actions"><button class="btn" type="button" id="snMyCases">سرور پر میرے کیس</button>'
      +'<button class="btn ghost" type="button" id="snGoRedeem">Redeem Code درج کریں</button>'
      +'<button class="btn ghost" type="button" id="snLogout">لاگ آؤٹ</button></div>'
      +'<div id="snAccountMsg" role="status"></div><div id="snCaseList"></div></div>'
      +(SN_ME.isAdmin
        ? '<div class="panel"><h2>حفاظت</h2><p class="hint">ایڈمن پاس ورڈ بدلنا، تمام سیشن ختم کرنا اور ناکام لاگ اِن کی اطلاعات، سب ایڈمن پینل میں ہیں۔</p><div class="row-actions"><button class="btn" type="button" id="snGoSecurity">ایڈمن پینل کی حفاظت کھولیں</button></div></div>'
        : '<div class="panel"><h2>حفاظت — پاس ورڈ اور سیشن</h2>'
          +'<p class="hint">پاس ورڈ بدلتے ہی پرانے پاس ورڈ کے کھولے ہوئے باقی تمام سیشن ختم ہو جاتے ہیں، صرف یہ ڈیوائس لاگ اِن رہتی ہے۔ شک ہو کہ پاس ورڈ کسی اور کے ہاتھ لگ گیا ہے تو پہلے پاس ورڈ بدلیں، پھر ضرورت ہو تو تمام ڈیوائسز سے لاگ آؤٹ بھی کر دیں۔</p>'
          +'<div class="fields"><label class="f"><span>موجودہ پاس ورڈ</span><input type="password" id="snCurPass" autocomplete="current-password"></label>'
          +'<label class="f"><span>نیا پاس ورڈ، کم از کم 8 حروف</span><input type="password" id="snNewPass" autocomplete="new-password"></label>'
          +'<label class="f"><span>نیا پاس ورڈ دوبارہ لکھیں</span><input type="password" id="snNewPass2" autocomplete="new-password"></label></div>'
          +'<div id="snPassMsg" role="status"></div>'
          +'<div class="row-actions"><button class="btn" type="button" id="snChangePass">پاس ورڈ بدلیں</button>'
          +'<button class="btn ghost" type="button" id="snLogoutAll">تمام ڈیوائسز سے لاگ آؤٹ کریں</button></div></div>');
    var goSec=document.getElementById("snGoSecurity");
    if(goSec) goSec.addEventListener("click",function(){ showTab("update"); SN_adminRefresh(); });
    var chg=document.getElementById("snChangePass");
    if(chg) chg.addEventListener("click",async function(){
      var cur=document.getElementById("snCurPass").value;
      var a=document.getElementById("snNewPass").value, b=document.getElementById("snNewPass2").value;
      if(!cur){ SN_msg("snPassMsg","پہلے اپنا موجودہ پاس ورڈ لکھیں۔",true); return; }
      if(a.length<8){ SN_msg("snPassMsg","نیا پاس ورڈ کم از کم 8 حروف کا رکھیں۔",true); return; }
      if(a!==b){ SN_msg("snPassMsg","دونوں بار لکھا ہوا نیا پاس ورڈ ایک جیسا نہیں ہے۔",true); return; }
      chg.disabled=true; SN_msg("snPassMsg","");
      try{
        var r=await SN_api().changePassword({token:SN_TOKEN,currentPassword:cur,newPassword:a});
        SN_setToken(r.token);
        ["snCurPass","snNewPass","snNewPass2"].forEach(function(id){ document.getElementById(id).value="" });
        SN_msg("snPassMsg","<b>پاس ورڈ بدل گیا ہے۔</b> پرانے پاس ورڈ کے باقی سیشن ختم ہو گئے ہیں، دوسری ڈیوائس پر نئے پاس ورڈ سے لاگ اِن کرنا ہوگا۔");
        toast("پاس ورڈ بدل گیا");
      }catch(e){ SN_msg("snPassMsg",esc(SN_err(e)),true) }
      finally{ chg.disabled=false }
    });
    var outAll=document.getElementById("snLogoutAll");
    if(outAll) outAll.addEventListener("click",async function(){
      outAll.disabled=true;
      try{
        var r=await SN_api().logoutEverywhere({token:SN_TOKEN});
        SN_setToken(""); SN_ME=null; SN_CASE_ID=null; SN_TIME=null; SN_AUTHORIZED={}; SN_renderBar();
        toast("تمام "+r.killed+" سیشن ختم ہو گئے، ہر ڈیوائس سے لاگ آؤٹ ہو گیا");
      }catch(e){ SN_msg("snPassMsg",esc(SN_err(e)),true); outAll.disabled=false }
    });
    document.getElementById("snMyCases").addEventListener("click",SN_loadCases);
    document.getElementById("snGoRedeem").addEventListener("click",function(){ openSubscription(5) });
    document.getElementById("snLogout").addEventListener("click",async function(){
      try{ await SN_api().logout({token:SN_TOKEN}) }catch(e){}
      SN_setToken(""); SN_ME=null; SN_CASE_ID=null; SN_TIME=null; SN_AUTHORIZED={}; SN_renderBar(); toast("لاگ آؤٹ ہو گیا");
    });
    return;
  }
  out.innerHTML=
    '<div class="panel"><h2>لاگ اِن</h2>'
    +'<p class="hint">اپنی ای میل اور پاس ورڈ سے لاگ اِن کریں۔ یہ ڈیوائس سرور کو <b>'+(dev.kind==="mobile"?"موبائل":"کمپیوٹر")+'</b> نظر آ رہی ہے، اس لیے لاگ اِن اسی کی جگہ سے ہوگا۔ پہلے سے کوئی اور '+(dev.kind==="mobile"?"موبائل":"کمپیوٹر")+' درج ہو تو سرور یہاں سے انکار کر دے گا، چاہے Gmail اور پاس ورڈ دونوں درست ہوں۔</p>'
    +'<div class="fields two"><label class="f"><span>ای میل</span><input type="email" id="snLoginEmail" autocomplete="email" placeholder="name@example.com"></label>'
    +'<label class="f"><span>پاس ورڈ</span><input type="password" id="snLoginPass" autocomplete="current-password"></label></div>'
    +'<div class="row-actions"><button class="btn" type="button" id="snDoLogin">لاگ اِن کریں</button></div>'
    +'<div id="snLoginMsg" role="status"></div></div>'

    +'<div class="panel"><h2>پاس ورڈ بھول گئے؟</h2>'
    +'<p class="hint">اپنی ای میل لکھ کر بحالی کا کوڈ منگوائیں۔ اس آزمائشی ورژن میں ای میل بھیجنے کی سروس جڑی نہیں ہے، اس لیے کوڈ ایڈمن کے پینل میں آتا ہے اور ایڈمن واٹس ایپ پر بھیج دیتا ہے، بالکل تصدیقی کوڈ کی طرح۔ سروس جڑتے ہی یہی کوڈ سیدھا آپ کی ای میل پر بھی جائے گا۔ کوڈ 6 گھنٹے چلتا ہے، اور کوڈ لگتے ہی آپ کے تمام سیشن ختم ہو جاتے ہیں، مگر ڈیوائس کی بندی ویسے ہی رہتی ہے۔</p>'
    +'<div class="fields two"><label class="f"><span>ای میل</span><input type="email" id="snResetEmail" autocomplete="email" placeholder="name@example.com"></label></div>'
    +'<div class="row-actions"><button class="btn" type="button" id="snDoResetReq">بحالی کا کوڈ منگوائیں</button>'
    +'<a class="btn ghost" id="snResetWa" href="https://wa.me/923006376316" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center">واٹس ایپ پر ایڈمن سے کوڈ منگوائیں</a></div>'
    +'<div id="snResetReqMsg" role="status"></div>'
    +'<h3 style="margin-top:16px">کوڈ آ گیا، نیا پاس ورڈ مقرر کریں</h3>'
    +'<div class="fields"><label class="f"><span>بحالی کا کوڈ، 6 ہندسے</span><input type="text" id="snResetCode" inputmode="numeric" maxlength="6" dir="ltr" style="text-align:left;font-family:system-ui,sans-serif;letter-spacing:.3em"></label>'
    +'<label class="f"><span>نیا پاس ورڈ، کم از کم 8 حروف</span><input type="password" id="snResetPass" autocomplete="new-password"></label>'
    +'<label class="f"><span>نیا پاس ورڈ دوبارہ لکھیں</span><input type="password" id="snResetPass2" autocomplete="new-password"></label></div>'
    +'<div class="row-actions"><button class="btn" type="button" id="snDoReset">نیا پاس ورڈ مقرر کریں</button></div>'
    +'<div id="snResetMsg" role="status"></div></div>'

    +'<div class="panel"><h2>نیا اکاؤنٹ — 3 شجرے مفت</h2>'
    +'<p class="hint">اکاؤنٹ بنائیں، پھر ای میل ثابت کریں۔ مفت 3 شجرے صرف ثابت شدہ ای میل پر ملتے ہیں اور گنتی پرنٹ یا ایکسپورٹ پر ہوتی ہے، اسکرین پر حساب دیکھنے کی کوئی گنتی نہیں۔ پاس ورڈ سرور پر اصل صورت میں نہیں، ہیش کی صورت میں رہتا ہے۔</p>'
    +'<div class="fields"><label class="f"><span>نام</span><input type="text" id="snRegName" autocomplete="name"></label>'
    +'<label class="f"><span>ای میل (اپنی اصل Gmail)</span><input type="email" id="snRegEmail" autocomplete="email" placeholder="name@example.com"></label>'
    +'<label class="f"><span>واٹس ایپ نمبر</span><input type="tel" id="snRegMobile" autocomplete="tel" placeholder="0300 1234567"></label>'
    +'<label class="f"><span>پاس ورڈ، کم از کم 8 حروف</span><input type="password" id="snRegPass" autocomplete="new-password"></label></div>'
    +'<div class="row-actions"><button class="btn" type="button" id="snDoRegister">اکاؤنٹ بنائیں</button></div>'
    +'<div id="snRegMsg" role="status"></div>'
    +'<h3 style="margin-top:16px">ای میل ثابت کریں</h3>'
    +'<p class="hint">اس آزمائشی ورژن میں ای میل بھیجنے کی سہولت نہیں ہے، اس لیے 6 ہندسوں کا تصدیقی کوڈ سرور پر ایڈمن پینل میں آتا ہے اور ایڈمن واٹس ایپ پر بھیجتا ہے۔ عوامی ورژن میں یہی کوڈ سیدھا ای میل پر جائے گا۔ کوڈ یہاں درج کرتے ہی اکاؤنٹ کھل جائے گا اور یہی ڈیوائس آپ کے نام درج ہو جائے گی۔</p>'
    +'<div class="fields two"><label class="f"><span>ای میل</span><input type="email" id="snVerEmail" placeholder="name@example.com"></label>'
    +'<label class="f"><span>تصدیقی کوڈ، 6 ہندسے</span><input type="text" id="snVerCode" inputmode="numeric" maxlength="6" dir="ltr" style="text-align:left;font-family:system-ui,sans-serif;letter-spacing:.3em"></label></div>'
    +'<div class="row-actions"><button class="btn" type="button" id="snDoVerify">تصدیق کریں اور کھولیں</button>'
    +'<a class="btn ghost" href="https://wa.me/923006376316?text='+encodeURIComponent("السلام علیکم، میں نے شجرہ نسب سافٹ ویئر پر اکاؤنٹ بنا لیا ہے۔ براہ کرم میری ای میل کا تصدیقی کوڈ بھیج دیں۔")+'" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center">واٹس ایپ پر کوڈ منگوائیں</a></div>'
    +'<div id="snVerMsg" role="status"></div></div>';

  document.getElementById("snDoLogin").addEventListener("click",async function(){
    try{
      var r=await SN_api().login({email:subVal("snLoginEmail"),password:document.getElementById("snLoginPass").value,device:SN_device()});
      SN_setToken(r.token); SN_ME=r.me; SN_renderBar(); toast("لاگ اِن ہو گیا، یہ ڈیوائس درج ہے"); showTab("case");
    }catch(e){ SN_msg("snLoginMsg",esc(SN_err(e)),true) }
  });
  function SN_resetWaLink(){
    var a=document.getElementById("snResetWa"); if(!a) return;
    var em=subVal("snResetEmail");
    a.href="https://wa.me/923006376316?text="+encodeURIComponent("السلام علیکم، شجرہ نسب سافٹ ویئر پر میرا پاس ورڈ بھول گیا ہے۔ میری ای میل "+(em||"—")+" ہے، براہ کرم بحالی کا کوڈ بھیج دیں۔");
  }
  document.getElementById("snResetEmail").addEventListener("input",SN_resetWaLink); SN_resetWaLink();
  document.getElementById("snDoResetReq").addEventListener("click",async function(){
    var em=subVal("snResetEmail");
    if(!em){ SN_msg("snResetReqMsg","پہلے اپنی ای میل لکھیں، کوڈ اسی اکاؤنٹ کے لیے بنے گا۔",true); return; }
    var btn=document.getElementById("snDoResetReq"); btn.disabled=true;
    try{
      var r=await SN_api().requestPasswordReset({email:em});
      SN_resetWaLink(); SN_msg("snResetReqMsg",esc(r.message));
    }catch(e){ SN_msg("snResetReqMsg",esc(SN_err(e)),true) }
    finally{ btn.disabled=false }
  });
  document.getElementById("snDoReset").addEventListener("click",async function(){
    var em=subVal("snResetEmail"), code=subVal("snResetCode");
    var a=document.getElementById("snResetPass").value, b=document.getElementById("snResetPass2").value;
    if(!em){ SN_msg("snResetMsg","اوپر اپنی ای میل لکھیں۔",true); return; }
    if(!/^\d{6}$/.test(code)){ SN_msg("snResetMsg","6 ہندسوں کا بحالی کوڈ لکھیں۔",true); return; }
    if(a.length<8){ SN_msg("snResetMsg","نیا پاس ورڈ کم از کم 8 حروف کا رکھیں۔",true); return; }
    if(a!==b){ SN_msg("snResetMsg","دونوں بار لکھا ہوا نیا پاس ورڈ ایک جیسا نہیں ہے۔",true); return; }
    var btn=document.getElementById("snDoReset"); btn.disabled=true;
    try{
      await SN_api().resetPassword({email:em,code:code,newPassword:a});
      document.getElementById("snLoginEmail").value=em;
      ["snResetCode","snResetPass","snResetPass2"].forEach(function(id){ document.getElementById(id).value="" });
      SN_msg("snResetMsg","<b>نیا پاس ورڈ مقرر ہو گیا ہے</b> اور پرانے تمام سیشن ختم ہو گئے ہیں۔ اب Login سے اسی نئے پاس ورڈ سے آئیں، آپ کی درج شدہ ڈیوائس ہی چلے گی۔");
      toast("پاس ورڈ بحال ہو گیا");
    }catch(e){ SN_msg("snResetMsg",esc(SN_err(e)),true) }
    finally{ btn.disabled=false }
  });
  document.getElementById("snDoRegister").addEventListener("click",async function(){
    try{
      var r=await SN_api().register({name:subVal("snRegName"),email:subVal("snRegEmail"),whatsapp:subVal("snRegMobile"),password:document.getElementById("snRegPass").value});
      document.getElementById("snVerEmail").value=subVal("snRegEmail");
      SN_msg("snRegMsg",esc(r.message));
    }catch(e){ SN_msg("snRegMsg",esc(SN_err(e)),true) }
  });
  document.getElementById("snDoVerify").addEventListener("click",async function(){
    try{
      var r=await SN_api().verifyEmail({email:subVal("snVerEmail"),code:subVal("snVerCode"),device:SN_device()});
      SN_setToken(r.token); SN_ME=r.me; SN_renderBar(); toast("ای میل ثابت ہو گئی، 3 مفت شجرے مل گئے"); showTab("case");
    }catch(e){ SN_msg("snVerMsg",esc(SN_err(e)),true) }
  });
}

async function SN_loadCases(){
  var el=document.getElementById("snCaseList"); if(!el) return;
  el.innerHTML='<p class="hint">سرور سے کیس لا رہا ہوں…</p>';
  try{
    var r=await SN_api().listCases({token:SN_TOKEN});
    if(!r.cases.length){ el.innerHTML='<div class="empty">سرور پر ابھی آپ کا کوئی کیس نہیں۔ شجرہ بنا کر اوپر ”کیس سرور پر محفوظ کریں“ دبائیں، کیس سیدھا ایڈمن کے کلاؤڈ میں جائے گا۔</div>'; return; }
    el.innerHTML='<h3 style="margin-top:14px">سرور پر میرے کیس</h3>'
      +'<p class="hint">یہ کیس صرف سرور پر، ایڈمن کے کلاؤڈ میں ہیں۔ آپ کے موبائل یا کمپیوٹر میں ان کی کوئی فائل نہیں اترتی، اور بیک اپ یا بحالی بھی ایڈمن سے ہی ملتی ہے۔</p>'
      +r.cases.map(function(c){
        return '<div class="sn-row"><span><b>'+esc(c.title||"بے نام کیس")+'</b> · <span dir="ltr">'+dmyOf(c.updatedAt)+'</span> · '+Math.max(1,Math.round(c.bytes/102.4)/10)+' KB</span>'
          +'<span class="sn-row-btns"><button class="btn small" type="button" data-sn-open="'+c.id+'">کھولیں</button>'
          +'<button class="btn ghost small" type="button" data-sn-del="'+c.id+'">فہرست سے ہٹائیں</button></span></div>';
      }).join("");
    el.querySelectorAll("[data-sn-open]").forEach(function(b){ b.addEventListener("click",function(){ SN_openCase(+b.dataset.snOpen) }) });
    el.querySelectorAll("[data-sn-del]").forEach(function(b){ b.addEventListener("click",async function(){
      try{ await SN_api().deleteCase({token:SN_TOKEN,id:+b.dataset.snDel});
        if(SN_CASE_ID===+b.dataset.snDel) SN_CASE_ID=null;
        toast("کیس فہرست سے ہٹ گیا، بحالی ایڈمن سے ملے گی"); SN_loadCases();
      }catch(e){ SN_msg("snAccountMsg",esc(SN_err(e)),true) }
    }) });
  }catch(e){ el.innerHTML=""; SN_msg("snAccountMsg",esc(SN_err(e)),true) }
}
async function SN_openCase(id){
  try{
    var r=await SN_api().getCase({token:SN_TOKEN,id:id});
    SN_applyCase(JSON.parse(r.dataJson));
    SN_CASE_ID=r.id;
    showTab("case"); toast("کیس سرور سے کھل گیا ہے");
  }catch(e){ toast(SN_err(e)) }
}
/* a record from the server gets rebuilt into the shape the software
   expects, exactly as an opened file is in the HTML. The sync of
   20 Dec 2026 brought the HTML's newer case shape here, a woman's
   husband-or-father choice with that man's own card, the three-way
   حیثیت, and every branch child's own card, so this rebuild is the
   HTML's own, with one addition in front of it: a case saved on the
   server before the sync kept the husband and the father in separate
   boxes, the حیثیت under lifeStatus, the branch children as one kids
   list and the witness as an Urdu word, and those older records are
   read into the new shape here, because a customer's saved case is
   not something a sync may lose. */
function SN_applyCase(s){
  if(!s || !Array.isArray(s.people)) throw new Error("ریکارڈ ٹھیک نہیں");
  s.fields=(s.fields && typeof s.fields==="object") ? s.fields : {};
  Object.keys(s.fields).forEach(function(k){
    if(s.fields[k]==null || typeof s.fields[k]==="object") delete s.fields[k];
    else s.fields[k]=String(s.fields[k]);
  });
  if(!s.fields.w1Role && s.fields.w1Title)
    s.fields.w1Role={"نمبردار":"numberdar","گواہ":"gawah","کونسلر":"councilor","چیئرمین":"chairman"}[s.fields.w1Title]||"gawah";
  delete s.fields.w1Title;
  s.gender=s.gender==="female"?"female":"male";
  /* the older server shape, read into the HTML's */
  function oldRef(x){
    if(!x || typeof x!=="object") return x;
    if(x.refName==null && (x.husband || x.father)){
      var father=!x.husband && !!x.father;
      x.refType=father ? "father" : "husband";
      x.refName=father ? x.father : x.husband;
      if(x.refCnic==null) x.refCnic=father ? (x.fatherCnic||"") : (x.husbandCnic||"");
    }
    if(!x.life && x.lifeStatus) x.life=x.lifeStatus;
    return x;
  }
  s.people.forEach(oldRef);
  (Array.isArray(s.branches)?s.branches:[]).forEach(function(b){
    if(!b || typeof b!=="object") return;
    oldRef(b);
    if(Array.isArray(b.kids) && b.kids.length && !b.sonDetails && !b.daughterRefs){
      var kids=b.kids.filter(function(k){ return k && String(k.name||"").trim() });
      var male=function(k){ return k.male!=null ? !!k.male : (k.rel==="pota"||k.rel==="nawasa") };
      b.sons=kids.filter(male).map(function(k){ return String(k.name).trim() });
      b.daughters=kids.filter(function(k){ return !male(k) }).map(function(k){ return String(k.name).trim() });
      b.sonDetails=kids.filter(male).map(function(k){ return {cnic:k.cnic||"",cnicType:k.cnicType} });
      b.daughterRefs=kids.filter(function(k){ return !male(k) }).map(function(k){ return {cnic:k.cnic||"",cnicType:k.cnicType} });
    }
    delete b.kids;
  });
  function namesOf(v){
    return (Array.isArray(v)?v:[]).map(function(n){ return String(n||"").trim() }).filter(Boolean);
  }
  s.branches=(Array.isArray(s.branches)?s.branches:[]).map(function(b){
    b=(b && typeof b==="object") ? b : {};
    var gender=b.gender==="daughter" ? "daughter" : "son";
    var wr=gender==="daughter" ? womanRef(b) : {type:"husband",name:""};
    var daughters=namesOf(b.daughters), sons=namesOf(b.sons);
    var refs=Array.isArray(b.daughterRefs) ? b.daughterRefs : [];
    var dets=Array.isArray(b.sonDetails) ? b.sonDetails : [];
    function card(x,k){
      x=(x && typeof x==="object") ? x : {};
      var v=String(x[k]||""), t=cnicTypeOf(v,x[k+"Type"]);
      return {value:formatCnic(v,t),type:t};
    }
    var own=card(b,"cnic"), brc=card(b,"refCnic"), wc=card(b,"widowCnic");
    return {id:newId("b"), name:String(b.name||"").trim(), gender:gender,
            cnic:own.value, cnicType:own.type,
            refType:wr.type, refName:wr.name,
            refCnic:gender==="daughter"?brc.value:"", refCnicType:brc.type,
            widow:gender==="son" ? String(b.widow||"").trim() : "",
            widowCnic:gender==="son"?wc.value:"", widowCnicType:wc.type,
            sons:sons, daughters:daughters,
            sonDetails:sons.map(function(_,i){
              var v=card(dets[i],"cnic"); return {cnic:v.value,cnicType:v.type};
            }),
            daughterRefs:daughters.map(function(_,i){
              var r=womanRef(refs[i]), o=card(refs[i],"cnic"), q=card(refs[i],"refCnic");
              return {cnic:o.value,cnicType:o.type,refType:r.type,refName:r.name,
                      refCnic:q.value,refCnicType:q.type};
            })};
  }).filter(function(b){ return b.name && (b.sons.length || b.daughters.length) });
  s.people=s.people.filter(function(p){
    return p && typeof p==="object" && RELS[p.relation] && String(p.name||"").trim()
        && (!RELS[p.relation].gender || RELS[p.relation].gender===s.gender);
  }).map(function(p){
    var cnic=String(p.cnic||"");
    var type=cnicTypeOf(cnic,p.cnicType);
    var woman=isWomanRel(p.relation);
    var wr=woman ? womanRef(p) : {type:"husband",name:""};
    var rcv=String(p.refCnic||""), rct=cnicTypeOf(rcv,p.refCnicType);
    var life=lifeOf(p);
    return {id:newId(), name:String(p.name).trim(), relation:p.relation,
            life:life, alive:life!=="before",
            cnic:formatCnic(cnic,type), cnicType:type,
            refType:wr.type, refName:wr.name,
            refCnic:woman?formatCnic(rcv,rct):"", refCnicType:rct};
  });
  delete s.tutorial;
  state=s;
  document.getElementById("tutorialGuide").hidden=true;
  syncForm(); renderAll();
}

/* The HTML's gate rules, settled 20 Dec 2026, with the record kept
   where it cannot be wiped by reopening a tab. The Tutorial never
   counts and an empty sheet is not a shajra, so neither asks for a
   login. A real case counts once, by the deceased it is about, so
   printing the same shajra five times, or saving it to the server
   in between, is still one of the three free ones. The server makes
   the decision and keeps the count; this page only asks. Browser
   printing cannot wait for an answer, so a shajra the server has not
   cleared in this session prints the subscription line instead of
   the sheet, and the clearance is asked for at once, which leaves
   the very next print working. */
var SN_AUTHORIZED={}, SN_LAST_PRINT=null;
function SN_caseFingerprint(){
  return [field("name"),field("father"),field("death")].join("|").replace(/\s+/g," ").trim().toLowerCase();
}
function SN_caseKey(){ return "shajra:"+SN_caseFingerprint() }
function SN_caseComplete(){
  return !!(field("name") && (state.people.length || state.branches.length));
}
function SN_isTutorial(){
  return !!(state.tutorial && field("name")==="ظہیر احمد خاں");
}
function SN_outputFree(){ return SN_isTutorial() || !SN_caseComplete() }
/* Three free, then completely closed, Rao 20 Dec 2026. The server
   refuses every output once the third distinct shajra is counted,
   re-prints included, so an old case can never serve a fourth
   customer. The one narrow exception lives here: browser printing
   cannot wait for the server, so when the print attempt itself is
   what counts the third shajra, that single pending print is let
   through once and the clearance dies in afterprint. The customer
   always receives the sheet they were counted for, and nothing
   after it. */
function SN_printAllowed(){
  if(SN_outputFree()) return true;
  if(SN_ME && (SN_ME.isAdmin || SN_ME.subscriptionActive)) return true;
  if(SN_freeBlocked()) return SN_AUTHORIZED[SN_caseFingerprint()]==="last-print";
  return !!SN_AUTHORIZED[SN_caseFingerprint()];
}
async function SN_gate(kind, fn, forPrint){
  /* the paper carries its own font now, so making it takes a moment;
     the gate waits for it, or the print window would be closed as
     unused while the sheet it was opened for was still being built */
  if(SN_outputFree()){ await fn(); return; }
  if(!SN_TOKEN || !SN_ME){
    showTab("account");
    toast("پرنٹ اور ایکسپورٹ کے لیے پہلے لاگ اِن کریں، 3 شجرے مفت ہیں اور آپ کا کیس ویسے ہی سکرین پر ہے");
    return;
  }
  try{
    var r=await SN_api().authorizeExport({token:SN_TOKEN,caseKey:SN_caseKey(),title:field("name")||"",kind:kind});
    SN_ME=r.me; SN_renderBar();
    if(!r.allowed){
      SN_AUTHORIZED={};
      var demand=document.getElementById("subDemand");
      if(demand) demand.innerHTML='<div class="deny-box"><b>آپ کے 3 مفت شجرے پورے ہو گئے ہیں۔</b> '+esc(r.message)+"</div>";
      SN_freeModal("پرنٹ اور PDF بند ہے",
        "<p><b>آپ کے تینوں مفت شجرے پورے ہو گئے ہیں، اس لیے یہ آؤٹ پٹ نہیں نکلے گا۔</b> یہ بندش سرور پر ہے، اس لیے صفحہ تازہ کرنے، دوسرا براؤزر کھولنے یا پرانا کیس دوبارہ کھولنے سے بھی نہیں کھلے گی، اور پرانے شجرے کی دوبارہ پرنٹ بھی اسی میں آتی ہے۔</p>"
        +"<p>"+esc(r.message)+"</p>", true);
      return;
    }
    var fp=SN_caseFingerprint(), third=SN_freeBlocked();
    if(third){
      /* the sheet being counted right now still goes out; every
         clearance the page was holding dies with it */
      SN_AUTHORIZED={};
      if(forPrint) SN_AUTHORIZED[fp]="last-print";
    } else SN_AUTHORIZED[fp]=true;
    await fn();
    if(SN_ME.isAdmin || SN_ME.subscriptionActive) return;
    if(r.countedNew){
      if(third){
        SN_freeModal("یہ آپ کا تیسرا اور آخری مفت شجرہ تھا",
          "<p><b>آپ نے اپنے تینوں مفت شجرے بنا لیے ہیں۔</b> "
          +(forPrint ? "اب پرنٹ دوبارہ کریں، یہی ایک پرنٹ نکلے گا، اس کے فوراً بعد پرنٹ، PDF اور ہر ایکسپورٹ مکمل بند ہو جائے گا۔"
                     : "یہ آؤٹ پٹ آپ کو مل گیا ہے، اس کے بعد پرنٹ، PDF اور ہر ایکسپورٹ مکمل بند ہے۔")
          +"</p><p>پرانے شجرے کی دوبارہ پرنٹ بھی نہیں نکلے گی، کیونکہ گنتی سرور پر ہے اور صفحہ تازہ کرنے سے نہیں مٹتی۔ آپ کے کیس محفوظ رہیں گے اور اسکرین پر حساب چلتا رہے گا۔ آگے کے شجروں کے لیے 1000 روپے مہینے کی سبسکرپشن ہے، Redeem Code واٹس ایپ پر آئے گا۔</p>", true);
      } else {
        SN_freeModal(SN_ME.freeUsed===1 ? "پہلا مفت شجرہ بن گیا" : "دوسرا مفت شجرہ بن گیا",
          "<p><b>"+SN_freeSentence()+"۔</b></p>"
          +"<p>"+(SN_ME.freeUsed===2
              ? "اگلا شجرہ آپ کا آخری مفت ہوگا۔ اس کے نکلتے ہی پرنٹ، PDF اور ہر ایکسپورٹ مکمل بند ہو جائے گا، پرانے شجرے کی دوبارہ پرنٹ بھی، اس لیے وہ آخری شجرہ سوچ سمجھ کر نکالیں۔"
              : "گنتی الگ شجرے کی ہوتی ہے، اسی شجرے کی دوبارہ پرنٹ سے گنتی نہیں بڑھتی، جب تک تینوں پورے نہ ہو جائیں۔ تینوں پورے ہوتے ہی پرنٹ اور PDF مکمل بند ہو جائے گا۔")
          +"</p><p>آپ کا وقت اور گنتی اوپر آپ کے نام کے نیچے ہر وقت نظر آتی رہے گی۔</p>", false);
      }
    } else if(!third){
      toast("یہی شجرہ دوبارہ نکلا، گنتی نہیں بڑھی۔ "+SN_freeSentence());
    }
  }catch(e){ toast(SN_err(e)) }
}
async function SN_save(){
  if(needMaslak()) return false;
  if(!SN_TOKEN||!SN_ME){ showTab("account"); toast("کیس سرور پر رکھنے کے لیے پہلے لاگ اِن کریں"); return false; }
  /* every box on the case is read once more before the case goes,
     so "ڈیٹا سارا سیو ہو جائے" holds even for a value the browser
     put in a box without an input event, a name picked from the
     حاضر وارث list above all. The death date keeps the ISO day
     its own listener worked out, and the cards keep their tabs. */
  FIELD_IDS.forEach(function(k){
    if(k==="death") return;
    var el=document.getElementById("c_"+k);
    if(el) state.fields[k]=el.value;
  });
  ["cnic","presentHeirCnic","w1cnic","w2cnic"].forEach(function(k){
    var el=document.getElementById("c_"+k);
    if(el) persistCnicField(el);
  });
  try{
    var title=(field("name")||"بے نام کیس")+(field("father")?" ولد "+field("father"):"")+(field("mauza")?"، "+field("mauza"):"");
    var wasNew=!SN_CASE_ID;
    var r=await SN_api().saveCase({token:SN_TOKEN,caseId:SN_CASE_ID,title:title,dataJson:JSON.stringify(state)});
    SN_CASE_ID=r.id;
    if(wasNew && SN_ME){ SN_ME.savedCases=(SN_ME.savedCases||0)+1; SN_renderBar() }
    toast("کیس سرور پر محفوظ ہو گیا، "+Math.max(1,Math.round(r.bytes/102.4)/10)+" KB");
    return true;
  }catch(e){ toast(SN_err(e)); return false }
}


/* --- گواہان come back from the server, Rao 20 Dec 2026 -----------
   "اگر ہم گواہان اور نمبردار کا شناختی کارڈ نمبر ڈالیں تو ان کا
   ڈیٹا سرور سے یہ آٹومیٹک اٹھا لے گا یا نام لکھیں تو تب بھی
   گواہان کا اور نمبردار کا کونسلر کا چیئرمین کا گواہان کے خانے
   کا سارا ڈیٹا جو ہے نا وہ سرور سے اٹھائے گا۔" The same men sign
   intiqal after intiqal in one موضع, so typing either half of a
   man now brings the rest of him out of the saved cases: نام
   ولدیت, the card on its own عام / اوورسیز tab, and, for the
   first box, the حیثیت he last stood in. A whole card is an
   identity, so it fills the boxes by itself; the same card saved
   under two names asks which one, rather than guessing. A name
   brings the matching men up as big tappable rows while it is
   being typed, fills itself when the name written in full is one
   man, and also when the patwari leaves the box with only one man
   matching. The server keeps the boundary the search keeps — a
   customer gets witnesses out of their own cases, the admin out
   of the whole database — and nothing here touches a box the
   lookup was not asked about. */
var SN_WL_TIMER={}, SN_WL_SEQ={};
function SN_wlBox(slot){ return document.getElementById(slot+"Lookup") }
function SN_wlClear(slot){
  var box=SN_wlBox(slot); if(box){ box.hidden=true; box.innerHTML="" }
}
function SN_wlNote(slot,html){
  var box=SN_wlBox(slot); if(!box) return;
  box.hidden=false; box.innerHTML=html;
}
function SN_wlMeta(c){
  var bits=[W1_ROLES[c.role]||"گواہ"];
  if(c.cnic) bits.push('<span dir="ltr">'+esc(c.cnic)+'</span>');
  if(c.mauza) bits.push(esc(c.mauza));
  if(c.times>1) bits.push(c.times+" کیسوں میں");
  else if(c.deceased) bits.push("مرحوم "+esc(c.deceased)+" کے کیس میں");
  return bits.join(" · ");
}
function SN_wlApply(slot,c){
  SN_WL_SEQ[slot]=(SN_WL_SEQ[slot]||0)+1;
  clearTimeout(SN_WL_TIMER[slot]);
  var name=document.getElementById("c_"+slot),
      card=document.getElementById("c_"+slot+"cnic");
  if(name){ name.value=c.name; state.fields[slot]=c.name }
  if(card && c.cnic){ setCnicField(card,c.cnic,c.cnicType); persistCnicField(card) }
  /* the first man's حیثیت travels with him, so a نمبردار does not
     come back as a plain گواہ; the second box is always the گواہ,
     and putting a man there never rewrites the first man's role */
  if(slot==="w1" && W1_ROLES[c.role]){ state.fields.w1Role=c.role; syncW1Role() }
  renderAll();
  SN_wlNote(slot,'<span class="wl-note"><b>✓ سرور سے آ گیا:</b> '
    +'<b class="wl-name">'+esc(c.name)+'</b> <span class="wl-meta">'+SN_wlMeta(c)+'</span></span>'
    +'<button class="wl-clear" type="button" data-wl-clear="'+slot+'">یہ نہیں، خانے خالی کریں</button>');
  var clear=SN_wlBox(slot).querySelector("[data-wl-clear]");
  if(clear) clear.addEventListener("click",function(){
    if(name){ name.value=""; state.fields[slot]="" }
    if(card){ setCnicField(card,"","cnic"); persistCnicField(card) }
    SN_wlClear(slot); renderAll();
    if(name) name.focus();
  });
}
function SN_wlShow(slot,candidates,head){
  SN_wlNote(slot,'<div class="wl-head"><b>'+esc(head)+'</b></div><div class="wl-list">'
    +candidates.map(function(c,i){
      return '<button class="wl-pick" type="button" data-wl-pick="'+i+'">'
        +'<b class="wl-name">'+esc(c.name||"نام درج نہیں تھا")+'</b>'
        +'<span class="wl-meta">'+SN_wlMeta(c)+'</span></button>';
    }).join("")+'</div>');
  SN_wlBox(slot).querySelectorAll("[data-wl-pick]").forEach(function(b){
    b.addEventListener("click",function(){ SN_wlApply(slot,candidates[+b.dataset.wlPick]) });
  });
}
async function SN_wlLookup(slot,mode,query,autoSingle){
  if(!SN_TOKEN||!SN_ME){
    SN_wlNote(slot,'<span class="wl-note">پرانا گواہ، نمبردار، کونسلر یا چیئرمین سرور سے لانے کے لیے پہلے لاگ اِن کریں۔ لاگ اِن کے بعد نام یا شناختی کارڈ لکھتے ہی اس کا سارا ڈیٹا خود آ جائے گا۔</span>');
    return;
  }
  var seq=(SN_WL_SEQ[slot]=(SN_WL_SEQ[slot]||0)+1);
  try{
    var r=await SN_api().lookupWitness({token:SN_TOKEN,query:query,mode:mode});
    if(seq!==SN_WL_SEQ[slot]) return;
    var list=r.candidates||[];
    if(!list.length){
      SN_wlNote(slot,'<span class="wl-note">'+(mode==="cnic"
        ? "یہ شناختی کارڈ سرور کے محفوظ کیسوں میں نہیں ملا۔ نام ولدیت لکھ دیں، کیس Save ہوتے ہی اگلی بار یہ آدمی کارڈ یا نام سے خود آ جائے گا۔"
        : "اس نام کا گواہ، نمبردار، کونسلر یا چیئرمین محفوظ کیسوں میں نہیں ملا۔ نیا آدمی ہو تو نام اور کارڈ لکھ کر Save کر دیں، اگلی بار خود آ جائے گا۔")+'</span>');
      return;
    }
    if(mode==="cnic"){
      if(list.length===1){ SN_wlApply(slot,list[0]); return; }
      SN_wlShow(slot,list,"یہی شناختی کارڈ دو ناموں سے محفوظ ہے، درست نام چن لیں:");
      return;
    }
    if(list.length===1 && (list[0].exact || autoSingle)){ SN_wlApply(slot,list[0]); return; }
    SN_wlShow(slot,list,list.length===1
      ? "سرور پر یہ آدمی ملا ہے، کلک کریں تو سارا ڈیٹا بھر جائے گا:"
      : "سرور پر اس نام سے یہ لوگ ملے ہیں، جس پر کلک کریں گے اسی کا سارا ڈیٹا آ جائے گا:");
  }catch(e){
    if(seq!==SN_WL_SEQ[slot]) return;
    SN_wlNote(slot,'<span class="wl-note">'+esc(SN_err(e))+'</span>');
  }
}
function SN_wlLater(slot,mode,query,ms){
  clearTimeout(SN_WL_TIMER[slot]);
  SN_WL_TIMER[slot]=setTimeout(function(){ SN_wlLookup(slot,mode,query,false) },ms);
}
function SN_wireWitnessLookup(){
  ["w1","w2"].forEach(function(slot){
    var name=document.getElementById("c_"+slot),
        card=document.getElementById("c_"+slot+"cnic");
    if(name){
      name.addEventListener("input",function(){
        var q=name.value.trim();
        if(q.length<3){ clearTimeout(SN_WL_TIMER[slot]); SN_WL_SEQ[slot]=(SN_WL_SEQ[slot]||0)+1; SN_wlClear(slot); return; }
        SN_wlLater(slot,"name",q,550);
      });
      /* leaving the box with one man matching is the patwari
         saying that is the man, so the rest of him comes without
         a second press */
      name.addEventListener("change",function(){
        var q=name.value.trim();
        if(q.length>=3){ clearTimeout(SN_WL_TIMER[slot]); SN_wlLookup(slot,"name",q,true) }
      });
    }
    if(card){
      card.addEventListener("input",function(){
        var digits=cnicDigits(card.value);
        if(digits.length<13){ clearTimeout(SN_WL_TIMER[slot]); SN_WL_SEQ[slot]=(SN_WL_SEQ[slot]||0)+1; SN_wlClear(slot); return; }
        SN_wlLater(slot,"cnic",card.value,350);
      });
    }
  });
}
/* Rao, 20 Dec 2026: حاضر وارث stands last, after گواہان, "اور اس
   کے ساتھ ایک سیو کا بٹن بھی لگا دیں تاکہ ڈیٹا سارا سیو ہو جائے۔"
   The button at the end of the work saves the whole case to the
   server in one press, and it says what happened right there,
   because a toast at the top of a phone is easy to miss with the
   form scrolled to its foot. A person or a branch typed above but
   never added is the one thing a case save cannot carry, so the
   line names it instead of letting "سارا ڈیٹا" be a lie. */

/* Rao, 20 Dec 2026: "موبائل نمبر کی تعداد گیارہ ہی رکھنا ہے
   نمبروں کی تعداد۔" A Pakistani mobile is eleven digits, so the
   box takes eleven and no more, whatever gets typed or pasted
   into it, and it writes them the way the banner writes Rao's
   own numbers, 0300 1234567. Urdu digits off a phone keyboard
   read as the same digits, the caret stays after the digit it
   was after, and the case box and the print tab's box keep one
   number between them. */
function SN_formatMobile(value){
  var d=cnicDigits(value).slice(0,11);
  return d.length>4 ? d.slice(0,4)+" "+d.slice(4) : d;
}
function SN_wirePresentHeirMobile(){
  ["c_presentHeirMobile","app_presentHeirMobile"].forEach(function(id){
    var el=document.getElementById(id); if(!el) return;
    el.addEventListener("input",function(){
      var caret=el.selectionStart==null ? el.value.length : el.selectionStart;
      var before=Math.min(cnicDigits(el.value.slice(0,caret)).length,11);
      var formatted=SN_formatMobile(el.value);
      if(formatted!==el.value){
        el.value=formatted;
        var pos=0, seen=0;
        while(pos<formatted.length && seen<before){ if(/\d/.test(formatted[pos])) seen++; pos++ }
        if(formatted[pos]===" ") pos++;
        try{ el.setSelectionRange(pos,pos) }catch(e){}
      }
      state.fields.presentHeirMobile=el.value;
      ["c_presentHeirMobile","app_presentHeirMobile"].forEach(function(other){
        var o=document.getElementById(other);
        if(o && o!==el) o.value=el.value;
      });
      renderAll();
    });
  });
}
async function SN_saveFromEnd(){
  var btn=document.getElementById("btnSaveCaseEnd"),
      msg=document.getElementById("presentHeirSaveMsg");
  if(btn && btn.disabled) return;
  if(btn) btn.disabled=true;
  if(msg) msg.textContent="سارا ڈیٹا سرور پر محفوظ ہو رہا ہے…";
  var ok=false;
  try{ ok=await SN_save() }finally{ if(btn) btn.disabled=false }
  if(!msg) return;
  if(!ok){
    msg.textContent=(!SN_TOKEN||!SN_ME)
      ? "کیس Save کرنے کے لیے پہلے لاگ اِن کریں، پھر یہی بٹن دوبارہ دبائیں۔ آپ کی انٹریاں یہیں اسکرین پر ہیں۔"
      : "کیس ابھی Save نہیں ہوا، وجہ اوپر والے پیغام میں ہے۔ وہ بات پوری کر کے یہی بٹن دوبارہ دبائیں۔";
    return;
  }
  var pending=[["p_name","وارثان میں ایک نام"],["b_name","فوت شدہ اولاد کی شاخ"],
               ["b_childName","شاخ کا ایک بچہ"]].filter(function(pair){
    var el=document.getElementById(pair[0]);
    return el && el.value.trim() && !el.closest("[hidden]");
  }).map(function(pair){ return pair[1] });
  if(typeof pendingBranchKids!=="undefined" && pendingBranchKids.length
     && pending.indexOf("فوت شدہ اولاد کی شاخ")<0) pending.push("فوت شدہ اولاد کی شاخ");
  msg.textContent="✓ سارا ڈیٹا سرور پر محفوظ ہو گیا ہے، متوفی، موضع، رقبہ، سارے وارثان، شاخیں، گواہان اور حاضر وارث سمیت۔"
    +(pending.length
      ? " بس ایک بات: اوپر "+pending.join(" اور ")+" لکھا ہوا ہے مگر شامل نہیں ہوا، اسے شامل کر کے Save دوبارہ دبا دیں تو وہ بھی محفوظ ہو جائے گا۔"
      : " کیس ”کیس کھولیں“ سے کبھی بھی واپس آ جائے گا۔");
}

/* --- Rao's security additions, 20 Dec 2026 -----------------------
   Password change and recovery, ending every session at once, and
   an alert for Rao on every failed login. The server makes every
   decision; this file only asks and shows. Alerts always wait in
   the panel with their Pakistan time, and the same alert goes to
   Rao's Gmail by itself once the email service is connected for
   the OTP, which the panel says plainly either way. */
var SN_ALERT_TOAST=false, SN_REC_KEY="", SN_REC_CHALLENGE=null;
function SN_when(ts){
  try{
    return new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Karachi",day:"2-digit",month:"2-digit",year:"numeric",hour:"numeric",minute:"2-digit",hour12:true})
      .format(new Date(ts)).replace(","," ·").toUpperCase();
  }catch(e){ return dmyOf(ts) }
}
var SN_EVENTS={registered:"اکاؤنٹ بنا",verified:"ای میل ثابت ہوئی",login:"لاگ اِن",
  login_failed:"گاہک کے اکاؤنٹ پر غلط پاس ورڈ آیا",user_locked:"گاہک کا لاگ اِن 15 منٹ کے لیے بند ہوا",
  verify_failed:"غلط تصدیقی کوڈ آیا",device_bound:"ڈیوائس درج ہوئی",device_refused:"دوسری ڈیوائس روکی گئی",
  device_reset:"ایڈمن نے جگہ خالی کی",code_issued:"کوڈ جاری ہوا",redeemed:"کوڈ لگ گیا",
  redeem_unknown:"نامعلوم Redeem Code آزمایا گیا",redeem_wrong_email:"کسی اور کا Redeem Code آزمایا گیا",
  free_limit_hit:"مفت حد پوری ہوئی",case_saved:"کیس محفوظ ہوا",case_deleted:"کیس حذف ہوا",case_restored:"کیس بحال ہوا",
  admin_login:"ایڈمن لاگ اِن",admin_login_failed:"ایڈمن پینل پر غلط پاس ورڈ آیا",
  admin_locked:"ایڈمن لاگ اِن 15 منٹ کے لیے بند ہوا",admin_setup:"ایڈمن پاس ورڈ مقرر ہوا",
  admin_otp_sent:"Gmail اور واٹس ایپ پر کوڈ بھیجے گئے",admin_otp_test_sent:"OTP ٹیسٹ کوڈ بھیجے گئے",
  admin_otp_failed:"غلط OTP آیا",admin_otp_burned:"پانچ غلط OTP، دونوں کوڈ ختم کر دیے گئے",
  admin_otp_enabled:"دوہرا OTP لازمی ہوا",admin_otp_disabled:"دوہرا OTP بند ہوا",
  admin_otp_config_saved:"OTP ترتیبات محفوظ ہوئیں",
  admin_password_changed:"ایڈمن پاس ورڈ بدلا گیا",admin_password_recovered:"بحالی سے ایڈمن پاس ورڈ بدل گیا",
  admin_recovery_otp_sent:"بحالی کے کوڈ Gmail اور واٹس ایپ پر بھیجے گئے",
  sessions_revoked:"سیشن ختم کیے گئے",password_changed:"گاہک نے اپنا پاس ورڈ بدلا",
  password_reset_requested:"پاس ورڈ کی بحالی کا کوڈ منگوایا گیا",
  password_reset_done:"بحالی کوڈ سے نیا پاس ورڈ مقرر ہوا",
  password_reset_burned:"پانچ غلط بحالی کوڈ، کوڈ ختم کر دیا گیا",
  alert_email_failed:"ای میل اطلاع نہیں جا سکی",
  device_other_account:"ایک ہی ڈیوائس پر دوسرا اکاؤنٹ روکا گیا",
  redeem_locked:"بار بار غلط Redeem Code، کوڈ لگانا ایک گھنٹے کے لیے بند ہوا",
  admin_idle_logout:"ایڈمن پینل دو گھنٹے خالی رہا، سرور نے خود بند کیا",
  register_flood:"اکاؤنٹ بننے کی رفتار بہت تیز، رجسٹریشن کچھ دیر رکی",
  free_output_limit:"مفت پرنٹ اور PDF کی کل حد پوری ہوئی",
  code_revoked:"ایڈمن نے کوڈ بند کیا", free_count_reset:"ایڈمن نے مفت گنتی صاف کی"};
var SN_DANGER={admin_locked:1,admin_otp_burned:1,admin_password_recovered:1,admin_login_failed:1};
var SN_CALM={password_changed:1,password_reset_done:1,admin_password_changed:1,admin_otp_enabled:1,sessions_revoked:1};

function SN_alertsHtml(d){
  var head='<div class="panel sn-alerts"><h3>حفاظتی اطلاعات'
    +(d.unreadAlerts?' <span class="sn-badge">'+d.unreadAlerts+' نئی</span>':"")+'</h3>';
  var how=d.emailAlertsReady
    ? '<p class="hint"><b>ای میل اطلاع فعال ہے۔</b> ایڈمن پینل پر غلط پاس ورڈ، لاگ اِن کی بندش، غلط OTP، پاس ورڈ کی تبدیلی اور بحالی، ہر ایک کی خبر آپ کی Gmail پر خود جاتی ہے۔ ایک ہی قسم کی ای میل 15 منٹ میں ایک ہی بار جاتی ہے تاکہ حملہ آور ان باکس میں سیلاب نہ لا سکے، مگر یہاں ہر کوشش الگ درج ہوتی ہے، وقت کے ساتھ۔</p>'
    : '<p class="hint">ہر ناکام لاگ اِن یہاں درج ہوتا ہے، پاکستان کے وقت کے ساتھ، اور پینل کھولتے ہی نئی اطلاعات اوپر نظر آ جاتی ہیں۔ <b>ای میل پر اطلاع ابھی نہیں جاتی</b>، کیونکہ ای میل بھیجنے والی سروس جڑی نہیں ہے۔ وہی سروس OTP کے لیے جڑتے ہی یہ اطلاعات آپ کی Gmail پر بھی خود جانے لگیں گی، کوڈ سرور پر تیار ہے، آپ کو کچھ اور نہیں کرنا ہوگا۔</p>';
  if(!d.alerts.length)
    return head+how+'<div class="empty">ابھی کوئی حفاظتی اطلاع نہیں۔ کسی نے غلط پاس ورڈ نہیں آزمایا۔</div></div>';
  var shown=d.alerts.slice(0,15);
  return head+how
    +(d.unreadAlerts?'<div class="note-box"><b>راؤ، '+d.unreadAlerts+' نئی حفاظتی اطلاع'+(d.unreadAlerts>1?"یں":"")+' آپ کے انتظار میں '+(d.unreadAlerts>1?"ہیں":"ہے")+'۔</b> نیچے نشان زدہ سطریں دیکھ لیں۔ غلط پاس ورڈ والی کوشش آپ کی اپنی نہ ہو تو اسی صفحے پر ”حفاظت“ میں جا کر پاس ورڈ بدل دیں اور باقی سیشن ختم کر دیں۔</div>':"")
    +shown.map(function(a){
      var kind=SN_DANGER[a.event]?"danger":(SN_CALM[a.event]?"calm":"warn");
      return '<div class="sn-alert'+(a.unread?" unread":"")+'"><span class="sn-dot '+kind+'" aria-hidden="true"></span>'
        +'<span class="sn-alert-text">'+(a.unread?"<b>":"")+esc(SN_EVENTS[a.event]||a.event)+(a.unread?"</b>":"")
        +(a.email?' · <span dir="ltr">'+esc(a.email)+'</span>':"")
        +(a.detail?' · <span class="fine">'+esc(a.detail)+'</span>':"")+'</span>'
        +'<span dir="ltr" class="fine sn-when">'+SN_when(a.createdAt)+'</span></div>';
    }).join("")
    +(d.alerts.length>shown.length?'<p class="fine">تازہ ترین '+shown.length+' اطلاعات دکھائی ہیں، سرور پر '+d.alerts.length+' درج ہیں۔</p>':"")
    +(d.unreadAlerts?'<div class="row-actions"><button class="btn ghost" type="button" id="snAlertsRead">میں نے دیکھ لیں، نیا ہونے کا نشان ہٹائیں</button></div>':"")
    +'</div>';
}

function SN_securityHtml(d){
  var others=d.adminSessions.filter(function(x){return !x.current}).length;
  return '<div class="panel sn-security"><h3>حفاظت — پاس ورڈ اور سیشن</h3>'
    +'<p class="hint">یہاں سے آپ اپنا ایڈمن پاس ورڈ بدل سکتے ہیں اور سرور پر کھلے سیشن بند کر سکتے ہیں۔ پاس ورڈ بدلتے ہی پرانے پاس ورڈ کے کھولے ہوئے باقی تمام ایڈمن سیشن خود ختم ہو جاتے ہیں، صرف یہ ڈیوائس لاگ اِن رہتی ہے۔ پاس ورڈ بھول جائیں تو بحالی لاگ اِن والی سکرین پر ہے، اور وہ صرف آپ کے اپنے Muse اکاؤنٹ سے چلتی ہے۔</p>'
    +'<h4>سرور پر کھلے سیشن</h4>'
    +d.adminSessions.map(function(x){
      return '<div class="sn-row"><span>ایڈمن سیشن'+(x.current?' · <b>یہی ڈیوائس</b>':"")
        +'<br><span class="fine">کھلا <span dir="ltr">'+SN_when(x.createdAt)+'</span> · خود ختم ہوگا <span dir="ltr">'+SN_when(x.expiresAt)+'</span></span></span></div>';
    }).join("")
    +'<p class="fine">گاہکوں کے کھلے سیشن: <b>'+d.customerSessions+'</b>۔ گاہک کا سیشن 30 دن چلتا ہے، مگر اس کی ڈیوائس بندی ہر بار جانچی جاتی ہے۔ ایڈمن پینل دو گھنٹے نہ چھوا جائے تو سرور اسے خود بند کر دیتا ہے۔ کسی ایک گاہک کے سیشن نیچے اسی کے نام کے ساتھ بند ہوتے ہیں۔</p>'
    +'<div id="snSessionMsg" role="status"></div>'
    +'<div class="row-actions">'
    +(others?'<button class="btn" type="button" id="snKillOthers">اس کے سوا باقی ایڈمن سیشن ختم کریں ('+others+')</button>'
            :'<span class="fine">ایڈمن کا صرف یہی سیشن کھلا ہے، اور کہیں پینل کھلا نہیں ہے۔</span>')
    +'</div>'
    +'<h4>ایڈمن پاس ورڈ بدلیں</h4>'
    +'<div class="fields"><label class="f"><span>موجودہ پاس ورڈ</span><input type="password" id="snAdminCurPass" autocomplete="current-password"></label>'
    +'<label class="f"><span>نیا پاس ورڈ، کم از کم 10 حروف</span><input type="password" id="snAdminNewPass" autocomplete="new-password"></label>'
    +'<label class="f"><span>نیا پاس ورڈ دوبارہ لکھیں</span><input type="password" id="snAdminNewPass2" autocomplete="new-password"></label></div>'
    +'<label class="admin-show"><input type="checkbox" id="snAdminShowNew"> نیا پاس ورڈ دکھا کر دیکھ لیں کہ ٹھیک لکھا ہے</label>'
    +'<div id="snAdminPassMsg" role="status"></div>'
    +'<div class="row-actions"><button class="btn" type="button" id="snAdminChangePass">پاس ورڈ بدلیں اور باقی سیشن ختم کریں</button></div>'
    +'<h4>سرور پر لگی ہوئی حفاظت</h4>'
    +'<ul class="sn-sec-list">'
    +'<li><b>ایک ڈیوائس، ایک ای میل۔</b> وہی موبائل یا کمپیوٹر دوسرا اکاؤنٹ نہیں بنا سکتا، اس لیے تین مفت شجرے ختم ہونے پر ای میل بدل کر دوبارہ مفت نہیں ملتے۔ کمپیوٹر پر براؤزر بدلنے سے بھی فرق نہیں پڑتا، سرور مشین کی پہچان، گرافکس کارڈ، سکرین اور پروسیسر، سے اسی کمپیوٹر کو پہچان کر روک دیتا ہے۔ دو الگ مشینیں کبھی ایک جیسی نکل آئیں تو آپ جگہ خالی کر کے راستہ کھول سکتے ہیں۔ ایک واٹس ایپ نمبر بھی ایک ہی ثابت شدہ اکاؤنٹ کے ساتھ رہتا ہے۔</li>'
    +'<li><b>Gmail کی چالاکی بند۔</b> نام میں نقطے یا جمع کا نشان لگا کر بنی ای میل سرور کو وہی پرانا اکاؤنٹ نظر آتی ہے، اور عارضی ای میل والی سروسز قبول نہیں ہوتیں۔</li>'
    +'<li><b>ڈیوائس کی اصل پہچان۔</b> صرف ماڈل اور سکرین دیکھ کر دروازہ نہیں کھلتا، کیونکہ ایک ہی ماڈل کے دو موبائل اس میں ایک جیسے ہوتے ہیں۔ براؤزر کا ڈیٹا صاف کرنے والے کو آپ سے جگہ خالی کروانی ہوگی۔</li>'
    +'<li><b>کوڈ آزمانے کی حد۔</b> دس غلط Redeem Code پر اس اکاؤنٹ کا کوڈ لگانا ایک گھنٹے کے لیے بند ہو جاتا ہے، اور غلط کوڈ اور کسی اور کے کوڈ کا جواب ایک ہی ہے، تاکہ اندازے سے یہ بھی پتا نہ چلے کہ کوڈ اصل تھا۔</li>'
    +'<li><b>پاس ورڈ کی حفاظت۔</b> پاس ورڈ آج کے معیار کے مطابق چھ لاکھ مرحلوں سے گزر کر محفوظ ہوتا ہے، پرانے پاس ورڈ اگلے لاگ اِن پر خود نئی طاقت پر آ جاتے ہیں۔ عام پاس ورڈ اور صرف ہندسوں والے پاس ورڈ سرور قبول ہی نہیں کرتا۔</li>'
    +'<li><b>بڑھتی ہوئی بندش۔</b> غلط پاس ورڈ پر پہلے پندرہ منٹ، پھر ایک گھنٹہ، پھر چھ گھنٹے لاگ اِن بند رہتا ہے، اور لاگ اِن کا جواب یہ نہیں بتاتا کہ ای میل موجود ہے یا نہیں۔</li>'
    +'<li><b>مفت آؤٹ پٹ کی کل حد۔</b> تین شجروں کے علاوہ مفت پرنٹ اور PDF کی کل تعداد پر بھی حد ہے، اس لیے بدلی ہوئی صفحہ فائل سے بھی مفت اکاؤنٹ دکان نہیں چلا سکتا۔</li>'
    +'<li><b>سیلاب کی روک۔</b> ایک گھنٹے میں بننے والے اکاؤنٹوں، ایک ای میل پر کوڈ منگوانے، اور سرور پر محفوظ کیسوں، تینوں کی حد ہے، اس لیے کوئی اسکرپٹ رات بھر سرور نہیں بھر سکتا۔</li>'
    +'<li><b>کھلا پینل خود بند۔</b> ایڈمن پینل دو گھنٹے نہ چھوا جائے تو سرور اسے بند کر دیتا ہے۔ گاہک کا سیشن تیس دن کا ہے اور ہر بار اس کی ڈیوائس جانچی جاتی ہے۔</li>'
    +'<li><b>ہر طاقت کا ریکارڈ۔</b> کوڈ بنانا، کوڈ بند کرنا، ڈیوائس خالی کرنا، مفت گنتی صاف کرنا، ناکام لاگ اِن اور بندشیں، سب وقت کے ساتھ حفاظتی اطلاعات میں آتے ہیں۔</li>'
    +'</ul>'
    +'<p class="hint"><b>ایک بات صاف رہے:</b> شجرہ گاہک کے اپنے براؤزر میں بنتا ہے، اس لیے دنیا کا کوئی سرور سکرین کی تصویر، یعنی اسکرین شاٹ، نہیں روک سکتا۔ سرور جو کچھ دیتا ہے، پرنٹ، PDF، ڈاؤن لوڈ، کیس، کوڈ اور اکاؤنٹ، وہ سب انہی اصولوں میں ہے، اور براؤزر سے ان میں سے کوئی گنتی دوبارہ صفر نہیں ہوتی۔ دوہرا OTP جڑتے ہی ایڈمن لاگ اِن پر Gmail اور واٹس ایپ کے الگ الگ کوڈ بھی لازمی ہو جائیں گے، وہ ترتیبات اسی پینل میں ہیں۔</p>'
    +'<div class="sn-panic"><h4>ہنگامی: سرور کے تمام سیشن ایک ساتھ ختم کریں</h4>'
    +'<p class="hint">شک ہو کہ پاس ورڈ یا کوئی ڈیوائس کسی اور کے ہاتھ لگ گئی ہے تو یہ بٹن سب کچھ بند کر دیتا ہے، آپ کے سیشن بھی اور سب گاہکوں کے بھی۔ ہر کسی کو دوبارہ لاگ اِن کرنا ہوگا، مگر کیس، ڈیوائس کی بندی اور سبسکرپشن ویسے ہی محفوظ رہیں گے۔ کھلا ہوا پینل اکیلا کافی نہ ہو، اس لیے یہاں پاس ورڈ دوبارہ لگتا ہے۔</p>'
    +'<div class="fields two"><label class="f"><span>اپنا ایڈمن پاس ورڈ دوبارہ لکھیں</span><input type="password" id="snPanicPass" autocomplete="current-password"></label></div>'
    +'<div id="snPanicMsg" role="status"></div>'
    +'<div class="row-actions"><button class="btn sn-danger-btn" type="button" id="snPanic">تمام سیشن ختم کریں، میرا بھی</button></div></div>'
    +'</div>';
}

function SN_resetsHtml(d){
  if(!d.resets.length) return "";
  return '<div class="panel"><h3>پاس ورڈ کی بحالی کے کوڈ، جن کا انتظار ہے</h3>'
    +d.resets.map(function(u){
      var num=pkMobile(u.whatsapp);
      var href=num?"https://wa.me/"+num+"?text="+encodeURIComponent("السلام علیکم "+u.name+"، شجرہ نسب سافٹ ویئر پر آپ کی ای میل "+u.email+" کے پاس ورڈ کی بحالی کا کوڈ یہ ہے: "+u.code+"۔ سافٹ ویئر میں ”پاس ورڈ بھول گئے“ کھول کر یہ کوڈ اور نیا پاس ورڈ لکھ دیں۔ کوڈ 6 گھنٹے چلے گا۔"):"";
      return '<div class="sn-row"><span><b>'+esc(u.name)+'</b> · <span dir="ltr">'+esc(u.email)+'</span> · کوڈ <b dir="ltr" style="font-family:system-ui,sans-serif;letter-spacing:.2em">'+esc(u.code)+'</b>'
        +'<br><span class="fine">منگوایا <span dir="ltr">'+SN_when(u.createdAt)+'</span> · ختم ہوگا <span dir="ltr">'+SN_when(u.expiresAt)+'</span></span></span>'
        +(href?'<a class="btn small" href="'+href+'" target="_blank" rel="noopener" style="text-decoration:none">واٹس ایپ پر بھیجیں</a>':"")+"</div>";
    }).join("")
    +'<p class="fine">ای میل سروس جڑتے ہی یہ کوڈ گاہک کی ای میل پر خود بھی جائے گا، یہاں والا راستہ پھر بھی رہے گا۔ کوڈ لگتے ہی گاہک کے تمام سیشن ختم ہو جاتے ہیں، مگر اس کی ڈیوائس بندی ویسے ہی رہتی ہے، اس لیے کوڈ سے دوسری ڈیوائس نہیں کھلتی۔</p></div>';
}

function SN_wireSecurity(d){
  if(d.unreadAlerts && !SN_ALERT_TOAST){
    SN_ALERT_TOAST=true;
    toast("راؤ، "+d.unreadAlerts+" نئی حفاظتی اطلاعات پینل کے اوپر ہیں");
  }
  var read=document.getElementById("snAlertsRead");
  if(read) read.addEventListener("click",async function(){
    try{ await SN_api().adminMarkAlertsRead({token:SN_TOKEN}); SN_adminRefresh(); }
    catch(e){ toast(SN_err(e)) }
  });
  var others=document.getElementById("snKillOthers");
  if(others) others.addEventListener("click",async function(){
    others.disabled=true;
    try{
      var r=await SN_api().adminRevokeSessions({token:SN_TOKEN,scope:"admin_others"});
      toast(r.killed+" ایڈمن سیشن ختم ہو گئے، صرف یہ ڈیوائس کھلی ہے"); SN_adminRefresh();
    }catch(e){ SN_msg("snSessionMsg",esc(SN_err(e)),true); others.disabled=false }
  });
  var show=document.getElementById("snAdminShowNew");
  if(show) show.addEventListener("change",function(e){
    var t=e.target.checked?"text":"password";
    ["snAdminNewPass","snAdminNewPass2"].forEach(function(id){ document.getElementById(id).type=t });
  });
  var change=document.getElementById("snAdminChangePass");
  if(change) change.addEventListener("click",async function(){
    var cur=document.getElementById("snAdminCurPass").value;
    var a=document.getElementById("snAdminNewPass").value, b=document.getElementById("snAdminNewPass2").value;
    if(!cur){ SN_msg("snAdminPassMsg","پہلے اپنا موجودہ پاس ورڈ لکھیں۔",true); return; }
    if(a.length<10){ SN_msg("snAdminPassMsg","نیا پاس ورڈ کم از کم 10 حروف کا رکھیں، یہ سارے گاہکوں کے ڈیٹا کا تالا ہے۔",true); return; }
    if(a!==b){ SN_msg("snAdminPassMsg","دونوں بار لکھا ہوا نیا پاس ورڈ ایک جیسا نہیں ہے۔ ”دکھا کر دیکھ لیں“ پر نشان لگا کر ملا لیں۔",true); return; }
    change.disabled=true; SN_msg("snAdminPassMsg","");
    try{
      var r=await SN_api().adminChangePassword({token:SN_TOKEN,currentPassword:cur,newPassword:a});
      SN_setToken(r.token);
      toast("ایڈمن پاس ورڈ بدل گیا"+(r.killed?"، باقی "+r.killed+" سیشن ختم ہو گئے":""));
      SN_adminRefresh();
    }catch(e){ SN_msg("snAdminPassMsg",esc(SN_err(e)),true); change.disabled=false }
  });
  var panic=document.getElementById("snPanic");
  if(panic) panic.addEventListener("click",async function(){
    var pass=document.getElementById("snPanicPass").value;
    if(!pass){ SN_msg("snPanicMsg","پہلے اپنا ایڈمن پاس ورڈ لکھیں، کھلا ہوا پینل اکیلا سب کچھ بند نہیں کر سکتا۔",true); return; }
    panic.disabled=true; SN_msg("snPanicMsg","");
    try{
      var r=await SN_api().adminRevokeSessions({token:SN_TOKEN,scope:"everyone",password:pass});
      SN_setToken(""); SN_ME=null; SN_ALERT_TOAST=false; SN_renderBar(); SN_showAdmin();
      toast("سرور کے تمام "+r.killed+" سیشن ختم ہو گئے، دوبارہ لاگ اِن کریں");
    }catch(e){ SN_msg("snPanicMsg",esc(SN_err(e)),true); panic.disabled=false }
  });
  document.querySelectorAll("[data-sn-killsessions]").forEach(function(b){
    b.addEventListener("click",async function(){
      b.disabled=true;
      try{
        var r=await SN_api().adminRevokeSessions({token:SN_TOKEN,scope:"user",userId:+b.dataset.snKillsessions});
        toast("اس گاہک کے "+r.killed+" سیشن ختم ہو گئے، اسے دوبارہ لاگ اِن کرنا ہوگا"); SN_adminRefresh();
      }catch(e){ toast(SN_err(e)); b.disabled=false }
    });
  });
}

/* The recovery box on the admin login screen. Only the owner of
   this software, signed in to his own Muse account, ever sees a
   form here; anyone else is told why there is nothing to fill in.
   Once the double OTP is on, the owner still has to produce both
   codes, so a borrowed account alone cannot take the panel. */
function SN_renderAdminRecovery(){
  var host=document.getElementById("adminRecovery"); if(!host) return;
  var key=[SN_IS_OWNER,SN_OTP_ENABLED,SN_ADMIN_SETUP,!!(SN_ME&&SN_ME.isAdmin)].join("|");
  if(key===SN_REC_KEY) return;
  SN_REC_KEY=key; SN_REC_CHALLENGE=null;
  if(SN_ADMIN_SETUP || (SN_ME&&SN_ME.isAdmin)){ host.innerHTML=""; return; }
  if(!SN_IS_OWNER){
    host.innerHTML='<div class="admin-recovery"><h3>پاس ورڈ بھول گئے؟</h3>'
      +'<p>ایڈمن پاس ورڈ کی بحالی صرف اس سافٹ ویئر کا مالک اپنے Muse اکاؤنٹ سے کر سکتا ہے، اور یہ سکرین اس اکاؤنٹ سے نہیں کھلی۔ اس لیے یہاں بھرنے کو کچھ نہیں ہے، صرف ای میل جان لینا کسی کے لیے پاس ورڈ بدلنے کا راستہ نہیں بنتا۔</p></div>';
    return;
  }
  host.innerHTML='<div class="admin-recovery"><h3>پاس ورڈ بھول گئے؟ مالک کے لیے بحالی</h3>'
    +'<p>آپ اس سافٹ ویئر کے ثابت شدہ مالک کے طور پر یہاں ہیں، راؤ، اسی لیے یہ فارم صرف آپ کو نظر آ رہا ہے۔'
    +(SN_OTP_ENABLED
      ? ' دوہرا OTP فعال ہے، اس لیے بحالی پر بھی دونوں کوڈ لگیں گے: پہلے کوڈ منگوائیں، Gmail والا اور واٹس ایپ والا، پھر نیا پاس ورڈ لکھیں۔ اکیلا Muse اکاؤنٹ بھی پینل نہیں لے سکتا۔'
      : ' نیا پاس ورڈ یہاں مقرر کر دیں۔ دوہرا OTP فعال ہو جائے تو اس بحالی پر Gmail اور واٹس ایپ دونوں کے کوڈ بھی لگیں گے۔')
    +' بحالی ہوتے ہی تمام ایڈمن سیشن ختم ہو جائیں گے اور داخلہ صفحے کے آخر میں نیچے والے Admin Login سے ہی ملے گا۔</p>'
    +(SN_OTP_ENABLED?'<div class="row-actions"><button class="btn ghost" type="button" id="snRecSend">بحالی کے کوڈ بھیجیں، Gmail اور واٹس ایپ دونوں پر</button></div><div id="snRecCodes"></div>':"")
    +'<div class="fields"><label class="f"><span>نیا ایڈمن پاس ورڈ، کم از کم 10 حروف</span><input type="password" id="snRecPass" autocomplete="new-password"></label>'
    +'<label class="f"><span>وہی پاس ورڈ دوبارہ لکھیں</span><input type="password" id="snRecPass2" autocomplete="new-password"></label></div>'
    +'<label class="admin-show"><input type="checkbox" id="snRecShow"> پاس ورڈ دکھا کر دیکھ لیں کہ ٹھیک لکھا ہے</label>'
    +'<div id="snRecMsg" role="status"></div>'
    +'<div class="row-actions"><button class="btn" type="button" id="snRecDo">نیا پاس ورڈ مقرر کریں اور تمام ایڈمن سیشن ختم کریں</button></div></div>';
  document.getElementById("snRecShow").addEventListener("change",function(e){
    var t=e.target.checked?"text":"password";
    ["snRecPass","snRecPass2"].forEach(function(id){ document.getElementById(id).type=t });
  });
  var send=document.getElementById("snRecSend");
  if(send) send.addEventListener("click",async function(){
    send.disabled=true; SN_msg("snRecMsg","");
    try{
      var r=await SN_api().adminRecoverRequest({});
      SN_REC_CHALLENGE=r.challengeId;
      document.getElementById("snRecCodes").innerHTML=
        '<div class="ok-box">بحالی کے دو الگ کوڈ بھیج دیے گئے ہیں، ایک Gmail پر اور دوسرا واٹس ایپ پر۔ دونوں یہاں لکھیں، کوڈ 10 منٹ چلیں گے۔</div>'
        +'<div class="fields two"><label class="f"><span>Gmail والا بحالی کوڈ</span><input type="text" id="snRecEmail" inputmode="numeric" maxlength="6" dir="ltr" class="otp-input" placeholder="------"></label>'
        +'<label class="f"><span>واٹس ایپ والا بحالی کوڈ</span><input type="text" id="snRecWa" inputmode="numeric" maxlength="6" dir="ltr" class="otp-input" placeholder="------"></label></div>';
    }catch(e){ SN_msg("snRecMsg",esc(SN_err(e)),true) }
    finally{ send.disabled=false }
  });
  document.getElementById("snRecDo").addEventListener("click",async function(){
    var a=document.getElementById("snRecPass").value, b=document.getElementById("snRecPass2").value;
    if(a.length<10){ SN_msg("snRecMsg","نیا پاس ورڈ کم از کم 10 حروف کا رکھیں۔",true); return; }
    if(a!==b){ SN_msg("snRecMsg","دونوں بار لکھا ہوا پاس ورڈ ایک جیسا نہیں ہے۔ ”دکھا کر دیکھ لیں“ پر نشان لگا کر ملا لیں۔",true); return; }
    var args={newPassword:a};
    if(SN_OTP_ENABLED){
      var em=document.getElementById("snRecEmail"), wa=document.getElementById("snRecWa");
      if(!SN_REC_CHALLENGE||!em||!wa){ SN_msg("snRecMsg","پہلے ”بحالی کے کوڈ بھیجیں“ دبائیں، دونوں کوڈ کے بغیر پاس ورڈ نہیں بدلے گا۔",true); return; }
      args.challengeId=SN_REC_CHALLENGE; args.emailCode=em.value.trim(); args.whatsappCode=wa.value.trim();
    }
    var btn=document.getElementById("snRecDo"); btn.disabled=true; SN_msg("snRecMsg","");
    try{
      var r=await SN_api().adminRecover(args);
      SN_REC_CHALLENGE=null;
      document.getElementById("snRecPass").value=""; document.getElementById("snRecPass2").value="";
      SN_msg("snRecMsg","<b>نیا پاس ورڈ مقرر ہو گیا ہے</b> اور "+r.killed+" ایڈمن سیشن ختم ہو گئے ہیں۔ اب صفحے کے آخر میں نیچے والے Admin Login سے اسی نئے پاس ورڈ سے داخل ہوں۔");
      toast("ایڈمن پاس ورڈ بحال ہو گیا");
      document.getElementById("adminPass").focus();
    }catch(e){ SN_msg("snRecMsg",esc(SN_err(e)),true) }
    finally{ btn.disabled=false }
  });
}

/* --- admin --- */
function SN_codeWhatsApp(c){
  var num=pkMobile(c.whatsapp); if(!num) return "";
  var t="السلام علیکم "+(c.name||"")+"، شجرہ نسب سافٹ ویئر کی ایک مہینے کی سبسکرپشن مل گئی ہے۔\n"
    +"آپ کا Redeem Code یہ ہے: "+c.code+"\n"
    +"سافٹ ویئر کھول کر اوپر سبز پٹی میں ”Redeem Code“ دبائیں اور یہ کوڈ اپنی ای میل "+c.email+" والے اکاؤنٹ سے لاگ اِن ہو کر درج کر دیں۔ اسی لمحے سے آپ کا پورا ایک مہینہ، 30 دن، شروع ہو جائے گا۔\n"
    +"یاد رہے، اس اکاؤنٹ پر صرف دو رسائیاں ہیں، آپ کا ایک موبائل اور ایک کمپیوٹر۔ دوسری ڈیوائس پر یہی Gmail کے باوجود سافٹ ویئر نہیں چلے گا۔";
  return "https://wa.me/"+num+"?text="+encodeURIComponent(t);
}
/* Visitor detail, admin only, Rao 22 Dec 2026 late night: who is
   here now, who came in the last day, and the recent visitors with
   their device, their account when they are signed in, how many
   times they have come and when they were last seen. A guest is
   only a device and a time — no name is invented for him. */
function SN_durationText(sec){
  sec=Math.max(0,Math.round(sec||0));
  if(sec<60) return sec+" سیکنڈ";
  var m=Math.floor(sec/60), h=Math.floor(m/60);
  if(h) return h+" گھنٹے "+(m%60)+" منٹ";
  return m+" منٹ"+(sec%60?" "+(sec%60)+" سیکنڈ":"");
}
var SN_TAB_NAMES={search:"1 شجرہ تلاش کریں",case:"2 کیس اور وارثان",tree:"3 شجرہ نسب",
  shares:"4 حصوں کی تقسیم",quick:"5 تیز کیلکولیٹر",print:"6 پرنٹ شیٹ",refs:"7 محمدن لا حوالہ جات",
  update:"8 اپڈیٹ",registry:"9 رجسٹری",account:"میرا اکاؤنٹ",subscription:"Subscription"};
function SN_visitorsHtml(vis){
  if(!vis) return '<div class="panel"><h3>وزٹر کی تفصیل (صرف ایڈمن)</h3>'
    +'<div class="note-box">وزٹر کی تفصیل اس وقت سرور سے نہیں آئی۔ انٹرنیٹ دیکھ کر دوبارہ کوشش کریں۔</div>'
    +'<div class="row-actions"><button class="btn small" type="button" data-sn-visitors-retry>تفصیل دوبارہ لائیں</button></div></div>';
  var now=Date.now();
  var rows=vis.visitors.length?vis.visitors.map(function(v){
    var sitting=v.online?Math.round((now-(v.sessionStartedAt||v.lastSeenAt))/1000):0;
    var from=v.referrer?esc(v.referrer):"سیدھا کھولا، کسی لنک سے نہیں آیا";
    return '<div class="sn-row"><span>'
      +'<span class="sn-online-dot'+(v.online?"":" off")+'" aria-hidden="true"></span> '
      +'<b>'+(v.online?"آن لائن":"آف لائن")+'</b> · '+esc(v.label||(v.kind==="mobile"?"موبائل":"کمپیوٹر"))
      +' · '+(v.email?'<span dir="ltr">'+esc(v.email)+'</span>':"مہمان وزٹر")
      +'<br><span class="fine">'
      +(v.online?'اس وقت آن لائن ہے <b>'+SN_durationText(sitting)+'</b> سے · ':'')
      +'کل وقت یہاں گزارا: <b>'+SN_durationText((v.totalSeconds||0)+sitting)+'</b>'
      +' · آمد: '+v.visits+' بار'
      +'<br>اس وقت کس ٹیب پر ہے: <b>'+esc(SN_TAB_NAMES[v.lastPage]||v.lastPage||"—")+'</b>'
      +' · کیسے آیا: '+from
      +'<br>پہلی بار <span dir="ltr">'+dmyOf(v.firstSeenAt)+" "+madeTimeText(v.firstSeenAt)+'</span>'
      +' · آخری بار <span dir="ltr">'+dmyOf(v.lastSeenAt)+" "+madeTimeText(v.lastSeenAt)+'</span>'
      +'</span></span></div>';
  }).join(""):'<div class="empty">ابھی کوئی وزٹر درج نہیں ہوا۔</div>';
  return '<div class="panel"><h3>وزٹر کی تفصیل (صرف ایڈمن)</h3>'
    +'<div class="update-facts">'
    +'<div class="stat"><div class="v"><span class="en">'+vis.onlineCount+'</span></div><div class="k">اس وقت آن لائن</div></div>'
    +'<div class="stat"><div class="v"><span class="en">'+vis.lastDayCount+'</span></div><div class="k">پچھلے 24 گھنٹے</div></div>'
    +'<div class="stat"><div class="v"><span class="en">'+vis.totalVisitors+'</span></div><div class="k">کل وزٹر</div></div>'
    +'</div>'
    +'<p class="fine">آن لائن وہ ہے جو پچھلے ڈھائی منٹ میں یہاں موجود تھا۔ ہر وزٹر کے ساتھ لکھا ہے کہ وہ اس وقت کتنی دیر سے آن لائن ہے، کل کتنا وقت یہاں گزارا، کتنی بار آیا، کس ٹیب پر ہے اور کیسے آیا۔ یہ گنتی اور یہ تفصیل صرف آپ ایڈمن کو نظر آتی ہے، وزٹر اور گاہک کو نہیں۔</p>'
    +'<div class="row-actions" style="margin:0 0 8px"><button class="btn small" type="button" data-sn-visitors-retry>تفصیل تازہ کریں</button></div>'
    +rows+'</div>';
}
async function SN_adminRefresh(){
  var host=document.getElementById("snServerAdmin"); if(!host||!(SN_ME&&SN_ME.isAdmin)) return;
  try{
    var d=await SN_api().adminOverview({token:SN_TOKEN});
    var vis=null; try{ vis=await SN_api().adminVisitors({token:SN_TOKEN}); }catch(e){}
    var pending=d.users.filter(function(u){return !u.verified&&u.verifyCode});
    var active=d.users.filter(function(u){return u.subscriptionUntil&&u.subscriptionUntil>Date.now()});
    host.innerHTML=SN_visitorsHtml(vis)+SN_alertsHtml(d)
      +'<div class="panel"><h3>سرور کی حالت</h3>'
      +'<div class="update-facts">'
      +'<div class="stat"><div class="v"><span class="en">'+d.users.length+'</span></div><div class="k">گاہک اکاؤنٹ</div></div>'
      +'<div class="stat"><div class="v"><span class="en">'+active.length+'</span></div><div class="k">چلتی سبسکرپشن</div></div>'
      +'<div class="stat"><div class="v"><span class="en">'+d.cases.filter(function(c){return !c.deletedAt}).length+'</span></div><div class="k">کلاؤڈ میں کیس</div></div>'
      +'<div class="stat"><div class="v"><span class="en">'+(Math.round(d.totalBytes/102.4)/10)+' KB</span></div><div class="k">سارے ڈیٹا کا حجم</div></div>'
      +'</div><p class="fine">ہر کیس صرف اصل انٹریاں رکھتا ہے، نام، رشتے، رقبہ اور تاریخیں، اس لیے ہزاروں کیس بھی تھوڑی جگہ لیتے ہیں۔ شجرہ، حصے اور پرنٹ شیٹ انہی سے دوبارہ بن جاتے ہیں۔</p></div>'

      +SN_securityHtml(d)

      +'<div class="panel"><h3>تصدیقی کوڈ، جن کا انتظار ہے</h3>'
      +(pending.length?pending.map(function(u){
          var num=pkMobile(u.whatsapp);
          var href=num?"https://wa.me/"+num+"?text="+encodeURIComponent("السلام علیکم "+u.name+"، شجرہ نسب سافٹ ویئر پر آپ کی ای میل "+u.email+" کا تصدیقی کوڈ یہ ہے: "+u.verifyCode+"۔ سافٹ ویئر میں ”لاگ اِن“ کھول کر یہ کوڈ درج کر دیں، آپ کے 3 مفت شجرے کھل جائیں گے۔"):"";
          return '<div class="sn-row"><span><b>'+esc(u.name)+'</b> · <span dir="ltr">'+esc(u.email)+'</span> · کوڈ <b dir="ltr" style="font-family:system-ui,sans-serif;letter-spacing:.2em">'+esc(u.verifyCode)+'</b></span>'
            +(href?'<a class="btn small" href="'+href+'" target="_blank" rel="noopener" style="text-decoration:none">واٹس ایپ پر بھیجیں</a>':"")+"</div>";
        }).join("")
        :'<div class="empty">کوئی اکاؤنٹ تصدیق کے انتظار میں نہیں۔</div>')
      +'<p class="fine">یہ آزمائشی ورژن Muse کے اندر ہے اور ای میل نہیں بھیج سکتا، اس لیے کوڈ یہاں آتا ہے۔ عوامی ورژن میں یہی کوڈ سیدھا گاہک کی ای میل پر جائے گا۔</p></div>'

      +SN_resetsHtml(d)
      +'<div class="panel"><h3>گاہک، ان کی دو رسائیاں اور مفت گنتی</h3>'
      +(d.users.length?d.users.map(function(u){
          function slot(kind,label){
            var dev=u.devices.find(function(x){return x.kind===kind});
            return '<span class="sn-slot'+(dev?" on":"")+'">'+label+": "+(dev?esc(dev.label||"درج ہے")+" · "+dmyOf(dev.firstSeenAt):"جگہ خالی ہے")
              +(dev?' <button class="btn ghost small" type="button" data-sn-reset="'+u.id+":"+kind+'">جگہ خالی کریں</button>':"")+"</span>";
          }
          return '<div class="sn-user"><b>'+esc(u.name||"بے نام")+'</b> · <span dir="ltr">'+esc(u.email)+'</span>'
            +(u.whatsapp?' · <span dir="ltr">'+esc(u.whatsapp)+"</span>":"")
            +'<br><span class="fine">'+(u.verified?"ای میل ثابت ہے":"ای میل ابھی ثابت نہیں")
            +" · مفت شجرے "+u.freeUsed+"/3"
            +(u.freeUsed>=3&&!(u.subscriptionUntil&&u.subscriptionUntil>Date.now())?" (پرنٹ بند)":"")
            +" · کل شجرے "+(u.shajrasMade||0)
            +" · استعمال کا وقت "+SN_fmtDuration(u.activeSeconds||0)
            +(u.subscriptionUntil&&u.subscriptionUntil>Date.now()?' · سبسکرپشن <span dir="ltr">'+dmyOf(u.subscriptionUntil)+"</span> تک":" · سبسکرپشن نہیں")
            +'</span><br>'+slot("mobile","موبائل")+" "+slot("computer","کمپیوٹر")
            +' <span class="sn-slot'+(u.sessionCount?" on":"")+'">کھلے سیشن: '+u.sessionCount+'</span>'
            +(u.sessionCount?' <button class="btn ghost small" type="button" data-sn-killsessions="'+u.id+'">اس کے سیشن ختم کریں</button>':"")
            +' <button class="btn ghost small" type="button" data-sn-free="'+u.id+'">مفت گنتی صاف کریں</button></div>';
        }).join("")
        :'<div class="empty">ابھی کوئی گاہک نہیں بنا۔ آزمائش کے لیے اوپر ”لاگ اِن“ سے ایک گاہک کا اکاؤنٹ بنا کر دیکھیں، پھر یہاں اس کا تصدیقی کوڈ اور ڈیوائس آ جائیں گے۔</div>')
      +'</div>'

      +'<div class="panel"><h3>ایڈمن کے کلاؤڈ میں سارا ڈیٹا</h3>'
      +'<p class="hint">سب گاہکوں کے کیس یہیں ہیں۔ گاہک کے پاس اپنے ڈیٹا کی کوئی فائل نہیں جاتی، اس لیے بیک اپ اور بحالی صرف آپ سے ملتی ہے۔ حذف شدہ کیس بھی یہیں رہتا ہے، جب تک آپ بحال نہ کریں گاہک کو نظر نہیں آتا۔</p>'
      +(d.cases.length?d.cases.map(function(c){
          return '<div class="sn-row"><span><b>'+esc(c.title||"بے نام کیس")+'</b> · <span dir="ltr">'+esc(c.ownerEmail)+'</span> · <span dir="ltr">'+dmyOf(c.updatedAt)+'</span> · '+(Math.round(c.bytes/102.4)/10)+' KB'
            +(c.deletedAt?' · <b>گاہک نے حذف کیا ہوا</b>':"")+'</span><span class="sn-row-btns">'
            +'<button class="btn ghost small" type="button" data-sn-aopen="'+c.id+'">کھولیں</button>'
            +'<button class="btn ghost small" type="button" data-sn-backup="'+c.id+'">بیک اپ فائل</button>'
            +(c.deletedAt?'<button class="btn small" type="button" data-sn-restore="'+c.id+'">بحال کریں</button>':"")
            +"</span></div>";
        }).join("")
        :'<div class="empty">کلاؤڈ میں ابھی کوئی کیس نہیں۔</div>')
      +'</div>'

      +'<div class="panel"><h3>حالیہ ریکارڈ</h3>'
      +(d.events.length?d.events.slice(0,25).map(function(e){
          var names=SN_EVENTS;
          return '<div class="sn-row"><span>'+esc(names[e.event]||e.event)+' · <span dir="ltr">'+esc(e.email)+'</span>'+(e.detail?' · '+esc(e.detail):"")+'</span><span dir="ltr" class="fine">'+dmyOf(e.createdAt)+"</span></div>";
        }).join(""):'<div class="empty">ابھی کوئی ریکارڈ نہیں۔</div>')
      +"</div>";

    SN_wireSecurity(d);
    await SN_renderOtpConfig(host);
    var rc=document.getElementById("rcList");
    if(rc) rc.innerHTML=d.codes.length?d.codes.map(function(c){
      var href=c.status==="issued"?SN_codeWhatsApp(c):"";
      return '<div class="sn-row"><span><b dir="ltr" style="font-family:system-ui,sans-serif">'+esc(c.code)+'</b> · '+esc(c.name||"")+' <span dir="ltr">'+esc(c.email)+'</span><br><span class="fine">'
        +(c.status==="redeemed"?'لگ چکا ہے، مہینہ <span dir="ltr">'+dmyOf(c.subscriptionUntil)+"</span> تک":c.status==="revoked"?"ایڈمن نے بند کیا ہوا":"جاری ہوا، ابھی لگا نہیں")
        +' · بنا <span dir="ltr">'+dmyOf(c.createdAt)+'</span></span></span><span class="sn-row-btns">'
        +(href?'<a class="btn small" href="'+href+'" target="_blank" rel="noopener" style="text-decoration:none">واٹس ایپ پر بھیجیں</a>':"")
        +(c.status==="issued"?'<button class="btn ghost small" type="button" data-sn-revoke="'+c.id+'">کوڈ بند کریں</button>':"")
        +"</span></div>";
    }).join(""):'<div class="empty">ابھی کوئی کوڈ نہیں بنایا۔ اوپر گاہک کی تفصیل لکھ کر پہلا کوڈ بنائیں، وہ سرور پر مستقل درج ہو جائے گا۔</div>';

    host.querySelectorAll("[data-sn-visitors-retry]").forEach(function(b){ b.addEventListener("click",function(){ SN_adminRefresh(); SN_onlineBanner(); }) });
    host.querySelectorAll("[data-sn-reset]").forEach(function(b){ b.addEventListener("click",async function(){
      var p=b.dataset.snReset.split(":");
      await SN_api().adminResetDevice({token:SN_TOKEN,userId:+p[0],kind:p[1]});
      toast("جگہ خالی ہو گئی، اب گاہک نئی ڈیوائس سے آ سکتا ہے"); SN_adminRefresh();
    }) });
    host.querySelectorAll("[data-sn-free]").forEach(function(b){ b.addEventListener("click",async function(){
      await SN_api().adminResetFree({token:SN_TOKEN,userId:+b.dataset.snFree}); toast("مفت گنتی صاف ہو گئی"); SN_adminRefresh();
    }) });
    host.querySelectorAll("[data-sn-restore]").forEach(function(b){ b.addEventListener("click",async function(){
      await SN_api().adminRestoreCase({token:SN_TOKEN,id:+b.dataset.snRestore}); toast("کیس بحال ہو گیا"); SN_adminRefresh();
    }) });
    host.querySelectorAll("[data-sn-aopen]").forEach(function(b){ b.addEventListener("click",function(){ SN_openCase(+b.dataset.snAopen) }) });
    host.querySelectorAll("[data-sn-backup]").forEach(function(b){ b.addEventListener("click",async function(){
      var r=await SN_api().getCase({token:SN_TOKEN,id:+b.dataset.snBackup});
      download("شجرہ نسب بیک اپ - "+(r.title||"کیس")+".json", JSON.stringify({app:"shajra-nasab",version:2,owner:r.ownerEmail,state:JSON.parse(r.dataJson)},null,2),"application/json;charset=utf-8");
      toast("بیک اپ فائل صرف ایڈمن کے پاس اتری ہے");
    }) });
    document.querySelectorAll("[data-sn-revoke]").forEach(function(b){ b.addEventListener("click",async function(){
      await SN_api().adminRevokeCode({token:SN_TOKEN,id:+b.dataset.snRevoke}); toast("کوڈ بند ہو گیا"); SN_adminRefresh();
    }) });
  }catch(e){ host.innerHTML='<div class="note-box">'+esc(SN_err(e))+"</div>" }
}

async function SN_refreshAuth(){
  /* the token sits in this browser and the session sits on the
     server for 90 days, so a refresh keeps the login. One slow or
     failed check on a cold server must not undo that: the page asks
     three times before it believes a failure, and even then it
     keeps the token, so the next opening can still come back. Only
     the server itself saying the session is gone clears it. */
  var r=null;
  for(var attempt=0;attempt<3 && !r;attempt++){
    try{ r=await SN_api().authState(SN_TOKEN?{token:SN_TOKEN}:{}) }
    catch(e){ if(attempt<2) await new Promise(function(done){ setTimeout(done,700*(attempt+1)) }) }
  }
  if(r){
    SN_ADMIN_SETUP=r.adminSetupNeeded; SN_ME=r.me; SN_IS_OWNER=!!r.isOwner; SN_OTP_ENABLED=!!r.adminOtpEnabled;
    if(!r.me && SN_TOKEN) SN_setToken("");
  }
  SN_renderBar();
  if(SN_ME&&SN_ME.isAdmin) SN_adminRefresh();
  /* Rao asked for the admin login clearly in front of him, so while
     no admin password exists the software opens on that screen for
     its owner and no one else. He can step past it with one tap, and
     once the password is set the software opens on the case again,
     with the login button still sitting in the server bar. */
  else if(SN_ADMIN_SETUP) SN_showAdmin();
}

/* --- Rao's double OTP: the second half of the admin login -------- */
async function SN_verifyAdminOtp(){
  var emailCode=document.getElementById("adminOtpEmail").value.trim();
  var waCode=document.getElementById("adminOtpWhatsapp").value.trim();
  if(!/^\d{6}$/.test(emailCode)){ SN_msg("adminOtpMsg","پہلے Gmail پر آیا ہوا 6 ہندسوں کا کوڈ لکھیں۔",true); return; }
  if(!/^\d{6}$/.test(waCode)){ SN_msg("adminOtpMsg","واٹس ایپ والا 6 ہندسوں کا کوڈ بھی لکھیں، اکیلے ای میل کوڈ سے سرور نہیں کھلتا۔",true); return; }
  var btn=document.getElementById("btnAdminOtp"); btn.disabled=true; SN_msg("adminOtpMsg","");
  try{
    var r=await SN_api().adminVerifyOtp({challengeId:SN_OTP_CHALLENGE,emailCode:emailCode,whatsappCode:waCode});
    SN_OTP_CHALLENGE=null; SN_setToken(r.token); SN_ME=r.me;
    document.getElementById("adminOtpForm").hidden=true;
    SN_renderBar(); SN_adminRefresh(); showTab("update");
    toast("دونوں کوڈ درست ہیں، سرور کھل گیا");
  }catch(e){ SN_msg("adminOtpMsg",esc(SN_err(e)),true) }
  finally{ btn.disabled=false }
}

/* The setup box lives inside the admin panel, because only a logged-in
   admin may touch these keys. The server refuses to make the codes
   compulsory until a live test has delivered both of them to Rao and
   he has typed them back correctly, so a typing slip in a key can
   never lock him out. */
async function SN_renderOtpConfig(host){
  var old=document.getElementById("snOtpConfig"); if(old) old.remove();
  var s; try{ s=await SN_api().adminOtpStatus({token:SN_TOKEN}) }catch(e){ return }
  var box=document.createElement("div"); box.className="panel otp-config"; box.id="snOtpConfig";
  box.innerHTML='<h3>دوہرا OTP — Gmail کا الگ کوڈ، واٹس ایپ کا الگ کوڈ</h3>'
    +(s.enabled
      ? '<div class="ok-box"><b>فعال ہے۔</b> اب ہر ایڈمن لاگ اِن پر درست پاس ورڈ کے بعد سرور ایک کوڈ <span dir="ltr">Talhaattique@gmail.com</span> پر اور دوسرا الگ کوڈ واٹس ایپ <span dir="ltr">'+esc(s.whatsappNumber)+'</span> پر بھیجتا ہے، اور دونوں درست ڈالنے پر ہی سرور کھلتا ہے۔ کوڈ 10 منٹ چلتے ہیں، پانچ غلط کوششوں پر ختم ہو جاتے ہیں، اور نیا جوڑا ایک منٹ سے پہلے نہیں ملتا۔</div>'
      : '<p class="hint">سرور والا نظام تیار ہے، بس کوڈ پہنچانے والی دو سروسز کے اکاؤنٹ جڑنے باقی ہیں۔ ترتیب یہ رہے گی: پہلے دونوں سروسز کی تفصیل یہاں بھریں، پھر ”ٹیسٹ کوڈ بھیجیں“ دبائیں۔ جب اصل کوڈ آپ کی Gmail اور واٹس ایپ دونوں پر آ کر یہاں درست لگ جائیں، تبھی سرور انہیں ہر لاگ اِن پر لازمی کرے گا۔ اس احتیاط کی وجہ سیدھی ہے: ٹیسٹ کے بغیر لازمی کر دوں اور سروس میں ایک حرف غلط ہو، تو آپ اپنے ہی سرور سے باہر رہ جائیں گے۔</p>'
        +'<p class="hint">چاہیے کیا: <b>ای میل کے لیے</b> Resend جیسی سروس اور اپنے ڈومین سے بھیجنے والا پتہ، اور <b>واٹس ایپ کے لیے</b> Meta کا واٹس ایپ بزنس نمبر اور منظور شدہ OTP ٹیمپلیٹ۔ یہ اکاؤنٹ آپ کے نام پر بنیں گے، اس لیے یہ قدم ہم مل کر کریں گے۔ خفیہ چابیاں چیٹ میں نہ بھیجیں، صرف یہیں لکھیں، سرور انہیں واپس اسکرین پر کبھی نہیں دکھاتا۔</p>')
    +'<div class="fields two">'
    +'<label class="f"><span>ای میل بھیجنے والا پتہ (From)</span><input type="text" id="otpEmailFrom" dir="ltr" value="'+esc(s.emailFrom)+'" placeholder="Shajra Nasab &lt;otp@your-domain.com&gt;"></label>'
    +'<label class="f"><span>Resend کی خفیہ چابی</span><input type="password" id="otpResendKey" dir="ltr" autocomplete="off" placeholder="'+(s.hasResendApiKey?"محفوظ ہے، بدلنی ہو تو نئی لکھیں":"re_...")+'"></label>'
    +'<label class="f"><span>آپ کا واٹس ایپ نمبر (کوڈ یہاں آئے گا)</span><input type="text" id="otpWaNumber" dir="ltr" inputmode="numeric" value="'+esc(s.whatsappNumber)+'"></label>'
    +'<label class="f"><span>واٹس ایپ بزنس کا Phone Number ID</span><input type="text" id="otpWaPhoneId" dir="ltr" value="'+esc(s.waPhoneNumberId)+'"></label>'
    +'<label class="f"><span>واٹس ایپ کا Access Token</span><input type="password" id="otpWaToken" dir="ltr" autocomplete="off" placeholder="'+(s.hasWaAccessToken?"محفوظ ہے، بدلنا ہو تو نیا لکھیں":"EAAG...")+'"></label>'
    +'<label class="f"><span>منظور شدہ OTP ٹیمپلیٹ کا نام</span><input type="text" id="otpWaTemplate" dir="ltr" value="'+esc(s.waTemplate)+'" placeholder="admin_otp"></label>'
    +'<label class="f"><span>ٹیمپلیٹ کی زبان</span><input type="text" id="otpWaLanguage" dir="ltr" value="'+esc(s.waLanguage||"ur")+'"></label>'
    +'<label class="admin-show"><input type="checkbox" id="otpWaButton"'+(s.waHasButton?" checked":"")+'> ٹیمپلیٹ میں ”کوڈ کاپی کریں“ والا بٹن بھی ہے</label>'
    +'</div>'
    +'<div id="otpConfigMsg" role="status"></div>'
    +'<div class="row-actions"><button class="btn" type="button" id="btnOtpSave">ترتیبات سرور پر محفوظ کریں</button>'
    +(s.configured&&!s.enabled?'<button class="btn" type="button" id="btnOtpTest">ٹیسٹ کوڈ بھیجیں، Gmail اور واٹس ایپ دونوں پر</button>':"")
    +'</div>'
    +'<div id="otpTestArea"></div>'
    +(s.enabled
      ? '<div class="fields two"><label class="f"><span>OTP بند کرنا ہو تو اپنا ایڈمن پاس ورڈ دوبارہ لکھیں</span><input type="password" id="otpDisablePass" autocomplete="current-password"></label></div>'
        +'<div class="row-actions"><button class="btn ghost" type="button" id="btnOtpDisable">دوہرا OTP بند کریں</button></div>'
        +'<p class="fine">سروس بدلنی ہو تبھی بند کریں۔ ترتیبات بدلنے سے OTP خود بند ہو جاتا ہے اور نیا ٹیسٹ پاس کیے بغیر دوبارہ لازمی نہیں ہوتا۔</p>'
      : '<p class="fine">ترتیبات بدلتے ہی پرانا ٹیسٹ کالعدم ہو جاتا ہے، اس لیے ہر تبدیلی کے بعد نیا ٹیسٹ لازمی ہے۔</p>');
  host.insertBefore(box, host.children[2]||null);

  document.getElementById("btnOtpSave").addEventListener("click",async function(){
    try{
      var r=await SN_api().adminOtpSaveConfig({token:SN_TOKEN,
        emailFrom:document.getElementById("otpEmailFrom").value.trim(),
        resendApiKey:document.getElementById("otpResendKey").value.trim(),
        whatsappNumber:document.getElementById("otpWaNumber").value.replace(/\D/g,""),
        waPhoneNumberId:document.getElementById("otpWaPhoneId").value.trim(),
        waAccessToken:document.getElementById("otpWaToken").value.trim(),
        waTemplate:document.getElementById("otpWaTemplate").value.trim(),
        waLanguage:document.getElementById("otpWaLanguage").value.trim()||"ur",
        waHasButton:document.getElementById("otpWaButton").checked});
      toast(r.configured?"ترتیبات محفوظ ہو گئیں، اب ٹیسٹ کوڈ بھیجیں":"ترتیبات محفوظ ہو گئیں، کچھ خانے ابھی باقی ہیں");
      SN_adminRefresh();
    }catch(e){ SN_msg("otpConfigMsg",esc(SN_err(e)),true) }
  });
  var testBtn=document.getElementById("btnOtpTest");
  if(testBtn) testBtn.addEventListener("click",async function(){
    testBtn.disabled=true; SN_msg("otpConfigMsg","");
    try{
      var r=await SN_api().adminOtpTest({token:SN_TOKEN});
      SN_OTP_TEST=r.challengeId;
      document.getElementById("otpTestArea").innerHTML=
        '<div class="ok-box">ٹیسٹ کوڈ بھیج دیے گئے ہیں۔ Gmail اور واٹس ایپ دونوں دیکھیں اور دونوں کوڈ یہاں لکھیں۔ دونوں درست لگتے ہی دوہرا OTP ہر لاگ اِن پر لازمی ہو جائے گا۔</div>'
        +'<div class="fields two">'
        +'<label class="f"><span>Gmail والا ٹیسٹ کوڈ</span><input type="text" id="otpTestEmail" inputmode="numeric" maxlength="6" dir="ltr" class="otp-input" placeholder="------"></label>'
        +'<label class="f"><span>واٹس ایپ والا ٹیسٹ کوڈ</span><input type="text" id="otpTestWa" inputmode="numeric" maxlength="6" dir="ltr" class="otp-input" placeholder="------"></label></div>'
        +'<div id="otpTestMsg" role="status"></div>'
        +'<div class="row-actions"><button class="btn" type="button" id="btnOtpEnable">دونوں ٹیسٹ کوڈ لگائیں اور OTP لازمی کریں</button></div>';
      document.getElementById("btnOtpEnable").addEventListener("click",async function(){
        var a=document.getElementById("otpTestEmail").value.trim(), b=document.getElementById("otpTestWa").value.trim();
        if(!/^\d{6}$/.test(a)||!/^\d{6}$/.test(b)){ SN_msg("otpTestMsg","دونوں کوڈ 6، 6 ہندسوں کے لکھیں، ایک سے ٹیسٹ پاس نہیں ہوگا۔",true); return; }
        try{
          await SN_api().adminOtpEnable({token:SN_TOKEN,challengeId:SN_OTP_TEST,emailCode:a,whatsappCode:b});
          SN_OTP_TEST=null; SN_OTP_ENABLED=true; SN_renderBar(); SN_adminRefresh();
          toast("دوہرا OTP لازمی ہو گیا، اگلے لاگ اِن سے دونوں کوڈ لگیں گے");
        }catch(e){ SN_msg("otpTestMsg",esc(SN_err(e)),true) }
      });
    }catch(e){ SN_msg("otpConfigMsg",esc(SN_err(e)),true) }
    finally{ testBtn.disabled=false }
  });
  var dis=document.getElementById("btnOtpDisable");
  if(dis) dis.addEventListener("click",async function(){
    var pass=document.getElementById("otpDisablePass").value;
    if(!pass){ SN_msg("otpConfigMsg","پہلے اپنا ایڈمن پاس ورڈ لکھیں۔",true); return; }
    try{
      await SN_api().adminOtpDisable({token:SN_TOKEN,password:pass});
      SN_OTP_ENABLED=false; SN_renderBar(); SN_adminRefresh(); toast("دوہرا OTP بند ہو گیا");
    }catch(e){ SN_msg("otpConfigMsg",esc(SN_err(e)),true) }
  });
}

function initSubscription(){
  var hide=document.getElementById("btnHideTutorial");
  if(hide) hide.addEventListener("click",function(){ document.getElementById("tutorialGuide").hidden=true });
  var codeBox=document.getElementById("renewalCode");
  if(codeBox) codeBox.addEventListener("keydown",function(e){
    if(e.key==="Enter"){ e.preventDefault(); document.getElementById("btnActivateCode").click() }
  });
  document.getElementById("btnSubscription").addEventListener("click",function(){ openSubscription(1) });
  document.getElementById("btnRenewal").addEventListener("click",function(){ openSubscription(5) });
  var adm=document.getElementById("btnAdminLoginTop");
  if(adm) adm.addEventListener("click",function(){
    if(SN_ME&&SN_ME.isAdmin){ showTab("update"); SN_adminRefresh(); SN_onlineBanner(); } else SN_showAdmin();
  });
  document.querySelectorAll("[data-sub-step]").forEach(function(b){ b.addEventListener("click",function(){ showSubStep(+b.dataset.subStep) }) });
  document.querySelectorAll("[data-sub-go]").forEach(function(b){ b.addEventListener("click",function(){ showSubStep(+b.dataset.subGo) }) });
  document.querySelectorAll("[data-pay]").forEach(function(b){ b.addEventListener("click",function(){
    document.querySelectorAll("[data-pay]").forEach(function(x){ x.setAttribute("aria-pressed", x===b?"true":"false") });
    SN_payDetail(); refreshProofLinks();
  }) });
  ["subName","subEmail","subMobile","subTxid"].forEach(function(id){
    var el=document.getElementById(id); if(el) el.addEventListener("input",refreshProofLinks);
  });
  SN_payDetail(); refreshProofLinks();
  var next=document.getElementById("btnSubEmailNext");
  if(next) next.addEventListener("click",function(){
    var msg=document.getElementById("subEmailMsg");
    if(!subVal("subEmail")){ if(msg) msg.textContent="پہلے ای میل لکھیں، سبسکرپشن اور Redeem Code دونوں اسی سے جڑیں گے۔"; return; }
    if(msg) msg.textContent=""; showSubStep(3);
  });

  document.getElementById("btnActivateCode").addEventListener("click",async function(){
    var out=document.getElementById("renewalResult"), code=subVal("renewalCode");
    if(!SN_TOKEN||!SN_ME){
      out.innerHTML='<div class="note-box">کوڈ آپ کے اکاؤنٹ سے جڑا ہوتا ہے، اس لیے پہلے اسی ای میل سے لاگ اِن کریں۔ <button class="btn small" type="button" id="snRedeemLogin">لاگ اِن کھولیں</button></div>';
      document.getElementById("snRedeemLogin").addEventListener("click",function(){ showTab("account") });
      return;
    }
    if(!code){ out.innerHTML='<div class="note-box">پہلے واٹس ایپ پر آیا ہوا Redeem Code لکھیں۔</div>'; return; }
    try{
      var r=await SN_api().redeem({token:SN_TOKEN,code:code});
      SN_ME=r.me; SN_renderBar();
      document.getElementById("renewalCode").value="";
      out.innerHTML='<div class="sn-sub-active"><b>✓ سبسکرپشن فعال ہو گئی</b><span class="sn-sub-days">'+SN_daysLeft(r.until)+' دن باقی</span><span><span dir="ltr">'+dmyOf(r.until)+'</span> تک</span></div><div class="ok-box"><b>کوڈ لگ گیا، پورا ایک مہینہ (30 دن) کھل گیا ہے۔</b> یہ مدت سرور پر آپ کے اکاؤنٹ میں محفوظ ہے، اس لیے صفحہ تازہ کرنے یا بند کر کے دوبارہ کھولنے سے نہ لاگ اِن ختم ہوگا نہ سبسکرپشن۔ آپ کا پورا مہینہ <span dir="ltr">'+dmyOf(r.until)+'</span> تک کھلا ہے، شجرہ، حصے، سہام اور پرنٹ شیٹ سمیت، اور یہی دو درج شدہ ڈیوائسیں چلیں گی، آپ کا ایک موبائل اور ایک کمپیوٹر۔ یہ کوڈ اب دوبارہ نہیں چلے گا، اگلے مہینے نیا کوڈ آئے گا۔</div>';
      toast("Redeem Code لگ گیا، ایک مہینہ کھل گیا");
    }catch(e){ out.innerHTML='<div class="note-box">'+esc(SN_err(e))+"</div>" }
  });

  var area=document.getElementById("adminArea");
  if(area && !document.getElementById("snServerAdmin")){
    var host=document.createElement("div"); host.id="snServerAdmin";
    area.insertBefore(host, area.children[1]||null);
  }
  async function adminLogin(){
    if(SN_ME&&SN_ME.isAdmin){ showTab("update"); return; }
    var email=subVal("adminEmail"), pass=document.getElementById("adminPass").value;
    var btn=document.getElementById("btnAdminLogin");
    if(!email){ SN_msg("adminLoginMsg","پہلے ایڈمن ای میل لکھیں۔",true); return; }
    if(!pass){ SN_msg("adminLoginMsg","پاس ورڈ بھی لکھیں، صرف ای میل سے پینل نہیں کھلتا۔",true); return; }
    if(SN_ADMIN_SETUP){
      if(pass.length<10){ SN_msg("adminLoginMsg","ایڈمن پاس ورڈ کم از کم 10 حروف کا رکھیں، یہ سارے گاہکوں کے ڈیٹا کا تالا ہے۔",true); return; }
      if(pass!==document.getElementById("adminPassConfirm").value){
        SN_msg("adminLoginMsg","دونوں بار لکھا ہوا پاس ورڈ ایک جیسا نہیں ہے۔ ”پاس ورڈ دکھا کر دیکھ لیں“ پر نشان لگا کر ملا لیں، تاکہ لکھنے کی غلطی آپ کو اپنے ہی پینل سے باہر نہ کر دے۔",true);
        return;
      }
    }
    var wasSetup=SN_ADMIN_SETUP;
    btn.disabled=true; SN_msg("adminLoginMsg","");
    try{
      var r=wasSetup ? await SN_api().adminSetup({email:email,password:pass})
                     : await SN_api().adminLogin({email:email,password:pass});
      if(r.otpRequired){
        /* The password was right, but Rao's rule says that is not
           the door. One code is on its way to the Gmail, a different
           one to the WhatsApp, and the panel stays shut until both
           come back correct. */
        SN_OTP_CHALLENGE=r.challengeId;
        document.getElementById("adminPass").value="";
        var of=document.getElementById("adminOtpForm"); of.hidden=false;
        SN_msg("adminOtpMsg","");
        document.getElementById("adminOtpEmail").value="";
        document.getElementById("adminOtpWhatsapp").value="";
        of.scrollIntoView({behavior:"smooth",block:"start"});
        document.getElementById("adminOtpEmail").focus();
        toast("پاس ورڈ درست ہے، Gmail اور واٹس ایپ پر الگ الگ کوڈ بھیج دیے گئے ہیں");
        return;
      }
      SN_ADMIN_SETUP=false; SN_setToken(r.token); SN_ME=r.me;
      document.getElementById("adminPass").value="";
      document.getElementById("adminPassConfirm").value="";
      SN_renderBar(); SN_adminRefresh(); showTab("update");
      toast(wasSetup ? "ایڈمن پاس ورڈ مقرر ہو گیا، پینل کھل گیا" : "ایڈمن پینل کھل گیا");
    }catch(e){ SN_msg("adminLoginMsg",esc(SN_err(e)),true) }
    finally{ btn.disabled=false }
  }
  document.getElementById("adminLoginForm").addEventListener("submit",function(e){
    e.preventDefault(); adminLogin();
  });
  document.getElementById("adminOtpForm").addEventListener("submit",function(e){
    e.preventDefault(); SN_verifyAdminOtp();
  });
  document.getElementById("adminShowPass").addEventListener("change",function(e){
    var type=e.target.checked ? "text" : "password";
    ["adminPass","adminPassConfirm"].forEach(function(id){ document.getElementById(id).type=type });
  });
  document.getElementById("btnAdminSkip").addEventListener("click",function(){ showTab("case") });
  var adminGo=document.getElementById("btnAdminLoginGo");
  if(adminGo) adminGo.addEventListener("click",SN_showAdmin);
  document.getElementById("btnAdminLogout").addEventListener("click",async function(){
    try{ await SN_api().logout({token:SN_TOKEN}) }catch(e){}
    SN_setToken(""); SN_ME=null; SN_renderBar(); toast("ایڈمن پینل بند ہو گیا");
  });
  document.getElementById("btnGenCode").addEventListener("click",async function(){
    var msg=document.getElementById("rcMsg");
    try{
      var c=await SN_api().adminGenerateCode({token:SN_TOKEN,name:subVal("rcName"),email:subVal("rcEmail"),whatsapp:subVal("rcMobile")});
      if(msg) msg.textContent="";
      var href=SN_codeWhatsApp(c);
      document.getElementById("rcIssued").innerHTML='<div class="ok-box"><b>نیا کوڈ بن کر سرور پر درج ہو گیا:</b> '
        +'<span dir="ltr" style="font-family:system-ui,sans-serif;font-weight:700;letter-spacing:.06em">'+esc(c.code)+'</span><br>'
        +'یہ کوڈ <b>'+esc(c.name||"اس گاہک")+'</b> کے لیے ہے، <span dir="ltr">'+esc(c.email)+'</span> سے جڑا ہوا۔ وہ اسے Redeem کرے گا تو اسی لمحے سے اس کے 30 دن شروع ہوں گے، اور اگر پرانا مہینہ ابھی چل رہا ہو تو نیا مہینہ اس کے آخر سے جڑ جائے گا، دن ضائع نہیں ہوں گے۔'
        +(href?'<div class="row-actions"><a class="btn" href="'+href+'" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center">واٹس ایپ پر بھیجیں</a></div>':"")
        +"</div>";
      SN_adminRefresh(); toast("نیا Redeem Code بن گیا ہے");
    }catch(e){ if(msg) msg.textContent=SN_err(e) }
  });
  SN_refreshAuth();
}


document.addEventListener("DOMContentLoaded",function(){
  /* a blank new case on open, Rao's word on 20 Dec 2026; the Tutorial
     button is the only way the filled ظہیر احمد خاں example arrives,
     and its guide panel stays hidden until then */
  state=blankCase();
  SN_placeTabs();
  window.matchMedia("(max-width:700px)").addEventListener("change",SN_placeTabs);
  initCnicFields(); initRefFields(); initDeathCal(); initUpdate(); initSubscription(); SN_startUpdateWatch();
  syncForm(); renderAll();
  document.querySelectorAll("[data-paper-opt]").forEach(function(b){
    b.addEventListener("click",function(){
      if(paperSize()===b.dataset.paperOpt) return;
      applyPaperSize(b.dataset.paperOpt);
      fitSheetToPaper(); applyFullMode(fullMode);
      toast(b.dataset.paperOpt==="a4"
        ? "کاغذ A4 ہو گیا ہے، ساری شیٹ اسی کے ایک صفحے پر آئے گی"
        : "کاغذ لیگل ہو گیا ہے، ساری شیٹ اسی کے ایک صفحے پر آئے گی");
    });
  });
  /* Nastaleeq changes the sheet's height when it arrives, and printing is the
     moment the fit has to be exact, so it is measured again at both points */
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){
    fitPeopleLines(); fitAreaTotal(); fitDeceasedNames(); fitMaslakNote(); fitAyatLine();
    scheduleSheetFit();
  });
  window.addEventListener("beforeprint",function(){
    /* the Hindu tab prints no sheet, so the subscription gate has
       nothing to clear and must not ask for a login over guidance */
    if(hinduMode) return;
    SN_flushPapers();
    /* paper goes through the same gate as every other output; the
       fourth shajra prints the subscription line instead of the sheet */
    /* the same gate, except the server holds the record: a shajra it
       has not cleared in this session prints the subscription line,
       and the clearance is asked for straight away */
    var printOk=SN_printAllowed();
    document.body.classList.toggle("print-locked", !printOk);
    if(printOk && SN_AUTHORIZED[SN_caseFingerprint()]==="last-print") SN_LAST_PRINT=SN_caseFingerprint();
    if(!printOk) setTimeout(function(){
      SN_gate("print",function(){ toast("سرور نے اس شجرے کی اجازت دے دی ہے، اب پرنٹ دوبارہ کریں") }, true);
    },0);
    refreshMadeWhen();
    if(typeof syncPrintPageStyle==="function") syncPrintPageStyle();
    if(docView==="sheet") fitSheetToPaper();
    else fitSheetToPaper(document.getElementById(docView==="affidavit" ? "affidavitSheet" : "applicationSheet"));
  });
  window.addEventListener("afterprint",function(){
    document.body.classList.remove("print-locked");
    if(SN_LAST_PRINT){
      delete SN_AUTHORIZED[SN_LAST_PRINT]; SN_LAST_PRINT=null; SN_renderBar();
      setTimeout(function(){
        SN_freeModal("تینوں مفت شجرے پورے ہو گئے",
          "<p><b>آخری مفت پرنٹ نکل گیا، اب پرنٹ، PDF اور ہر ایکسپورٹ بند ہے</b>، پرانے شجرے کی دوبارہ پرنٹ بھی نہیں نکلے گی۔</p>"
          +"<p>آپ کے کیس سرور پر محفوظ ہیں اور اسکرین پر حساب چلتا رہے گا۔ 1000 روپے مہینے کی سبسکرپشن پر Redeem Code واٹس ایپ پر آئے گا، وہ درج کرتے ہی پورا مہینہ کھل جائے گا۔</p>", true);
      },400);
    }
  });
  /* stage two of Nastaleeq, on demand only — see SN_loadFullNastaleeq.
     Rao, 21 Dec 2026: "اس کو ہلکا کریں نا یہ تو کھل ہی نہیں رہا۔" The
     idle fetch eight seconds after opening was the heaviest thing the
     page did on its own: 5.4 MB down a phone connection, then the
     whole screen reshaped in the complete font, quite possibly while
     the camera was open. It never runs by itself now. Typing an Urdu
     name still asks for it, because that is the moment an uncommon
     name might need a shape the core does not carry — an email address
     or a card number does not — and the print tab, the preview and
     every export ask for themselves when they open, so paper keeps
     every shape it always had. */
  document.addEventListener("input",function(e){
    if(SN_FULL_FONT) return;
    var v=e.target && e.target.value;
    if(typeof v==="string" && /[؀-ۿݐ-ݿ]/.test(v)) SN_loadFullNastaleeq();
  });

  document.querySelectorAll("[data-tab]").forEach(function(t){
    t.addEventListener("click",function(){
      /* Rao, 20 Dec 2026: "شجرہ تلاش کریں میں جب ٹیب کو دوبارہ سے کلک
         کریں تو ٹیب بند بھی ہو جائے۔" The search is a visit, not a
         stage of the case, so its tab now works both ways: pressed
         while the search stands open, it closes the search and puts
         کیس اور وارثان back on screen exactly as it was left, with
         nothing typed into the case touched and the search keeping
         its own mode and query for the next visit. The other stages
         keep opening on a press and only opening, because closing
         the case somebody is filling in would leave an empty screen
         for no reason. The search's own handler below runs on the
         same press, so it is told this press was the closing one. */
      if(t.dataset.tab==="search" && t.getAttribute("aria-selected")==="true"){
        t.dataset.justClosed="1"; showTab("case"); return;
      }
      showTab(t.dataset.tab);
    });
  });
  document.querySelectorAll("[data-full-mode]").forEach(function(b){
    b.addEventListener("click",function(){
      applyFullMode(b.dataset.fullMode);
      var target=document.getElementById(fullMode==="read" ? "sheet" : "fullStage");
      target.scrollIntoView({block:"start"});
    });
  });
  /* turning a phone or dragging a window fires this dozens of times,
     and each one used to measure every name on the screen again. One
     refit once the size settles, with the first one straight away so
     the page never stands wrong while somebody waits. */
  var SN_resizeTimer=null, SN_resizeBusy=false;
  window.addEventListener("resize",function(){
    function run(){
      SN_resizeBusy=false;
      layoutFullSheet(); layoutDocPreview(); fitAyatLine();
      fitPeopleLines(); fitAreaTotal(); fitDeceasedNames(); fitMaslakNote();
    }
    if(!SN_resizeBusy){ SN_resizeBusy=true; requestAnimationFrame(run); }
    clearTimeout(SN_resizeTimer);
    SN_resizeTimer=setTimeout(run,180);
  });
  /* tap نمبردار، گواہ، کونسلر or چیئرمین and that is the word the PDF
     writes over the first signature */
  document.querySelectorAll("[data-w1-role]").forEach(function(b){
    b.addEventListener("click",function(){
      if(state.fields.w1Role===b.dataset.w1Role) return;
      state.fields.w1Role=b.dataset.w1Role;
      syncW1Role(); renderAll();
      toast("پی ڈی ایف پر پہلے دستخط کے اوپر اب "+w1Label()+" لکھا آئے گا");
    });
  });
  FIELD_IDS.forEach(function(k){
    var el=document.getElementById("c_"+k);
    el.addEventListener("input",function(){
      if(k==="death"){
        /* DD/MM/YYYY on screen, ISO in the case; an unfinished or
           impossible date counts as no date yet, never as another day */
        el.value=maskDmy(el.value);
        state.fields.death=isoFromDmy(el.value);
        updateDeathHint();
        renderAll();
        return;
      }
      state.fields[k]=el.value;
      if(k==="presentHeir") syncPresentHeirCnic();
      if(k==="kanal"||k==="marla"||k==="sqft"||k==="sqftTotal"||k==="marlaStd"||k==="marlaStdCustom"){
        /* the three parts stay as written and only کل مربع فٹ at the
           end moves; typing کل مربع فٹ itself splits it back into
           kanal, marla and square feet. A hand-typed marla standard
           counts the same way, so the total follows it as it is typed */
        convertArea(k==="sqftTotal" ? "total" : "parts");
        ["kanal","marla","sqft","sqftTotal"].forEach(function(a){
          if(a!==k) document.getElementById("c_"+a).value=state.fields[a]||"";
        });
      }
      renderAll();
      /* choosing مینوئل puts the cursor straight in the box it opened */
      if(k==="marlaStd" && el.value==="custom"){
        var ci=document.getElementById("c_marlaStdCustom");
        ci.focus(); ci.select();
      }
    });
  });
  document.querySelectorAll("#genderSeg button").forEach(function(b){
    b.addEventListener("click",function(){
      if(state.gender===b.dataset.g) return;
      state.gender=b.dataset.g;
      /* a husband cannot stay on a man's case, and the other way round */
      var before=state.people.length;
      state.people=state.people.filter(function(p){
        return !RELS[p.relation].gender || RELS[p.relation].gender===state.gender;
      });
      /* the heir being edited may be the one who just went, and the
         form would have kept editing somebody who no longer exists */
      if(editingId && !state.people.some(function(p){ return p.id===editingId })) resetPersonForm();
      syncForm(); renderAll();
      if(state.people.length!==before) toast("میاں بیوی والا رشتہ ہٹا دیا گیا ہے، نیا رشتہ شامل کر لیں");
    });
  });

  /* --- people --- */
  var msg=document.getElementById("personMsg");
  function resetPersonForm(){
    editingId=null;
    document.getElementById("p_name").value="";
    document.getElementById("p_husband").value="";
    setRefField("p_husbandField","husband");
    setCnicField(document.getElementById("p_cnic"),"","cnic");
    setCnicField(document.getElementById("p_refCnic"),"","cnic");
    document.getElementById("p_alive").value="alive";
    document.getElementById("btnAddPerson").textContent="شامل کریں";
    document.getElementById("btnCancelEdit").hidden=true;
    msg.textContent="";
    /* the relation stays where it was, so entering daughters one after
       another keeps the husband and father tabs standing there for
       each of them, while the choice itself starts fresh each time */
    syncHusbandFields();
  }
  function addPerson(){
    var name=document.getElementById("p_name").value.trim();
    var rel=document.getElementById("p_rel").value;
    var life=document.getElementById("p_alive").value;
    if(life!=="before" && life!=="after") life="alive";
    var alive=life!=="before";
    var cnicEl=document.getElementById("p_cnic");
    var cnic=cnicEl.value.trim(), cnicType=cnicTypeOf(cnic,cnicEl.dataset.cnicType);
    /* a husband or father belongs to a woman other than the بیوہ and to
       nobody else, and his separate card to a بیٹی alone — Rao, 20 Dec
       2026 — so nothing left in a hidden box rides onto a son, and a
       name or a card typed for a daughter never follows the relation
       over to the widow */
    var woman=isWomanRel(rel);
    var wr=(woman && rel!=="wife") ? refFieldValue("p_husbandField") : {refType:"husband",refName:""};
    var rc=rel==="daughter" ? cnicBoxValue(document.getElementById("p_refCnicField")) : {value:"",type:"cnic"};
    if(!name){ msg.textContent="پہلے نام لکھیں۔"; document.getElementById("p_name").focus(); return; }
    if(RELS[rel].max && !(rel==="wife" && life==="before")){
      var count=state.people.filter(function(p){
        return p.relation===rel && p.id!==editingId && (rel==="wife" ? lifeOf(p)!=="before" : true);
      }).length;
      if(count>=RELS[rel].max){
        msg.textContent = rel==="wife" ? "ایک وقت میں چار سے زیادہ بیوائیں نہیں ہو سکتیں۔"
                                       : RELS[rel].label+" صرف ایک ہی ہو سکتے ہیں۔";
        return;
      }
    }
    if(editingId){
      var p=state.people.find(function(x){return x.id===editingId});
      if(p){ p.name=name; p.relation=rel; p.life=life; p.alive=alive; p.cnic=cnic; p.cnicType=cnicType;
             p.refType=wr.refType; p.refName=wr.refName; p.refCnic=rc.value; p.refCnicType=rc.type; delete p.husband; }
      toast("ترمیم ہو گئی");
    } else {
      state.people.push({id:newId(),name:name,relation:rel,life:life,alive:alive,cnic:cnic,cnicType:cnicType,
        refType:wr.refType,refName:wr.refName,refCnic:rc.value,refCnicType:rc.type});
      toast(name+" شامل ہو گئے");
    }
    resetPersonForm(); renderAll();
    if(life==="after")
      msg.textContent=deceasedWord()+" کے بعد فوت شدہ کا حصہ اسی کے نام رہے گا، اس کی شاخ نہیں بنے گی کیونکہ اس کی وراثت الگ ہے۔";
    document.getElementById("p_name").focus();
  }
  document.getElementById("p_rel").addEventListener("change",syncHusbandFields);
  document.getElementById("b_gender").addEventListener("change",syncHusbandFields);
  document.querySelectorAll("[data-branch-child]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var parts=btn.dataset.branchChild.split(":");
      document.getElementById("b_gender").value=parts[0];
      branchChildMale=parts[1]==="male";
      syncHusbandFields();
      /* No jump into the name box. Rao, 20 Dec 2026: pressing one of
         these tabs drew a box around the name field ("اس کے گرد جو
         گھیرا آ رہا ہے یہ ختم کریں") and he asked for the behaviour
         of the tabs above, which simply choose. The press now only
         chooses the relation and renames its boxes; the name box
         opens when somebody taps the box itself, and on a phone the
         keyboard no longer covers the boxes they were looking at. */
    });
  });
  document.getElementById("btnAddBranchChild").addEventListener("click",function(){
    addPendingBranchChild(false);
  });
  ["b_childName","b_childHusband","b_childCnic","b_childRefCnic"].forEach(function(id){
    document.getElementById(id).addEventListener("keydown",function(e){
      if(e.key==="Enter"){ e.preventDefault(); addPendingBranchChild(false) }
    });
  });
  document.getElementById("p_alive").addEventListener("change",syncLifeHint);
  document.getElementById("btnAddPerson").addEventListener("click",addPerson);
  document.getElementById("btnCancelEdit").addEventListener("click",resetPersonForm);
  ["p_name","p_husband","p_cnic","p_refCnic"].forEach(function(id){
    document.getElementById(id).addEventListener("keydown",function(e){
      if(e.key==="Enter"){ e.preventDefault(); addPerson() }
    });
  });

  /* --- branches --- */
  document.getElementById("btnAddBranch").addEventListener("click",function(){
    var bmsg=document.getElementById("branchMsg");
    var name=document.getElementById("b_name").value.trim();
    if(!name){ bmsg.textContent="فوت شدہ اولاد کا نام لکھیں۔"; return; }
    addPendingBranchChild(true);
    if(!pendingBranchKids.length){
      bmsg.textContent="نیچے پوتا، پوتی، نواسا یا نواسی چن کر کم از کم ایک بچہ شامل کریں۔";
      document.getElementById("b_childName").focus(); return;
    }
    var maleKids=pendingBranchKids.filter(function(k){return k.male});
    var femaleKids=pendingBranchKids.filter(function(k){return !k.male});
    var sons=maleKids.map(function(k){return k.name});
    var daughters=femaleKids.map(function(k){return k.name});
    var bgender=document.getElementById("b_gender").value;
    var daughter=bgender==="daughter";
    var own=cnicBoxValue(document.getElementById("b_cnicField"));
    var bwr=daughter ? refFieldValue("b_husbandField") : {refType:"husband",refName:""};
    var brc=daughter ? cnicBoxValue(document.getElementById("b_refCnicField")) : {value:"",type:"cnic"};
    var wc=!daughter ? cnicBoxValue(document.getElementById("b_widowCnicField")) : {value:"",type:"cnic"};
    var sonDetails=maleKids.map(function(k){
      return {cnic:k.cnic,cnicType:k.cnicType};
    });
    var daughterRefs=femaleKids.map(function(k){
      return {cnic:k.cnic,cnicType:k.cnicType,refType:k.refType,refName:k.refName,
              refCnic:k.refCnic,refCnicType:k.refCnicType};
    });
    state.branches.push({id:newId("b"),name:name,gender:bgender,
      cnic:own.value,cnicType:own.type,
      refType:bwr.refType,refName:bwr.refName,refCnic:brc.value,refCnicType:brc.type,
      widow:daughter ? "" : document.getElementById("b_widow").value.trim(),
      widowCnic:wc.value,widowCnicType:wc.type,
      sons:sons,daughters:daughters,sonDetails:sonDetails,daughterRefs:daughterRefs});
    ["b_name","b_husband"].forEach(function(id){document.getElementById(id).value=""});
    setRefField("b_husbandField","husband"); clearBranchCardFields();
    resetBranchChildren(); syncBranchChildFields();
    bmsg.textContent=""; renderAll();
    toast(name+" کی شاخ شامل ہو گئی");
  });

  /* --- list buttons, goto, csv (delegated) --- */
  document.addEventListener("click",function(e){
    var t=e.target.closest("[data-del],[data-edit],[data-delbranch],[data-delbranchkid],[data-goto],[data-q],#btnCsv");
    if(!t) return;
    if(t.dataset.delbranchkid!=null){
      pendingBranchKids.splice(parseInt(t.dataset.delbranchkid,10),1);
      renderPendingBranchKids();
    } else if(t.dataset.del){
      state.people=state.people.filter(function(p){return p.id!==t.dataset.del});
      if(editingId===t.dataset.del) resetPersonForm();
      renderAll();
    } else if(t.dataset.delbranch){
      state.branches=state.branches.filter(function(b){return b.id!==t.dataset.delbranch});
      renderAll();
    } else if(t.dataset.edit){
      var p=state.people.find(function(x){return x.id===t.dataset.edit});
      if(!p) return;
      editingId=p.id;
      document.getElementById("p_name").value=p.name;
      document.getElementById("p_rel").value=p.relation;
      var wr=womanRef(p);
      document.getElementById("p_husband").value=wr.name;
      setRefField("p_husbandField",wr.type);
      document.getElementById("p_alive").value=lifeOf(p);
      syncHusbandFields();
      setCnicField(document.getElementById("p_cnic"),p.cnic||"",p.cnicType);
      setCnicField(document.getElementById("p_refCnic"),p.refCnic||"",p.refCnicType);
      document.getElementById("btnAddPerson").textContent="ترمیم محفوظ کریں";
      document.getElementById("btnCancelEdit").hidden=false;
      document.getElementById("p_name").focus();
      document.getElementById("p_name").scrollIntoView({behavior:"smooth",block:"center"});
    } else if(t.dataset.goto){
      showTab(t.dataset.goto);
    } else if(t.dataset.q){
      var parts=t.dataset.q.split(":"), delta=parseInt(parts[0],10), k=parts[1];
      var max=RELS[k].max||20;
      quick.counts[k]=Math.max(0,Math.min(max,(quick.counts[k]||0)+delta));
      renderQuick();
    } else if(t.id==="btnCsv"){ SN_gate("csv",function(){
      var c=window._calc;
      var rows=[["نام","رشتہ","حیثیت","شناختی کارڈ","خاوند / والد","خاوند / والد کا شناختی کارڈ","حصہ","سہام","کل سہام","فیصد","رقبہ (K · M · SQ FT)","کل مربع فٹ","مرلے کا معیار","وجہ"]];
      c.display.filter(function(d){return d.kind!=="branchChild"}).forEach(function(d){
        var r=c.results.get(d.id);
        rows.push([d.name,d.label,lifeLabel(d),d.cnic||"",refText(d),
          d.refCnic ? refLabel(d.refType)+": "+d.refCnic : "",fzero(r.share)?"":fstr(r.share),
          fzero(r.share)?"":(r.share.n*c.totalSihaam/r.share.d),c.totalSihaam,
          fzero(r.share)?"":pct(r.share),areaText(r.share),sqFtTotalText(r.share),standardText(),r.reason]);
      });
      if(totalSqFt()) rows.push(["کل","","","","","","1",c.totalSihaam,c.totalSihaam,"100%",
        totalAreaText(),sqFtTotalText(F(1)),standardText(),""]);
      download(caseFilename("csv"),"\ufeff"+rows.map(function(r){
        return r.map(function(x){
          var v=String(x);
          /* a name that starts with one of these would run as a
             formula when the file opens in Excel */
          if(/^[=+\-@\t\r]/.test(v)) v="'"+v;
          return '"'+v.replace(/"/g,'""')+'"';
        }).join(",");
      }).join("\r\n"),"text/csv;charset=utf-8");
      toast("CSV فائل ڈاؤن لوڈ ہو گئی");
      });
    }
  });

  /* --- quick calc --- */
  document.querySelectorAll("#quickGender button").forEach(function(b){
    b.addEventListener("click",function(){
      quick.gender=b.dataset.g;
      document.querySelectorAll("#quickGender button").forEach(function(x){
        x.setAttribute("aria-pressed", x===b?"true":"false");
      });
      renderQuick();
    });
  });
  document.getElementById("btnQuickClear").addEventListener("click",function(){
    quick.counts={}; renderQuick();
  });

  /* --- case file: new / example / save / open --- */
  var modal=document.getElementById("modalBg");
  /* anything at all entered, in the case or in a box still being typed
     in. نیا کیس used to look only at the name and the heirs, so a case
     with land, witnesses and a branch but no name yet was wiped
     without even asking */
  function anythingEntered(){
    var typed=FIELD_IDS.some(function(k){
      return k!=="marlaStd" && String(state.fields[k]||"").trim();
    }) || Object.keys(quick.counts).some(function(k){ return quick.counts[k] })
      || ["p_name","p_husband","p_cnic","p_refCnic","b_name","b_husband","b_cnic","b_refCnic","b_widow","b_widowCnic","b_childName","b_childHusband","b_childCnic","b_childRefCnic"].some(function(id){
           var el=document.getElementById(id); return el && el.value.trim();
         });
    return !!(state.people.length || state.branches.length || pendingBranchKids.length || typed);
  }
  document.getElementById("btnNew").addEventListener("click",function(){
    if(!anythingEntered()){ clearWholeScreen(); return; }
    modalAction="new";
    document.getElementById("modalYes").textContent="ہاں، نیا کیس شروع کریں";
    document.getElementById("modalTitle").textContent="نیا کیس شروع کریں؟";
    document.getElementById("modalText").textContent=
      "موجودہ کیس اس اسکرین سے ہٹ جائے گا۔ اگر بعد میں چاہیے تو پہلے کیس سرور پر محفوظ کر لیں، پھر ”کیس کھولیں“ سے وہی کیس واپس لا کر کام وہیں سے جاری ہو جائے گا۔";
    modal.classList.add("show");
  });
  document.getElementById("modalNo").addEventListener("click",function(){ modal.classList.remove("show") });
  /* One clear-the-screen routine behind both نیا کیس and RESET: the case
     itself, the heir and branch boxes still being typed in, and the quick
     calculator's counts, so nothing from the last case is left standing
     anywhere. */
  function clearWholeScreen(){
    state=blankCase(); SN_CASE_ID=null; resetPersonForm();
    ["b_name","b_husband"].forEach(function(id){
      document.getElementById(id).value="";
    });
    document.getElementById("b_gender").value="son"; setRefField("b_husbandField","husband"); clearBranchCardFields(); resetBranchChildren(); syncHusbandFields();
    quick={gender:"male",counts:{}};
    document.querySelectorAll("#quickGender button").forEach(function(b){
      b.setAttribute("aria-pressed", b.dataset.g==="male" ? "true":"false");
    });
    document.getElementById("tutorialGuide").hidden=true;
    syncForm(); renderAll(); renderQuick(); showTab("case");
  }
  /* RESET, as Rao settled it on 20 Dec 2026: the filled-in case is the
     Tutorial's setting and nothing more, so RESET empties every entry
     with it, the deceased and the whole shajra, the land and its 500
     kanal, the mauza, the khewat, the witnesses, the boxes still being
     typed in and the quick calculator's counts. What stays is only the
     software's own preference, the paper size,
     and of course the Muhammadan Law references, which were never case
     data to begin with. Tutorial brings the example back whenever he
     wants it, and no older example stands anywhere in the software. */
  function resetShajra(){
    var paper=state.fields.paperSize;
    state=blankCase(); SN_CASE_ID=null;
    if(paper) state.fields.paperSize=paper;
    resetPersonForm();
    ["b_name","b_husband"].forEach(function(id){
      document.getElementById(id).value="";
    });
    document.getElementById("b_gender").value="son"; setRefField("b_husbandField","husband"); clearBranchCardFields(); resetBranchChildren(); syncHusbandFields();
    quick={gender:"male",counts:{}};
    document.querySelectorAll("#quickGender button").forEach(function(b){
      b.setAttribute("aria-pressed", b.dataset.g==="male" ? "true":"false");
    });
    document.getElementById("tutorialGuide").hidden=true;
    syncForm(); renderAll(); renderQuick(); showTab("case");
  }
  var modalAction="new";
  document.getElementById("modalYes").addEventListener("click",function(){
    modal.classList.remove("show");
    if(modalAction==="reset"){ resetShajra(); toast("سب انٹریاں خالی ہو گئی ہیں"); }
    else if(modalAction==="close"){ resetShajra(); toast("شجرہ بند ہو گیا ہے، خالی اسکرین سامنے ہے"); }
    else if(modalAction==="doctutorial"){ openDocTutorial(); return; }
    else clearWholeScreen();
    document.getElementById("c_name").focus();
  });
  /* RESET asks first whenever anything is entered, and says so plainly
     when the screen is already empty. */
  document.getElementById("btnReset").addEventListener("click",function(){
    if(!anythingEntered()){
      resetShajra(); toast("سب خانے پہلے ہی خالی ہیں"); return;
    }
    modalAction="reset";
    document.getElementById("modalTitle").textContent="RESET — سب انٹریاں خالی کریں؟";
    document.getElementById("modalText").textContent=
      "Tutorial سمیت ساری انٹریاں خالی ہو جائیں گی: متوفی اور پورا شجرہ، قوم، تاریخِ وفات، رقبہ، موضع، کھیوٹ، گواہ اور تیز کیلکولیٹر۔ صرف کاغذ کا سائز اور قانون کے حوالے ویسے ہی رہیں گے۔ مثال دوبارہ چاہیے ہو تو Tutorial دبا دیں، اور اگر یہ کیس بعد میں چاہیے تو پہلے کیس سرور پر محفوظ کر لیں۔";
    document.getElementById("modalYes").textContent="ہاں، RESET کریں";
    modal.classList.add("show");
  });
  /* Rao, 20 Dec 2026: بند کر دیں beside a found shajra closes it and
     brings the same empty RESET screen back in front of him, so the
     next family starts from a blank form rather than from somebody
     else's record. It runs resetShajra() itself, never a second
     idea of blank, and it only asks first when something is actually
     entered on screen, because a saved record stays safe on the
     server either way and only unsaved typing can be lost. */
  window.SN_closeShajra=function(){
    if(!anythingEntered()){
      resetShajra(); toast("شجرہ بند ہو گیا ہے، خالی اسکرین سامنے ہے");
      document.getElementById("c_name").focus(); return;
    }
    modalAction="close";
    document.getElementById("modalTitle").textContent="شجرہ بند کر دیں؟";
    document.getElementById("modalText").textContent=
      "یہ شجرہ اس اسکرین سے بند ہو جائے گا اور وہی خالی RESET والی اسکرین سامنے آ جائے گی۔ سرور پر محفوظ ریکارڈ جوں کا توں رہے گا، صرف وہ انٹریاں جائیں گی جو ابھی محفوظ نہیں کیں۔ اگر یہ کام بعد میں چاہیے تو پہلے کیس سرور پر محفوظ کر لیں۔";
    document.getElementById("modalYes").textContent="ہاں، بند کر دیں";
    modal.classList.add("show");
  };
  document.getElementById("btnExample").addEventListener("click",function(){
    state=exampleCase(); SN_CASE_ID=null; resetPersonForm(); syncForm(); renderAll();
    /* the example lives on tab 1, so pressing Tutorial from the tree
       or the print sheet used to change the case out of sight */
    document.getElementById("tutorialGuide").hidden=false;
    showTab("case");
    toast("Tutorial کھل گیا ہے، ظہیر احمد خاں ولد چودھری رشید احمد خان کا شجرہ مثال کے طور پر بھرا ہوا ہے");
  });
  /* Rao's settled decision stands over the HTML's file buttons: a
     case goes straight to the server, into the admin cloud, and the
     customer gets no file of their data. The hidden file box stays
     only so a backup the admin hands back can be read in through the
     same rebuild every server record goes through, size check and
     all, exactly as the HTML checks a file. */
  document.getElementById("btnSave").addEventListener("click",function(){ SN_save() });
  document.getElementById("btnSaveCaseEnd").addEventListener("click",function(){ SN_saveFromEnd() });
  SN_wireWitnessLookup(); SN_wirePresentHeirMobile();
  var fileInput=document.getElementById("fileInput");
  document.getElementById("btnOpen").addEventListener("click",function(){
    showTab("account");
    if(SN_ME) SN_loadCases(); else toast("اپنے کیس سرور سے لانے کے لیے پہلے لاگ اِن کریں");
  });
  fileInput.addEventListener("change",function(){
    var file=fileInput.files[0]; if(!file) return;
    if(file.size>2097152){ fileInput.value=""; toast("یہ فائل بہت بڑی ہے، کیس فائل اتنی بڑی نہیں ہوتی"); return; }
    var reader=new FileReader();
    reader.onload=function(){
      try{
        var data=JSON.parse(reader.result);
        SN_applyCase(data.state||data);
        SN_CASE_ID=null; resetPersonForm(); showTab("case");
        toast("کیس کھل گیا ہے");
      }catch(err){ toast("یہ فائل اس سافٹ ویئر کی کیس فائل نہیں لگتی"); }
      fileInput.value="";
    };
    reader.readAsText(file);
  });

  /* --- tree + print outputs --- */
  document.getElementById("btnTreePrint").addEventListener("click",function(){ showTab("print") });
  document.getElementById("btnTreeSvg").addEventListener("click",function(){
    if(!window._calc.display.length){ toast("پہلے وارثان شامل کریں"); return; }
    SN_gate("tree-svg",function(){
    download(caseFilename("svg"),
      '<?xml version="1.0" encoding="UTF-8"?>\n'+treeSvg(window._calc,true,true),
      "image/svg+xml;charset=utf-8");
    toast("شجرے کی تصویر ڈاؤن لوڈ ہو گئی");
    });
  });
  /* Rao, 20 Dec 2026: "درخواست، پرنٹ شیٹ اور بیانِ حلفی کے پرنٹ
     کرنے کا بٹن بھی ساتھ دے دیں۔" Until now every paper went out
     as a file the customer had to find, open and print by hand.
     Each paper now carries its own print button beside its
     download, and both go through the very same gate and the very
     same standalone paper, so the print and the file can never
     disagree about the shajra, the paper size or the free count.

     The button opens that paper in a window of its own and the
     paper asks for the printer itself once its Nastaleeq has
     landed and the one-page fit has been measured again, because
     printing this app's own page would drag the banner, the tabs
     and the desk around the preview into the job, and inside the
     Muse app the page cannot open a printer dialog at all. The
     blank window is opened inside the click itself, before the
     server is asked, since a browser only trusts a window the
     customer's own tap opened; if the gate refuses, the window is
     closed again rather than left blank. When no window is
     allowed at all, as in the phone app, the same paper downloads
     instead with the print request already inside it, so opening
     the file in a browser brings the printer dialog straight up,
     and the toast says exactly that instead of pretending a
     printer was reached. */
  /* The font travels inside the paper, Rao 20 Dec 2026: "پی ڈی ایف
     ڈاؤن لوڈ کرتے ہیں تو اس کے اندر مسئلہ آ رہا ہے۔" Half of that was
     the phone layout reaching the page, and this was the rest. The
     file carried the style but not the font, so its own copy of
     Jameel Noori Nastaleeq pointed at an assets folder that is not
     beside a downloaded file, and the browser fell through to a CDN
     copy of several megabytes. Offline, or on a slow connection, or
     with the print window opening before that arrived, the paper was
     measured and printed in whatever serif the machine happened to
     have — wrong shaping, wrong heights, and a fit worked out on
     neither.

     That first fix put the small core Nastaleeq inside the file, and
     Rao's printout the same evening showed why that was wrong:
     "شجرہ، درخواست، بیانِ حلفی سے جب پرنٹ کرتے ہیں تو کچھ تحریر
     غائب ہو جاتی ہے، حروف بھی غائب ہو جاتے ہیں۔" His screenshot
     has بخدمت standing as مت and عنوان as ان. Nastaleeq draws
     whole syllables, so the core copy, which carries only a few
     hundred of the font's 19,222 shapes, keeps the shaping rules
     that ask for a syllable like بخ or عنو while the outline
     itself is not in the file — and a browser draws a shape it
     has no outline for as blank space, never as a fallback
     letter. On screen nobody saw it for long, because the page
     swaps --urdu over to the complete font once that lands, but
     the paper carried the core and only the core, so every
     syllable outside the core vanished from the print and the
     PDF while the words around it stood complete.

     The complete Nastaleeq travels inside every paper now, the
     شجرہ, the درخواست and the بیانِ حلفی alike, with Amiri
     beside it for the Arabic. The file is a few megabytes the
     heavier for it, and that is the honest price of a paper
     where no letter can be missing: any name a customer types,
     however uncommon, has its shapes in the file itself, with
     no connection and no installed font needed on the machine
     that prints it. The core is never embedded as a fallback,
     because a core in the file is exactly the fault above; if
     the complete font's bytes cannot be read at all, the paper
     keeps the style's own @font-face, whose CDN copy is also
     the complete font, rather than going out with holes in it.
     The file waits for its font before it measures or asks for
     the printer, so the fit and the print both happen in the
     real Nastaleeq. */
  var SN_FONT_CSS=null;
  function SN_embeddedFonts(){
    if(SN_FONT_CSS) return SN_FONT_CSS;
    function face(name,url,extra){
      function once(){
        return fetch(url,{cache:"force-cache"}).then(function(r){
          if(!r.ok) throw new Error("font");
          return r.arrayBuffer();
        });
      }
      /* one plain retry: the complete font is already in the
         browser's cache by the time a paper is made, so this
         normally reads from disk, and a connection that dropped
         the first read should not cost the paper its font */
      return once().catch(function(){ return fetch(url).then(function(r){
        if(!r.ok) throw new Error("font");
        return r.arrayBuffer();
      }) }).then(function(buf){
        var bytes=new Uint8Array(buf), bin="";
        for(var i=0;i<bytes.length;i+=32768)
          bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+32768));
        return '@font-face{font-family:"'+name+'";src:url(data:font/woff2;base64,'
          +btoa(bin)+') format("woff2");'+extra+'}';
      },function(){ return "" });
    }
    var css=(window._appCss||"");
    var urls=[], um, ure=/url\("([^"]+)"\)/g;
    while((um=ure.exec(css))) urls.push(um[1]);
    function pick(test){
      for(var i=0;i<urls.length;i++) if(test(urls[i])) return /^https?:/.test(urls[i]) ? urls[i] : "assets/"+urls[i];
      return "";
    }
    /* the complete font, never the core: the core's url carries
       "Nastaleeq-core", the complete copy is the other Nastaleeq
       woff2 the style names, and the CDN woff behind them is
       left alone because the paper wants bytes it can carry */
    var full=pick(function(u){ return /Nastaleeq/.test(u) && !/core/.test(u) && /\.woff2/.test(u) });
    var amiri=pick(function(u){ return /AmiriQuran/.test(u) && /\.woff2/.test(u) });
    SN_FONT_CSS=Promise.all([
      full ? face("Jameel Noori Nastaleeq",full,
                  "font-weight:400 700;font-style:normal;font-display:block;size-adjust:155%") : "",
      amiri ? face("Amiri Quran",amiri,
                   "font-weight:400;font-style:normal;font-display:block") : ""
    ]).then(function(parts){
      var out=parts.filter(Boolean).join("\n");
      if(!out){ SN_FONT_CSS=null; return "" }
      return "\n/* the paper's own complete font, inside the file */\n"+out+"\n";
    },function(){ SN_FONT_CSS=null; return "" });
    return SN_FONT_CSS;
  }
  /* the paper, with its font in it; the gate has already said yes by
     the time this runs, so nothing here can change what was counted */
  function SN_paperFile(make){
    return Promise.all([SN_loadFullNastaleeq(),window._SN_loadCss()]).then(function(){ return SN_embeddedFonts() })
      .then(function(fonts){
        var f=make();
        if(fonts){
          /* the style's own @font-face for a family the file now
             carries comes out altogether, so no browser can pick
             the small core copy, a half-installed local face or a
             CDN copy that has not arrived over the complete font
             sitting in the file. Which of two same-named faces a
             browser prefers is its own business; one face per
             family is not. --urdu is pointed at that one face
             too, because the sheet's tree and every line of the
             paper read their font from it. */
          var hasNastaleeq=fonts.indexOf('font-family:"Jameel Noori Nastaleeq"')>=0;
          var hasAmiri=fonts.indexOf('font-family:"Amiri Quran"')>=0;
          f.html=f.html.replace(/@font-face\{[^{}]*\}/g,function(rule){
            if(hasNastaleeq && /Jameel Noori Nastaleeq/.test(rule)) return "";
            if(hasAmiri && /Amiri Quran/.test(rule)) return "";
            return rule;
          });
          if(hasNastaleeq)
            fonts+=':root{--urdu:"Jameel Noori Nastaleeq",serif}\n';
          f.html=f.html.replace("</style></head>", fonts+"</style></head>");
        }
        return f;
      },function(){ return make() });
  }
  function autoPrintHtml(html){
    /* the paper waits for its own Nastaleeq, measures itself in it,
       and only then asks for the printer; a font that never arrives
       still prints after a few seconds rather than leaving a window
       sitting there */
    var s='<scr'+'ipt>(function(){'
      +'var done=false;'
      +'function go(){ if(done) return; done=true;'
      +' if(typeof fitSheetToPaper==="function") fitSheetToPaper();'
      +' setTimeout(function(){ window.focus(); window.print() },350) }'
      +'setTimeout(go,15000);'
      +'if(document.fonts&&document.fonts.load){'
      +' Promise.all(['
      +'  document.fonts.load(\'400 24px "Jameel Noori Nastaleeq"\',"بخدمت عنوان شجرہ نسب درخواست بیان حلفی").catch(function(){}),'
      +'  document.fonts.load(\'400 24px "Amiri Quran"\',"بسم الله").catch(function(){})])'
      +'  .then(function(){ return document.fonts.ready },function(){})'
      +'  .then(go,go); }'
      +'else window.addEventListener("load",go); })();</scr'+'ipt>';
    return html.replace("</body></html>", s+"</body></html>");
  }
  function gatedPrint(kind, make){
    if(needMaslak()) return;
    var win=null;
    try{ win=window.open("","_blank") }catch(e){ win=null }
    if(win){
      try{
        win.document.write('<!doctype html><html lang="ur" dir="rtl"><head><meta charset="utf-8">'
          +'<title>پرنٹ</title></head><body style="font-family:serif;text-align:center;'
          +'padding:48px 20px;font-size:20px">پرنٹ تیار ہو رہا ہے…</body></html>');
        win.document.close();
      }catch(e){}
    }
    var used=false;
    var done=SN_gate(kind,function(){
      used=true;
      return SN_paperFile(make).then(function(f){
      var html=autoPrintHtml(f.html);
      if(win && !win.closed){
        var url=URL.createObjectURL(new Blob([html],{type:"text/html;charset=utf-8"}));
        win.location.href=url;
        setTimeout(function(){ URL.revokeObjectURL(url) },120000);
        toast("پرنٹ کی کھڑکی کھل گئی ہے، وہاں پرنٹر اور وہی کاغذ دیکھ لیں جو یہاں چنا ہے");
      }else{
        download(f.filename, html, "text/html;charset=utf-8");
        toast("اس ایپ کے اندر سے پرنٹر کی کھڑکی نہیں کھلتی، اس لیے پرنٹ والی فائل ڈاؤن لوڈ کر دی ہے۔ اسے براؤزر میں کھولیں، پرنٹ کی کھڑکی خود آ جائے گی");
      }
      });
    });
    if(done && done.then) done.then(function(){
      if(!used && win && !win.closed) win.close();
    });
  }
  /* Rao, 20 Dec 2026, a minute after the print buttons: "پرنٹ بٹن
     دباتے ہی پریویو بھی دینا چاہیے تاکہ پیج کی ایڈجسٹمنٹ نظر
     آئے۔" So a print button no longer sends anything anywhere by
     itself. It opens the very page that will print, at the chosen
     paper's real size and margins with the one-page fit already
     applied, and the line over it says plainly how the page
     adjusted: which paper, that it stands on one page, and how
     far the type eased down to do it. لیگل and اے فور sit in the
     preview itself, so changing the paper shows the new
     adjustment at once instead of sending the customer back to
     the tab, and بڑا کر کے دیکھیں fills the width for reading the
     small print. The بیانِ حلفی is never fitted, so its preview
     tells the other truth: the two and a half blank inches, and a dashed
     line where a long family runs onto a second plain page.

     The preview itself is free, like every other look at the
     screen, because the count belongs to the output. Only اب یہی
     صفحہ پرنٹ کریں and the download beside it go through the
     gate, with the same standalone paper the tab's own buttons
     make, so what was previewed is exactly what goes out. */
  var ppKind="sheet", ppMode="page";
  var PP_TITLES={sheet:"پرنٹ پریویو — پرنٹ شیٹ",
                 application:"پرنٹ پریویو — درخواست",
                 affidavit:"پرنٹ پریویو — بیانِ حلفی"};
  function ppSource(){
    return document.getElementById(ppKind==="sheet" ? "sheet"
      : ppKind==="affidavit" ? "affidavitSheet" : "applicationSheet");
  }
  function ppMake(){
    return ppKind==="sheet" ? makeSheetFile() : makeDocFile(ppKind);
  }
  function ppGateKind(){ return ppKind==="sheet" ? "print" : ppKind }
  function renderPrintPreview(){
    var stage=document.getElementById("ppStage");
    if(!stage || document.getElementById("printPreview").hidden) return;
    refreshMadeWhen();
    var src=ppSource();
    /* the documents preview on the Legal page they print on, Rao
       20 Dec 2026, with the same one-page fit; only the shajra
       sheet follows the لیگل / اے فور picker */
    var ppSize=ppKind==="sheet" ? paperSize() : "legal";
    if(ppKind!=="sheet") src.dataset.paper="legal";
    if(ppKind==="sheet") fitSheetToPaper(); else fitSheetToPaper(src);
    var fit=parseFloat(src.style.getPropertyValue("--sheet-fit"))||1;
    var paper=PAPER_PX[ppSize], margin=paper.m||FULL_MARGIN;
    document.getElementById("ppTitle").textContent=PP_TITLES[ppKind];
    document.querySelectorAll("[data-pp-paper]").forEach(function(b){
      b.setAttribute("aria-pressed", b.dataset.ppPaper===ppSize ? "true" : "false");
      var seg=b.closest(".pp-seg"); if(seg) seg.hidden=ppKind!=="sheet";
    });
    document.querySelectorAll("[data-pp-mode]").forEach(function(b){
      b.setAttribute("aria-pressed", b.dataset.ppMode===ppMode ? "true" : "false");
    });
    var sheet=document.getElementById("ppSheet"), pg=document.getElementById("ppPage");
    sheet.className="sheet paper-layout"
      +(ppKind==="affidavit" ? " affidavit-sheet" : ppKind==="application" ? " app-sheet" : "");
    sheet.dataset.paper=ppSize;
    /* The paper itself, and only the paper. The shajra used to come
       here with its screen-only strips still on it — the Tutorial
       sample line above all — while the fit and the file both take
       them out, so the preview stood a line taller than the page it
       was previewing and drew its red second-page line under a sheet
       that fits. A preview that disagrees with the paper is worse
       than none, so all three read the same copy now. */
    sheet.innerHTML=docPaperHtml(src);
    pg.style.transform="none";
    pg.style.width=paper.w+"px";
    pg.style.padding=margin+"px";
    /* laid out at the width the fit measured, in millimetres, rather
       than at a pixel width worked out again here: Legal's text width
       is 195.9 mm, which is 740.4 px, and this used to say 740, so
       the preview wrapped its lines a hair earlier than the paper and
       stood a little taller than the sheet it was showing */
    sheet.style.width=(src.style.getPropertyValue("--sheet-layout-width")||((paper.w-margin*2)/fit)+"px");
    sheet.style.setProperty("--sheet-fit",fit);
    sheet.style.zoom=fit;
    var contentH=sheet.getBoundingClientRect().height;
    var needed=contentH+margin*2, pageH=Math.max(paper.h, needed);
    pg.style.height=pageH+"px";
    var spill=needed>paper.h+2;
    var br=document.getElementById("ppBreak");
    br.hidden=!spill;
    if(spill) br.style.top=paper.h+"px";
    var pct=Math.round(fit*100);
    document.getElementById("ppStatus").innerHTML=
      "کاغذ "+paper.label+' <span dir="ltr">'+paper.en+"</span> · مارجن "
      +(ppSize==="a4" ? "8" : "10")+' <span dir="ltr">mm</span> · '
      +(spill
          ? "مواد بہت زیادہ ہے اس لیے باقی دوسرے صفحے پر جائے گا، سرخ لکیر وہی جگہ ہے"
          : ppKind==="affidavit"
            ? "اوپر ڈھائی انچ اسٹامپ پیپر کے لیے خالی ہیں اور سارا بیان لیگل کے اسی ایک صفحے پر فٹ ہے، حروف "+pct+"٪ پر ایڈجسٹ ہوئے ہیں"
            : ppKind==="application"
              ? "درخواست لیگل کے ایک ہی صفحے پر فٹ ہے، حروف "+pct+"٪ پر ایڈجسٹ ہوئے ہیں اور چوڑائی پوری ہے"
              : "ایک ہی صفحے پر فٹ ہے، حروف "+pct+"٪ پر ایڈجسٹ ہوئے ہیں اور چوڑائی پوری ہے")
      +"۔ یہی صفحہ پرنٹر سے نکلے گا۔"
      /* Rao's own print window, 20 Dec 2026, had Headers and footers
         ticked, which is where the date at the top and the blob:
         address at the foot of his page came from. That tick is not
         ours to set from inside a page, so the preview says it
         plainly where he is about to press print, and says to leave
         Scale and Margins alone, because the fit already accounts
         for both. */
      +' <span class="pp-dialog">پرنٹ کی کھڑکی میں <b dir="ltr">Headers and footers</b> کا نشان ہٹا دیں، ورنہ اوپر تاریخ اور نیچے فائل کا پتہ بھی چھپ جائے گا، اور <b dir="ltr">Scale</b> اور <b dir="ltr">Margins</b> کو <b dir="ltr">Default</b> پر ہی رہنے دیں، کاغذ خود '+(ppSize==="a4"?"A4":"Legal")+' منتخب ہو جائے گا۔</span>';
    var roomW=Math.max(200, stage.clientWidth-28);
    var roomH=Math.max(200, stage.clientHeight-28);
    var scale=roomW/paper.w;
    if(ppMode==="page") scale=Math.min(scale, roomH/pageH);
    scale=Math.max(scale,.08);
    pg.style.transform="scale("+scale+")";
    var holder=document.getElementById("ppHolder");
    holder.style.width=Math.round(paper.w*scale)+"px";
    holder.style.height=Math.round(pageH*scale)+"px";
  }
  function openPrintPreview(kind){
    if(needMaslak()) return;
    ppKind=kind; ppMode="page";
    var ov=document.getElementById("printPreview");
    ov.hidden=false;
    document.body.style.overflow="hidden";
    document.getElementById("ppStage").scrollTop=0;
    renderPrintPreview();
    /* Nastaleeq may still be landing on a slow phone, and the fit
       is only exact once it has, so the preview measures again */
    SN_loadFullNastaleeq().then(function(){ renderPrintPreview() });
    if(document.fonts && document.fonts.ready)
      document.fonts.ready.then(function(){ renderPrintPreview() });
    document.getElementById("ppClose").focus();
  }
  function closePrintPreview(){
    document.getElementById("printPreview").hidden=true;
    document.body.style.overflow="";
  }
  document.getElementById("ppClose").addEventListener("click", closePrintPreview);
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape" && !document.getElementById("printPreview").hidden)
      closePrintPreview();
  });
  document.querySelectorAll("[data-pp-paper]").forEach(function(b){
    b.addEventListener("click",function(){
      if(paperSize()===b.dataset.ppPaper) return;
      applyPaperSize(b.dataset.ppPaper);
      fitSheetToPaper();
      var app=document.getElementById("applicationSheet");
      if(app) fitSheetToPaper(app);
      applyFullMode(fullMode); layoutDocPreview();
      renderPrintPreview();
    });
  });
  document.querySelectorAll("[data-pp-mode]").forEach(function(b){
    b.addEventListener("click",function(){
      ppMode=b.dataset.ppMode==="width" ? "width" : "page";
      document.getElementById("ppStage").scrollTop=0;
      renderPrintPreview();
    });
  });
  document.getElementById("ppPrint").addEventListener("click",function(){
    gatedPrint(ppGateKind(), ppMake);
  });
  document.getElementById("ppDownload").addEventListener("click",function(){
    SN_gate(ppGateKind(),function(){
      return SN_paperFile(ppMake).then(function(f){
        download(f.filename, f.html, "text/html;charset=utf-8");
        toast("فائل ڈاؤن لوڈ ہو گئی ہے، اسے کھول کر پرنٹ یا PDF کر لیں");
      });
    });
  });
  var ppResize=null;
  window.addEventListener("resize",function(){
    clearTimeout(ppResize);
    ppResize=setTimeout(renderPrintPreview,150);
  });
  function makeSheetFile(){
    var css=(window._appCss||"");
    /* no photograph on the paper any more, so nothing travels inside
       the file; the date and time at its foot are the moment this
       sheet is being created, stamped now and kept as they are */
    refreshMadeWhen();
    /* screen-only strips do not travel in the file either, the same
       lock the درخواست and the بیانِ حلفی already had */
    var sheetHtml=docPaperHtml(document.getElementById("sheet"));
    fitSheetToPaper();
    var sheetEl=document.getElementById("sheet"), paper=paperSize();
    var fit=sheetEl.style.getPropertyValue("--sheet-fit")||"1";
    var paperWidth=paper==="a4"?"194mm":"195.9mm";
    var layoutWidth=sheetEl.style.getPropertyValue("--sheet-layout-width")||paperWidth;
    var html='<!doctype html>\n<html lang="ur" dir="rtl"><head><meta charset="utf-8">'
      +'<title>'+esc("شجرہ نسب - "+(field("name")||""))+'</title>'
      +'<link href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Marcellus&display=swap" rel="stylesheet">'
      +'<style>'+css+'\nbody{background:#fff;padding:0}.sheet{box-shadow:none;border:0}'
      +'@media print{@page{size:'+PAPER_NAMES[paper]+';margin:'+(paper==="a4"?"8mm":"10mm")+'}}</style></head>'
      +'<body oncopy="return false" oncut="return false" oncontextmenu="return false" onselectstart="return false" ondragstart="return false">'
      +'<div class="sheet paper-layout" id="sheet" data-paper="'+paper+'" style="--sheet-fit:'+fit+';--paper-width:'+paperWidth+';--sheet-layout-width:'+layoutWidth+'">'+sheetHtml+'</div>'
      /* the file refits itself for the paper it was made for, so it still
         lands on one page when the machine printing it has different fonts
         from the one that made it */
      +'<scr'+'ipt>'+fitSheetToPaper.toString()
      +'\nfitSheetToPaper();'
      +'\nif(document.fonts&&document.fonts.load)document.fonts.load(\'400 24px "Jameel Noori Nastaleeq"\',"شجرہ نسب").then(function(){return document.fonts.ready},function(){}).then(fitSheetToPaper,fitSheetToPaper);'
      +'\nwindow.addEventListener("beforeprint",fitSheetToPaper);'
      +'\n</scr'+'ipt></body></html>';
    return {html:html, paper:paper,
      filename:caseFilename("html").replace(/\.html$/," - "+PAPER_NAMES[paper]+".html")};
  }
  document.getElementById("btnDownloadSheet").addEventListener("click",function(){
    if(needMaslak()) return;
    SN_gate("print",function(){
      return SN_paperFile(makeSheetFile).then(function(f){
        download(f.filename, f.html, "text/html;charset=utf-8");
        toast(f.paper==="a4"
          ? "A4 پرنٹ فائل ڈاؤن لوڈ ہو گئی، اسے کھول کر براؤزر سے پرنٹ یا PDF کر لیں"
          : "لیگل پرنٹ فائل ڈاؤن لوڈ ہو گئی، اسے کھول کر براؤزر سے پرنٹ یا PDF کر لیں");
      });
    });
  });
  document.getElementById("btnPrintSheet").addEventListener("click",function(){
    openPrintPreview("sheet");
  });

  /* --- درخواست اور بیانِ حلفی, Rao 20 Dec 2026 -------------------
     The tabs inside the print tab, the handful of boxes the two
     papers need beyond the shajra, the Tutorial sample of both,
     and a PDF / print file for whichever paper is standing open.
     Both files go through the same server gate as the sheet, so
     the free count covers the whole case and not one page of it,
     and the Tutorial sample stays free the way the Tutorial
     sheet always has. */
  document.querySelectorAll("[data-doc-view]").forEach(function(b){
    b.addEventListener("click",function(){ showDocView(b.dataset.docView); });
  });
  document.querySelectorAll("[data-doc-preview]").forEach(function(b){
    b.addEventListener("click",function(){
      docPreviewMode=b.dataset.docPreview==="width" ? "width" : "page";
      document.querySelectorAll("[data-doc-preview]").forEach(function(x){
        x.setAttribute("aria-pressed", x===b ? "true" : "false");
      });
      layoutDocPreview();
      document.getElementById("docStage").scrollIntoView({block:"start"});
    });
  });
  [["app_halqa","halqa","c_halqa"],["app_circle","circle","c_circle"],
   ["app_presentHeir","presentHeir","c_presentHeir"],
   ["app_presentHeirParentage","presentHeirParentage",""],
   ["app_presentHeirAge","presentHeirAge",""],
   ["app_presentHeirMobile","presentHeirMobile","c_presentHeirMobile"]].forEach(function(t){
    var el=document.getElementById(t[0]);
    el.addEventListener("input",function(){
      state.fields[t[1]]=el.value;
      if(t[2]) document.getElementById(t[2]).value=el.value;
      if(t[1]==="presentHeir") syncPresentHeirCnic();
      renderAll();
    });
  });
  [["app_noWill","affNoWill"],["app_noDispute","affNoDispute"]].forEach(function(pair){
    document.getElementById(pair[0]).addEventListener("change",function(){
      if(this.checked) state.fields[pair[1]]="1"; else delete state.fields[pair[1]];
      renderAll();
    });
  });
  document.getElementById("app_frc").addEventListener("change",function(){
    if(this.checked) state.fields.frc="1"; else delete state.fields.frc;
    renderAll();
  });
  document.getElementById("app_deathCert").addEventListener("change",function(){
    if(this.checked) state.fields.deathCert="1"; else delete state.fields.deathCert;
    renderAll();
  });
  document.getElementById("app_newspaperAd").addEventListener("change",function(){
    if(this.checked) state.fields.newspaperAd="1"; else delete state.fields.newspaperAd;
    renderAll();
  });
  document.getElementById("app_presentHeirCnic").addEventListener("input",function(){
    this.value=formatCnic(this.value,"cnic");
    state.fields.presentHeirCnic=this.value;
    var card=document.getElementById("c_presentHeirCnic");
    setCnicField(card,this.value); persistCnicField(card);
    state.fields.presentHeirCnic=this.value;
    renderAll();
  });
  /* the sample Rao asked to see, both papers on the Tutorial case.
     The Tutorial carries عتیق احمد خان as its حاضر وارث in the case
     itself now (Rao, 20 Dec 2026), so the sample needs no filling
     of its own; the empty-box guard below stays only for a Tutorial
     whose box somebody has cleared by hand before asking for the
     papers, and no identity card is made up for him either way. */
  function openDocTutorial(){
    if(!SN_isTutorial()){
      state=exampleCase(); SN_CASE_ID=null; resetPersonForm();
      document.getElementById("tutorialGuide").hidden=false;
    }
    if(!field("presentHeir")) state.fields.presentHeir="عتیق احمد خان (بیٹا)";
    syncForm(); renderAll(); showTab("print");
    showDocView(docView==="sheet" ? "application" : docView);
    toast("Tutorial پر دونوں کا نمونہ تیار ہے، درخواست اور بیانِ حلفی کے ٹیب بدل کر دونوں دیکھ لیں");
    document.getElementById("docStage").scrollIntoView({block:"start"});
  }
  document.getElementById("btnDocTutorial").addEventListener("click",function(){
    if(SN_isTutorial() || !(field("name") || state.people.length || state.branches.length)){ openDocTutorial(); return; }
    modalAction="doctutorial";
    document.getElementById("modalTitle").textContent="Tutorial کا نمونہ کھولیں؟";
    document.getElementById("modalText").textContent=
      "اسکرین پر اس وقت ایک اصل کیس بھرا ہوا ہے، اور Tutorial کھلتے ہی اس کی جگہ مثال والا خاندان آ جائے گا۔ اگر یہ کیس بعد میں چاہیے تو پہلے اسے سرور پر محفوظ کر لیں، پھر نمونہ دیکھیں۔ محفوظ ریکارڈ کو کچھ نہیں ہوگا۔";
    document.getElementById("modalYes").textContent="ہاں، نمونہ دکھائیں";
    modal.classList.add("show");
  });
  /* Rao, 20 Dec 2026, and he settled it the other way in the end:
     "ان پیج ورڈ آپشن نہ لگائیں کاپی کا ہم نے آپشن دینا ہی نہیں ہے۔
     اور پی ڈی ایف پر بھی کاپی رائٹ ہو تاکہ پی ڈی ایف سے بھی متن
     کاپی نہ کر سکے۔" So no paper offers a copy, an InPage or a
     Word option at all — the شجرہ, the درخواست and the بیانِ حلفی
     go out as print and PDF only, each carrying Rao's copyright
     line at its foot. The papers themselves refuse selection,
     copy and the right-click menu, here and inside the downloaded
     print file alike. That stops the ordinary copy a man would
     try; no browser-made PDF can promise more than that, because
     the PDF still holds its own text layer, and the software does
     not claim otherwise anywhere. */
  ["copy","cut","contextmenu","selectstart","dragstart"].forEach(function(ev){
    document.addEventListener(ev,function(e){
      if(e.target && e.target.closest && e.target.closest(".sheet")) e.preventDefault();
    });
  });
  function makeDocFile(kind){
      var css=(window._appCss||"");
      refreshMadeWhen();
      var el=document.getElementById(kind==="affidavit" ? "affidavitSheet" : "applicationSheet");
      /* Legal, always, Rao 20 Dec 2026, and fitted to its one page
         whichever paper the shajra sheet was left on */
      var paper="legal";
      el.dataset.paper="legal";
      fitSheetToPaper(el);
      var fit=el.style.getPropertyValue("--sheet-fit")||"1";
      var paperWidth="195.9mm";
      var layoutWidth=el.style.getPropertyValue("--sheet-layout-width")||paperWidth;
      var title=(kind==="affidavit" ? "بیانِ حلفی" : "درخواست انتقالِ وراثت")
        +" - "+(field("name")||"");
      var html='<!doctype html>\n<html lang="ur" dir="rtl"><head><meta charset="utf-8">'
        +'<title>'+esc(title)+'</title>'
        +'<link href="https://fonts.googleapis.com/css2?family=Amiri+Quran&family=Marcellus&display=swap" rel="stylesheet">'
        +'<style>'+css+'\nbody{background:#fff;padding:0}.sheet{box-shadow:none;border:0}'
        +(kind==="affidavit"
            ? '\n@media screen{.sheet.affidavit-sheet{max-width:820px;padding:26px 34px 34px}}' : "")
        /* the file carries the whole app style, and that style hides
           #sheet whenever a document tab stands open in the software
           — in this file the document itself is #sheet, so without
           the line below the downloaded درخواست and بیانِ حلفی
           printed blank however well they looked on screen. That,
           with the desk staying hidden in the software's own print,
           was the whole of Rao's "پرنٹ پر مسئلہ کر رہے ہیں". */
        +'@media print{@page{size:Legal;margin:10mm}'
        +'body.print-doc-application #sheet,body.print-doc-affidavit #sheet{display:block !important}'
        +'section[data-pane]{display:block !important}}</style></head>'
        +'<body class="'+(kind==="affidavit"?"print-doc-affidavit":"print-doc-application")+'" oncopy="return false" oncut="return false" oncontextmenu="return false" onselectstart="return false" ondragstart="return false">'
        +'<div class="sheet paper-layout '+(kind==="affidavit"?"affidavit-sheet":"app-sheet")
        +'" id="sheet" data-paper="'+paper+'" style="--sheet-fit:'+fit
        +';--paper-width:'+paperWidth+';--sheet-layout-width:'+layoutWidth+'">'
        +docPaperHtml(el)+'</div>'
        /* either paper refits itself to its one Legal page on
           whatever machine prints it, exactly like the sheet; the
           stamp blank and the ticket box divide by the fit, so four
           inches of stamp and two and a half of ticket are still
           themselves off that printer */
        +'<scr'+'ipt>'+fitSheetToPaper.toString()
        +'\nfitSheetToPaper();'
        +'\nif(document.fonts&&document.fonts.load)document.fonts.load(\'400 24px "Jameel Noori Nastaleeq"\',"شجرہ نسب").then(function(){return document.fonts.ready},function(){}).then(function(){fitSheetToPaper()},function(){fitSheetToPaper()});'
        +'\nwindow.addEventListener("beforeprint",function(){fitSheetToPaper()});'
        +'\n</scr'+'ipt>'
        +'</body></html>';
      return {html:html, paper:paper,
        filename:title.replace(/[\\/:*?"<>|]/g,"").trim()+" - "+PAPER_NAMES[paper]+".html"};
  }
  document.getElementById("btnDownloadDoc").addEventListener("click",function(){
    var kind=docView==="affidavit" ? "affidavit" : "application";
    if(needMaslak()) return;
    SN_gate(kind,function(){
      return SN_paperFile(function(){ return makeDocFile(kind) }).then(function(f){
        download(f.filename, f.html, "text/html;charset=utf-8");
        toast(kind==="affidavit"
          ? "بیانِ حلفی کی لیگل فائل ڈاؤن لوڈ ہو گئی، اسے کھول کر PDF بنا لیں یا اسٹامپ پیپر پر پرنٹ کریں، اوپر ڈھائی انچ خالی رہیں گے اور سارا بیان ایک صفحے پر آئے گا"
          : "درخواست کی لیگل فائل ڈاؤن لوڈ ہو گئی، اسے کھول کر براؤزر سے پرنٹ یا PDF کر لیں، ساری درخواست لیگل کے ایک صفحے پر آئے گی");
      });
    });
  });
  /* whichever of the two papers is standing open is the one this
     button prints, and its label says which, so the درخواست and
     the بیانِ حلفی each have their print button where Rao asked
     for it without a third paper hiding behind a menu */
  document.getElementById("btnPrintDoc").addEventListener("click",function(){
    openPrintPreview(docView==="affidavit" ? "affidavit" : "application");
  });
});

/* ---------- the section's own tab holds its instructions ----------
   Rao, 20 Dec 2026: the heading tab itself is the button.
   فوت شدہ بیٹے یا بیٹی کی اولاد, وارثان اور رشتے دار شامل کریں,
   ترکہ، یعنی جو تقسیم ہونا ہے, اولاد شامل کریں, گواہان, خلاصہ
   and every other section that owns a detailed instruction
   works the same way — one click on the heading brings the
   instruction out underneath it and the heading changes colour
   while it is out, a second click hides it and the colour goes
   back. Consecutive notes under one heading share that one
   toggle. The first instruction on the form, جو خانے ابھی معلوم
   نہیں, has no heading over it, so Rao's small ہدایات tab stands
   over it instead, as it does for the few other notes that
   belong to no heading and for admin-only notes, whose tab must
   stay as hidden from customers as the note itself. This keeps
   watching the page, because the summary, the shares and the
   server screens write their instructions for themselves each
   time they render; a note the user has opened stays open when
   its screen redraws, and the choice is remembered on this
   device. Short live lines are not instructions and stay in
   sight — "اس مسئلے میں عول ہوا ہے", "سرور سے کیس لا رہا ہوں…" —
   the confirmation dialog keeps its words, and the Tutorial
   panel stays open because the user has just asked for it. */
(function(){
  var seq=0, openKeys={}, groupOf={};
  try{
    (JSON.parse(localStorage.getItem("sn-open-hints")||"[]")||[]).forEach(function(k){ openKeys[k]=1 });
  }catch(e){}
  function remember(){
    try{ localStorage.setItem("sn-open-hints",JSON.stringify(Object.keys(openKeys))) }catch(e){}
  }
  var ARROW='<svg class="hint-toggle-arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
    +'<path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="2.6" '
    +'stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function makeGroup(key){
    var g={key:key,hints:[],btn:null,heading:null,open:!!openKeys[key]};
    g.paint=function(){
      g.hints.forEach(function(h){ h.hidden=!g.open });
      if(g.btn){
        g.btn.setAttribute("aria-expanded",g.open?"true":"false");
        g.btn.setAttribute("aria-controls",g.hints.map(function(h){return h.id}).join(" "));
      }
      if(g.heading) g.heading.classList.toggle("hint-open",g.open);
    };
    g.toggle=function(){
      g.open=!g.open;
      if(g.open) openKeys[key]=1; else delete openKeys[key];
      remember(); g.paint();
    };
    return g;
  }
  function headingButton(g,heading){
    g.heading=heading;
    heading.classList.add("hint-heading");
    var plaque=heading.parentElement && heading.parentElement.classList.contains("panel")
      && (heading.tagName==="H2" || heading===heading.parentElement.firstElementChild);
    if(!plaque) heading.classList.add("hint-heading-plain");
    var btn=document.createElement("button");
    btn.type="button";
    btn.className="hint-head-toggle";
    var text=document.createElement("span");
    text.className="hint-head-text";
    while(heading.firstChild) text.appendChild(heading.firstChild);
    var cue=document.createElement("span");
    cue.className="hint-head-cue no-print";
    cue.innerHTML='<span>ہدایات</span>'+ARROW;
    btn.appendChild(text); btn.appendChild(cue);
    heading.appendChild(btn);
    btn.addEventListener("click",g.toggle);
    return btn;
  }
  function pillButton(g,hint){
    var btn=document.createElement("button");
    btn.type="button";
    btn.className="hint-toggle no-print"+(hint.classList.contains("admin-only")?" admin-only":"");
    btn.setAttribute("aria-label","ہدایات");
    btn.innerHTML='<span class="hint-toggle-word">ہدایات</span>'+ARROW;
    btn.addEventListener("click",g.toggle);
    hint.parentNode.insertBefore(btn,hint);
    return btn;
  }
  function fold(hint){
    if(!hint || hint.dataset.hintTab || hint.id==="modalText") return;
    if(hint.closest("#tutorialGuide")) return;
    var text=(hint.textContent||"").replace(/\s+/g," ").trim();
    if(text.length<50) return;
    hint.dataset.hintTab="1";
    if(!hint.id) hint.id="sn-hint-"+(++seq);
    var prev=hint.previousElementSibling;
    /* a second note straight under the first belongs to the same
       heading, so the one toggle carries both */
    if(prev && prev.classList && prev.classList.contains("hint") && groupOf[prev.id]
       && prev.classList.contains("admin-only")===hint.classList.contains("admin-only")){
      var shared=groupOf[prev.id];
      shared.hints.push(hint); groupOf[hint.id]=shared; shared.paint();
      return;
    }
    var g=makeGroup(text.slice(0,90));
    g.hints.push(hint); groupOf[hint.id]=g;
    var heading=(prev && /^H[1-4]$/.test(prev.tagName) && !prev.classList.contains("hint-heading")
      && !hint.classList.contains("admin-only")) ? prev : null;
    g.btn=heading ? headingButton(g,heading) : pillButton(g,hint);
    g.paint();
  }
  function scan(root){
    if(!root || root.nodeType!==1) return;
    if(root.classList && root.classList.contains("hint")) fold(root);
    if(root.querySelectorAll) root.querySelectorAll(".hint").forEach(fold);
  }
  scan(document.body);
  new MutationObserver(function(muts){
    muts.forEach(function(mu){ mu.addedNodes.forEach(scan) });
  }).observe(document.body,{childList:true,subtree:true});
})();

/* ---------- finding an old shajra again, the demo ----------
   Rao asked for the demo first and his OK before it stays for
   good, so the tab says ڈیمو and the demo record is the Tutorial
   family, clearly labelled, with an obviously dummy card number
   (00000-0000000-0) on it purely so the card search can be tried
   before the database holds real cases. Nothing invented enters
   a real record: opening the demo loads the Tutorial exactly as
   it stands. The real search runs on the server whenever the
   user is logged in, over their own cases, or over the whole
   database for the admin. */
(function(){
  var DEMO_CARD="00000-0000000-0";
  function digits(s){ return String(s||"").replace(/[۰-۹]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹".indexOf(d)}).replace(/[^\d]/g,"") }
  function demoHit(query){
    var s=exampleCase(), f=s.fields;
    var people=[{name:f.name,role:"متوفی",cnic:""},{name:f.father,role:"متوفی کے والد",cnic:""}]
      .concat(s.people.map(function(p){
        return {name:p.name, role:(RELS[p.relation]||{}).label||"وارث",
                cnic:p.name==="عتیق احمد خان" ? DEMO_CARD : ""};
      }));
    var q=nameKey(query), toks=q.split(" ").filter(Boolean), qd=digits(query), matches=[];
    people.forEach(function(p){
      var card=digits(p.cnic);
      if(qd.length>=6 && card && (card===qd || card.indexOf(qd)>=0))
        matches.push({name:p.name,role:p.role,cnic:p.cnic,by:"شناختی کارڈ"});
      var key=nameKey(p.name);
      if(toks.length && key && toks.every(function(tk){
           return key.split(" ").some(function(w){ return w.indexOf(tk)===0 || tk.indexOf(w)===0 }) }))
        matches.push({name:p.name,role:p.role,cnic:p.cnic,by:"نام"});
    });
    if(qd && qd===digits(f.intiqal))
      matches.unshift({name:f.name,role:"متوفی",cnic:"",by:"انتقال نمبر"});
    if(!matches.length) return null;
    return {demo:true, id:0, title:"مثال والا ریکارڈ — Tutorial والا خاندان", updatedAt:0, ownerEmail:"",
      deceased:f.name, father:f.father, death:f.death, matches:matches.slice(0,6),
      heirs:people.slice(1).map(function(p){return p.name+" ("+p.role+")"}),
      reference:{intiqal:f.intiqal,khewat:f.khewat,mauza:f.mauza,hadbast:f.hadbast,
                 tehsil:f.tehsil,district:f.district,caste:f.caste}};
  }
  function refHtml(r,hit){
    var bits=[];
    if(r.intiqal) bits.push("<b>انتقال نمبر:</b> "+esc(r.intiqal));
    if(r.khewat) bits.push("<b>کھیوٹ / کھاتہ:</b> "+esc(r.khewat));
    if(r.mauza) bits.push("<b>موضع / چک:</b> "+esc(r.mauza));
    if(r.hadbast) bits.push("<b>حدبست:</b> "+esc(r.hadbast));
    if(r.tehsil) bits.push("<b>تحصیل:</b> "+esc(r.tehsil));
    if(r.district) bits.push("<b>ضلع:</b> "+esc(r.district));
    if(r.caste) bits.push("<b>قوم:</b> "+esc(r.caste));
    bits.push(hit.demo ? "<b>ریکارڈ:</b> Tutorial والی مثال، اصل ڈیٹا بیس نہیں"
                       : "<b>محفوظ ہوا:</b> <span dir=\"ltr\">"+dmyOf(hit.updatedAt)+"</span>");
    if(hit.ownerEmail) bits.push("<b>اکاؤنٹ:</b> <span dir=\"ltr\">"+esc(hit.ownerEmail)+"</span>");
    return '<div class="search-ref"><b>پچھلے انتقال کا حوالہ</b> · '+bits.join(" · ")+"</div>";
  }
  function hitHtml(hit,i){
    return '<div class="search-hit">'
      +'<div class="search-hit-head"><span class="search-hit-name">'+esc(hit.deceased||hit.title||"بے نام کیس")+"</span>"
      +(hit.father?'<span class="search-hit-father">ولد '+esc(hit.father)+"</span>":"")
      +(hit.demo?'<span class="demo-tag">مثال</span>':"")+"</div>"
      +'<div class="search-try" style="margin-top:6px">'+hit.matches.map(function(mm){
          return '<span class="search-match">'+esc(mm.by)+" سے ملا: "+esc(mm.name)
            +(mm.role?"، "+esc(mm.role):"")
            +(mm.cnic?' · <span dir="ltr">'+esc(mm.cnic)+"</span>":"")+"</span>";
        }).join("")+"</div>"
      +(hit.heirs.length?'<p class="search-heirs"><b>شجرے میں:</b> '+esc(hit.heirs.join("، "))+"</p>":"")
      +refHtml(hit.reference,hit)
      +'<div class="row-actions">'
      +'<button class="btn small" type="button" data-search-open="'+i+'">پورا شجرہ کھولیں</button>'
      +'<button class="btn ghost small" type="button" data-search-copy="'+i+'">اسی سے نیا شجرہ بنائیں</button>'
      +'<button class="btn ghost small search-close-btn" type="button" data-search-close="'+i+'">بند کر دیں</button>'
      +"</div></div>";
  }
  var lastHits=[];
  async function openHit(hit,copy){
    try{
      if(hit.demo){
        state=exampleCase(); SN_CASE_ID=null;
        if(copy){ state.fields.intiqal=""; state.tutorial=false; }
        syncForm(); renderAll();
        document.getElementById("tutorialGuide").hidden=!!copy;
        showTab("case");
        toast(copy ? "مثال والے شجرے کی نقل کھل گئی ہے، انتقال نمبر خالی کر دیا ہے تاکہ نیا نمبر درج ہو سکے"
                   : "مثال والا شجرہ پورا واپس کھل گیا ہے");
        return;
      }
      var r=await SN_api().getCase({token:SN_TOKEN,id:hit.id});
      SN_applyCase(JSON.parse(r.dataJson));
      if(copy){
        SN_CASE_ID=null; state.fields.intiqal=""; syncForm(); renderAll();
      } else SN_CASE_ID=r.id;
      showTab("case");
      toast(copy ? "پرانے شجرے کی نقل کھل گئی ہے، پرانا ریکارڈ جوں کا توں رہے گا اور انتقال نمبر نیا درج ہوگا"
                 : "پورا شجرہ ڈیٹا بیس سے واپس کھل گیا ہے");
    }catch(e){ toast(SN_err(e)) }
  }
  /* Rao, 20 Dec 2026: the search says what it is searching by before
     anything is typed. One tab searches by name, one by identity
     card, and the intiqal number keeps its own tab because the
     patwari often remembers only that. The card tab is a real card
     box, not a plain text box with a card typed into it: he types
     digits only and the dashes land by themselves in the same
     00000-0000000-0 grouping every card box in the software uses,
     through formatCnic() itself, so the search and the case can
     never disagree about what a card number looks like. Backspace
     just after a dash takes the digit before it, and the caret goes
     back after the same digit it was after, exactly as the case
     fields behave. */
  var searchMode="name", searchModeOpen=true;
  /* The same press-again-to-close Rao asked for on the search tab,
     for the tabs inside it: نام سے، شناختی کارڈ سے، انتقال نمبر سے.
     Pressing the open one again folds the box, the example chips
     and any results away and leaves the three tabs standing on
     their own, none of them pressed; pressing any tab opens it
     again, on that tab. Nothing is searched or cleared by closing,
     so a query somebody meant to keep is still in its box when the
     tab comes back — switching tabs still clears it, as it always
     did, because a name is not a card number. */
  function showSearchBody(open){
    searchModeOpen=!!open;
    var pane=document.querySelector('[data-pane="search"]'); if(!pane) return;
    [".search-box",".search-try","#searchScope","#searchResults"].forEach(function(sel){
      var el=pane.querySelector(sel); if(el) el.hidden=!searchModeOpen;
    });
    pane.querySelectorAll("[data-search-mode-tab]").forEach(function(b){
      var on=searchModeOpen && b.dataset.searchModeTab===searchMode;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-expanded", on ? "true" : "false");
    });
  }
  var SEARCH_MODES={
    name:{label:"متوفی یا کسی وارث کا نام", placeholder:"مثلاً ظہیر احمد",
      hint:"متوفی، بیٹے، بیٹی یا شجرے میں درج کسی بھی وارث کے نام سے تلاش ہوگی۔"},
    cnic:{label:"شناختی کارڈ نمبر", placeholder:"00000-0000000-0",
      hint:"صرف ہندسے لکھیں، ڈیش خود لگتے جائیں گے — کل 13 ہندسے۔"},
    intiqal:{label:"انتقال نمبر", placeholder:"مثلاً 1253",
      hint:"وہی انتقال نمبر لکھیں جو کیس محفوظ کرتے وقت درج کیا تھا۔"}
  };
  function searchBox(){ return document.getElementById("searchQuery") }
  function refreshSearchHint(){
    var hint=document.getElementById("searchModeHint"); if(!hint) return;
    if(searchMode!=="cnic"){ hint.textContent=SEARCH_MODES[searchMode].hint;
      hint.classList.remove("ok"); return; }
    var n=cnicDigits(searchBox().value).length;
    hint.classList.toggle("ok", n===13);
    hint.textContent = n===13 ? "✓ 13 ہندسے مکمل ہیں، ڈیش لگ گئے ہیں"
      : n ? n+" از 13 ہندسے درج ہیں، ڈیش خود لگتے جائیں گے"
          : SEARCH_MODES.cnic.hint;
  }
  function setSearchMode(mode, keep){
    searchMode=SEARCH_MODES[mode] ? mode : "name";
    document.querySelectorAll("[data-search-mode-tab]").forEach(function(b){
      b.setAttribute("aria-pressed", b.dataset.searchModeTab===searchMode ? "true" : "false");
    });
    var box=searchBox(), m=SEARCH_MODES[searchMode];
    document.getElementById("searchLabel").textContent=m.label;
    box.placeholder=m.placeholder;
    box.classList.toggle("search-cnic", searchMode==="cnic");
    box.classList.toggle("search-num", searchMode==="intiqal");
    box.setAttribute("inputmode", searchMode==="name" ? "text" : "numeric");
    if(searchMode==="name") box.removeAttribute("dir"); else box.setAttribute("dir","ltr");
    box.maxLength = searchMode==="cnic" ? 15 : 120;   /* 13 digits plus the two dashes */
    if(!keep) box.value="";
    if(searchMode==="cnic") box.value=formatCnic(box.value,"cnic");
    refreshSearchHint();
    showSearchBody(true);
  }
  /* بند کر دیں: the result leaves the screen with the query that
     found it, and the software goes back to the empty RESET form,
     so nobody starts the next family on top of the last one. */
  function closeSearch(){
    document.getElementById("searchResults").innerHTML="";
    document.getElementById("searchScope").innerHTML="";
    searchBox().value=""; lastHits=[]; refreshSearchHint();
    if(window.SN_closeShajra) window.SN_closeShajra(); else showTab("case");
  }
  async function run(){
    var box=document.getElementById("searchQuery"), out=document.getElementById("searchResults"),
        scope=document.getElementById("searchScope"), q=box.value.trim();
    if(searchMode==="cnic"){
      if(cnicDigits(q).length<6){
        out.innerHTML='<div class="empty">شناختی کارڈ نمبر لکھیں، ڈیش خود لگ جائیں گے۔ پورا نمبر 13 ہندسوں کا ہوتا ہے، تلاش کے لیے کم از کم 6 ہندسے لکھیں۔</div>';
        box.focus(); return;
      }
      q=formatCnic(q,"cnic"); box.value=q; refreshSearchHint();
    } else if(q.length<2){
      out.innerHTML='<div class="empty">'
        +(searchMode==="intiqal" ? "انتقال نمبر لکھ کر تلاش کریں۔"
                                 : "متوفی یا کسی وارث کا نام لکھ کر تلاش کریں۔")+'</div>';
      box.focus(); return;
    }
    out.innerHTML='<p class="hint">ڈھونڈ رہا ہوں…</p>';
    var hits=[], note="";
    var demo=demoHit(q); if(demo) hits.push(demo);
    if(SN_TOKEN){
      try{
        var r=await SN_api().searchCases({token:SN_TOKEN,query:q});
        hits=hits.concat(r.results);
        note=r.scope==="admin"
          ? "ایڈمن لاگ اِن ہے، اس لیے پورا ڈیٹا بیس دیکھا گیا: "+r.searched+" محفوظ کیس، مثال والا ریکارڈ اس کے علاوہ ہے۔"
          : "آپ کے اپنے "+r.searched+" محفوظ کیس دیکھے گئے، مثال والا ریکارڈ اس کے علاوہ ہے۔ کسی اور کا ڈیٹا تلاش میں نہیں آتا۔";
      }catch(e){ note=esc(SN_err(e)); }
    } else {
      note="ابھی لاگ اِن نہیں، اس لیے صرف مثال والا ریکارڈ دیکھا گیا ہے۔ اصل ڈیٹا بیس کی تلاش لاگ اِن کے بعد چلے گی، گاہک کو صرف اپنے کیس ملیں گے اور ایڈمن کو سارا ڈیٹا بیس۔";
    }
    scope.innerHTML=note;
    lastHits=hits;
    out.innerHTML=hits.length ? hits.map(hitHtml).join("")
      : '<div class="empty">اس نام، کارڈ یا انتقال نمبر سے کوئی شجرہ نہیں ملا۔ نام کی املا دیکھ لیں، یا کسی اور وارث کے نام سے آزمائیں، کیونکہ شجرے میں درج ہر بندے سے تلاش ہوتی ہے۔'
        +'<div class="row-actions"><button class="btn ghost small search-close-btn" type="button" data-search-close="">بند کر دیں</button></div></div>';
    out.querySelectorAll("[data-search-open]").forEach(function(b){
      b.addEventListener("click",function(){ openHit(lastHits[+b.dataset.searchOpen],false) }) });
    out.querySelectorAll("[data-search-copy]").forEach(function(b){
      b.addEventListener("click",function(){ openHit(lastHits[+b.dataset.searchCopy],true) }) });
    out.querySelectorAll("[data-search-close]").forEach(function(b){
      b.addEventListener("click",closeSearch) });
  }
  document.addEventListener("DOMContentLoaded",function(){
    var btn=document.querySelector('[data-tab="search"]');
    if(btn) btn.addEventListener("click",function(){
      if(btn.dataset.justClosed){ delete btn.dataset.justClosed; return; }
      showTab("search");
      document.getElementById("searchScope").innerHTML=SN_TOKEN
        ? "لاگ اِن ہے، تلاش اصل ڈیٹا بیس پر چلے گی اور مثال والا ریکارڈ بھی ساتھ رہے گا۔"
        : "لاگ اِن کے بغیر مثال والا ریکارڈ پر آزما سکتے ہیں۔ اصل ڈیٹا بیس کی تلاش لاگ اِن کے بعد چلے گی۔";
    });
    document.getElementById("btnSearchGo").addEventListener("click",run);
    document.querySelectorAll("[data-search-mode-tab]").forEach(function(b){
      b.addEventListener("click",function(){
        if(searchModeOpen && b.dataset.searchModeTab===searchMode){
          showSearchBody(false); return;
        }
        var same=b.dataset.searchModeTab===searchMode;
        setSearchMode(b.dataset.searchModeTab, same);
        if(!same){
          document.getElementById("searchResults").innerHTML="";
          document.getElementById("searchScope").innerHTML="";
        }
        searchBox().focus();
      }) });
    var box=searchBox();
    box.addEventListener("keydown",function(e){
      if(e.key==="Enter"){ e.preventDefault(); run(); return; }
      if(searchMode!=="cnic") return;
      var caret=box.selectionStart;
      if(caret==null||caret!==box.selectionEnd) return;
      if(e.key==="Backspace"&&caret>1&&box.value[caret-1]==="-"){
        e.preventDefault();
        box.value=box.value.slice(0,caret-2)+box.value.slice(caret);
        box.setSelectionRange(caret-2,caret-2);
        box.dispatchEvent(new Event("input",{bubbles:true}));
      } else if(e.key==="Delete"&&box.value[caret]==="-"){
        e.preventDefault();
        box.value=box.value.slice(0,caret)+box.value.slice(caret+2);
        box.setSelectionRange(caret,caret);
        box.dispatchEvent(new Event("input",{bubbles:true}));
      }
    });
    box.addEventListener("input",function(e){
      if(searchMode==="cnic"){
        var raw=box.value;
        var caret=box.selectionStart==null ? raw.length : box.selectionStart;
        var before=Math.min(cnicDigits(raw.slice(0,caret)).length, 13);
        var formatted=formatCnic(raw,"cnic");
        if(formatted!==raw){
          box.value=formatted;
          var pos=0, seen=0;
          while(pos<formatted.length&&seen<before){ if(/\d/.test(formatted[pos])) seen++; pos++; }
          if(e.inputType&&e.inputType.indexOf("insert")===0&&formatted[pos]==="-") pos++;
          try{ box.setSelectionRange(pos,pos) }catch(err){}
        }
      }
      refreshSearchHint();
    });
    setSearchMode("name", true);
    document.querySelectorAll("[data-search-try]").forEach(function(b){
      b.addEventListener("click",function(){
        setSearchMode(b.dataset.searchChipMode||"name", true);
        searchBox().value = searchMode==="cnic"
          ? formatCnic(b.dataset.searchTry,"cnic") : b.dataset.searchTry;
        refreshSearchHint(); run(); }) });
  });
})();

/* ================================================================
   Tab 9, رجسٹری — synced from the admin/live 4.1 build, 23 Dec 2026.
   Pressing رجسٹری opens the بیع، ہبہ، تملیک اور وقف form over the
   whole screen; the بند کریں button (or pressing رجسٹری again, or
   Escape) closes it back to the tab that was open before. Closing
   only hides the full screen, so the form keeps everything typed
   in it. The form itself is assets/registry-form.html and travels
   only when the tab is first pressed.
   ================================================================ */
(function(){
  var overlay=null, frame=null, open=false, returnTab="case", bodyOverflow="";
  function buildOverlay(){
    var root=document.createElement("div");
    root.className="registry-fullscreen";
    root.setAttribute("role","dialog");
    root.setAttribute("aria-modal","true");
    root.setAttribute("aria-label","رجسٹری — بیع، ہبہ، تملیک اور وقف فارم");
    root.hidden=true;
    var bar=document.createElement("div");
    bar.className="registry-fullscreen-bar";
    var title=document.createElement("span");
    title.className="registry-fullscreen-title";
    title.textContent="9 رجسٹری — بیع، ہبہ، تملیک اور وقف فارم";
    var off=document.createElement("button");
    off.type="button";
    off.className="registry-off-btn";
    off.textContent="بند کریں ✕";
    off.setAttribute("aria-label","رجسٹری فارم بند کریں");
    off.addEventListener("click",function(){ closeRegistry(); });
    bar.appendChild(title); bar.appendChild(off);
    frame=document.createElement("iframe");
    frame.className="registry-frame";
    frame.title="رجسٹری — بیع، ہبہ، تملیک اور وقف فارم";
    frame.src="assets/registry-form.html";
    root.appendChild(bar); root.appendChild(frame);
    document.body.appendChild(root);
    return root;
  }
  function openRegistry(previousTab){
    if(previousTab && previousTab!=="registry") returnTab=previousTab;
    if(!overlay) overlay=buildOverlay();
    if(open) return;
    open=true;
    bodyOverflow=document.documentElement.style.overflow;
    document.documentElement.style.overflow="hidden";
    overlay.hidden=false;
    var off=overlay.querySelector(".registry-off-btn");
    if(off) off.focus({preventScroll:true});
  }
  function closeRegistry(){
    if(!overlay || !open) return;
    open=false;
    overlay.hidden=true;
    document.documentElement.style.overflow=bodyOverflow;
    if(typeof window.showTab==="function") window.showTab(returnTab);
    var tab=document.querySelector('[data-tab="registry"]');
    if(tab) tab.focus({preventScroll:true});
  }
  document.addEventListener("DOMContentLoaded",function(){
    var tabBeforeRegistry="case";
    var registryTab=document.querySelector('[data-tab="registry"]');
    if(!registryTab) return;
    registryTab.addEventListener("click",function(){
      var selected=document.querySelector('[data-tab][aria-selected="true"]');
      if(selected && selected.dataset.tab && selected.dataset.tab!=="registry")
        tabBeforeRegistry=selected.dataset.tab;
    },true);
    registryTab.addEventListener("click",function(){
      if(open) closeRegistry(); else openRegistry(tabBeforeRegistry);
    });
    window.addEventListener("message",function(event){
      var data=event.data;
      if(data && data.type==="sn-registry-refresh" && frame){
        try{ frame.contentWindow.location.reload(); }
        catch(e){ frame.src="assets/registry-form.html"; }
      }
    });
    document.addEventListener("keydown",function(event){
      if(open && event.key==="Escape") closeRegistry();
    });
  });
})();
