// Build a lookup once. Match localized descriptions by their full text pattern
// so different ranks of the same spell keep their own values.
const effectsFor=(()=>{
 const byItem=new Map();
 for(const [id,type,spell,text] of itemEffects){
   if(!byItem.has(id))byItem.set(id,[]);
   byItem.get(id).push({type,spell,text});
 }
 const templates={
   49982:"近战攻击有几率触发活力，每 $4 秒恢复 $1 点能量、$2 点怒气或 $3 点法力，持续 $5 秒。",
   49992:"伤害法术有几率召唤瓦格里协助战斗 $1 秒。",
   50028:"治疗法术有几率使目标每秒为自己及附近 $1 码内的友方恢复 $2 点生命，持续 $3 秒。",
   50034:"远程攻击有 $1% 几率立即追加一次攻击，造成 $2% 武器伤害。",
   50035:"近战攻击有几率触发死疽之触，持续 $1 秒，近战攻击额外造成 $2% 暗影伤害。",
   50065:"盾牌格挡值提高 $1 点。",
   50179:"近战攻击有几率使力量提高 $1 点，受到的治疗量最多提高 $2 点，持续 $3 秒。",
   50339:"恢复 $1 点法力。",
   50340:"造成法术伤害后，法术强度提高 $1 点，持续 $2 秒，最多叠加 $3 层。",
   50341:"受到近战攻击时有 $1% 几率提高 $2 点耐力，持续 $3 秒，最多叠加 $4 层。",
   50342:"造成伤害时有几率提高 $1 点攻击强度，持续 $2 秒。",
   50348:"伤害法术有几率使法术强度提高 $1 点，此后每 $3 秒再提高 $2 点，持续 $4 秒。",
   50349:"近战攻击使生命值降至 $1% 以下时，护甲提高 $2 点，持续 $3 秒。",
   50351:"近战攻击有几率获得愤怒微粒。集齐 $1 个后立即用一把近战武器追加一次攻击，造成 $2% 武器伤害。",
   50354:"立即为友方目标恢复 $1 至 $2 点生命。",
   50355:"造成近战或远程伤害后，攻击强度提高 $1 点，持续 $2 秒，最多叠加 $3 层。",
   50356:"吸收 $1 点伤害，持续 $2 秒。",
   50357:"法术强度提高 $1 点，持续 $2 秒。",
   50358:"施法有几率使每 5 秒法力回复提高 $1 点，持续 $3 秒。",
   50359:"治疗法术有几率使附近另一名友方目标立即恢复 $1 至 $2 点生命。",
   50360:"法术造成周期性伤害时有几率提高 $1 点法术强度，持续 $2 秒。",
   50361:"奥术、火焰、冰霜、自然和暗影抗性提高 $1 点，持续 $2 秒。",
   50415:"从敌人身上吸取 $1 至 $2 点生命。",
   50966:"召唤一具尸体保护你，持续 $1 分钟。",
   54571:"近战攻击使生命值降至 $1% 以下时，躲闪等级提高 $2 点，持续 $3 秒。",
   54572:"伤害法术有几率提高 $1 点法术强度，持续 $2 秒。",
   54573:"接下来 $1 秒内，直接治疗会使目标每秒为自己及 $2 码内的友方恢复 $3 点生命，持续 $4 秒。",
   49623:"近战攻击有几率吸取灵魂碎片，每片提高 $1 点力量。集齐 $2 片时，对 $5 码内敌人造成总计 $3 至 $4 点暗影伤害，并提高 $6 点力量，持续 $7 秒。",
   34145:"法术强度提高 $1 点。",36944:"攻击强度提高 $1 点。",36977:"每 $2 秒恢复 $1 点法力。",
   40585:"传送至达拉然。",37050:"护甲穿透等级提高 $1 点。"
 };
 const pattern=text=>text.replace(/\d+(?:\.\d+)?/g,"#");
 const translations=new Map();
 for(const [id,template] of Object.entries(templates)){
   const entry=byItem.get(+id)?.[0];
   if(entry)translations.set(pattern(entry.text),template);
 }
 function translate(text){
   const template=translations.get(pattern(text));
   if(!template)return text;
   const values=text.match(/\d+(?:\.\d+)?/g)||[];
   const chance=text.match(/Proc chance: ([\d.]+%)/);
   const cd=text.match(/([\d.]+)(ms|s|m) cooldown/);
   const parts=[];
   if(chance&&!template.includes("%"))parts.push("触发几率 "+chance[1]);
   if(cd)parts.push("冷却 "+Number((+cd[1]*({ms:.001,s:1,m:60})[cd[2]]).toFixed(2))+" 秒");
   return template.replace(/\$(\d+)/g,(_,i)=>values[i-1])+(parts.length?"（"+parts.join("，")+"）":"");
 }
 function will(id){
   const amount=id===50363?700:600;
   const choices=({战士:[0,10,11],圣骑士:[0,10,11],死亡骑士:[0,10,11],猎人:[1,10,6],潜行者:[1,11,6],萨满祭司:[1,11,6],德鲁伊:[0,1,11]})[$("kind").value];
   const list=choices?.map(i=>tr(stats[i])+" +"+(i===6?amount*2:amount)).join(" / ");
   if(en)return "Attacks have a 35% chance to transform you for 30 sec (105 sec internal cooldown). "+(list?"One random bonus: "+list:"No bonus defined for this class.");
   return "攻击时有 35% 几率变身，持续 30 秒，内置冷却 105 秒。"+(list?"随机获得一项："+list:"当前职业没有对应的属性增益。");
 }
 return item=>(byItem.get(item?.[0])||[]).map(({type,text})=>{
   const label=en?type+": ":({Equip:"装备：",Use:"使用：","Chance on hit":"击中时可能："})[type];
   return label+([50362,50363].includes(item[0])?will(item[0]):en?text:translate(text));
 });
})();
function appendEffects(parent,item,withName=false){
 const lines=effectsFor(item);
 if(!lines.length)return;
 const block=document.createElement("div");
 block.className="item-effects";
 block.dataset.effectItem=item[0];
 if(withName){
   const label=document.createElement("b");
   label.textContent=itemName(item)+" · "+item[3];
   block.append(label);
 }
 for(const line of lines){
   const row=document.createElement("div");
   row.textContent=line;
   block.append(row);
 }
 parent.append(block);
}
