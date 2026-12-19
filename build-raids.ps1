param([string]$Source = "$env:TEMP\forge-raid.json")
$ErrorActionPreference = 'Stop'
$db = Get-Content -Raw -Encoding UTF8 $Source | ConvertFrom-Json
$npcs = @{}
foreach($npc in $db.npcs){$npcs[$npc.id]=$npc.name}
$ids = @{}
foreach($line in [IO.File]::ReadLines((Join-Path $PSScriptRoot 'items.js'))){
  if($line -match '^\[(\d+),'){$ids[[int]$Matches[1]]=$true}
}
$loot = foreach($item in $db.items){
  if(!$ids[$item.id]){continue}
  foreach($drop in $item.sources.drop){
    if($drop.zoneId -notin 4812,4987,4722,4273,2159,3456,4493,4500){continue}
    $boss=$drop.otherName
    if(!$boss){$boss=$npcs[$drop.npcId]}
    if(!$boss){throw "Missing boss $($item.id)"}
    ConvertTo-Json -InputObject @($item.id,$drop.zoneId,$drop.difficulty,$boss) -Compress
  }
}
if($loot.Count -lt 500){throw "Incomplete drop data"}
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'raids.js'),"// WoWSims WotLK, see RAID-LICENSE.txt`nconst drops = [`n"+($loot -join ",`n")+"`n];`n")
$loot.Count
