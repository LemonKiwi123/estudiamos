# Draws the Estudiamos icon and saves the Microsoft Store tiles and logos (run by make-msix.js).
# Same blue fade and same rounded square as the Leemos icon, with the two cards on it.
# With -App it also makes the app's own icons in StudyCards (only needed if you change the drawing).
param([string]$Out = (Join-Path $PSScriptRoot 'images'), [switch]$App)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path $Out | Out-Null

function New-Round([float]$x, [float]$y, [float]$w, [float]$h, [float]$d) {   # $d = width of the corner circle
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $p.AddArc($x, $y, $d, $d, 180, 90); $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90); $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure(); return $p
}
# The theme colors (themes.js): fade from top to bottom, and the lines on the card. Only the Windows icon comes in all three.
$looks = [ordered]@{ blue = '#3b82f6', '#254fd6', '#2563eb'; orange = '#f0692c', '#c43c08', '#d9480f'; red = '#f2454e', '#bf1420', '#e0202b' }
$script:look = $looks.blue
function Hex([string]$h) { [System.Drawing.ColorTranslator]::FromHtml($h) }
# $full: the blue goes all the way to the edges, for phones that cut the icon into their own shape
function Draw-Icon($g, [float]$x0, [float]$y0, [float]$s, [bool]$full) {
  $f = $s / 256.0
  $rect = New-Object System.Drawing.RectangleF $x0, ($y0 - 1), $s, ($s + 2)
  $fade = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, (Hex $script:look[0]), (Hex $script:look[1]), 90
  if ($full) { $g.FillRectangle($fade, $x0, $y0, $s, $s) } else { $g.FillPath($fade, (New-Round ($x0 + 8 * $f) ($y0 + 8 * $f) (240 * $f) (240 * $f) (56 * $f))) }
  # the cards, on a 38 x 38 grid (the same drawing as the logo in the app)
  $k = 5.91 * $f; $ox = $x0 + 10.65 * $f; $oy = $y0 + 13.65 * $f
  $was = $g.Transform
  $cx = $ox + 20 * $k; $cy = $oy + 19 * $k
  $g.TranslateTransform($cx, $cy); $g.RotateTransform(8); $g.TranslateTransform(-$cx, -$cy)
  $back = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(98, 255, 255, 255))
  $g.FillPath($back, (New-Round ($ox + 9 * $k) ($oy + 6 * $k) (22 * $k) (26 * $k) (8 * $k)))
  $g.Transform = $was
  $g.FillPath([System.Drawing.Brushes]::White, (New-Round ($ox + 7 * $k) ($oy + 7 * $k) (22 * $k) (26 * $k) (8 * $k)))
  $pen = New-Object System.Drawing.Pen (Hex $script:look[2]), ([Math]::Max(1.0, 2.3 * $k))
  $pen.StartCap = 'Round'; $pen.EndCap = 'Round'
  foreach ($l in @(@(15, 24), @(20, 24), @(25, 19))) { $g.DrawLine($pen, $ox + 12 * $k, $oy + $l[0] * $k, $ox + $l[1] * $k, $oy + $l[0] * $k) }
}
function New-Png([int]$w, [int]$h, [int]$icon, [bool]$full) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp); $g.SmoothingMode = 'AntiAlias'; $g.PixelOffsetMode = 'HighQuality'
  $g.Clear([System.Drawing.Color]::Transparent)
  Draw-Icon $g (($w - $icon) / 2) (($h - $icon) / 2) $icon $full
  $g.Dispose(); $ms = New-Object System.IO.MemoryStream; $bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png); $bmp.Dispose()
  return ,$ms.ToArray()
}
function Save-Img([string]$name, [int]$w, [int]$h, [int]$icon) { [System.IO.File]::WriteAllBytes((Join-Path $Out $name), (New-Png $w $h $icon $false)) }

Save-Img 'Square44x44Logo.png' 44 44 44
Save-Img 'Square44x44Logo.targetsize-44_altform-unplated.png' 44 44 44
Save-Img 'Square71x71Logo.png' 71 71 56
Save-Img 'Square150x150Logo.png' 150 150 110
Save-Img 'Square310x310Logo.png' 310 310 220
Save-Img 'Wide310x150Logo.png' 310 150 110
Save-Img 'StoreLogo.png' 50 50 50
Save-Img 'SplashScreen.png' 620 300 200
Write-Output "Store images saved in $Out"

if ($App) {
  $dir = (Resolve-Path (Join-Path $PSScriptRoot '..\..\StudyCards')).Path
  foreach ($n in 192, 256, 512) { [System.IO.File]::WriteAllBytes((Join-Path $dir "icon-$n.png"), (New-Png $n $n $n $false)) }
  # full squares: iPhone home screen (180) and Android (mask), which cut the corners themselves
  [System.IO.File]::WriteAllBytes((Join-Path $dir 'icon-180.png'), (New-Png 180 180 180 $true))
  foreach ($n in 192, 512) { [System.IO.File]::WriteAllBytes((Join-Path $dir "icon-mask-$n.png"), (New-Png $n $n $n $true)) }
  # the Windows icon: every size in one file, for each theme color (the app switches the shortcuts between them, see shortcuts.js)
  foreach ($name in $looks.Keys) {
    $script:look = $looks[$name]
    $sizes = 16, 20, 24, 32, 40, 48, 64, 256; $pngs = @(); foreach ($s in $sizes) { $pngs += ,(New-Png $s $s $s $false) }
    $ms = New-Object System.IO.MemoryStream; $bw = New-Object System.IO.BinaryWriter $ms
    $bw.Write([uint16]0); $bw.Write([uint16]1); $bw.Write([uint16]$sizes.Count); $at = 6 + 16 * $sizes.Count
    for ($i = 0; $i -lt $sizes.Count; $i++) {
      $b = [byte]($sizes[$i] % 256); $bw.Write($b); $bw.Write($b); $bw.Write([uint16]0); $bw.Write([uint16]1); $bw.Write([uint16]32)
      $bw.Write([uint32]$pngs[$i].Length); $bw.Write([uint32]$at); $at += $pngs[$i].Length
    }
    foreach ($p in $pngs) { $bw.Write([byte[]]$p) }
    $bw.Flush(); [System.IO.File]::WriteAllBytes((Join-Path $dir $(if ($name -eq 'blue') { 'estudiar.ico' } else { "estudiar-$name.ico" })), $ms.ToArray())
  }
  $script:look = $looks.blue
  Write-Output "App icons saved in $dir"
}
