const $ = id => document.getElementById(id);
const classes = {
  战士:["武器","狂怒","防护"], 圣骑士:["神圣","防护","惩戒"],
  猎人:["野兽控制","射击","生存"], 潜行者:["刺杀","战斗","敏锐"],
  牧师:["戒律","神圣","暗影"], 死亡骑士:["鲜血","冰霜","邪恶"],
  萨满祭司:["元素","增强","恢复"], 法师:["奥术","火焰","冰霜"],
  术士:["痛苦","恶魔学识","毁灭"], 德鲁伊:["平衡","野性战斗","恢复"]
};
const stats = "力量 敏捷 耐力 智力 精神 护甲 攻击强度 法术强度 命中等级 精准等级 暴击等级 急速等级 护甲穿透等级 防御等级 躲闪等级 招架等级 格挡等级 格挡值 每5秒回蓝 韧性等级 武器秒伤".split(" ");
let en=false; const tr=v=>en?(english[v]||v):v; const rows = new Map();
const number = input => input.valueAsNumber || 0;
function options(id, values){
  $(id).replaceChildren(...values.map(value => new Option(tr(value),value)));
}
function changeClass(){
  options("spec",classes[$("kind").value]);
  changeSpec();
}
function changeSpec(){
  const spec = $("spec").value;
  const roles = spec==="防护" ? ["坦克"] :
    ["神圣","戒律","恢复"].includes(spec) ? ["治疗"] :
    spec==="野性战斗" || $("kind").value==="死亡骑士" ? ["输出","坦克"] : ["输出"];
  options("role", roles);
  arrange();
}
function priorities(){
  const c=$("kind").value, s=$("spec").value, r=$("role").value;
  if(r==="坦克"){
    if(c==="德鲁伊") return "耐力 护甲 敏捷 躲闪等级 精准等级 命中等级";
    return "耐力 护甲 防御等级 躲闪等级 招架等级 "+(c==="死亡骑士"?"精准等级":"格挡等级 格挡值");
  }
  if(r==="治疗") return (c==="圣骑士"?"智力 法术强度":"法术强度 智力")+" 急速等级 暴击等级 每5秒回蓝 精神";
  if(["法师","牧师","术士"].includes(c)||["元素","平衡"].includes(s))
    return "法术强度 命中等级 急速等级 暴击等级 智力 精神";
  const main=["猎人","潜行者","德鲁伊","萨满祭司"].includes(c)?"敏捷":"力量";
  return main+" 攻击强度 命中等级 "+(c==="猎人"?"":"精准等级 ")+
    (["射击","战斗","武器","狂怒","野性战斗"].includes(s)?"护甲穿透等级 暴击等级 急速等级":"暴击等级 急速等级 护甲穿透等级");
}
function arrange(){
  $("title").textContent=["kind","spec","role"].map(id=>tr($(id).value)).join(" · ");
  const order=new Set([...priorities().split(" "),...stats]);
  $("rows").replaceChildren(...Array.from(order,key=>rows.get(key).element));
}
function refresh(){
  let gains=0, losses=0;
  for(const {a,b,out} of rows.values()){
    const x=number(a), y=number(b), max=Math.max(1,x,y);
    a.style.setProperty("--fill",100*x/max+"%");
    b.style.setProperty("--fill",100*y/max+"%");
    const d=Number((y-x).toFixed(1));
    out.value=d>0?"+"+d:d===0?"—":String(d);
    out.className=d>0?"up":d<0?"down":"";
    if(d>0)gains++;
    if(d<0)losses++;
  }
  $("summary").textContent=en?gains+" increased · "+losses+" decreased":"换装后　"+gains+" 项提高　"+losses+" 项降低";
}
function swap(a,b){[a.value,b.value]=[b.value,a.value]}
$("swap").onclick=()=>{
  swap($("a"),$("b")); [selected.a,selected.b]=[selected.b,selected.a]; showItems();
  for(const {a,b} of rows.values())swap(a,b);
  refresh();
};
$("demo").onclick=example;
$("clear").onclick=()=>{equip("a");equip("b")};
for(const key of stats){
  const element=document.createElement("div");
  element.className="row";
  const label=document.createElement("span");
  label.textContent=key;
  const [a,b]=["当前装备","候选装备"].map(prefix=>{
    const input=document.createElement("input");
    input.type="number";
    input.inputMode="decimal"; input.step=key==="武器秒伤"?"0.1":"1";
    input.min="0";
    input.placeholder="0";
    input.setAttribute("aria-label",prefix+" "+key);
    input.oninput=()=>{
      if(number(input)<0) input.value=0;
      refresh();
    };
    return input;
  });
  const out=document.createElement("output");
  element.append(label,a,b,out);
  rows.set(key,{element,a,b,out});
}

const english={
 战士:"Warrior",圣骑士:"Paladin",猎人:"Hunter",潜行者:"Rogue",牧师:"Priest",死亡骑士:"Death Knight",萨满祭司:"Shaman",法师:"Mage",术士:"Warlock",德鲁伊:"Druid",
 武器:"Arms",狂怒:"Fury",防护:"Protection",神圣:"Holy",惩戒:"Retribution",野兽控制:"Beast Mastery",射击:"Marksmanship",生存:"Survival",刺杀:"Assassination",战斗:"Combat",敏锐:"Subtlety",戒律:"Discipline",暗影:"Shadow",鲜血:"Blood",冰霜:"Frost",邪恶:"Unholy",元素:"Elemental",增强:"Enhancement",恢复:"Restoration",奥术:"Arcane",火焰:"Fire",痛苦:"Affliction",恶魔学识:"Demonology",毁灭:"Destruction",平衡:"Balance",野性战斗:"Feral Combat",输出:"DPS",治疗:"Healer",坦克:"Tank",
 职业:"Class",天赋专精:"Specialization",角色定位:"Role",装备比较:"Gear comparison",载入示例:"Example",清空:"Clear",装备名称:"Item name",属性:"Stat",当前装备:"Current",候选装备:"Candidate","当前装备 A":"Current A","候选装备 B":"Candidate B","变化 B − A":"Change B − A","⇄ 交换":"⇄ Swap","霜铸":"Frostforge",
 "选择职业与天赋，搜索两件装备，查看换装后的变化。":"Choose a class and specialization, then assign items to A and B to compare their stats."
};
"Strength|Agility|Stamina|Intellect|Spirit|Armor|Attack power|Spell power|Hit rating|Expertise rating|Crit rating|Haste rating|Armor penetration|Defense rating|Dodge rating|Parry rating|Block rating|Block value|Mana per 5 sec|Resilience|Weapon DPS".split("|").forEach((name,i)=>english[stats[i]]=name);
const slots="全部部位|头部|颈部|肩部||胸部|腰部|腿部|脚部|腕部|手部|手指|饰品|单手|盾牌|远程|背部|双手|||胸部|主手|副手|副手物品||投掷|远程||圣物".split("|");
"All slots|Head|Neck|Shoulder||Chest|Waist|Legs|Feet|Wrist|Hands|Finger|Trinket|One-hand|Shield|Ranged|Back|Two-hand|||Chest|Main hand|Off hand|Held in off hand||Thrown|Ranged||Relic".split("|").forEach((v,i)=>english[slots[i]]=v);
const selected={a:null,b:null};
const itemName=item=>en?item[1]:item[2]||item[1];
const armorSlots=new Set([1,3,5,6,7,8,9,10,20]);
const armorName=code=>(en?["All armor","Cloth","Leather","Mail","Plate"]:["全部护甲","布甲","皮甲","锁甲","板甲"])[code];
function armorFilter(id,visible,update){
  const group=$(id);
  group.hidden=!visible;
  if(!visible)return 0;
  group.setAttribute("aria-label",en?"Armor type":"护甲类型");
  const selected=Number(group.dataset.selected||0);
  for(const code of [0,4,3,2,1]){
    let button=group.querySelector('[data-armor="'+code+'"]');
    if(!button){
      button=document.createElement("button");
      button.type="button";
      button.dataset.armor=code;
      button.onclick=()=>{
        group.dataset.selected=code;
        update();
      };
      group.append(button);
    }
    button.textContent=armorName(code);
    button.setAttribute("aria-pressed",selected===code);
  }
  return selected;
}
const itemGS=item=>gearScore.item(item,$("kind").value==="猎人");
function weaponSpeed(item){
  return item?.[9]?(item[9]/1000).toFixed(2)+(en?" s":" 秒"):"—";
}
function speedLabel(item){
  return item?.[9]?" · "+(en?"Base speed ":"基础速度 ")+weaponSpeed(item):"";
}
const info=item=>tr(slots[item[4]])+(item[7]?" · "+armorName(item[7]):"")+" · "+(en?"ilvl ":"装等 ")+item[3]+speedLabel(item)+" · "+itemGS(item)+" GS · #"+item[0];
const socketNames={
  1:["多彩","Meta"],2:["红","Red"],4:["黄","Yellow"],8:["蓝","Blue"],14:["棱彩","Prismatic"]
};
function socketLabel(colors){
  if(!colors.length)return en?"No sockets":"无插孔";
  return (en?"Sockets · ":"插孔 · ")+colors.map(c=>socketNames[c][+en]).join(" / ");
}
function socketStrip(colors,compact=false,summary=false){
  const strip=document.createElement("span");
  strip.className="sockets"+(compact?" compact":"");
  const label=socketLabel(colors);
  strip.title=label;
  strip.setAttribute("role","img");
  strip.setAttribute("aria-label",label);
  if(!compact)strip.append(!colors.length?label:summary?
    (en?"Total sockets ":"全身插孔 ")+colors.length:(en?"Sockets":"插孔"));
  for(const c of summary?new Set(colors):colors){
    const badge=document.createElement("i");
    badge.dataset.color=c;
    if(!compact)badge.textContent=socketNames[c][+en]+(summary?" ×"+colors.filter(v=>v===c).length:"");
    strip.append(badge);
  }
  return strip;
}
function showItems(){
  const details=[];
  for(const side of ["a","b"]){
    const item=selected[side];
    if(!item)continue;
    $(side).value=itemName(item);
    const line=document.createElement("div");
    line.append(side.toUpperCase()+" · "+itemName(item)+" · "+info(item),socketStrip(item[6]));
    line.dataset.tipItem=item[0];
    line.tabIndex=0;
    appendEffects(line,item);
    details.push(line);
  }
  $("equipped").replaceChildren(...details);
  const {a,b}=selected;
  const row=$("speedRow");
  row.hidden=!a?.[9]&&!b?.[9];
  const delta=a?.[9]&&b?.[9]?b[9]-a[9]:null;
  const change=delta===null?"—":delta===0?(en?"Same":"相同"):
    (delta<0?(en?"Faster ":"快 "):(en?"Slower ":"慢 "))+(Math.abs(delta)/1000).toFixed(2)+(en?" s":" 秒");
  row.replaceChildren(...[en?"Base speed":"基础速度",weaponSpeed(a),weaponSpeed(b),change].map(value=>{
    const cell=document.createElement("span");
    cell.textContent=value;
    return cell;
  }));
}
function equip(side,item){
  selected[side]=item;
  $(side).value="";
  stats.forEach((key,i)=>rows.get(key)[side].value=item?.[5][i]??"");
  showItems();
  refresh();
}
function example(){
  equip("a",items.find(i=>i[0]===50730));
  equip("b",items.find(i=>i[0]===49623));
}
const normalize=s=>s.toLowerCase().replace(/[\s,，’'·-]/g,"");
const index=items.map(item=>({item,text:normalize(item[1]+" "+(item[2]||""))})).sort((a,b)=>b.item[3]-a.item[3]);
function search(){
  const q=normalize($("query").value),slot=$("slot").value,result=$("results");
  result.replaceChildren();
  const armor=armorFilter("compareArmor",slot===slots[0]||armorSlots.has(slots.indexOf(slot)),search);
  if(!q && slot===slots[0] && !armor){
    result.textContent=en?items.length+" items · ilvl 187–284 · Search by name or ID":items.length+" 件装备 · 装等 187–284 · 搜索后点击 A 或 B 填入属性";
    return;
  }
  const matches=index.filter(({item,text})=>(!armor||item[7]===armor)&&(slot===slots[0]||slot===slots[item[4]])&&
    (/^#?\d+$/.test(q)?String(item[0])===q.replace("#",""):text.includes(q)));
  result.textContent=en?"Showing "+Math.min(50,matches.length)+" of "+matches.length+" matches":"找到 "+matches.length+" 件，显示前 "+Math.min(50,matches.length)+" 件";
  for(const {item} of matches.slice(0,50)){
    const div=document.createElement("div"),desc=document.createElement("span"),name=document.createElement("b");
    div.className="result";
    div.dataset.tipItem=item[0];
    name.textContent=itemName(item);
    desc.append(name,info(item),socketStrip(item[6]));
    appendEffects(desc,item);
    div.append(desc);
    for(const side of ["a","b"]){
      const button=document.createElement("button");
      button.textContent="+ "+side.toUpperCase();
      button.setAttribute("aria-label",itemName(item)+" → "+side.toUpperCase());
      button.onclick=()=>equip(side,item);
      div.append(button);
    }
    result.append(div);
  }
}
const texts=[...document.querySelectorAll("header b,h1,main>p:first-of-type,.setup label,.toolbar button,.names span,#swap,.labels span")].map(el=>[el.firstChild,el.firstChild.textContent]);
const hint=document.querySelector(".hint"),zhHint=hint.textContent;
function language(){
  en=$("lang").value==="en";
  document.documentElement.lang=en?"en":"zh-CN";
  document.title=en?"Frostforge · Gear comparison":"霜铸 · 装备比较";
  for(const [node,zh] of texts)node.textContent=tr(zh);
  document.querySelector("header span").hidden=en;
  document.querySelector("header small").textContent=en?"WotLK 3.3.5":"巫妖王之怒 3.3.5";
  hint.textContent=en?"Blank fields count as zero. Changing specialization reorders stats without resetting values. AzerothCore data includes supported fixed stats only. Procs, sets, gems, enchants and random bonuses are excluded.":zhHint;
  $("swap").title=en?"Swap items":"交换两件装备";
  $("query").placeholder=en?"Chinese / English name or ID":"中英文装备名或物品 ID";
  $("query").setAttribute("aria-label",$("query").placeholder);
  $("slot").setAttribute("aria-label",en?"Equipment slot":"装备部位");
  document.querySelector(".setup").setAttribute("aria-label",en?"Character settings":"角色设置");
  document.querySelector(".compare").setAttribute("aria-label",tr("装备比较"));
  for(const id of ["kind","spec","role","slot"])for(const option of $(id).options)option.text=tr(option.value);
  for(const side of ["a","b"]){
    const prefix=tr(side==="a"?"当前装备":"候选装备");
    $(side).placeholder=prefix;
    $(side).setAttribute("aria-label",prefix+" "+tr("装备名称"));
    for(const [key,row] of rows){
      row.element.firstChild.textContent=tr(key);
      row[side].setAttribute("aria-label",prefix+" "+tr(key));
    }
  }
  arrange();showItems();refresh();search();
}
options("kind",Object.keys(classes));
options("slot",[...new Set(slots.filter(Boolean))]);
$("kind").onchange=()=>{changeClass();showItems();search()};
$("spec").onchange=changeSpec;
$("role").onchange=arrange;
$("slot").onchange=search;
$("query").oninput=search;
for(const side of ["a","b"])$(side).oninput=()=>{selected[side]=null;showItems()};
$("lang").onchange=()=>{
  language();
  try{localStorage.setItem("forge-language",$("lang").value)}catch{}
};
try{if(localStorage.getItem("forge-language")==="en")$("lang").value="en"}catch{}
changeClass();
language();
example();
