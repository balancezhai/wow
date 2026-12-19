const gemPanel=(()=>{
 const catalog=new Map(gemData.map(g=>[g[0],g]));
 const needs={41285:[0,0,2],41380:[1,0,2],41398:[1,1,1],41401:[1,1,1]};
 const colors=[2,4,8];
 const L=(zh,eng)=>en?eng:zh;
 const colorName=c=>({6:L("橙","Orange"),10:L("紫","Purple"),12:L("绿","Green"),14:L("棱彩","Prismatic")})[c]||socketNames[c][+en];
 const format=values=>Object.entries(values).map(([i,n])=>"+"+n+" "+tr(stats[i])).join(" · ");
 const get=(item,i)=>catalog.get(item?.gems?.[i]);
 function fitted(item,ids=[],used=new Set()){
   const copy=item.slice();
   copy.mod=item.mod;
   copy.enchant=item.enchant||0;
   copy.gems=item[6].map((socket,i)=>{
     const gem=catalog.get(ids[i]);
     if(!gem||(gem[3]===1)!==(socket===1))return null;
     if(gem[0]===49110){
       if(used.has(gem[0]))return null;
       used.add(gem[0]);
     }
     return gem[0];
   });
   copy.autoGems=copy.gems.map((id,i)=>!!id&&!!item.autoGems?.[i]);
   return copy;
 }
 function calculate(kit){
   const all=kit.flatMap(item=>item?.gems||[]).map(id=>catalog.get(id)).filter(Boolean);
   const counts=colors.map(c=>all.filter(g=>g[3]&c).length);
   const enabled=g=>!needs[g[0]]||needs[g[0]].every((n,i)=>counts[i]>=n);
   const matches=item=>item[6].every((color,i)=>color===14||(get(item,i)?.[3]&color));
   const values=stats.slice(0,20).map(()=>0);
   function add(map){
     for(const [i,v] of Object.entries(map||{}))if(+i<values.length)values[i]+=v;
   }
   for(const item of kit){
     if(!item)continue;
     add(item[5]);
     if(item.enchant)add(enchantPanel.values(item.enchant));
     if(item[6].length&&matches(item))add(socketBonuses.get(item[0]));
   }
   for(const gem of all)if(enabled(gem))add(gem[4]);
   return {values,all,counts,enabled,matches};
 }
 function decorate(strip,item){
   strip.querySelectorAll("i").forEach((badge,i)=>{
     const gem=get(item,i);
     if(gem){
       badge.dataset.gem=gem[3];
       strip.title+=" · "+itemName(gem);
     }
   });
   return strip;
 }
 function render(kit,active,change){
   const panel=$("gemPanel"),item=kit[active];
   const {counts,all,enabled,matches}=calculate(kit);
   const message=document.createElement("div");
   message.className="gem-summary";
   const labels=colors.map((c,i)=>colorName(c)+" "+counts[i]);
   message.textContent=L("已镶嵌 ","Gems ")+all.length+" · "+labels.join(" / ");
   $("kitSockets").append(message);
   for(const gem of all.filter(g=>g[3]===1)){
     const rule=needs[gem[0]].map((n,i)=>n?colorName(colors[i])+" ≥ "+n:"").filter(Boolean).join(" · ");
     const status=document.createElement("div");
     status.className=enabled(gem)?"up":"gem-warning";
     status.textContent=itemName(gem)+" · "+(enabled(gem)?L("已激活","Active"):L("未激活","Inactive"))+" · "+rule;
     message.append(status);
   }
   panel.replaceChildren();
   panel.hidden=!item?.[6].length;
   if(panel.hidden)return;
   const title=document.createElement("b");
   title.textContent=L("镶嵌 · ","Socket · ")+itemName(item);
   panel.append(title);
   item[6].forEach((socket,i)=>{
     const label=document.createElement("label");
     const select=document.createElement("select");
     select.dataset.socket=i;
     select.setAttribute("aria-label",colorName(socket)+" "+L("插孔","socket")+" "+(i+1));
     select.add(new Option(L("空插孔 / 移除宝石","Empty / Remove gem"),""));
     const current=get(item,i);
     for(const match of [true,false]){
       const group=document.createElement("optgroup");
       group.label=match?L("匹配插孔","Matching"):L("其他颜色 · 无插槽奖励","Other colors · no socket bonus");
       for(const gem of gemData){
         const [id,,,mask,values]=gem;
         if((mask===1)!==(socket===1)||Boolean(mask&socket)!==match)continue;
         const taken=id===49110&&current!==gem&&all.includes(gem);
         const rule=needs[id]?.map((n,j)=>n?colorName(colors[j])+"≥"+n:"").filter(Boolean).join(" ");
         const option=new Option(colorName(mask)+" · "+format(values)+" · "+itemName(gem)+(rule?" · "+rule:"")+(taken?L("（已使用）"," (in use)"):""),id);
         option.disabled=taken;
         group.append(option);
       }
       if(group.childElementCount)select.append(group);
     }
     select.value=current?.[0]||"";
     select.onchange=()=>{
       const ids=item[6].map((_,j)=>j===i?Number(select.value):item.gems?.[j]);
       const changed=fitted(item,ids);
       changed.autoGems[i]=false;
       change(changed);
       panel.querySelectorAll("select")[i]?.focus({preventScroll:true});
     };
     const badge=socketStrip([socket],true);
     badge.append(socket===14?L("额外孔","Extra"):colorName(socket));
     label.append(badge,select);
     panel.append(label);
   });
   const bonus=socketBonuses.get(item[0]);
   const status=document.createElement("div");
   status.className=matches(item)&&bonus?"up":"";
   status.textContent=bonus?L("插槽奖励 ","Bonus ")+format(bonus)+" · "+(matches(item)?L("已生效","Active"):L("需所有插孔配色匹配","Match every socket")):L("无可计算的插槽奖励","No supported bonus");
   panel.append(status);
 }
 return {calculate,fitted,render,decorate,needs,format,get};
})();
