# 霜铸 · Frostforge

打开 index.html 即可比较两件装备；离线可用，职业专精立绘可离线显示，装备图标需联网。右上角切换简体中文与 English。搜索支持中英文名称、物品 ID 和部位筛选。点击 + A 或 + B 会覆盖相应一列。属性可手动修改，差值为 B 减 A。刷新后恢复示例装备。打开 test.html 运行浏览器测试。

Open index.html locally. Gear comparison works offline; class portraits are local and equipment icons require internet access. Search by English or Chinese name, ID or slot. Assign an item to A or B to replace that column. Edit values directly. Changing language or specialization preserves your comparison until reload.

## 数据 / Data

items.js is a filtered and transformed snapshot of the [AzerothCore WotLK world database](https://github.com/azerothcore/azerothcore-wotlk/tree/master/data/sql/base/db_world), from item_template.sql and item_template_locale.sql. See [upstream license](DATA-LICENSE.txt). The conversion source is [build-items.ps1](build-items.ps1).

6,382 records, item levels 187–284, required level at most 80, uncommon through legendary. 16 records without zhCN names fall back to English. This is a database snapshot, not a list of obtainable items. No class or proficiency check. Only supported static stats and base weapon DPS are compared. Native sockets appear in item order in loot, equipped slots and comparisons. The raid planner includes fixed gem stats and matching socket bonuses. The separate A/B comparison uses base items only. Added sockets, triggered effects, set bonuses, random suffixes and spell-based effects are excluded.

## 更新 / Rebuild

Run from this directory in PowerShell with the matching upstream schema. Review any schema changes and rerun test.html after rebuilding.

```powershell
$base = 'https://raw.githubusercontent.com/azerothcore/azerothcore-wotlk/master/data/sql/base/db_world'
foreach ($table in 'item_template','item_template_locale') {
  Invoke-WebRequest "$base/$table.sql" -OutFile "$env:TEMP/forge-$table.sql"
}
.\build-items.ps1
```

GitLab Pages publishes the static assets, data license, generator and documentation on the default branch.

## 团本配装 / Raid planner

默认打开团本配装。点击 17 个部位之一，筛选副本、难度和首领，点击掉落条目换装。可撤销上一步。浏览器允许本地存储时，配装在刷新后保留。双手武器会替换副手，选择副手时也会移除双手武器。没有职业、唯一装备或泰坦之握校验。武器 DPS 分开显示，装备固定属性不等于角色战斗面板数值。装备比较标签保留独立的双件比较。

The planner joins 2,089 drop records across eight raids from [WoWSims WotLK](https://github.com/wowsims/wotlk/blob/master/assets/database/db.json) to the local item catalog. See [MIT license](RAID-LICENSE.txt). Sources refer to WotLK Classic and may differ from individual 3.3.5 servers. No token exchanges. Unspecified raid sizes remain unlabeled. Ulduar hard modes are not distinguished.

The planner draws local SVG portraits for 10 classes and 30 specializations. Each specialization has its own accent and emblem. Item icon names come from WoWSims; images load from the Wowhead CDN, so they require an internet connection.

To rebuild after generating items.js, use PowerShell from this directory.

```powershell
Invoke-WebRequest https://raw.githubusercontent.com/wowsims/wotlk/master/assets/database/db.json -OutFile "$env:TEMP/forge-raid.json"
.\build-raids.ps1
```

## 宝石 / Gems

团本配装中穿戴带孔装备，选择对应部位后，在掉落筛选上方逐孔选择宝石。普通宝石可跨色使用。每件装备所有插孔均匹配时计入固定插槽奖励。混色宝石同时贡献两种颜色，梦魇之泪贡献三色且全身限一颗。多彩宝石按全身颜色激活，只计算固定数值。更换装备会移除该件装备上的宝石，可撤销上一步。

The planner offers 72 gems including four meta gems. Rebuild gems.js with build-gems.ps1 after generating raids.js, using the same forge-raid.json and forge-item_template_locale.sql inputs. Data comes from WoWSims and AzerothCore under the licenses linked above.

## 装备特效 / Item effects

绿色提示展示装备、命中和使用效果。选择已穿戴部位或悬停可查看详情。临时属性不会计入面板合计。冰冠堡垒与红玉圣殿的已收录提示提供中文，其余未翻译条目显示英文原文。

The local effects index extracts linked Equip, Use and Chance on hit lines from [WoWSims WotLK tooltips](https://github.com/wowsims/wotlk/blob/master/assets/db_inputs/wowhead_item_tooltips.csv). See RAID-LICENSE.txt. Deathbringer's Will bonus choices follow [AzerothCore's class table](https://github.com/azerothcore/azerothcore-wotlk/blob/master/src/server/scripts/Spells/spell_item.cpp). Actual server behavior may vary. To rebuild, pass the downloaded CSV path to build-effects.ps1 -Source after building items.js.

## GS 估算 / GearScore estimate

按 [GearScoreLite](https://forum.wowcircle.com/showthread.php?t=864785) 高等级物品公式，使用物品等级、品质、部位与猎人武器权重。空位记零，宝石、附魔和触发不计分。掉落条目右侧为换装引起的总分变化，包括需卸下的另一手装备。游戏插件版本与服务器规则可能导致差异。

## WLK P5 BiS

在「团本配装」打开「查看推荐」。可切换阵营、查看来源、选择单件或一键穿戴。涉及橙武时可选非橙武备选。卡片按插孔顺序列出宝石。穿戴单件或整套会自动镶嵌，包含已安装的腰带扣。未更换的装备保留附魔和手动宝石，勾选「覆盖手动宝石」可重新配色。支持撤销一步。

推荐随专精、职责、目标等级、种族和团队增益刷新，点击穿戴才会应用。按整套计算多彩激活和配色，输出优先补命中、精准，部分专精再补破甲，非熊坦克优先补防御。手动宝石、只换单件或插孔不足时，需复核实际阈值和多彩状态。

bis.js contains 31 P5 PvE reference sets in planner slot order. Each links to the corresponding Icy Veins guide. Choices include heroic items, alternatives selected from multi-item lists and slot-correct T10 pieces. Destruction uses a T10 baseline with Ruby Sanctum upgrades. Blood DPS borrows Unholy gear. Frost and Unholy tanks borrow Blood gear. Feral tank and DPS use separate lists. Fury assumes Titan’s Grip. bis-gems.js fits gems using preset talents, rating targets and socket colors. This is a heuristic without a DPS optimization search.

## 装备外观 / Equipment appearance

中央 SVG 立绘按职业、专精和实际穿戴的部位更新。冰蓝色装饰用于英雄 T10。武器轮廓按类别绘制，颜色为示意，外观与游戏模型不一一对应。身上的宝石不会改变立绘。

The icon index includes equipment outside raid drops. Keep forge-tooltips.csv beside forge-raid.json when rebuilding build-raids.ps1 for additional icon coverage. CDN icons fall back to local slot symbols on load errors.

## 单目标模拟 / Single-target simulation

在团本配装选择输出专精，穿戴装备后点击「模拟 DPS」。默认目标 80 级、护甲 10000、180 秒、50 次、仅自身增益。可选择 83 级和团队增益。护甲为可修改的假设值。随机种子固定，便于在同等条件下比较装备。请校验角色的装备资格。

The local Web Worker calls [WoWSims WotLK](https://github.com/wowsims/wotlk) raidSimJson with the current 17 slots, enchants and gems. The simulation uses WoWSims item data and preset talents, glyphs and APLs. The displayed equipment totals use the separate AzerothCore snapshot. This model assumes stationary single-target DPS from behind, no consumables, no ICC zone buff, and fixed execute phases. Raid mode adds common raid buffs and target debuffs. Subtlety uses the Combat APL as an approximation. Tanks and healers are excluded. The reported range is the sample minimum and maximum. A small DPS difference may be random variation.

Open sim-test.html for all 23 profiles at levels 80 and 83. sim-ui-test.html exercises gear changes, repeatability and language switching. Use a local HTTP server for iframe tests. The planner itself runs from index.html in modern browsers with WebAssembly, Workers and DecompressionStream.

The engine is lazy-loaded from sim-engine.js. To rebuild, put the following inputs in the directory passed to build-sim.ps1 -Source alongside forge-raid.json. Review any upstream changes before updating.

- forge-lib.wasm from https://wowsims.github.io/wotlk/lib.wasm (tested Git blob f5e9b70fd5ab5de2aab65397ad23b847ec9e96ae)
- forge-simworker.js from https://wowsims.github.io/wotlk/sim_worker.js
- forge-wotlk.zip from https://codeload.github.com/wowsims/wotlk/zip/refs/heads/master
- forge-go-license.txt from https://raw.githubusercontent.com/golang/go/master/LICENSE

WoWSims engine, data and presets use RAID-LICENSE.txt. Go runtime terms are in GO-LICENSE.txt.

## 部位附魔

在全身装备中选择已穿戴的部位，使用附魔下拉框。更换装备会清除原装备的附魔。移除永恒腰带扣会同时取下额外宝石，可撤销。附魔下拉框按常规、工程、铭文、裁缝、制皮及附魔专业分组。选中腕部、手部或腰带后点击「＋ 打孔」增加一个棱彩插孔。BiS 推荐中可分别勾选「腰带打孔」和「锻造打孔（腕、手）」随穿戴自动打孔和镶嵌。取消勾选不会拆除现有插孔，需在对应部位点击「移除额外插孔」。锻造腕部和手部插孔可与附魔共用，腰部工程装置可与腰带扣共用。锻造额外插孔支持 BiS 自动镶嵌，关闭时一并移除该孔宝石。全身专业需求按实际选择去重，超过两个专业时显示警告，仍允许比较。职业与专业技能等级不校验。瞄准镜的远程专属效果、主动及触发效果不计入通用静态属性。模拟效果以 WoWSims 引擎支持为准。

## 属性阈值

DPS 模拟下方显示 80 级角色的装备、固定附魔、已生效宝石和插槽奖励合计。目标等级、种族、团队增益与模拟器共用。输出按 sim-presets.json 的预设天赋计算，治疗和坦克的假设见面板说明。更改预设天赋时需同步更新 thresholds.js。

命中按攻击类型分别计算，精准以消除躲闪为目标。急速和暴击的 P5 对照取推荐套装未镶宝石的等级。公共冷却、稳固射击和背后普攻暴击上限仅适用于标明的场景。换算参考 [WoWSims 核心代码](https://github.com/wowsims/wotlk/tree/master/sim/core) 和 [恢复德鲁伊急速说明](https://www.icy-veins.com/wotlk-classic/restoration-druid-healer-pve-stat-priority)。
