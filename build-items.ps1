param([string]$Source = $env:TEMP)
$ErrorActionPreference = 'Stop'
$zh = @{}
foreach($line in [IO.File]::ReadLines((Join-Path $Source 'forge-item_template_locale.sql'))){
  if($line -cmatch "^\((\d+),'zhCN','((?:\\.|[^'\\])*)'"){
    $zh[$Matches[1]] = $Matches[2].Replace("\'","'")
  }
}
# WotLK ItemMod identifiers in UI order
$codes = @(4,3,7,5,6,-1,38,45,31,37,32,36,44,12,13,14,15,48,43,35)
$items = foreach($line in [IO.File]::ReadLines((Join-Path $Source 'forge-item_template.sql'))){
  if($line -notmatch "^\((\d+),[24],-?\d+,-?\d+,'((?:\\.|[^'\\])*)',") {continue}
  $id=$Matches[1]
  $name=$Matches[2].Replace("\'","'")
  $v=('0,0,0,0,0,'+$line.Substring($Matches[0].Length)) -split ',',102
  $level=[int]$v[15]
  if($level -lt 187 -or $level -gt 284 -or [int]$v[16] -gt 80 -or [int]$v[6] -notin 2,3,4,5 -or [int]$v[12] -in 0,4,18,19,24,27 -or $name -match '^(test |deprecated|zzold|unused )'){continue}
  $stats=[ordered]@{}
  for($i=27;$i -lt 47;$i+=2){
    $key=$codes.IndexOf([int]$v[$i])
    if($key -ge 0){$stats["$key"]+=[int]$v[$i+1]}
  }
  if([int]$v[55]){$stats['5']=[int]$v[55]}
  if($v[101] -match "^'(?:\\.|[^'\\])*',(.+)$"){
    $block=[int](($Matches[1] -split ',')[9])
    if($block){$stats['17']+=$block}
  }
  if([int]$v[62] -gt 0 -and [double]$v[50] -gt 0){
    $stats['20']=[math]::Round(500*([double]$v[49]+[double]$v[50])/[int]$v[62],1)
  }
  ConvertTo-Json -InputObject @([int]$id,$name,$zh[$id],$level,[int]$v[12],$stats) -Compress -Depth 4
}
if($items.Count -lt 1000){throw 'Incomplete data'}
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'items.js'),"// Adapted from AzerothCore item_template and item_template_locale. See DATA-LICENSE.txt and README.md.`nconst items = [`n"+($items -join ",`n")+"`n];`n")
$items.Count
