param([string]$Source=$env:TEMP)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip=[IO.Compression.ZipFile]::OpenRead((Join-Path $Source 'forge-wotlk.zip'))
function Read-ForgeSource($name){
 $r=[IO.StreamReader]::new($zip.GetEntry("wotlk-master/$name").Open())
 try{$r.ReadToEnd()}finally{$r.Dispose()}
}
$glyphs=@{}
foreach($entry in $zip.Entries){
 if($entry.FullName -match '^wotlk-master/proto/\w+.proto$'){
   foreach($m in [regex]::Matches((Read-ForgeSource "proto/$($entry.Name)"),'(GlyphOf\w+)\s*=\s*(\d+)')){
     $glyphs[$m.Groups[1].Value]=[int]$m.Groups[2].Value
   }
 }
}
$profiles=Get-Content (Join-Path $PSScriptRoot 'sim-presets.json') -Raw -Encoding UTF8|ConvertFrom-Json
foreach($p in $profiles.psobject.Properties){
 $v=$p.Value
 foreach($glyph in $v.glyphs.psobject.Properties){
   if(!$glyphs[$glyph.Value]){throw $glyph.Value}
   $glyph.Value=$glyphs[$glyph.Value]
 }
 $rotation=Read-ForgeSource "ui/$($v.n)/apls/$($v.apl).apl.json"
 $v|Add-Member -NotePropertyName rotation -NotePropertyValue ($rotation|ConvertFrom-Json)
}
$zip.Dispose()
$db=Get-Content (Join-Path $Source 'forge-raid.json') -Raw -Encoding UTF8|ConvertFrom-Json
$ids=@{}
foreach($line in [IO.File]::ReadLines((Join-Path $PSScriptRoot 'items.js'))){
 if($line -match '^\[(\d+),'){$ids[[int]$Matches[1]]=$true}
}
$data=@{
 profiles=$profiles
 items=@($db.items|Where-Object {$ids[$_.id]}|Select-Object id,name,type,armorType,weaponType,handType,rangedWeaponType,stats,gemSockets,socketBonus,weaponDamageMin,weaponDamageMax,weaponSpeed,setName)
 gems=@($db.gems|Select-Object id,name,color,stats)
}
$runtime=([IO.File]::ReadAllText((Join-Path $Source 'forge-simworker.js')) -split '// Wasm binary calls')[0]
function Compress-ForgeData([byte[]]$bytes){
 $stream=[IO.MemoryStream]::new()
 $gzip=[IO.Compression.GZipStream]::new($stream,[IO.Compression.CompressionMode]::Compress)
 $gzip.Write($bytes,0,$bytes.Length)
 $gzip.Dispose()
 [Convert]::ToBase64String($stream.ToArray())
 $stream.Dispose()
}
$wasm=Compress-ForgeData ([IO.File]::ReadAllBytes((Join-Path $Source 'forge-lib.wasm')))
$payload=Compress-ForgeData ([Text.Encoding]::UTF8.GetBytes(($data|ConvertTo-Json -Depth 90 -Compress)))
$js="// WoWSims WotLK and Go runtime. See RAID-LICENSE.txt and GO-LICENSE.txt.`nwindow.forgeEngine={runtime:"+($runtime|ConvertTo-Json -Compress)+",wasm:'$wasm',data:'$payload'};"
[IO.File]::WriteAllText((Join-Path $PSScriptRoot 'sim-engine.js'),$js)
[IO.File]::Copy((Join-Path $Source 'forge-go-license.txt'),(Join-Path $PSScriptRoot 'GO-LICENSE.txt'),$true)
$js.Length
