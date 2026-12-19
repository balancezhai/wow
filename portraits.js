// Class silhouettes and specialization motifs for the equipment panel.
const portraitArt=(()=>{
 const sets={
  warrior:["helm","plate","武器 e6ac65 blade","狂怒 ff5037 axes","防护 6cb5ed shield"],
  paladin:["wings","plate","神圣 ffe682 sun","防护 ffbc58 shield","惩戒 ff7655 hammer"],
  hunter:["feathers","hide","野兽控制 e69b54 paw","射击 86dbe8 bow","生存 9bcf69 trap"],
  rogue:["hood","hide","刺杀 b2eb4a poison","战斗 ff9866 blades","敏锐 ae8aff shadow"],
  priest:["halo","robe","戒律 ffc96a ward","神圣 fff1ae cross","暗影 b274ff eye"],
  deathknight:["horns","plate","鲜血 ff4259 drop","冰霜 62e9ff frost","邪恶 a3e65b skull"],
  shaman:["wolf","hide","元素 52cfff bolt","增强 ffab57 axes","恢复 42ebcb wave"],
  mage:["spire","robe","奥术 d594ff arcane","火焰 ff6a32 fire","冰霜 75dbff frost"],
  warlock:["ram","robe","痛苦 d28aff curse","恶魔学识 90e34c demon","毁灭 ff683a fire"],
  druid:["antlers","hide","平衡 a2caff moon","野性战斗 f7aa55 claw","恢复 80de76 leaf"]
 };
 // Paths are centered on the vertical axis. Each side of the headdress is mirrored.
 const crowns={
  helm:"M0 32 -8 49 -9 74 -35 61 -28 82 0 94Z",
  wings:"M0 90 -33 75 -51 35 -34 49 -41 26 -14 53Z",
  feathers:"M0 88 -43 63 -57 25 -31 47 -33 21 -12 50Z",
  hood:"M0 27 Q-50 54 -48 111 L-32 119 -26 74 0 60Z",
  halo:"M0 85 -35 66 -31 45 -15 63 0 36Z",
  horns:"M0 86 -27 81 Q-72 50 -51 13 Q-44 49 -25 47 L-25 29Z",
  wolf:"M0 91 -36 69 -43 21 -16 45 0 37Z",
  spire:"M0 12 -14 55 -36 31 -29 77 0 86Z",
  ram:"M0 84 -23 71 C-92 92 -75 11 -37 28 Q-60 35 -47 53 L-28 44Z",
  antlers:"M0 78 -29 71 -68 40 -76 13 -60 35 -46 41 -53 8 -33 43 -19 53 -16 25Z"
 };
 const glyph={
 blade:"M0-26 5-14 3 10 12 13 12 16 3 15 2 24H-2L-3 15 -12 16 -12 13 -3 10 -5-14Z",
 axes:"M-19-17Q-6-13 0-23V-5L-9-9 -16 23H-20L-13-10 -23-6Z",
 shield:"M0-23 21-15 17 6 0 24 -17 6 -21-15ZM0-16V15L11 3 14-10Z",
 sun:"M0-26 6-11 18-18 12-6 26 0 12 6 18 18 6 11 0 26 -6 11 -18 18 -12 6 -26 0 -12-6 -18-18 -6-11Z",
 hammer:"M-22-17H22V-3H4V22H-4V-3H-22Z",
 paw:"M-16 17Q0-17 16 17L0 14ZM-21-8l5-6 4 11ZM-10-18l6-5 2 15ZM21-8l-5-6-4 11ZM10-18l-6-5-2 15Z",
 bow:"M-13-24Q29 0-13 24Q17 0-13-24ZM-18-2H13L10-7 23 0 10 7 13 2H-18Z",
 trap:"M-23-10 -12-2 -10-13 0 1 10-13 12-2 23-10 15 12 0 19 -15 12Z",
 poison:"M-7-22H7V-9L18 11 13 20H-13L-18 11 -7-9ZM-3-17V-6L-8 2H8L3-6V-17Z",
 blades:"M-21-22 -10-17 4 7 -1 11 -18-9Z",
 shadow:"M-23 0 0-20 23 0 0 20ZM-15 0 0 5 15 0 0-6Z",
 ward:"M0-25 18-5 0 24 -18-5ZM0-15 -10-4 0 11 10-4Z",
 cross:"M-5-23H5V-8H20V2H5V23H-5V2H-20V-8H-5Z",
 eye:"M-25 0Q0-29 25 0Q0 29-25 0ZM0-11 -5 0 0 11 5 0Z",
 drop:"M0-25Q33 17 0 22Q-33 17 0-25Z",
 frost:"M-2-24H2V-16L9-20 2-10V10L9 20 2 16V24H-2V16L-9 20 -2 10V-10L-9-20 -2-16Z",
 skull:"M-15-18Q0-25 15-18L20 3 10 9 8 20H-8L-10 9 -20 3ZM-15-6 -4 0 -12 4ZM15-6 4 0 12 4Z",
 bolt:"M3-24 -18 5H-3L-10 24 19-6H5L14-24Z",
 wave:"M-22 8Q-5-32 19-7Q-6-14 1 4Q12 16 22 2Q17 27-22 8Z",
 arcane:"M0-24 22 13H-22ZM0-12 -11 7H11ZM0 24 8 16H-8Z",
 fire:"M-2-25Q0-9-14-4L-17-12Q-30 12 0 23Q26 14 15-9L10 0Q11-15-2-25Z",
 curse:"M0-24 5-6 22-14 9 3 18 19 0 9 -18 19 -9 3 -22-14 -5-6Z",
 demon:"M-23-22 -6-9 0-16 6-9 23-22 16 6 0 23 -16 6ZM-13-4 -3 2 -11 4ZM13-4 3 2 11 4Z",
 moon:"M9-22A23 23 0 1 0 19 15Q-14 13 9-22Z",
 claw:"M-18 20 -11-20 -5-23ZM-6 24 1-19 8-23ZM5 21 16-17 22-19Z",
 leaf:"M-15 16Q-29-12 20-22Q24 18-11 19L9-11Z"
 };
 // The model is a schematic. Shape follows equipment type and trim follows
 // the item family, so gem changes never change the silhouette.
 const heroic=item=>item?.[0]>=51220&&item[0]<=51314&&item[3]===277;
 // Equipment sharing an icon also shares its metal finish.
 const finish=item=>{
   const name=itemIcons.get(item[0])||String(item[0]);
   return Array.from(name).reduce((n,ch)=>(n*31+ch.charCodeAt(0))%360,0);
 };
 const trim=(item,accent)=>{
   if(!item)return accent;
   if(item[8]===5)return "#ffae42";
   if(heroic(item))return "#a3ecff";
   return ["#86d8e5","#c69cff","#e7ae76","#90dbab","#f8cb85"][item[7]];
 };
 function weapon(item,mirror,accent){
   if(!item)return "";
   const kind=weaponKinds.get(item[0]),big=item[4]===17;
   const tone=trim(item,accent),flip=mirror?-1:1;
   const shapes={
     1:"M-3-81 -28-93 -32-48 -4-60 4-60 26-49 24-93 3-81Z",
     2:"M-5-15 -9-38 0-64 9-38 5-15Z M-12-16H12V-11H-12Z",
     3:"M-18-5 -20-38 -8-21 0-47 7-22 19-38 18-5Z",
     4:"M-22-76 -15-86 15-86 22-76 19-55 0-50 -19-55Z",
     5:"M0-65 18-43 0-20 -18-43Z M-20-38 -12-16 0-9 12-16 20-38 21-13 0 3 -21-13Z",
     6:"M0-118 -12-85 0-75 12-85Z",
     8:"M0-116 -12-94 0-80 12-94Z M-19-107 -10-81 0-75 10-81 19-107 20-82 0-64 -20-82Z",
     9:"M-6-16 -9-75 0-103 9-75 6-16Z M-20-23 0-14 20-23 15-10 -15-10Z"
   };
   if(item[4]===14)return `<g transform="translate(68 216)" stroke="${tone}" stroke-width="2">
    <path d="M0-57 32-38 28 17 0 56 -28 17 -32-38Z" fill="#142032"/>
    <path d="M0-46 24-31 20 14 0 42 -20 14 -24-31Z" fill="url(#metal)"/>
    <path d="M0-30 12-4 0 18 -12-4Z" fill="${tone}"/></g>`;
   const shaft=kind===8||kind===6?88:22;
   const icon=shapes[kind]||shapes[9];
   const reach=big?1.18:1;
   const angle=[6,8].includes(kind)?6:177;
   const steel=item[8]===5?"#663313":`hsl(${finish(item)},32%,29%)`;
   return `<g transform="scale(${flip} 1) translate(-71 217) rotate(${angle}) scale(.78 ${reach})" stroke="${tone}" stroke-width="2" stroke-linejoin="round">
    <path d="M0 ${shaft}V${[1,4,6,8].includes(kind)?-82:-14}" stroke="#0b1323" stroke-width="8"/>
    <path d="M0 ${shaft}V${[1,4,6,8].includes(kind)?-82:-14}" stroke-width="4"/>
    <path d="${icon}" fill="${steel}"/><path d="${icon}" fill="url(#metal)" opacity=".55"/>
    <path d="M0-6 6 0 0 7 -6 0Z" fill="${tone}"/></g>`;
 }
 function details(kit,color){
   const parts=[
    [0,"M-32 67 -23 45 0 26 23 45 32 67 0 55Z M-28 95 0 109 28 95 0 124Z"],
    [1,"M-22 110 0 133 22 110 0 122Z"],
    [2,"M-92 136 -69 95 -29 123 -50 162Z M92 136 69 95 29 123 50 162Z"],
    [3,"M-65 187 -88 322 -45 298 -75 302Z M65 187 88 322 45 298 75 302Z"],
    [4,"M-49 119 0 140 49 119 33 184 0 203 -33 184Z"],
    [5,"M-84 170 -55 181 -62 201 -90 190Z M84 170 55 181 62 201 90 190Z"],
    [6,"M-92 203 -65 213 -71 236 -92 228Z M92 203 65 213 71 236 92 228Z"],
    [7,"M-39 190 0 205 39 190 43 209 0 225 -43 209Z"],
    [8,"M-43 215 -5 236 -31 280 -55 248Z M43 215 5 236 31 280 55 248Z"],
    [9,"M-47 283 -22 295 -14 336 -68 336 -46 316Z M47 283 22 295 14 336 68 336 46 316Z"]
   ];
   return parts.map(([i,path])=>{
     const item=kit[i];
     if(!item)return "";
     const tone=trim(item,color);
     const shade=heroic(item)?"#194568":`hsl(${finish(item)},32%,28%)`;
     const crest=heroic(item)&&[0,2].includes(i)?(i===0?
       "M-18 48 -16 13 -5 32 0 4 5 32 16 13 18 48 0 38Z":
       "M-90 128 -98 80 -77 105 -67 69 -56 108 -43 87 -45 131Z M90 128 98 80 77 105 67 69 56 108 43 87 45 131Z"):"";
     return `<g stroke="${tone}" stroke-width="${heroic(item)?3:2}" stroke-linejoin="round">
       ${crest?'<path d="'+crest+'" fill="url(#metal)"/>':""}
       <path d="${path}" fill="${shade}" fill-opacity=".86"/>
       <path d="${path}" fill="none" stroke-width="1" transform="translate(0 5)" opacity=".65"/></g>`;
   }).join("");
 }
 return (id,spec,kit=[])=>{
   const [crown,gear,...variants]=sets[id];
   const [,hex,mark]=variants.find(v=>v.startsWith(spec+" ")).split(" ");
   const color="#"+hex;
   const robe=kit[4]?kit[4][4]===20:gear==="robe",plate=kit[2]?kit[2][7]===4:gear==="plate";
   const sign='<path d="'+glyph[mark]+'"/>';
   const emblem=mark==="frost"?[0,60,120].map(a=>'<g transform="rotate('+a+')">'+sign+'</g>').join(""):sign+
      (["axes","blades"].includes(mark)?'<g transform="scale(-1 1)">'+sign+'</g>':"");
   const svg=`<svg id="class_${id}" xmlns="http://www.w3.org/2000/svg" viewBox="-100 0 200 370">
   <defs>
   <radialGradient id="glow"><stop stop-color="${color}" stop-opacity=".55"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>
   <linearGradient id="metal" x2="1" y2=".4"><stop stop-color="#0a1323"/><stop offset=".45" stop-color="${color}" stop-opacity=".58"/><stop offset=".55" stop-color="#324053"/><stop offset="1" stop-color="#101727"/></linearGradient>
   <linearGradient id="edge" x2=".6" y2="1"><stop stop-color="#ffedbf"/><stop offset="1" stop-color="${color}"/></linearGradient>
   <g id="half" stroke-linejoin="round" fill="url(#metal)" stroke="url(#edge)" stroke-width="1.3">
   <path fill="#121c2c" d="M0 99 -56 125 -88 321 -38 293 0 342Z"/>
   <path d="${robe?"M0 178 -37 180 -71 313 -20 342 0 325":"M0 181 -45 190 -55 250 -42 319 -69 337 -10 337 -16 260 0 219"}"/>
   <path d="${robe?"M0 210 -27 218 -39 315 0 354":"M-52 246 -33 235 -12 255 -25 314 -44 308Z"}"/>
   <path d="M0 95 -61 124 -36 197 0 232"/>
   <path d="M0 120 -44 108 -48 148 0 174M0 186 -35 167 -33 188 0 205"/>
   <path d="M-50 126 -80 145 -89 223 -63 237 -42 181Z"/>
   <path d="M-85 170 -54 181 -67 221 -93 207Z"/>
   <path d="${plate?"M-19 112 -66 82 -61 108 -89 99 -96 138 -52 160Z":robe?"M-19 116 -76 86 -66 117 -94 158 -48 142Z":"M-19 120 -64 91 -58 110 -90 104 -77 129 -96 134 -56 158Z"}"/>
   <path d="M-82 132 -61 117 -54 142Z" fill="${color}"/>
   <path d="M0 194 -37 183 -44 205 0 230Z"/>
   <path d="${crowns[crown]}"/>
   <path d="M-27 81 -5 86 -9 91 -23 88Z" fill="${color}"/>
   <path d="M0 119 -22 102 -25 89 -36 108 0 139"/>
   </g></defs>
   <ellipse cy="148" rx="100" ry="147" fill="url(#glow)"/>
   <g fill="none" stroke="${color}" opacity=".55"><circle cy="88" r="78"/><circle cy="88" r="72" stroke-width="3" stroke-dasharray="1 8"/>
   ${crown==="halo"?'<circle cy="73" r="51" stroke-width="5"/>':""}</g>
   ${kit[16]&&kit[16][4]===15?'<g fill="none" stroke="'+trim(kit[16],color)+'" stroke-width="4"><path d="M-94 55 76 302M-94 55Q86 96 76 302"/><path d="M-80 46 88 289" stroke-width="2"/></g>':""}
   <path d="M0 39 -31 60 -29 96 0 125 29 96 31 60Z" fill="#090f1d"/>
   <use href="#half"/><use href="#half" transform="scale(-1 1)"/>
   ${details(kit,color)}
   ${[10,11,12,13].map((i,n)=>kit[i]?'<circle cx="'+[-27,27,-13,13][n]+'" cy="'+[205,205,219,219][n]+'" r="5" stroke="#ffedbf" fill="'+color+'"/>':"").join("")}
   ${kit[16]&&kit[16][4]!==15?'<path fill="'+color+'" stroke="#fff" d="M0 228 9 246 0 266 -9 246Z"/>':""}
   ${weapon(kit[14],false,color)}${weapon(kit[15],true,color)}
   <path fill="${color}" d="M0 37 6 57 0 73 -6 57ZM0 195 9 208 0 221 -9 208Z"/>
   <g transform="translate(0 159)"><circle r="35" fill="#091321" stroke="url(#edge)" stroke-width="2"/>
   <circle r="30" fill="url(#glow)" stroke="${color}" stroke-dasharray="1 5"/>
   <g fill="${color}" fill-rule="evenodd" stroke="${color}" stroke-width=".6">${emblem}</g></g></svg>`;
   return {color,url:'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")'};
 };
})();
