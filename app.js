const proxy = ""; // Optional deployed worker URL
const $ = id => document.getElementById(id);
const classes = {
 Priest:["Discipline","Holy","Shadow"], Paladin:["Holy","Protection","Retribution"],
 Warrior:["Arms","Fury","Protection"], "Death Knight":["Blood","Frost","Unholy"],
 Druid:["Balance","Feral Combat","Restoration"], Shaman:["Elemental","Enhancement","Restoration"],
 Hunter:["Beast Mastery","Marksmanship","Survival"], Mage:["Arcane","Fire","Frost"],
 Warlock:["Affliction","Demonology","Destruction"], Rogue:["Assassination","Combat","Subtlety"]
};
const gems = {
 "Runed Cardinal Ruby":["Spell power",23], "Quick King's Amber":["Haste rating",20],
 "Brilliant King's Amber":["Intellect",20], "Rigid King's Amber":["Hit rating",20],
 "Bold Cardinal Ruby":["Strength",20], "Delicate Cardinal Ruby":["Agility",20],
 "Fractured Cardinal Ruby":["Armor penetration rating",20],
 "Bright Cardinal Ruby":["Attack power",40], "Solid Majestic Zircon":["Stamina",30],
 None:["",0]
};
const enchants = {"Superior Spellpower":["Spell power",30],"Greater Assault":["Attack power",50],
 "Major Stamina":["Stamina",40],None:["",0]};
const names = new Map(sample.equipment.map(i=>[i.item,i.name]));
let player;
function options(id,values){
 $(id).replaceChildren(...values.map(v=>new Option(v,v)));
}
function link(label,url){
 const a=document.createElement("a");
 a.textContent=label;
 a.href="https://www.wowhead.com/wotlk/"+url;
 a.target="_blank";
 a.rel="noopener";
 return a;
}
function parseProfile(html){
 const name=html.match(/class="name">\s*([a-z]+)/i)?.[1];
 const level=html.match(/Level\s+(\d+)\s+([a-z ]+),\s*([a-z]+)/i);
 const kind=Object.keys(classes).find(k=>level?.[2].endsWith(k));
 if(!name || !kind || level[1]!=="80") throw Error("Use the full source of a level 80 Warmane profile.");
 const talents=[...html.matchAll(/([A-Za-z ]+?)\s*<span class="value">(\d+\s*\/\s*\d+\s*\/\s*\d+)<\/span>/g)]
 .map(m=>({tree:m[1].trim(),points:m[2]}));
 const items=[...html.matchAll(/rel="item=(\d+)([^"]*)"/g)].map(([,id,details])=>{
   const params=new URLSearchParams(details.replaceAll("&amp;","&"));
   return {id,enchant:Number(params.get("ench"))||0,gems:(params.get("gems")||"").split(":").map(Number).filter(Boolean)};
 });
 const stats={};
 for(const [,key,value] of html.matchAll(/^\s*([A-Z][a-z ]+): ([\d.]+%?)/gm)){
   (stats[key]??=[]).push(value);
 }
 return {name,kind,realm:level[3],talents,items,stats};
}
function loadProfile(html,source){
 const p=parseProfile(html);
 player=p;
 $("source").textContent=source;
 $("hero").textContent=p.name+" · 80 "+p.kind+" · "+p.realm;
 $("kind").value=p.kind;
 $("gear").replaceChildren();
 for(const i of p.items){
   const div=document.createElement("div");
   div.append(link(names.get(i.id)||"Item #"+i.id,"item="+i.id));
   if(i.enchant)div.append(document.createElement("br"),"Enchant #"+i.enchant);
   if(i.gems.length)div.append(document.createElement("br"),"Gem IDs "+i.gems.join(", "));
   $("gear").append(div);
 }
 $("status").textContent="";
 $("importer").open=false;
 changeClass();
}
function changeClass(){
 const k=$("kind").value;
 const list=classes[k];
 options("spec",list);
 if(k===player.kind){
   for(const t of player.talents){
     const opt=[...$("spec").options].find(o=>o.value===t.tree);
     if(opt)opt.textContent=t.tree+" · "+t.points;
   }
   if(list.includes(player.talents[0]?.tree))$("spec").value=player.talents[0].tree;
 }
 changeSpec();
}
function changeSpec(){
 const s=$("spec").value,k=$("kind").value;
 options("role",s==="Protection"?["Tank"]:["Restoration","Holy","Discipline"].includes(s)?["Heal"]:
 s==="Blood"?["Tank","DPS"]:k==="Death Knight"||s==="Feral Combat"?["DPS","Tank"]:["DPS"]);
 guide();
}
function guide(){
 const k=$("kind").value,s=$("spec").value,r=$("role").value;
 const tank=r==="Tank",heal=r==="Heal",bear=k==="Druid",hunter=k==="Hunter";
 const caster=heal||["Mage","Warlock","Priest"].includes(k)||["Balance","Elemental"].includes(s);
 const agile=bear||hunter||k==="Rogue";
 const armorPen=["Fury","Arms","Marksmanship","Combat","Feral Combat"].includes(s);
 const gem=tank?8:heal&&k==="Paladin"?2:caster?0:s==="Enhancement"?7:agile?5:4;
 $("gem").selectedIndex=gem;
 $("wrist").selectedIndex=tank?2:caster?0:1;
 const priorities=tank?(bear?"Use leather with agility, stamina and armor. Confirm Survival of the Fittest before relying on crit immunity.":"Check raid boss crit immunity first. Then compare stamina, armor and avoidance."):
 heal?({Discipline:"Spell power strengthens absorbs. Balance intellect and crit for mana and Divine Aegis.",
 Holy:k==="Paladin"?"Intellect supports sustained Holy Light casting. Look for haste and mana regeneration.":"Balance spell power, spirit and haste for raid healing.",
 Restoration:bear?"Build haste for shorter global cooldowns on HoTs, then spell power.":"Haste helps Chain Heal throughput. Keep enough mana regeneration for long fights."})[s]:
 caster?"Check spell hit with talents and raid debuffs, then compare spell power and haste. "+(s==="Fire"?"Crit fuels Hot Streak.":s==="Demonology"?"Spell power also helps Demonic Pact.":s==="Shadow"?"Haste speeds Vampiric Touch ticks with Shadowform.":""):
 "Check "+(hunter?"ranged hit":"special attack hit and expertise")+" before stacking "+Object.values(gems)[gem][0].toLowerCase()+". "+(armorPen?"Compare armor penetration at high gear levels. Avoid exceeding the cap.":s==="Assassination"?"Poison damage makes spell hit valuable.":"");
 $("build").textContent=s+" "+k+" · "+r;
 $("priority").textContent=priorities;
 const gear=tank?["Corroded Skeleton Key","Sindragosa's Flawless Fang"]:
 heal?["Solace of the Defeated",k==="Paladin"?"Meteorite Crystal":"Althor's Abacus"]:
 caster?["Charred Twilight Scale","Dislodged Foreign Object"]:
 ["Sharpened Twilight Scale",armorPen?"Deathbringer's Will":"Whispering Fanged Skull"];
 const tier={
   Priest:s==="Shadow"?"Crimson Acolyte’s Regalia":"Crimson Acolyte’s Raiment",
   Warrior:tank?"Ymirjar Lord’s Plate":"Ymirjar Lord’s Battlegear",
   Paladin:heal?"Lightsworn Garb":tank?"Lightsworn Plate":"Lightsworn Battlegear",
   Hunter:"Ahn’Kahar Blood Hunter’s Battlegear", Mage:"Bloodmage’s Regalia",
   Rogue:"Shadowblade’s Battlegear", Warlock:"Dark Coven’s Regalia",
   Druid:heal?"Lasherweave Garb":caster?"Lasherweave Regalia":"Lasherweave Battlegear",
   Shaman:heal?"Frost Witch’s Garb":caster?"Frost Witch’s Regalia":"Frost Witch’s Battlegear",
   "Death Knight":tank?"Scourgelord’s Plate":"Scourgelord’s Battlegear"
 };
 gear.unshift(tier[k].replaceAll("’","'"));
 $("suggest").replaceChildren(...gear.map(g=>{
   const equipped=k===player.kind&&player.items.some(i=>names.get(i.id)===g);
   return link(g+(equipped?" · equipped":""),"search?q="+encodeURIComponent(g));
 }));
 const st=player.stats;
 const fields=tank?["Stamina","Armor","Dodge",bear?"Agility":"Parry"]:caster?
 [heal?"Healing":"Power","Intellect","Haste",heal?"Spirit":"Hit rating"]:
 [agile?"Agility":"Strength","Power","Hit rating","Critical"];
 const metrics=fields.map(key=>[key==="Power"?(caster?"Spell power":"Attack power"):key,st[key]?.at(caster?-1:hunter?0:["Power","Hit rating","Critical"].includes(key)?1:0)]);
 metrics.push(["Gems",player.items.reduce((n,i)=>n+i.gems.length,0)],["Enchants",player.items.filter(i=>i.enchant).length]);
 $("stats").replaceChildren(...metrics.map(([key,v])=>{
   const d=document.createElement("div"),n=document.createElement("strong");
   n.textContent=v??"—";d.append(key,n);return d;
 }));
 $("stats").hidden=k!==player.kind;
 $("inventory").hidden=k!==player.kind;
 $("note").textContent=k!==player.kind?"Preview only · switch back to "+player.kind+" to see character stats.":"Equipped profile stats · changing the build only changes the guide and which stats are shown.";
 preview();
}
function preview(){
 const totals=new Map();
 for(const [[label,v],count] of [[gems[$("gem").value],Math.max(0,Math.min(30,Math.floor(+$("count").value)))],[enchants[$("wrist").value],1]]){
   if(v*count)totals.set(label,(totals.get(label)||0)+v*count);
 }
 $("gain").textContent=[...totals].map(([key,v])=>"+"+v+" "+key).join(" · ")||"No change";
}
function report(e){$("status").textContent=e.message}
$("apply").onclick=()=>{try{loadProfile($("raw").value,"IMPORTED PROFILE")}catch(e){report(e)}};
$("file").onchange=async e=>{
 try{loadProfile(await e.target.files[0].text(),"IMPORTED PROFILE")}catch(e){report(e)}
};
$("lookup").onsubmit=async e=>{
 e.preventDefault();
 try{
   const url=$("url").value.trim();
   const match=url.match(/^https:\/\/armory\.warmane\.com\/character\/([a-z]{2,12})\/(Icecrown|Lordaeron|Blackrock|Onyxia)\/profile\/?$/i);
   if(url&&!match)throw Error("Use a Warmane character profile URL.");
   const path="/character/"+(match?.[1]||$("who").value)+"/"+(match?.[2]||$("realm").value)+"/profile";
   if(!proxy){
     window.open("https://armory.warmane.com"+path,"_blank","noopener");
     $("importer").open=true;
     return;
   }
   $("status").textContent="Reading Warmane profile…";
   $("go").disabled=true;
   const res=await fetch(proxy+path,{signal:AbortSignal.timeout(15000)});
   if(!res.ok)throw Error("Warmane lookup unavailable. Try importing the profile source.");
   loadProfile(await res.text(),"WARMANE PROFILE");
 }catch(e){report(e)}finally{$("go").disabled=false}
};
options("kind",Object.keys(classes));
options("gem",Object.keys(gems));
options("wrist",Object.keys(enchants));
$("kind").onchange=changeClass;
$("spec").onchange=changeSpec;
$("role").onchange=guide;
for(const id of ["gem","count","wrist"])$(id).oninput=preview;
if(proxy)$("go").textContent="Load character";
loadProfile(profileSample,"SAMPLE · 19 DEC 2026");
