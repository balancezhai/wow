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
