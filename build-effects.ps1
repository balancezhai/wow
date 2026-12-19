param([string]$Source="$env:TEMP\forge-tooltips.csv")
$ErrorActionPreference="Stop"
$ids=@{}
foreach($line in [IO.File]::ReadLines((Join-Path $PSScriptRoot 'items.js'))){
  if($line -match '^\[(\d+),'){$ids[$Matches[1]]=$true}
}
$effects=foreach($line in [IO.File]::ReadLines($Source)){
  if($line -notmatch '^(\d+),' -or !$ids[$Matches[1]]){continue}
  $id=$Matches[1]
  $html=($line.Substring($id.Length+1)|ConvertFrom-Json).tooltip
  foreach($m in [regex]::Matches($html,'(Equip|Use|Chance on hit):\s*<a [^>]+spell=(\d+)[^>]*>(.*?)</a>')){
    $text=[Net.WebUtility]::HtmlDecode(($m.Groups[3].Value -replace '<[^>]*>','')) -replace '\s+',' '
    ConvertTo-Json -InputObject @([int]$id,$m.Groups[1].Value,[int]$m.Groups[2].Value,$text) -Compress
  }
}
if($effects.Count -lt 1000){throw 'Incomplete effects'}
$nl=[Environment]::NewLine
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'effects.js'),"// WoWSims WotLK tooltip data, see RAID-LICENSE.txt$nl"+"const itemEffects=[$nl"+($effects -join (','+$nl))+"$nl];$nl")
