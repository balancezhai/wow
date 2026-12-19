const $ = id => document.getElementById(id);
const classes = {
  战士:["武器","狂怒","防护"], 圣骑士:["神圣","防护","惩戒"],
  猎人:["野兽控制","射击","生存"], 潜行者:["刺杀","战斗","敏锐"],
  牧师:["戒律","神圣","暗影"], 死亡骑士:["鲜血","冰霜","邪恶"],
  萨满祭司:["元素","增强","恢复"], 法师:["奥术","火焰","冰霜"],
  术士:["痛苦","恶魔学识","毁灭"], 德鲁伊:["平衡","野性战斗","恢复"]
};
const stats = "力量 敏捷 耐力 智力 精神 护甲 攻击强度 法术强度 命中等级 精准等级 暴击等级 急速等级 护甲穿透等级 防御等级 躲闪等级 招架等级 格挡等级 格挡值 每5秒回蓝 韧性等级".split(" ");
const rows = new Map();
const number = input => input.valueAsNumber || 0;
function options(id, values){
  $(id).replaceChildren(...values.map(value => new Option(value,value)));
}
function changeClass(){
  options("spec",classes[$("kind").value]);
  changeSpec();
}
function changeSpec(){
  const spec = $("spec").value;
  const roles = spec==="防护" ? ["坦克"] :
    ["神圣","戒律","恢复"].includes(spec) ? ["治疗"] :
    spec==="野性战斗" || $("kind").value==="死亡骑士" ? ["输出","坦克"] : ["输出"];
  options("role", roles);
  arrange();
}
function priorities(){
  const c=$("kind").value, s=$("spec").value, r=$("role").value;
  if(r==="坦克"){
    if(c==="德鲁伊") return "耐力 护甲 敏捷 躲闪等级 精准等级 命中等级";
    return "耐力 护甲 防御等级 躲闪等级 招架等级 "+(c==="死亡骑士"?"精准等级":"格挡等级 格挡值");
  }
  if(r==="治疗") return (c==="圣骑士"?"智力 法术强度":"法术强度 智力")+" 急速等级 暴击等级 每5秒回蓝 精神";
  if(["法师","牧师","术士"].includes(c)||["元素","平衡"].includes(s))
    return "法术强度 命中等级 急速等级 暴击等级 智力 精神";
  const main=["猎人","潜行者","德鲁伊","萨满祭司"].includes(c)?"敏捷":"力量";
  return main+" 攻击强度 命中等级 "+(c==="猎人"?"":"精准等级 ")+
    (["射击","战斗","武器","狂怒","野性战斗"].includes(s)?"护甲穿透等级 暴击等级 急速等级":"暴击等级 急速等级 护甲穿透等级");
}
function arrange(){
  $("title").textContent=["kind","spec","role"].map(id=>$(id).value).join(" · ");
  const order=new Set([...priorities().split(" "),...stats]);
  $("rows").replaceChildren(...Array.from(order,key=>rows.get(key).element));
}
function refresh(){
  let gains=0, losses=0;
  for(const {a,b,out} of rows.values()){
    const x=number(a), y=number(b), max=Math.max(1,x,y);
    a.style.setProperty("--fill",100*x/max+"%");
    b.style.setProperty("--fill",100*y/max+"%");
    const d=y-x;
    out.value=d>0?"+"+d:d===0?"—":String(d);
    out.className=d>0?"up":d<0?"down":"";
    if(d>0)gains++;
    if(d<0)losses++;
  }
  $("summary").textContent="换装后　"+gains+" 项提高　"+losses+" 项降低";
}
function fill(left={},right={}){
  $("a").value=left.name||"";
  $("b").value=right.name||"";
  for(const [key,{a,b}] of rows){
    a.value=left[key]??"";
    b.value=right[key]??"";
  }
  refresh();
}
function example(){
  const [first,second,third,fourth]=priorities().split(" ");
  fill({name:"霜纹指环（示例）",[first]:80,[second]:72,[third]:40,[fourth]:56},
       {name:"暮光指环（示例）",[first]:96,[second]:63,[third]:52,[fourth]:56});
}
function swap(a,b){[a.value,b.value]=[b.value,a.value]}
$("swap").onclick=()=>{
  swap($("a"),$("b"));
  for(const {a,b} of rows.values())swap(a,b);
  refresh();
};
$("demo").onclick=example;
$("clear").onclick=()=>fill();
for(const key of stats){
  const element=document.createElement("div");
  element.className="row";
  const label=document.createElement("span");
  label.textContent=key;
  const [a,b]=["当前装备","候选装备"].map(prefix=>{
    const input=document.createElement("input");
    input.type="number";
    input.inputMode="numeric";
    input.min="0";
    input.placeholder="0";
    input.setAttribute("aria-label",prefix+" "+key);
    input.oninput=()=>{
      if(input.value) input.value=Math.max(0,Math.trunc(number(input)));
      refresh();
    };
    return input;
  });
  const out=document.createElement("output");
  element.append(label,a,b,out);
  rows.set(key,{element,a,b,out});
}
options("kind",Object.keys(classes));
$("kind").onchange=changeClass;
$("spec").onchange=changeSpec;
$("role").onchange=arrange;
changeClass();
example();
