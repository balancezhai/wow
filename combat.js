// Run the synchronous WoWSims JSON API in an isolated worker, including on file://.
function forgeWorker(){
 let db;
 const decode=async text=>{
   const bytes=Uint8Array.from(atob(text),c=>c.charCodeAt(0));
   return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")));
 };
 const classes=["","德鲁伊","猎人","法师","圣骑士","牧师","潜行者","萨满祭司","术士","战士","死亡骑士"];
 const options={
   warrior:{useRecklessness:true,useShatteringThrow:true,shout:1},
   rogue:{mhImbue:2,ohImbue:1,startingOverkillDuration:20,vanishBreakTime:0.1},
   mage:{armor:2},shadow_priest:{armor:1},
   hunter:{ammo:2,useHuntersMark:true,petType:31,petUptime:1,sniperTrainingUptime:.9,timeToTrapWeaveMs:2000},
   retribution_paladin:{aura:3},feral_druid:{latencyMs:100},
   deathknight:{petUptime:1,drwPestiApply:true},
   elemental_shaman:{shield:1,totems:{earth:1,air:3,fire:3,water:1}},
   enhancement_shaman:{shield:2,imbueMh:1,imbueOh:2,totems:{earth:1,air:2,fire:1,water:1}}
 };
 function run({kind,spec,gear,enchants=[],level,armor,seconds,iterations,race,buffed}){
   const profile=db.profiles[kind+spec];
   if(!profile)throw Error("Unsupported specialization");
   const {n,apl,talentsString,glyphs,rotation}=profile;
   const selected=gear.filter(g=>g.id);
   const entries=selected.map(g=>db.items.get(g.id));
   const gems=[...new Set(selected.flatMap(g=>g.gems||[]).filter(Boolean))].map(id=>db.gems.get(id));
   if(entries.includes(undefined)||gems.includes(undefined))throw Error("Unknown item or gem");
   const opts=n==="warlock"?{armor:1,summon:{affliction:4,demo:5,destro:1}[apl],weaponImbue:apl==="destro"?2:1}:options[n]||{};
   if(n==="hunter")opts.petTalents={cobraReflexes:2,dive:true,spikedCollar:3,boarsSpeed:true,cullingTheHerd:3,spidersBite:3,rabid:true,callOfTheWild:true,wildHunt:1,...(apl==="bm"?{bloodthirsty:1,sharkAttack:2,wildHunt:2}:{})};
   const player={name:"Frostforge",race,class:classes.indexOf(kind),equipment:{items:gear},
     database:{items:entries,gems,enchants},talentsString,glyphs,rotation,[n]:{options:opts},
     reactionTimeMs:100,channelClipDelayMs:100,distanceFromTarget:["mage","warlock","hunter","elemental_shaman","shadow_priest","balance_druid"].includes(n)?20:5};
   const stats=Array(35).fill(0);
   stats[20]=armor;
   const request={raid:{parties:[{players:[player]}]},encounter:{duration:seconds,
     executeProportion20:.2,executeProportion25:.25,executeProportion35:.35,targets:[{level,stats,name:"Target",mobType:6}]},
     simOptions:{iterations,randomSeed:"3405"}};
   if(buffed){
     player.buffs={blessingOfKings:true,blessingOfWisdom:2,blessingOfMight:2,vampiricTouch:true};
     request.raid.buffs={giftOfTheWild:2,strengthOfEarthTotem:2,arcaneBrilliance:true,divineSpirit:true,
       trueshotAura:true,leaderOfThePack:2,icyTalons:true,totemOfWrath:true,moonkinAura:2,
       wrathOfAirTotem:true,sanctifiedRetribution:true,bloodlust:true};
     request.raid.debuffs={judgementOfWisdom:true,faerieFire:2,curseOfElements:true,heartOfTheCrusader:true,
       improvedScorch:true,bloodFrenzy:true,mangle:true,sunderArmor:true};
   }
   const result=JSON.parse(raidSimJson(JSON.stringify(request)));
   if(!result||result.errorResult)throw Error(result?.errorResult||"Invalid simulation request");
   const {avg,min,max,stdev}=result.raidMetrics.dps;
   if(!Number.isFinite(avg)||avg<=0)throw Error("No damage");
   return {avg,min,max,stdev,talentsString,apl};
 }
 self.wasmready=()=>postMessage({ready:true});
 self.onmessage=async ({data})=>{
   try{
     if(data.wasm){
       const dataSet=await (await decode(data.data)).json();
       const index=rows=>new Map(rows.map(row=>[row.id,row]));
       db={profiles:dataSet.profiles,items:index(dataSet.items),gems:index(dataSet.gems)};
       const go=new Go();
       db.gems.set(990001,{id:990001,name:"Inactive meta",color:1,stats:Array(35).fill(0)});
       const module=await WebAssembly.instantiate(await (await decode(data.wasm)).arrayBuffer(),go.importObject);
       await go.run(module.instance);
       throw Error("Engine stopped");
     }
     postMessage(run(data));
   }catch(error){postMessage({error:String(error).slice(0,280)})}
 };
}
function startEngine(callback){
 const {runtime,wasm,data}=window.forgeEngine;
 const url=URL.createObjectURL(new Blob([runtime,"\n(",forgeWorker.toString(),")();"],{type:"text/javascript"}));
 const worker=new Worker(url);
 URL.revokeObjectURL(url);
 worker.onmessage=e=>callback(e.data);
 worker.onerror=e=>callback({error:e.message||"Worker error"});
 worker.postMessage({wasm,data});
 return worker;
}
