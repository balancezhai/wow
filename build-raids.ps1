param([string]$Source = "$env:TEMP\forge-raid.json")
$ErrorActionPreference = 'Stop'
$db = Get-Content -Raw -Encoding UTF8 $Source | ConvertFrom-Json
$npcs = @{}
foreach($npc in $db.npcs){$npcs[$npc.id]=$npc.name}
$ids = @{}
foreach($line in [IO.File]::ReadLines((Join-Path $PSScriptRoot 'items.js'))){
  if($line -match '^\[(\d+),'){$ids[[int]$Matches[1]]=$true}
}
$icons = @{}
$weapons = @{}
foreach($entry in $db.itemIcons){
  if($ids[$entry.id] -and $entry.icon){$icons[$entry.id]=$entry.icon}
}
$loot = foreach($item in $db.items){
  if(!$ids[$item.id]){continue}
  if($item.icon){$icons[$item.id]=$item.icon}
  if($item.weaponType){$weapons[$item.id]=$item.weaponType}
  foreach($drop in $item.sources.drop){
    if($drop.zoneId -notin 4812,4987,4722,4273,2159,3456,4493,4500){continue}
    $boss=$drop.otherName
    if(!$boss){$boss=$npcs[$drop.npcId]}
    if(!$boss){throw "Missing boss $($item.id)"}
    if(!$item.icon){throw "Missing icon $($item.id)"}
    ConvertTo-Json -InputObject @($item.id,$drop.zoneId,$drop.difficulty,$boss) -Compress
  }
}
if($loot.Count -lt 500){throw "Incomplete drop data"}
$tooltips=Join-Path (Split-Path -Parent $Source) 'forge-tooltips.csv'
if(Test-Path -LiteralPath $tooltips){
  foreach($line in [IO.File]::ReadLines($tooltips)){
    if($line -notmatch '^(\d+),'){continue}
    $id=[int]$Matches[1]
    if($ids[$id] -and !$icons[$id] -and $line -match '"icon":"([a-z0-9_]+)"'){$icons[$id]=$Matches[1]}
  }
}
$weaponRows = foreach($id in ($weapons.Keys | Sort-Object)){
  "[$id,$($weapons[$id])]"
}
$iconRows = foreach($id in ($icons.Keys | Sort-Object {[int]$_})){
  ConvertTo-Json -InputObject @([int]$id,$icons[$id]) -Compress
}
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'raids.js'),"// WoWSims WotLK, see RAID-LICENSE.txt`nconst drops = [`n"+($loot -join ",`n")+"`n];`nconst itemIcons = new Map([`n"+($iconRows -join ",`n")+"`n]);`nconst weaponKinds = new Map([`n"+($weaponRows -join ",`n")+"`n]);`n")
$loot.Count
