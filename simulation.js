const combatPanel=(()=>{
 const L=(zh,english)=>en?english:zh;
 const raceNames=["","血精灵","德莱尼","矮人","侏儒","人类","暗夜精灵","兽人","牛头人","巨魔","亡灵"];
 const raceEnglish=["","Blood Elf","Draenei","Dwarf","Gnome","Human","Night Elf","Orc","Tauren","Troll","Undead"];
 const races={战士:[5,3,4,6,7,8,9,10,2],圣骑士:[5,3,2,1],猎人:[3,6,2,7,8,9,1],潜行者:[5,3,4,6,7,9,10,1],
   牧师:[5,3,6,2,9,10,1],死亡骑士:[5,3,4,6,2,7,8,9,10,1],萨满祭司:[2,7,8,9],法师:[5,4,2,9,10,1],术士:[5,4,7,10,1],德鲁伊:[6,8]};
 let worker,loading,timer,busy=false,version=0,current,signature,result,error,prior;
 const run=$("simulate"),box=$("combatResult");
 function loadEngine(){
   if(!loading)loading=new Promise((resolve,reject)=>{
     const script=document.createElement("script");
     script.src="sim-engine.js";
     script.onload=()=>window.forgeEngine?resolve():reject(Error("Missing engine"));
     script.onerror=()=>{loading=null;reject(Error("Cannot load sim-engine.js"))};
     document.head.append(script);
   });
   return loading;
 }
 function stop(){
   version++;clearTimeout(timer);worker?.terminate();worker=null;busy=false;
 }
 function finish(data){
   clearTimeout(timer);
   busy=false;
   if(data.error){
     error=data.error;stop();
   }else{
     result=data;
     result.diff=prior?.settings===settings()?data.avg-prior.avg:null;
     prior={settings:settings(),avg:data.avg};
   }
   render();
 }
 function settings(){return JSON.stringify({...current,gear:undefined})}
 async function simulate(){
   if(busy){stop();render();return}
   if(!$("targetArmor").reportValidity())return;
   error=null;result=null;busy=true;
   const id=++version;
   render();
   timer=setTimeout(()=>finish({error:"Timeout"}),90000);
   try{
     await loadEngine();
     if(id!==version)return;
     if(worker)worker.postMessage(current);
     else worker=startEngine(data=>{
       if(data.ready)worker.postMessage(current);
       else finish(data);
     });
   }catch(e){if(id===version)finish({error:String(e)})}
 }
 function render(){
   const {kind,spec,gear,iterations,seconds,level}=current;
   const supported=$("role").value==="输出";
   const weapon=gear[kind==="猎人"?16:14].id;
   const invalid=!$("targetArmor").validity.valid;
   const blocked=!supported||!weapon||invalid;
   $("combatTitle").textContent=L("单目标秒伤模拟","Single-target DPS")+" · "+tr(spec)+" "+tr(kind);
   run.disabled=blocked&&!busy;
   run.textContent=busy?L("取消","Cancel"):L("模拟 DPS","Simulate DPS");
   box.replaceChildren();
   if(busy)box.textContent=L("正在本地模拟，请稍候…","Simulating locally…");
   else if(!supported)box.textContent=L("请选择输出专精与输出定位。","Choose a damage specialization and DPS role.");
   else if(!weapon)box.textContent=kind==="猎人"?L("请装备远程武器，或在上方一键穿戴 BiS。","Equip a ranged weapon or use the BiS set above."):L("请装备主手武器，或在上方一键穿戴 BiS。","Equip a main-hand weapon or use the BiS set above.");
   else if(invalid)box.textContent=L("护甲需为 0–50000 的整数。","Enter an armor value from 0 to 50000.");
   else if(error)box.textContent=L("模拟失败，请检查配装或浏览器兼容性。","Check gear and browser compatibility. ")+error;
   else if(!result)box.textContent=L("当前装备已就绪。更换装备、附魔或宝石后重新模拟，可对比上次结果。","Ready. Change gear, enchants or gems and rerun to compare results.");
   else{
     const fmt=value=>Math.round(value).toLocaleString(en?"en-US":"zh-CN");
     const metric=(name,value)=>{
       const el=document.createElement("div"),b=document.createElement("strong");
       el.textContent=name;b.textContent=value;el.append(b);box.append(el);
     };
     metric(L("平均 DPS","Mean DPS"),fmt(result.avg));
     metric(L("平均总伤害","Mean damage"),fmt(result.avg*seconds));
     metric(L("最低 – 最高 DPS","Min – max DPS"),fmt(result.min)+" – "+fmt(result.max));
     metric(L("标准差","Std. deviation"),fmt(result.stdev));
     if(result.diff!==null)metric(L("较上次 DPS","DPS change"),(result.diff>0?"+":"")+fmt(result.diff));
   }
   $("simInfo").textContent=L("模拟条件与限制","Simulation assumptions")+" · Lv."+level+" · "+seconds+"s × "+iterations;
   $("simNote").textContent=L("80 级角色，从背后攻击静止的人形目标。护甲为减益前的设定值。按当前装备、宝石、附魔、预设天赋、雕文及技能循环模拟，不含药剂和 ICC 区域增益。团队模式含嗜血、常见属性增益和破甲等减益。首次运行加载约 8 MB。","Level 80 character attacking a stationary humanoid from behind. Armor is a configurable pre-debuff value. Uses current gear, enchants and gems with preset talents, glyphs and rotations. No consumables or ICC zone buff. Raid mode includes Bloodlust, stat buffs and armor debuffs. Initial download about 8 MB.")+
    (spec==="敏锐"?L(" 敏锐借用战斗循环，仅供参考。"," Subtlety uses the Combat rotation as an approximation."):"")+
    (result?" "+L("天赋代码 ","Talent string ")+result.talentsString:"");
 }
 let kit,reference;
 function update(set,baseline=reference){
   reference=baseline;
   kit=set;
   const kind=$("kind").value,spec=$("spec").value;
   const labels=L(["目标等级","目标护甲","战斗秒数","模拟次数","种族","团队增益"],["Target level","Armor","Duration (s)","Iterations","Race","Buffs"]);
   document.querySelectorAll("#combatInputs label span").forEach((span,i)=>span.textContent=labels[i]);
   const race=$("race"),old=Number(race.value);
   race.replaceChildren(...races[kind].map(id=>new Option((en?raceEnglish:raceNames)[id],id)));
   if(races[kind].includes(old))race.value=old;
   $("buffs").options[0].text=L("仅自身","Solo");
   $("buffs").options[1].text=L("团队","Raid");
   const {enabled}=gemPanel.calculate(set);
   const gear=set.map(item=>item?{id:item[0],enchant:enchantPanel.effect(item),gems:(item.gems||[]).map(id=>{
     const g=gemData.find(g=>g[0]===id);
     return g&&!enabled(g)?990001:id||0;
   })}:{});
   current={kind,spec,gear,enchants:enchantPanel.simulation(set),level:+$("targetLevel").value,seconds:+$("duration").value,iterations:+$("runs").value,
     armor:+$("targetArmor").value,race:+race.value,buffed:$("buffs").value==="raid"};
   ratingGuide(kit,current,reference);
   const key=JSON.stringify([current,$("role").value]);
   if(key!==signature){
     if(busy)stop();
     result=null;error=null;signature=key;
   }
   render();
 }
 $("combatInputs").addEventListener("input",()=>update(kit));
 run.onclick=simulate;
 return update;
})();
