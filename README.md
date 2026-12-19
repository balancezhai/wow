# 霜铸 · Frostforge

打开 index.html 即可离线比较两件装备。右上角切换简体中文与 English。搜索支持中英文名称、物品 ID 和部位筛选。点击 + A 或 + B 会覆盖相应一列。属性可手动修改，差值为 B 减 A。刷新后恢复示例装备。打开 test.html 运行浏览器测试。

Open index.html locally. Search by English or Chinese name, ID or slot. Assign an item to A or B to replace that column. Edit values directly. Changing language or specialization preserves your comparison until reload.

## 数据 / Data

items.js is a filtered and transformed snapshot of the [AzerothCore WotLK world database](https://github.com/azerothcore/azerothcore-wotlk/tree/master/data/sql/base/db_world), from item_template.sql and item_template_locale.sql. See [upstream license](DATA-LICENSE.txt). The conversion source is [build-items.ps1](build-items.ps1).

6,382 records, item levels 187–284, required level at most 80, uncommon through legendary. 16 records without zhCN names fall back to English. This is a database snapshot, not a list of obtainable items. No class or proficiency check. Only supported static stats and base weapon DPS are compared. Triggered effects, sockets, set bonuses, random suffixes and spell-based effects are excluded.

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

To rebuild after generating items.js, use PowerShell from this directory.

```powershell
Invoke-WebRequest https://raw.githubusercontent.com/wowsims/wotlk/master/assets/database/db.json -OutFile "$env:TEMP/forge-raid.json"
.\build-raids.ps1
```
