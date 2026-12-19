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
const classIcons={战士:"warrior",圣骑士:"paladin",猎人:"hunter",潜行者:"rogue",牧师:"priest",死亡骑士:"deathknight",萨满祭司:"shaman",法师:"mage",术士:"warlock",德鲁伊:"druid"};
const byId=new Map(items.map(i=>[i[0],i]));
const catalog=drops.map(([id,z,d,b])=>({item:byId.get(id),z,d,b})).sort((a,b)=>b.item[3]-a.item[3]);
let backup=null,previousKit=null;
let kit=types.map(()=>null),active=14,planning=true,previous=null;
const testing=location.search.includes("test=1");
const storageKey=testing?"forge-kit-test":"forge-kit";
try{
 const ids=JSON.parse((testing?sessionStorage:localStorage).getItem(storageKey));
 const used=new Set();
 if(ids?.length===17)kit=types.map((allowed,i)=>{
   const saved=ids[i];
   const [id,...gems]=Array.isArray(saved)?saved:[saved?.id??saved,...(saved?.gems||[])];
   const item=byId.get(id);
   const fitted=(allowed.includes(item?.[4])||(i===15&&item?.[4]===17))?enchantPanel.apply(item,i,saved?.enchant,gems,used,saved?.mod):null;
   if(fitted)fitted.autoGems=fitted.gems.map((id,j)=>!!id&&saved?.autoGems?.[j]===true);
   return fitted;
 });
}catch{}
function total(set){
 return gemPanel.calculate(set).values;
}
function titan(){
 return $("kind").value==="战士"&&$("spec").value==="狂怒";
}
function preset(){
 const kind=$("kind").value,spec=$("spec").value,tank=$("role").value==="坦克";
 let key=kind+spec;
 if(kind==="德鲁伊"&&tank)key="德鲁伊熊";
 if(kind==="死亡骑士")key=tank?"死亡骑士鲜血":spec==="鲜血"?"死亡骑士邪恶":key;
 const {ids,guide}=bisSets[key];
 const variants=$("side").value==="horde"?{47545:47546,47547:47548,47059:47432,47088:47451}:{47546:47545,47548:47547,47432:47059,47451:47088};
 const legendary=ids.includes(49623)||ids.includes(46017);
 const substitute=legendary&&$("noLegend").checked;
 if(substitute){
   variants[49623]=50730;
   variants[46017]=50734;
   if(titan())variants[50730]=50603;
 }
 const set=ids.map(id=>byId.get(variants[id]||id)||null);
 return {set,guide,key,legendary,substitute,shared:key!==kind+spec&&kind==="死亡骑士"};
}
const lootById=new Map();
for(const row of catalog){
 const id=row.item[0];
 if(!lootById.has(id))lootById.set(id,[]);
 lootById.get(id).push(row);
}
function itemSources(item){
 const id=item[0];
 if(id===49623)return [L("冰冠堡垒 · 影之哀伤任务链","Icecrown Citadel · Shadowmourne quest chain")];
 if(id===46017)return [L("奥杜尔 · 瓦兰奈尔任务链","Ulduar · Val’anyr quest chain")];
 if(id===37111)return [L("净化斯坦索姆 · 玛尔加尼斯 · 普通","The Culling of Stratholme · Mal'Ganis · Normal")];
 if(id>=51125&&id<=51314){
   const heroic=item[3]===277;
   return [heroic?L("冰冠堡垒 · 25 人英雄 · 264 套装 + 英雄圣化印记","Icecrown Citadel · 25 Heroic · 264 tier piece + heroic Mark of Sanctification"):
     L("冰冠堡垒 · 10 人英雄或 25 人普通 · 251 套装 + 圣化印记","Icecrown Citadel · 10 Heroic or 25 Normal · 251 tier piece + Mark of Sanctification"),
     L("印记来源：死亡使者萨鲁法尔、普崔塞德教授、鲜血女王兰娜瑟尔、辛达苟萨、巫妖王","Token bosses: Deathbringer Saurfang, Professor Putricide, Blood-Queen Lana’thel, Sindragosa, The Lich King")];
 }
 if(item[1].startsWith("Ashen Band of ")){
   const rank=({251:L("友善","Friendly"),259:L("尊敬","Honored"),268:L("崇敬","Revered"),277:L("崇拜","Exalted")})[item[3]];
   return [[L("冰冠堡垒 · 灰烬审判军声望","Icecrown Citadel · Ashen Verdict reputation"),rank].filter(Boolean).join(" · ")];
 }
 if(id===50356||(id>=50454&&id<=50462))return [L("达拉然 · 寒冰纹章兑换","Dalaran · Emblems of Frost")];
 if(id===47661||id===47665)return [L("达拉然 · 凯旋纹章兑换","Dalaran · Emblems of Triumph")];
 if(id===40705)return [L("达拉然 · 英雄纹章兑换","Dalaran · Emblems of Heroism")];
 const records=lootById.get(id)||[];
 if(!records.length)return [L("暂未收录获取方式","Source not recorded")];
 return [...new Set(records.map(({z,b,d})=>[zones.find(zone=>zone[0]===z)[en?2:1],bossName(b),mode(d,z)].join(" · ")))];
}
function itemSource(item){return itemSources(item)[0]}
function attachTip(button,item){
 button.dataset.tipItem=item[0];
 button.title=[itemName(item)+" · "+info(item),...itemSources(item),socketLabel(item[6]),...effectsFor(item)].join("\n");
}
const tip=node("aside","");
tip.id="itemTip";
tip.setAttribute("role","tooltip");
tip.hidden=true;
document.body.append(tip);
let anchor=null;
const suppressed=new Map();
function closeTip(){
 if(!anchor)return;
 for(const [el,title] of suppressed)el.title=title;
 suppressed.clear();
 anchor.removeAttribute("aria-describedby");
 anchor=null;
 tip.hidden=true;
}
function showTip(target){
 if(anchor===target)return;
 closeTip();
 if(!target)return;
 const item=byId.get(+target.dataset.tipItem);
 if(!item)return;
 anchor=target;
 for(const el of [target,...target.querySelectorAll("[title]")]){
   if(el.title){suppressed.set(el,el.title);el.removeAttribute("title")}
 }
 tip.replaceChildren(node("b",itemName(item)),node("small",info(item)));
 for(const source of itemSources(item))tip.append(node("div",source));
 if(item.mod)tip.append(node("small",enchantPanel.modLabel(item)));
 if(item.enchant)tip.append(node("small",L("附魔 · ","Enchant · ")+enchantPanel.label(item.enchant)));
 if(item[6].length)tip.append(node("small",socketLabel(item[6])));
 appendEffects(tip,item);
 target.setAttribute("aria-describedby",tip.id);
 tip.hidden=false;
 const rect=target.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
 const left=rect.right+10+w<=innerWidth-10?rect.right+10:rect.left-w-10;
 const top=left<10&&rect.top>h+10?rect.top-h-8:left<10?rect.bottom+8:rect.top;
 tip.style.left=Math.max(10,Math.min(innerWidth-w-10,left<10?rect.left:left))+"px";
 tip.style.top=Math.max(10,Math.min(innerHeight-h-10,top))+"px";
}
const tipTarget=el=>el?.closest?.("[data-tip-item]");
document.addEventListener("pointerover",event=>{
 if(event.pointerType!=="touch")showTip(tipTarget(event.target));
});
document.addEventListener("pointerout",event=>{
 if(anchor&&tipTarget(event.relatedTarget)!==anchor)closeTip();
});
document.addEventListener("focusin",event=>{
 if(event.target.matches(":focus-visible"))showTip(tipTarget(event.target));
});
document.addEventListener("focusout",closeTip);
document.addEventListener("pointerdown",closeTip,true);
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeTip()});
document.addEventListener("scroll",closeTip,true);
window.addEventListener("resize",closeTip);
window.addEventListener("blur",closeTip);
function renderBis(){
 choices("side",[["alliance",L("联盟","Alliance")],["horde",L("部落","Horde")]]);
 $("side").setAttribute("aria-label",L("阵营","Faction"));
 const {set,guide,key,legendary,substitute,shared}=preset();
 $("legendOption").hidden=!legendary;
 $("legendText").textContent=L("无橙武替代","Non-legendary option");
 const matches=set.filter((item,i)=>item&&kit[i]?.[0]===item[0]).length;
 const count=set.filter(Boolean).length;
 const label=[tr($("spec").value),tr($("kind").value),tr($("role").value)].join(" · ");
 $("bisTitle").textContent="P5 "+(shared||substitute?L("参考配装","Reference"):L("BiS 推荐","BiS"))+" · "+label+" · "+matches+"/"+count;
 const open=!$("bisDetails").hidden;
 $("bisToggle").textContent=open?L("收起","Collapse"):L("查看推荐","View set");
 $("bisToggle").setAttribute("aria-expanded",open);
 $("bisGuide").href="https://www.icy-veins.com/wotlk-classic/"+guide+"-pve-gear-best-in-slot";
 $("bisBuckleText").textContent=L("腰带打孔","Belt buckle");
 $("bisSmithText").textContent=L("锻造打孔（腕、手）","Blacksmith sockets (wrists, hands)");
 $("replaceGemsText").textContent=L("覆盖手动宝石","Replace manual gems");
 const plan=planBisGems(set,kit,$("replaceGems").checked);
 $("bisAll").textContent=L("穿戴并镶嵌","Equip & socket")+" · "+score(set)+" GS";
 $("bisAll").disabled=plan.every((item,i)=>sameLoadout(item,kit[i]));
 const note=shared?($("role").value==="坦克"?L("借用鲜血坦克方案。","Uses the Blood tank set. "):L("借用邪恶双手输出方案。","Uses the Unholy two-handed DPS set. ")):
 key==="术士毁灭"?L("以 T10 攻略为基础，加入红玉圣殿装备。","T10 guide adapted with Ruby Sanctum gear. "):
 titan()?L("按已学习泰坦之握计算。","Assumes Titan’s Grip. "):"";
 $("bisHint").textContent=note+(substitute?L("已换用非橙武备选，需重新检查配装。","Using non-legendary alternatives. Recheck stat caps. "):"")+L("点击单件或整套自动镶嵌，可撤销。同装备保留附魔，默认保留手动宝石。按专精和目标阈值配色，单件沿用整套方案。","Click an item or the set to equip and socket. Undo is available. Unchanged items keep enchants and, by default, manual gems. Individual items use the full set’s spec and target settings.");
 $("bisList").replaceChildren();
 if(!open)return;
 const preview=gemPanel.calculate(plan);
 const metas=preview.all.filter(g=>g[3]===1);
 const summary=node("strong",L("整套宝石 ","Set gems ")+preview.all.length);
 if(metas.length){
   const ok=metas.every(preview.enabled);
   summary.className=ok?"up":"gem-warning";
   summary.textContent+=ok?L(" · 多彩已激活"," · Meta active"):L(" · 多彩未激活，请检查手动宝石"," · Inactive meta, check manual gems");
 }
 $("bisHint").prepend(summary,document.createElement("br"));
 plan.forEach((item,i)=>{
   if(!item)return;
   const worn=kit[i]?.[0]===item[0];
   const btn=node("button","");
   btn.dataset.bisSlot=i;
   btn.setAttribute("aria-pressed",worn);
   btn.append(slotImage(item,i),node("small",names()[i]+" · "+item[3]+speedLabel(item)+(worn?L(" · 已穿戴"," · Equipped"):"")),node("b",itemName(item)),node("small",itemSource(item)));
   item.gems.forEach((id,j)=>{
     const gem=gemPanel.get(item,j);
     const row=node("small",itemName(gem)+(item.autoGems[j]?"":L(" · 手动"," · Manual")));
     row.className="bisGem";
     const badge=socketStrip([item[6][j]],true);
     badge.querySelector("i").dataset.gem=gem[3];
     row.prepend(badge);
     row.title=gemPanel.format(gem[4]);
     btn.append(row);
   });
   attachTip(btn,item);
   btn.onclick=()=>{
     active=i;
     if(sameLoadout(item,kit[i]))return draw();
     put(item);
   };
   $("bisList").append(btn);
 });
}
$("bisSmith").onchange=$("bisBuckle").onchange=$("replaceGems").onchange=renderBis;
$("combatInputs").addEventListener("input",renderBis);
$("bisToggle").onclick=()=>{$("bisDetails").hidden=!$("bisDetails").hidden;renderBis()};
$("noLegend").onchange=$("side").onchange=()=>{renderBis();combatPanel(kit,preset().set);listLoot()};
$("bisAll").onclick=()=>{
 const {set}=preset();
 previousKit=backup=kit.slice();previous=total(kit);
 kit=planBisGems(set,kit,$("replaceGems").checked);
 save();
};
function score(set){
 if(set[15]?.[4]===17||(set[14]?.[4]===17&&set[15])){
   const rest=set.filter((_,i)=>i!==14&&i!==15);
   return gearScore.total(rest,false)+Math.floor((gearScore.item(set[14],false)+gearScore.item(set[15],false))/2);
 }
 return gearScore.total(set,$("kind").value==="猎人");
}
function nextKit(item){
 const next=kit.slice();
 next[active]=item;
 if(!titan()&&active===14&&item?.[4]===17)next[15]=null;
 if(active===15&&item&&next[14]?.[4]===17)next[14]=null;
 return next;
}
function deltaText(n){return n>0?"+"+n:String(n)}
function showScore(){
 const gs=score(kit),delta=previousKit?gs-score(previousKit):0;
 $("gsLabel").textContent=L("预估 GS","Estimated GS");
 $("gsTotal").textContent=gs;
 $("gsDelta").textContent=delta?deltaText(delta):"";
 $("gsDelta").className=delta>0?"up":"down";
 $("gsNote").textContent=L("空位按 0 分计算 · 不含宝石与附魔","Empty slots score zero · No gems or enchants");
}
function put(item){
 if(item && !item.gems && kit[active]?.[0]===item[0])return;
 previousKit=backup=kit.slice();previous=total(kit);
 kit=nextKit(item);
 save();
}
function save(){
 try{(testing?sessionStorage:localStorage).setItem(storageKey,JSON.stringify(kit.map(i=>i?{id:i[0],gems:i.gems,autoGems:i.autoGems,mod:i.mod,enchant:i.enchant}:null)))}catch{}
 draw();
}
function node(tag,text){
 const e=document.createElement(tag);e.textContent=text;return e;
}
function slotSymbol(i){
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
 svg.setAttribute("aria-hidden","true");
 svg.setAttribute("viewBox","0 0 24 24");
 const path=document.createElementNS("http://www.w3.org/2000/svg","path");
 path.setAttribute("d",typeof paths[i]==="number"?paths[paths[i]]:paths[i]);
 svg.append(path);
 return svg;
}
function slotImage(item,i){
 const icon=item&&itemIcons.get(item[0]);
 if(!icon)return slotSymbol(i);
 const image=document.createElement("img");
 image.className="item-icon";
 image.alt="";
 image.loading="lazy";
 image.src="https://wow.zamimg.com/images/wow/icons/medium/"+encodeURIComponent(icon)+".jpg";
 image.onerror=()=>{
   const fallback=slotSymbol(i);
   fallback.classList.add("item-icon");
   image.replaceWith(fallback);
 };
 return image;
}
function updateClassArt(){
 const kind=$("kind").value, spec=$("spec").value;
 const art=portraitArt(classIcons[kind],spec,kit);
 const panel=$("bodySlots");
 panel.style.setProperty("--class-art",art.url);
 panel.style.setProperty("--accent",art.color);
 panel.dataset.portrait=tr(kind)+"\n"+tr(spec);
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
   if(dps){const cell=node("div",names()[i]+" DPS");cell.append(node("strong",dps),node("small",speedLabel(kit[i]).slice(3)));$("numbers").append(cell)}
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
 closeTip();
 updateClassArt();showScore();combatPanel(kit,preset().set);renderBis();
 $("outfit").textContent=L("全身装备","Equipment")+" · "+kit.filter(Boolean).length+"/17";
 const sockets=kit.flatMap(item=>item?.[6]||[]);
 $("kitSockets").replaceChildren(socketStrip(sockets,false,true));
 enchantPanel.render(kit[active],active,put,kit);
 gemPanel.render(kit,active,put);
 $("bodySlots").replaceChildren();
 kit.forEach((item,i)=>{
   const btn=node("button","");
   btn.dataset.slot=i;
   btn.setAttribute("aria-pressed",i===active);
   btn.className=item?"filled":"";
   if(item?.[0]>=51220&&item[0]<=51314)btn.classList.add("heroic-tier");
   const label=names()[i];
   btn.title=label+(item?" · "+itemName(item)+" · "+info(item)+" · "+socketLabel(item[6]):"");
   if(item?.mod){btn.title+=" · "+enchantPanel.modLabel(item);btn.classList.add("enchanted")}
   if(item?.enchant){btn.title+=" · "+enchantPanel.label(item.enchant);btn.classList.add("enchanted")}
   if(item)attachTip(btn,item);
   btn.setAttribute("aria-label",item?label+" · "+btn.title:label);
   btn.append(slotImage(item,i));
   const text=node("span",label);
   text.append(node("small",item?itemName(item):L("空","Empty")));
   if(item?.[6].length)text.append(gemPanel.decorate(socketStrip(item[6],true),item));
   btn.append(text);
   btn.onclick=()=>{active=i;$("findLoot").value="";$("lootList").scrollTop=0;draw();if(matchMedia("(max-width:800px)").matches)$("activeSlot").scrollIntoView({block:"start"})};
   $("bodySlots").append(btn);
 });
 $("activeSlot").textContent=names()[active]+L(" · 掉落"," · Loot");
 $("activeEffects").replaceChildren();
 appendEffects($("activeEffects"),kit[active],true);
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
 closeTip();
 const q=normalize($("findLoot").value).replace(/^#/,""),boss=$("boss").value;
 const armor=armorFilter("raidArmor",types[active].some(t=>armorSlots.has(t)),()=>{
   $("lootList").scrollTop=0;
   listLoot();
 });
 const list=zoneLoot().filter(r=>(!armor||r.item[7]===armor)&&matchesMode(r)&&(!boss||r.b===boss)&&(types[active].includes(r.item[4])||(titan()&&active===15&&r.item[4]===17))&&
 (!q||String(r.item[0])===q||normalize(r.item[1]+(r.item[2]||"")).includes(q)));
 $("countLoot").textContent=list.length?list.length+L(" 条掉落 · 点击装备"," drops · Click to equip"):L("没有匹配掉落，请调整筛选条件","No drops. Try another filter.");
 const scroll=$("lootList").scrollTop;
 $("lootList").replaceChildren();
 const currentScore=score(kit),plan=preset(),recommended=plan.set[active]?.[0];
 for(const {item,z,d,b} of list){
   const btn=node("button","");
   btn.dataset.id=item[0];
   attachTip(btn,item);
   btn.setAttribute("aria-pressed",kit[active]?.[0]===item[0]);
   const title=node("b",(item[0]===recommended?(plan.shared||plan.substitute?L("★ 参考 · ","★ Alt · "):"★ BiS · "):"")+itemName(item));
   title.prepend(node("em",item[3]));
   const delta=score(nextKit(item))-currentScore;
   const preview=node("span","GS "+deltaText(delta));
   preview.className="gs-preview "+(delta>0?"up":delta<0?"down":"");
   preview.title=L("换装后全身 GS","Projected total GS")+" "+(currentScore+delta);
   title.prepend(preview);
   const raid=zones.find(zone=>zone[0]===z);
   const source=(item[7]?armorName(item[7])+" · ":"")+(!$("raid").value||$("raid").value==="0"?raid[en?2:1]+" · ":"")+bossName(b)+" · "+mode(d,z)+speedLabel(item)+" · "+itemGS(item)+" GS · #"+item[0];
   const details=Object.entries(item[5]).map(([i,v])=>tr(stats[i])+" "+v).join(" · ");
   btn.append(slotImage(item,active),title,node("small",source),socketStrip(item[6]),node("span",details||L("没有可汇总的固定属性","No supported static stats")));
   appendEffects(btn,item);
   if(!titan()&&((active===14&&item[4]===17&&kit[15])||(active===15&&kit[14]?.[4]===17)))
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
 document.querySelector("main>p").textContent=planning?L("选择装备部位，按副本、难度和首领查找掉落。穿戴后可选择附魔及宝石。","Pick a slot, filter raid drops and equip gear to choose enchants and gems."):tr("选择职业与天赋，搜索两件装备，查看换装后的变化。");
 $("undoKit").textContent=L("撤销","Undo");
 $("resetKit").textContent=L("全部卸下","Unequip all");
 $("removeSlot").textContent=L("卸下","Unequip");
 $("totalTitle").textContent=L("装备属性合计","Gear totals");
 $("limits").textContent=L("汇总装备、附魔、宝石和插槽奖励的固定属性，不含多彩百分比及触发效果，武器速度为每次攻击的基础间隔，不含急速。按部位筛选，不校验职业和唯一装备。狂怒战士可双持双手武器。掉落来源为 WoWSims，临时特效仅展示，不计入属性合计。","Fixed gear, enchant, gem and socket bonus stats only. Meta percentages and procs are excluded. Base weapon speed is seconds per attack before haste. No class or uniqueness checks. Fury supports dual two-handers. WoWSims drops exclude token exchanges. Temporary effects are shown separately from totals.");
 $("findLoot").placeholder=L("装备名或 ID","Item name or ID");
 for(const [id,name] of Object.entries({raid:L("副本","Raid"),boss:L("首领","Boss"),difficulty:L("难度","Difficulty"),findLoot:$("findLoot").placeholder}))$(id).setAttribute("aria-label",name);
 choices("raid",[[0,L("全部团本","All raids")],...zones.map(([id,zh,eng])=>[id,L(zh,eng)])]);
 if(!$("raid").dataset.ready){$("raid").value="4812";$("raid").dataset.ready="1"}
 filters();draw();
}
$("undoKit").onclick=()=>{
 previous=total(kit);
 previousKit=kit;kit=backup;
 backup=null;
 save();
};
$("resetKit").onclick=()=>{previousKit=backup=kit.slice();previous=total(kit);kit.fill(null);save()};
$("removeSlot").onclick=()=>put(null);
$("raid").onchange=()=>{$("difficulty").value="0";$("boss").value="";filters()};
$("difficulty").onchange=filters;
$("boss").onchange=listLoot;
$("findLoot").oninput=listLoot;
$("planTab").onclick=()=>{planning=true;display()};
$("compareTab").onclick=()=>{planning=false;display()};
$("lang").addEventListener("change",display);
$("kind").addEventListener("change",draw);
for(const id of ["spec","role"])$(id).addEventListener("change",draw);

display();
})();
