param([string]$Source=$env:TEMP)
$ErrorActionPreference='Stop'
$db=Get-Content (Join-Path $Source 'forge-raid.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$zh=@{}
foreach($line in [IO.File]::ReadLines((Join-Path $Source 'forge-item_template_locale.sql'))){
  if($line -match "^\((\d+),'zhCN','([^']*)'"){$zh[$Matches[1]]=$Matches[2]}
}
$raidIds=@{}
foreach($line in [IO.File]::ReadLines((Join-Path $PSScriptRoot 'raids.js'))){
  if($line -match '^\[(\d+),'){$raidIds[[int]$Matches[1]]=$true}
}
# Map simulator stats to the existing UI. Hit, crit, haste and AP have multiple channels.
$indices=@(0,1,2,3,4,20,11,5,7,16,8,9,15,22,25,26,23,24,6,27)
function Convert-Stats($values){
  $result=[ordered]@{}
  for($i=0;$i -lt $indices.Length;$i++){
    $v=$values[$indices[$i]]
    if($v){$result["$i"]=$v}
  }
  return $result
}
$colors=@(0,1,2,8,4,12,6,10,14)
$gems=foreach($g in $db.gems){
  if(($g.id -ge 40111 -and $g.id -le 40179 -and $g.id -notin 40122,40135) -or $g.id -in 49110,41285,41380,41398,41401){
    $values=Convert-Stats $g.stats
    if(!$values.Count){throw "Unsupported gem $($g.id)"}
    ConvertTo-Json -InputObject @($g.id,$g.name,$zh["$($g.id)"],$colors[$g.color],$values) -Compress -Depth 4
  }
}
$bonuses=foreach($item in $db.items){
  if($raidIds[$item.id] -and $item.gemSockets.Count){
    $values=Convert-Stats $item.socketBonus
    if($values.Count){ConvertTo-Json -InputObject @($item.id,$values) -Compress -Depth 4}
  }
}
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'gems.js'),"// WoWSims and AzerothCore. See RAID-LICENSE.txt and DATA-LICENSE.txt.`nconst gemData=[`n"+($gems -join ",`n")+"`n];`nconst socketBonuses=new Map([`n"+($bonuses -join ",`n")+"`n]);`n")
$gems.Count
$bonuses.Count
