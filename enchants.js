const enchantPanel=(()=>{
 const L=(zh,enName)=>en?enName:zh;
 const zh={
   3327:"冰虫腿甲强化片",3328:"蛛魔腿甲强化片",3599:"个人电磁脉冲发生器",3601:"炸弹腰带",3603:"手部火箭发射器",
   3605:"弹力衬垫",3728:"黑光刺绣",3835:"大师的利斧铭文",3836:"大师的峭壁铭文",3837:"大师的巅峰铭文",3838:"大师的风暴铭文",
   3859:"高弹力蛛丝布",3860:"装甲护网",3872:"神圣魔线",3873:"大师魔线",3878:"思维放大圆盘",
   983:"超强敏捷",1071:"特效耐力",1099:"特效敏捷",1597:"强效突袭",1952:"防御",1953:"强效防御",2332:"超强法术能量",2673:"猫鼬",3222:"特效敏捷",3231:"精准",3232:"海象人的活力",3234:"精确",3246:"优异法术能量",3253:"武器大师",3294:"强效护甲",3330:"厚北地护甲片",3368:"堕落十字军符文",3370:"冰锋符文",3604:"超级加速器",3606:"硝化甘油推进器",3607:"太阳瞄准镜",3608:"觅心瞄准镜",3719:"辉煌魔线",3721:"天蓝魔线",3722:"亮纹刺绣",3730:"剑刃刺绣",3756:"毛皮衬垫·攻击强度",3757:"毛皮衬垫·耐力",3758:"毛皮衬垫·法术强度",3788:"精确",3789:"狂暴",3790:"黑魔法",3791:"耐力",3808:"强效利斧铭文",3809:"强效峭壁铭文",3810:"强效风暴铭文",3811:"强效巅峰铭文",3817:"折磨秘药",3818:"坚定防御者秘药",3819:"祝福治愈秘药",3820:"燃烧谜团秘药",3822:"霜皮腿甲片",3823:"冰鳞腿甲片",3826:"履冰",3827:"杀戮",3829:"强效突袭",3831:"强效速度",3832:"强力属性",3833:"超强潜能",3834:"极效法术能量",3839:"突袭",3840:"强效法术能量",3843:"钻石折射瞄准镜",3845:"强效突袭",3850:"特效耐力",3852:"强效角斗士铭文",3854:"法杖·强效法术能量",41611:"永恒腰带扣"};
 const professions=[
   ["附魔专业","Enchanting",[3791,3839,3840]],
   ["工程学","Engineering",[3599,3601,3603,3604,3605,3606,3859,3860,3878]],
   ["制皮","Leatherworking",[3756,3757,3758,3327,3328]],
   ["裁缝","Tailoring",[3722,3728,3730,3872,3873]],
   ["铭文","Inscription",[3835,3836,3837,3838]],
   ["锻造","Blacksmithing",["socket"]]
 ];
 const profession=id=>professions.find(p=>p[2].includes(id));
 const beltMods=[3601,3599];
 const catalog=[...enchantData,[41611,8,"Eternal Belt Buckle",{}]];
 const byId=new Map(catalog.map(e=>[e[0],e]));
 const statIndex=[0,1,2,3,4,34,11,5,12,16,13,14,15,22,25,26,23,24,6,27];
 const values=id=>{
   const raw=byId.get(id)?.[3]||{};
   return Object.fromEntries(statIndex.flatMap((k,i)=>raw[k]?[[i,raw[k]]]:[]));
 };
 function choices(item,slot){
   const type=slot<11?slot+1:[11,12,12,13,13,14][slot-11];
   return catalog.filter(([id,t])=>{
     if(beltMods.includes(id))return false;
     if(id===3330)return [1,3,5,7,9,10].includes(type);
     if(t!==type)return false;
     if(t===14)return scopeWeapons.has(item[0]);
     if(t!==13)return true;
     if([1071,1952].includes(id))return item[4]===14;
     if(![13,17,21,22].includes(item[4]))return false;
     if(id===3854)return weaponKinds.get(item[0])===8;
     if(id===3827)return item[4]===17;
     return true;
   });
 }
 function label(id){
   const [,t,name]=byId.get(id);
   const extra={
     3601:L("主动投掷炸弹","Use grenade"),3599:L("干扰机械目标","Disrupt mechanical targets"),
     3603:L("主动火焰伤害","Use fire damage"),3605:L("降落伞","Parachute"),3859:L("降落伞","Parachute"),
     3878:L("主动精神控制","Use mind control"),3606:L("主动加速","Use speed boost"),
     3722:L("触发法术强度","Spell power proc"),3730:L("触发攻击强度","Attack power proc"),3728:L("触发恢复法力","Mana restore proc"),
     41611:L("额外棱彩插孔","Extra prismatic socket"),3607:L("远程急速 +40","Ranged haste +40"),
     3608:L("远程暴击 +40","Ranged crit +40"),3843:L("远程伤害 +15","Ranged damage +15"),
     3789:L("触发攻击强度 +400","Proc +400 AP"),3790:L("触发急速 +250","Proc +250 haste"),
     2673:L("触发敏捷和攻速","Agility and speed proc"),3604:L("主动急速 +340","Use +340 haste"),
     3232:L("移动加速","Movement speed"),3253:L("威胁 +2%","Threat +2%")
   }[id];
   const p=profession(id);
   const req=p?L(p[0],p[1]):[3368,3370].includes(id)?L("死亡骑士","Death Knight"):"";
   return [L(zh[id],name),...Object.entries(values(id)).map(([k,v])=>"+"+v+" "+tr(stats[k])),extra,req].filter(Boolean).join(" · ");
 }
 function apply(item,slot,id,gems,used,mod=item.mod){
   const copy=item.slice();
   copy.autoGems=item.autoGems;
   copy.enchant=choices(item,slot).some(e=>e[0]===id)?id:0;
   copy.mod=slot===7&&beltMods.includes(mod)?mod:[5,6].includes(slot)&&mod==="socket"?mod:null;
   if(item.enchant===41611||item.mod==="socket")copy[6]=item[6].slice(0,-1);
   if(copy.enchant===41611||copy.mod==="socket")copy[6]=[...copy[6],14];
   return gemPanel.fitted(copy,gems,used);
 }
 function punch(item,slot,enabled){
   if(slot===7)return apply(item,slot,enabled?41611:0,item.gems);
   if(slot===5||slot===6)return apply(item,slot,item.enchant,item.gems,undefined,enabled?"socket":null);
   return item;
 }
 function render(item,slot,change,kit){
   const used=new Set(kit.flatMap(i=>[profession(i?.mod),profession(i?.enchant)]).filter(Boolean));
   const info=document.createElement("div");
   info.className=used.size>2?"gem-warning":"gem-summary";
   if(used.size){
     info.textContent=L("专业需求 ","Professions ")+used.size+"/2 · "+[...used].map(p=>L(p[0],p[1])).join(" / ")+
       (used.size>2?L(" · 超出双专业限制，仅供比较"," · Over the two-profession limit, preview only"):"");
     $("kitSockets").append(info);
   }
   const panel=$("enchantPanel");
   panel.replaceChildren();
   panel.hidden=!item;
   if(!item)return;
   const options=choices(item,slot);
   if(!options.length){panel.textContent=L("此装备无可用附魔","No enchant available for this item");return}
   const title=document.createElement("label"),select=document.createElement("select");
   title.htmlFor=select.id="enchant";
   title.textContent=L("附魔 · ","Enchant · ")+itemName(item);
   select.add(new Option(L("无附魔 / 移除","None / Remove"),0));
   for(const p of [undefined,...professions]){
     const entries=options.filter(([id])=>profession(id)===p);
     if(!entries.length)continue;
     const group=document.createElement("optgroup");
     group.label=p?L(p[0],p[1]):L("常规选项","Standard");
     for(const [id] of entries)group.append(new Option(label(id),id));
     select.append(group);
   }
   select.value=item.enchant||0;
   select.onchange=()=>{
     change(apply(item,slot,+select.value,item.gems));
     $("enchant").focus({preventScroll:true});
   };
   const hint=document.createElement("small");
   hint.textContent=item.enchant?label(item.enchant):L("按装备类型筛选，职业与专业限制请自行核对。","Filtered by item type. Check class and profession requirements.");
   if(slot!==7)panel.append(title,select,hint);
   else{
     const field=document.createElement("label");
     const control=document.createElement("select");
     control.id="professionMod";
     field.append(L("工程学 · 可与腰带扣共用","Engineering · stacks with buckle"));
     control.add(new Option(L("无工程装置","No gadget"),0));
     for(const id of beltMods)control.add(new Option(label(id),id));
     control.value=item.mod||0;
     control.onchange=()=>{
       change(apply(item,slot,item.enchant,item.gems,undefined,+control.value));
       $("professionMod").focus({preventScroll:true});
     };
     field.append(control);
     panel.append(field);
   }
   if(![5,6,7].includes(slot))return;
   const box=document.createElement("div"),btn=document.createElement("button"),detail=document.createElement("small");
   box.className="punchBox";
   const enabled=item.mod==="socket"||item.enchant===41611;
   const source=slot===7?L("永恒腰带扣 · 无专业要求","Eternal Belt Buckle · any profession"):L("锻造专属","Blacksmithing only");
   btn.type="button";
   btn.id="punchSocket";
   btn.textContent=enabled?L("移除额外插孔","Remove extra socket"):L("＋ 打孔","＋ Add socket");
   btn.onclick=()=>{
     change(punch(item,slot,!enabled));
     $("punchSocket").focus({preventScroll:true});
   };
   detail.textContent=source+" · "+(enabled?L("已打孔","Socket added"):L("增加 1 个棱彩插孔","Add 1 prismatic socket"));
   if(enabled&&item.gems?.at(-1))detail.append(L("，移除时会一并取下宝石。"," · Removing also clears its gem."));
   box.append(btn,detail);
   panel.append(box);
 }
 function modLabel(item){
   return item.mod==="socket"?L("锻造 · 额外棱彩插孔","Blacksmithing · extra socket"):label(item.mod);
 }
 const effect=item=>item.enchant===41611||!item.enchant?(beltMods.includes(item.mod)?item.mod:0):item.enchant;
 function simulation(set){
   return [...new Set(set.filter(Boolean).map(effect).filter(Boolean))].map(effectId=>{
     const raw=byId.get(effectId)[3];
     return {effectId,stats:Array.from({length:35},(_,i)=>raw[i]||0)};
   });
 }
 return {apply,punch,render,values,label,simulation,modLabel,effect};
})();
