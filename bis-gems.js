// Build a separate fitted set so previews never mutate the BiS reference or undo history.
function planBisGems(set,worn,replace){
 const rules=ratingRules(set,{kind:$("kind").value,spec:$("spec").value,level:+$("targetLevel").value,
   race:+$("race").value,buffed:$("buffs").value==="raid"});
 const {s,c,heal,tank,caster,feral,hunter,rogue,dual}=rules;
 const intellect=heal&&c==="圣骑士";
 const agility=hunter||feral||s==="战斗"||s==="敏锐";
 const attack=s==="刺杀"||s==="增强";
 const meta=tank?41380:heal?41401:caster?41285:41398;
 // Base choices for red, yellow and blue sockets.
 const colors=tank?[40138,feral?40165:40167,40119]:
   intellect?[40151,40123,40164]:
   caster?[40113,40155,heal&&c==="萨满祭司"?40134:40133]:
   agility?[40112,40147,40130]:attack?[40114,40159,40136]:[40111,40142,40129];
 const preferred={1:meta,2:colors[0],4:colors[1],8:colors[2],14:tank?40119:intellect?40123:colors[0]};
 const free=[];
 const plan=set.map((item,i)=>{
   if(!item)return null;
   let source=worn[i]?.[0]===item[0]?worn[i]:item;
   if((i===7&&$("bisBuckle").checked)||([5,6].includes(i)&&$("bisSmith").checked)){
     source=enchantPanel.punch(source,i,true);
   }
   const copy=gemPanel.fitted(source,source.gems);
   copy.gems.forEach((id,j)=>{
     if(id&&!copy.autoGems[j]&&!replace)return;
     const color=copy[6][j];
     copy.gems[j]=preferred[color];
     copy.autoGems[j]=true;
     if(color!==1)free.push({copy,j,color});
   });
   return copy;
 });
 const gems=new Map(gemData.map(g=>[g[0],g]));
 const required=[0,0,0];
 for(const item of plan)for(const id of item?.gems||[]){
   gemPanel.needs[id]?.forEach((n,i)=>required[i]=Math.max(required[i],n));
 }
 const calc=()=>gemPanel.calculate(plan);
 const active=()=>calc().counts.every((n,i)=>n>=required[i]);
 // Preserve socket bonuses and meta requirements when trading primary stats for caps.
 function swap(slot,id){
   const {copy,j,color}=slot,old=copy.gems[j];
   if(!(gems.get(id)[3]&color)||old===id)return false;
   copy.gems[j]=id;
   if(active())return true;
   copy.gems[j]=old;
   return false;
 }
 // A mixed gem can supply a missing meta color without using a unique gem.
 const deficit=()=>calc().counts.reduce((n,count,i)=>n+Math.max(0,required[i]-count),0);
 for(const slot of free){
   const before=deficit();
   if(!before)break;
   const {copy,j,color}=slot,old=copy.gems[j];
   for(const id of [colors[2],colors[1],40166,40133,40155]){
     if(!(gems.get(id)[3]&color))continue;
     copy.gems[j]=id;
     if(deficit()<before)break;
     copy.gems[j]=old;
   }
 }
 const available=new Set(free);
 function fill(stat,goal,options){
   for(const id of options){
     for(const slot of available){
       if(calc().values[stat]>=goal)return;
       if(swap(slot,id))available.delete(slot);
     }
   }
 }
 if(tank&&!feral)fill(13,rules.defenseGoal,[40126,40160]);
 if(!heal&&!tank){
   const hit=caster?rules.spellGoal:rogue||s==="增强"?Math.max(rules.spellGoal,rules.meleeGoal):rules.meleeGoal;
   fill(8,hit,[40125,caster?40153:agility?40148:attack?40157:40143,40166]);
   if(!caster&&!hunter){
     const exp=Math.max(rules.expertise(14),dual?rules.expertise(15):0);
     fill(9,Math.ceil(exp*rules.perExp),[40118,40141]);
   }
   if(["武器","狂怒","战斗","射击","野性战斗"].includes(s)){
     for(const slot of available){
       const gap=rules.arpGoal-calc().values[12];
       if(gap<10)break;
       if(gap>=20&&swap(slot,40117))continue;
       swap(slot,40140);
     }
   }
 }
 return plan;
}
function sameLoadout(a,b){
 return a?.[0]===b?.[0]&&(!a||a.gems.every((id,j)=>id===b.gems?.[j]));
}
