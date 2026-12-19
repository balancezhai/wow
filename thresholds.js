// Level 80 rating conversions from WoWSims. Bonuses below correspond to sim-presets.json.
function ratingRules(set,config){
 const {kind:c,spec:s,level,race,buffed}=config;
 const role=$("role").value,heal=role==="治疗",tank=role==="坦克",dps=role==="输出";
 const L=(zh,eng)=>en?eng:zh;
 const elite=level===83,physical=elite?8:5,spell=elite?17:4,dodge=elite?26:20;
 const shaman=c==="萨满祭司",dk=c==="死亡骑士",rogue=c==="潜行者",hunter=c==="猎人";
 const caster=heal||["牧师","术士","法师"].includes(c)||s==="平衡"||s==="元素";
 const feral=s==="野性战斗",dual=!!set[15]&&[13,17,22].includes(set[15][4]);
 const draenei=race===2?1:0;
 const perHit=32.789989,perSpell=26.231993,perCrit=45.905987,perExp=8.197496;
 const expRace=item=>{
   const weapon=weaponKinds.get(item?.[0]);
   if(race===5&&[4,9].includes(weapon))return 3;
   if(race===3&&weapon===4)return 5;
   if(race===7&&[1,3].includes(weapon))return 5;
   return 0;
 };
 const dualBonus=dual&&s==="增强"?6:0;
 const precision=dps?({狂怒:3,战斗:5,刺杀:5,射击:2,野兽控制:2}[s]||0)+dualBonus:0;
 const oneHand=item=>dk&&dps&&s==="冰霜"&&[13,21,22].includes(item?.[4])?3:0;
 const mainBonus=precision+draenei+oneHand(set[14]);
 const magicBonus=dps?({暗影:3,平衡:4,元素:3,奥术:6,痛苦:3,战斗:5,刺杀:5}[s]||0)
   +(c==="法师"&&s==="冰霜"?3:0)+(dk?3:0):0;
 const debuff=buffed||s==="暗影"||s==="平衡"?3:0;
 const tankExp=tank?(feral?10:dk&&s!=="鲜血"?0:6):0;
 const talentExp=dps?({武器:4,战斗:10,惩戒:10,增强:9,野性战斗:10,鲜血:6,冰霜:5,邪恶:5}[s]||0):tankExp;
 const mastery=s==="武器"?4:0; // Weapon Mastery removes one percent dodge only.
 const hitGoal=(percent,bonus,factor)=>Math.ceil(Math.max(0,percent-bonus)*factor);
 const meleeGoal=hitGoal(physical,mainBonus,perHit);
 const spellGoal=hitGoal(spell,magicBonus+debuff+draenei,perSpell);
 const expertise=i=>Math.max(0,dodge-talentExp-mastery-expRace(set[i]));
 const defenseGoal=Math.ceil(((elite?540:525)-400)*4.918498);
 const arpGoal=s==="武器"?1260:1400;
 return {c,s,level,buffed,heal,tank,dps,L,elite,physical,spell,dodge,shaman,dk,rogue,hunter,caster,feral,dual,draenei,
  perHit,perCrit,perExp,expRace,mainBonus,magicBonus,debuff,talentExp,mastery,hitGoal,meleeGoal,spellGoal,expertise,defenseGoal,arpGoal};
}
function ratingGuide(set,config,reference){
 const {c,s,level,buffed,heal,tank,dps,L,elite,physical,spell,dodge,shaman,dk,rogue,hunter,caster,feral,dual,draenei,
  perHit,perCrit,perExp,expRace,mainBonus,magicBonus,debuff,talentExp,mastery,hitGoal,meleeGoal,spellGoal,expertise,defenseGoal,arpGoal}=ratingRules(set,config);
 const rating=gemPanel.calculate(set).values;
 const base=gemPanel.calculate(reference).values;
 const cards=$("ratingCards");
 cards.replaceChildren();
 const notes=[];
 $("ratingTitle").textContent=L("属性阈值","Stat targets")+" · "+tr(c)+" · "+tr(s)+" · Lv."+level;
 $("ratingHelp").textContent=L("当前属性等级 / 目标","Rating / target");
 const elem=(tag,str)=>{const el=document.createElement(tag);el.textContent=str;return el};
 function card(id,title,now,goal,detail,type="cap"){
   const div=elem("div",""),diff=goal-now;
   div.className="ratingCard "+type;
   div.dataset.metric=id;div.dataset.target=goal;div.dataset.value=now;
   const label=elem("b",title);
   const progress=document.createElement("progress");
   progress.max=Math.max(1,goal);
   progress.value=goal?Math.min(now,goal):1;
   progress.setAttribute("aria-label",title);
   const status=type==="ref"?L("P5 对照","P5 ref."):diff>0?
    (type==="optional"?L("相差 ","Gap "):L("还差 ","Need "))+diff:
    (diff<0?L("高出 ","Over ")+(-diff):L("达标","Met"));
   const line=elem("div","");
   line.append(elem("strong",now+" / "+goal),elem("span",status));
   div.append(label,line,progress,elem("small",detail));
   cards.append(div);
 }
 const hitDetail=(percent,bonus)=>L("基础 ","Base ")+percent+"% · "+L("加成 ","Bonus ")+bonus+"%";
 if(!heal&&!caster){
   card("hit",hunter?L("远程命中","Ranged hit"):L("近战技能命中","Melee special hit"),rating[8],
     meleeGoal,hitDetail(physical,mainBonus));
   if(!hunter){
     const hands=dual&&expRace(set[14])!==expRace(set[15])?[14,15]:[14];
     for(const i of hands){
       const racial=expRace(set[i]);
       const req=expertise(i);
       const hand=hands.length===1?"":i===14?L("主手","Main "):L("副手","Off ");
       card(i===14?"expertise":"offExpertise",hand+L("精准 · 防躲闪","Expertise · dodge"),rating[9],Math.ceil(req*perExp),
         L("装备需 ","Gear needs ")+req+L(" 点精准"," expertise")+(racial?L(" · 种族 +"," · Racial +")+racial:""));
     }
     if(tank&&elite)notes.push(L("正面还可能被招架。83 级目标的招架上限为 56 点精准，通常不必堆满。","Frontal attacks can be parried. The level 83 parry cap is 56 expertise, not a gearing priority."));
   }
 }
 if(!heal&&(caster||rogue||dk||s==="增强")){
   const bonus=magicBonus+debuff+draenei;
   const label=rogue?L("毒药命中","Poison hit"):s==="奥术"?L("奥术法术命中","Arcane hit"):s==="暗影"?L("暗影法术命中","Shadow hit"):L("法术命中","Spell hit");
   card("spellHit",label,rating[8],spellGoal,hitDetail(spell,bonus),dk?"optional":"cap");
 }
 if(tank&&!feral){
   const defense=elite?540:525;
   card("defense",L("防御等级 · 免暴","Defense rating"),rating[13],defenseGoal,L("防御技能 ","Defense skill ")+defense+L("，不含韧性","; no resilience"));
 }
 if(dual&&!caster&&!hunter){
   card("whiteHit",L("双持普攻命中","Dual-wield white hit"),rating[8],hitGoal(physical+19,mainBonus,perHit),
     L("仅供参考，不建议优先堆满","Optional, not a priority"),"optional");
 }
 if(!caster&&!tank&&!(shaman||s==="惩戒")){
   const arms=s==="武器";
   card("arp",L("护甲穿透","Armor penetration"),rating[12],arpGoal,
     arms?L("战斗姿态提供 10%，不含触发","10% Battle Stance, no procs"):L("静态上限，不含触发","Static cap before procs"),"optional");
 }
 const hasteFactor=!caster&&!hunter&&(dk||shaman||feral||c==="圣骑士")?1.3:1;
 const hastePct=(rating[11]*hasteFactor/perHit).toFixed(2);
 const critPct=(rating[10]/perCrit).toFixed(2);
 card("haste",L("急速等级","Haste rating"),rating[11],base[11],L("等级提供 +","From rating +")+hastePct+"%","ref");
 card("crit",L("暴击等级","Crit rating"),rating[10],base[10],L("等级提供 +","From rating +")+critPct+"%","ref");
 if(caster){
   let mult=(buffed||s==="平衡"?1.03:1)*(buffed||s==="元素"?1.05:1);
   if(s==="奥术"||s==="平衡")mult*=1.03;
   if(heal&&c==="德鲁伊")mult*=1.1;
   if(heal&&c==="圣骑士")mult*=1.15;
   if(s==="戒律")mult*=1.06;
   const goal=Math.ceil((1.5/mult-1)*100*perHit);
   card("gcd",L("法术急速 · 1 秒公共冷却","Haste · 1 s spell GCD"),rating[11],goal,
      L("仅针对基础 1.5 秒公共冷却","For a base 1.5 s spell GCD"),"optional");
   if(heal)notes.push(({德鲁伊:L("假设大地母亲的恩赐 5/5、无星空专注。","Assumes 5/5 Gift of the Earthmother, no Celestial Focus."),圣骑士:L("假设纯洁审判 5/5 已生效。","Assumes active 5/5 Judgements of the Pure.")})[c]||
     (s==="戒律"?L("假设启迪 3/3，不计争分夺秒。","Assumes 3/3 Enlightenment without Borrowed Time."):L("不计短时治疗急速效果。","Temporary healing haste is excluded.")));
   notes.push(L("公共冷却达到 1 秒后，急速仍可缩短较长法术的施法时间。","Haste can still shorten longer casts after the spell GCD reaches one second."));
 }else if(hunter){
   const goal=Math.max(0,Math.ceil((2/1.5/1.15/(s==="野兽控制"?1.2:1)-1)*100*perHit));
   card("steady",L("急速 · 稳固射击","Haste · Steady Shot"),rating[11],goal,L("1.5 秒施法，含 15% 远程加速","1.5 s cast with 15% ranged haste"),"optional");
 }else if(!tank){
   const miss=Math.max(0,physical+(dual?19:0)-mainBonus-rating[8]/perHit);
   const avoid=Math.max(0,dodge-mastery-talentExp-expRace(set[14])-Math.floor(rating[9]/perExp))*.25;
   const ceiling=100-(elite?24:6)-miss-avoid+(elite?4.8:0);
   notes.push(L("背后主手白字暴击上限约 ","Rear main-hand auto-attack crit ceiling ≈ ")+ceiling.toFixed(1)+L("%（战斗面板暴击率，含增益；不适用于技能）。","% (buffed sheet crit, not specials)."));
 }
 if(draenei)notes.push(L("德莱尼英雄灵气已计入 1% 命中。","Includes 1% hit from Heroic Presence."));
 if(s==="惩戒")notes.push(L("复仇圣印雕文按生效时 +10 精准计算。","Includes +10 expertise with Glyph of Seal of Vengeance active."));
 if(s==="武器")notes.push(L("含武器掌握 1/2（躲闪 −1%）、天赋精准 +4。","Includes Weapon Mastery 1/2 (−1% dodge) and Strength of Arms 2/2 (+4 expertise)."));
 if(tank){
   const talent=({德鲁伊:L("原始精准","Primal Precision"),圣骑士:L("战斗精准","Combat Expertise"),战士:L("活力","Vitality"),死亡骑士:L("第三次战争老兵","Veteran of the Third War")})[c];
   notes.push(tankExp?L("假设点满"+talent+"，精准 +"+tankExp+"。","Assumes full "+talent+" (+"+tankExp+" expertise)."):L("未计入额外天赋精准。","No talent expertise assumed."));
 }
 if(dps)notes.push(L("天赋按模拟器专精预设计算。","Uses the simulator’s preset talents."));
 if(!dps)notes.push(L("治疗和坦克未加载输出天赋，数值按列出的假设估算。","No DPS talent profile is applied to tanks or healers."));
 $("ratingNotes").textContent=notes.join(" ")+(en?" ":"")+L("P5 对照取当前推荐套装未镶宝石的等级，非必达值。超过某项上限仍可能对其他攻击有效。","P5 references are ungemmed preset ratings, not required caps. Excess rating for one attack may benefit another.");
}
