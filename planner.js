(()=>{
const L=(zh,eng)=>en?eng:zh;
const zones=[
 [4812,"冰冠堡垒","Icecrown Citadel"],[4987,"红玉圣殿","Ruby Sanctum"],
 [4722,"十字军的试炼","Trial of the Crusader"],[4273,"奥杜尔","Ulduar"],
 [2159,"奥妮克希亚的巢穴","Onyxia's Lair"],[3456,"纳克萨玛斯","Naxxramas"],
 [4493,"黑曜石圣殿","Obsidian Sanctum"],[4500,"永恒之眼","Eye of Eternity"]];
const cn={};
const bosses="Algalon the Observer|Anub'arak|Anub'Rekhan|Argent Crusade Tribute Chest|Auriaya|Blood Prince Council|Blood-Queen Lana'thel|Deathbringer Saurfang|Faction Champions|Festergut|Flame Leviathan|Freya|General Vezax|Gluth|Gothik the Harvester|Grand Widow Faerlina|Grobbulus|Halion|Heigan the Unclean|Hodir|Icecrown Gunship Battle|Ignis the Furnace Master|Instructor Razuvious|Kel'Thuzad|Kologarn|Lady Deathwhisper|Loatheb|Lord Jaraxxus|Lord Marrowgar|Maexxna|Malygos|Mimiron|Noth the Plaguebringer|Onyxia|Patchwerk|Professor Putricide|Razorscale|Rotface|Sapphiron|Sartharion|Sindragosa|Thaddius|The Beasts of Northrend|The Four Horsemen|The Iron Council|The Lich King|The Twin Val'kyr|Thorim|Trash|Trash Mobs|Valithria Dreamwalker|XT-002 Deconstructor|Yogg-Saron".split("|");
"观察者奥尔加隆|阿努巴拉克|阿努布雷坎|银色北伐军贡品箱|欧尔莉亚|鲜血王子议会|鲜血女王兰娜瑟尔|死亡使者萨鲁法尔|阵营冠军|烂肠|烈焰巨兽|弗蕾亚|维扎克斯将军|格拉斯|收割者戈提克|黑女巫法琳娜|格罗布鲁斯|海里昂|肮脏的希尔盖|霍迪尔|冰冠冰川炮舰战|掌炉者伊格尼斯|教官拉苏维奥斯|克尔苏加德|科隆加恩|亡语者女士|洛欧塞布|加拉克苏斯大王|玛洛加尔领主|迈克斯纳|玛里苟斯|米米尔隆|药剂师诺斯|奥妮克希亚|帕奇维克|普崔塞德教授|锋鳞|腐面|萨菲隆|萨塔里奥|辛达苟萨|塔迪乌斯|诺森德猛兽|天启四骑士|钢铁议会|巫妖王|瓦格里双子|托里姆|小怪|小怪|踏梦者瓦莉瑟瑞娅|XT-002拆解者|尤格萨隆".split("|").forEach((v,i)=>cn[bosses[i]]=v);
const bossName=b=>en?b:cn[b]||b;
const mode=(d,z)=>{
 if(z===4812)return ({3:L("10 人普通","10 Normal"),4:L("10 人英雄","10 Heroic"),5:L("25 人普通","25 Normal"),6:L("25 人英雄","25 Heroic")})[d];
 return ({1:L("人数未标注","Unspecified"),3:L("10 人","10-player"),4:L("10 人英雄","10 heroic"),5:L("25 人","25-player"),6:L("25 人英雄","25 heroic")})[d];
};
const types=[[1],[2],[3],[16],[5,20],[9],[10],[6],[7],[8],[11],[11],[12],[12],[13,17,21],[13,14,22,23],[15,25,26,28]];
const names=()=>L("头部|颈部|肩部|背部|胸部|腕部|手部|腰部|腿部|脚部|戒指 1|戒指 2|饰品 1|饰品 2|主手|副手|远程 / 圣物","Head|Neck|Shoulders|Back|Chest|Wrists|Hands|Waist|Legs|Feet|Ring 1|Ring 2|Trinket 1|Trinket 2|Main hand|Off hand|Ranged / Relic").split("|");
const paths=["M4 19V10a8 8 0 0 1 16 0v9l-5 2v-8l4-2H5l4 2v8Z","M3 3Q12 30 21 3M8 16l4 6 4-6-4-4Z","M2 16Q6 2 15 6l7 9-5 4-8-5Z","M9 3h6l6 18-9-3-9 3Z","M3 6l5-3 4 5 4-5 5 3-4 7v8H7v-8Z","M4 4l16 3-5 14-10-2ZM5 10l13 3","M7 21l-5-9 4-1 2 3V4h3v5-7h3v7-5h3v6-3h3v9l-4 5Z","M2 8h20v8H2ZM9 6h6v12H9Z","M5 3h14l2 18h-6l-3-11-3 11H3Z","M6 3h10v11l6 4v3H4Z","M9 7a7 7 0 1 0 6 0M8 5l4-3 4 3-4 5Z",10,"M5 4h14v5l-7 12-7-12ZM5 9h14",12,"M3 21l6-6m-5-4 9 9M8 14 18 3h3v4L11 17","M12 2 3 6q0 12 9 16 9-4 9-16ZM12 3v18","M4 3q29 9 0 18ZM2 12h20l-4-3m4 3-4 3"];
const byId=new Map(items.map(i=>[i[0],i]));
const catalog=drops.map(([id,z,d,b])=>({item:byId.get(id),z,d,b})).sort((a,b)=>b.item[3]-a.item[3]);
let backup=null;
let kit=types.map(()=>null),active=14,planning=true,previous=null;
const testing=location.search.includes("test=1");
try{
 const ids=JSON.parse(localStorage.getItem("forge-kit"));
 if(!testing&&ids?.length===17)kit=types.map((allowed,i)=>{const item=byId.get(ids[i]);return allowed.includes(item?.[4])?item:null});
}catch{}
function total(set){
 return stats.slice(0,20).map((_,i)=>set.reduce((n,item)=>n+(item?.[5][i]||0),0));
}
function put(item){
 backup=kit.slice();previous=total(kit);
 kit[active]=item;
 if(active===14&&item?.[4]===17)kit[15]=null;
 if(active===15&&item&&kit[14]?.[4]===17)kit[14]=null;
 save();
}
function save(){
 try{if(!testing)localStorage.setItem("forge-kit",JSON.stringify(kit.map(i=>i?.[0])))}catch{}
 draw();
}
function node(tag,text){
 const e=document.createElement(tag);e.textContent=text;return e;
}
function numbers(){
 const values=total(kit),order=new Set([...priorities().split(" "),...stats.slice(0,20)]);
 $("numbers").replaceChildren();
 for(const key of order){
   const i=stats.indexOf(key),v=values[i],diff=previous?v-previous[i]:0;
   const cell=node("div",tr(key)),delta=node("span",diff?(diff>0?"+":"")+diff:"");
   cell.dataset.stat=i;
   delta.className=diff>0?"up":"down";
   cell.append(node("strong",v),delta);
   $("numbers").append(cell);
 }
 for(const i of [14,15,16]){
   const dps=kit[i]?.[5][20];
   if(dps){const cell=node("div",names()[i]+" DPS");cell.append(node("strong",dps));$("numbers").append(cell)}
 }
 $("recent").replaceChildren();
 if(previous){
   values.forEach((value,i)=>{
     const delta=value-previous[i];
     if(!delta)return;
     const tag=node("span",tr(stats[i])+" "+(delta>0?"+":"")+delta);
     tag.className=delta>0?"up":"down";
     $("recent").append(tag);
   });
   if(!$("recent").childElementCount)$("recent").textContent=L("固定属性无变化","No change to fixed stats");
 }else $("recent").textContent=L("换装后，这里会显示属性增减。","Stat changes appear here after equipping an item.");
 $("change").textContent=previous?L("彩色数字为本次变化","Color shows last change"):"";
}
function draw(){
 $("outfit").textContent=L("全身装备","Equipment")+" · "+kit.filter(Boolean).length+"/17";
 $("bodySlots").replaceChildren();
 kit.forEach((item,i)=>{
   const btn=node("button","");
   btn.dataset.slot=i;
   btn.setAttribute("aria-pressed",i===active);
   btn.className=item?"filled":"";
   const label=names()[i];
   btn.title=label+(item?" · "+itemName(item)+" · "+info(item):"");
   btn.setAttribute("aria-label",btn.title);
   btn.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(typeof paths[i]==="number"?paths[paths[i]]:paths[i])+'"/></svg>';
   const text=node("span",label);
   text.append(node("small",item?itemName(item):L("空","Empty")));
   btn.append(text);
   btn.onclick=()=>{active=i;$("findLoot").value="";$("lootList").scrollTop=0;draw();if(matchMedia("(max-width:800px)").matches)$("activeSlot").scrollIntoView({block:"start"})};
   $("bodySlots").append(btn);
 });
 $("activeSlot").textContent=names()[active]+L(" · 掉落"," · Loot");
 $("removeSlot").disabled=!kit[active];
 $("undoKit").disabled=!backup;
 $("resetKit").disabled=!kit.some(Boolean);
 numbers();listLoot();
}
function choices(id,pairs){
 const field=$(id),old=field.value;
 field.replaceChildren(...pairs.map(([value,label])=>new Option(label,value)));
 if([...field.options].some(o=>o.value===old))field.value=old;
}
function zoneLoot(){return catalog.filter(r=>!+$("raid").value||r.z===+$("raid").value)}
function filters(){
 const pool=zoneLoot();
 choices("difficulty",[[0,L("全部难度","All modes")],...[...new Set(pool.map(r=>r.d))].sort().map(d=>[d,mode(d,+$("raid").value)])]);
 const icc=$("raid").value==="4812";
 $("difficulty").hidden=icc;
 $("iccModes").hidden=!icc;
 $("iccModes").setAttribute("aria-label",L("冰冠堡垒难度","Icecrown Citadel difficulty"));
 $("iccModes").replaceChildren();
 if(icc){
   for(const option of $("difficulty").options){
     const button=node("button",option.value==="0"?L("全部","All"):option.text);
     button.dataset.mode=option.value;
     button.setAttribute("aria-pressed",option.selected);
     button.onclick=()=>{
       $("difficulty").value=option.value;
       filters();
       $("iccModes").querySelector('[aria-pressed="true"]').focus({preventScroll:true});
     };
     $("iccModes").append(button);
   }
 }
 choices("boss",[["",L("全部首领","All bosses")],...[...new Set(pool.filter(matchesMode).map(r=>r.b))].sort().map(b=>[b,bossName(b)])]);
 listLoot();
}
function matchesMode(r){return !+$("difficulty").value||r.d===+$("difficulty").value}
function listLoot(){
 const q=normalize($("findLoot").value).replace(/^#/,""),boss=$("boss").value;
 const list=zoneLoot().filter(r=>matchesMode(r)&&(!boss||r.b===boss)&&types[active].includes(r.item[4])&&
 (!q||String(r.item[0])===q||normalize(r.item[1]+(r.item[2]||"")).includes(q)));
 $("countLoot").textContent=list.length?list.length+L(" 条掉落 · 点击装备"," drops · Click to equip"):L("没有匹配掉落，请调整筛选条件","No drops. Try another filter.");
 const scroll=$("lootList").scrollTop;
 $("lootList").replaceChildren();
 for(const {item,z,d,b} of list){
   const btn=node("button","");
   btn.dataset.id=item[0];
   btn.setAttribute("aria-pressed",kit[active]===item);
   const title=node("b",itemName(item));
   title.prepend(node("em",item[3]));
   const raid=zones.find(zone=>zone[0]===z);
   const source=(!$("raid").value||$("raid").value==="0"?raid[en?2:1]+" · ":"")+bossName(b)+" · "+mode(d,z)+" · #"+item[0];
   const details=Object.entries(item[5]).map(([i,v])=>tr(stats[i])+" "+v).join(" · ");
   btn.append(title,node("small",source),node("span",details||L("没有可汇总的固定属性","No supported static stats")));
   if((active===14&&item[4]===17&&kit[15])||(active===15&&kit[14]?.[4]===17))
     btn.append(node("small",L("将卸下另一手装备","Replaces both hands")));
   btn.onclick=()=>put(item);
   $("lootList").append(btn);
 }
 $("lootList").scrollTop=scroll;
}
function display(){
 const label=L("团本配装","Raid planner");
 $("planTab").textContent=label;
 $("compareTab").textContent=tr("装备比较");
 $("planTab").setAttribute("aria-pressed",planning);
 $("compareTab").setAttribute("aria-pressed",!planning);
 $("planner").hidden=!planning;
 document.querySelector(".compare").hidden=hint.hidden=planning;
 document.querySelector("h1").textContent=planning?label:tr("装备比较");
 document.title=L("霜铸","Frostforge")+" · "+document.querySelector("h1").textContent;
 document.querySelector("main>p").textContent=planning?L("选择装备部位，按副本、难度和首领查找掉落。点击装备即可查看全身属性变化。","Pick a slot, filter raid drops and click an item to see your stat changes."):tr("选择职业与天赋，搜索两件装备，查看换装后的变化。");
 $("undoKit").textContent=L("撤销","Undo");
 $("resetKit").textContent=L("全部卸下","Unequip all");
 $("removeSlot").textContent=L("卸下","Unequip");
 $("totalTitle").textContent=L("装备属性合计","Gear totals");
 $("limits").textContent=L("仅汇总装备固定属性，武器秒伤单列。按部位筛选，不校验职业、唯一装备或泰坦之握。双手武器占用双手。掉落来源为 WoWSims，未包含兑换物、套装效果和触发效果。","Fixed stats only. Weapon DPS is listed separately. No class, uniqueness or Titan’s Grip checks. Two-handed weapons occupy both hands. WoWSims drops exclude token exchanges. Set and proc effects are omitted.");
 $("findLoot").placeholder=L("装备名或 ID","Item name or ID");
 for(const [id,name] of Object.entries({raid:L("副本","Raid"),boss:L("首领","Boss"),difficulty:L("难度","Difficulty"),findLoot:$("findLoot").placeholder}))$(id).setAttribute("aria-label",name);
 choices("raid",[[0,L("全部团本","All raids")],...zones.map(([id,zh,eng])=>[id,L(zh,eng)])]);
 if(!$("raid").dataset.ready){$("raid").value="4812";$("raid").dataset.ready="1"}
 filters();draw();
}
$("undoKit").onclick=()=>{
 previous=total(kit);
 kit=backup;
 backup=null;
 save();
};
$("resetKit").onclick=()=>{backup=kit.slice();previous=total(kit);kit.fill(null);save()};
$("removeSlot").onclick=()=>put(null);
$("raid").onchange=()=>{$("difficulty").value="0";$("boss").value="";filters()};
$("difficulty").onchange=filters;
$("boss").onchange=listLoot;
$("findLoot").oninput=listLoot;
$("planTab").onclick=()=>{planning=true;display()};
$("compareTab").onclick=()=>{planning=false;display()};
$("lang").addEventListener("change",display);
for(const id of ["kind","spec","role"])$(id).addEventListener("change",numbers);
display();
})();
