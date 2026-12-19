// GearScoreLite high-level coefficients. All catalog items are above ilvl 120.
const gearScore=(()=>{
 const quality={2:[73,1],3:[81.375,.8125],4:[91.45,.65],5:[91.45,.65]};
 const weights=new Map();
 for(const [factor,slots] of [
   [1,[1,5,7,13,14,20,21,22,23]],[.75,[3,6,8,10]],
   [.5625,[2,9,11,12,16]],[.3164,[15,25,26,28]],[2,[17]]
 ])for(const slot of slots)weights.set(slot,factor);
 function contribution(item,hunter){
   if(!item)return 0;
   const level=item[3],type=item[4],rarity=item[8];
   if(!weights.has(type)||!quality[rarity])return 0;
   const [base,scale]=quality[rarity];
   const score=Math.max(0,Math.floor((level-base)/scale*weights.get(type)*1.8618*(rarity===5?1.3:1)));
   if(!hunter)return score;
   if([15,25,26].includes(type))return score*5.3224;
   if([13,17,21,22].includes(type))return score*.3164;
   return score;
 }
 function total(items,hunter){
   return Math.floor(items.reduce((sum,item)=>sum+contribution(item,hunter),0));
 }
 return {total,item:(item,hunter)=>Math.floor(contribution(item,hunter))};
})();
