# Scans vid1..VID-6 folders and stages clean web media into assets/media/ + album-manifest.json
$ErrorActionPreference = 'Stop'
$root = 'd:\birthday'
$mediaDir = Join-Path $root 'assets\media'
New-Item -ItemType Directory -Force -Path $mediaDir | Out-Null

$chapterSpecs = @(
  @{
    folder = 'vid1'
    kicker = 'Chapter 1 • Video & Voice'
    title = 'Chapter 1 — Where Our Story Glows'
    desc = 'A dreamy visual memory paired with my personal recording for you.'
    defaultSong = ''
  },
  @{
    folder = 'vid2'
    kicker = 'Chapter 2 • Video & Recording'
    title = 'Chapter 2 — Heartbeats & Feelings'
    desc = 'Moments that replay in my heart, told in my own voice.'
    defaultSong = ''
  },
  @{
    folder = 'vid3'
    kicker = 'Chapter 3 • Photos & Song'
    title = 'Chapter 3 — Kannaana Kanne'
    desc = 'Tamil Kavithai and memories dedicated to you while Kannaana Kanne plays in the background.'
    defaultSong = 'assets/media/ch3-audio.mp3'
  },
  @{
    folder = 'vid4- love explanation'
    kicker = 'Chapter 4 • Video Story'
    title = 'Chapter 4 — Love Explanation'
    desc = 'Putting into words why my heart chose only you, Kaviya.'
    defaultSong = ''
    ownAudioVideo = $true
  },
  @{
    folder = 'vid5 -how i see her'
    kicker = 'Chapter 5 • Video Story'
    title = 'Chapter 5 — How I See Her'
    desc = 'Through my eyes, you are grace, light, and everything beautiful.'
    defaultSong = ''
    ownAudioVideo = $true
  },
  @{
    folder = 'VID-6'
    kicker = 'Chapter 6 • Video Story'
    title = 'Chapter 6 — Forever With You'
    desc = 'Our sixth chapter unfolding in my own voice and feelings for you.'
    defaultSong = ''
    ownAudioVideo = $true
  }
)

$chapters = @()
$idx = 0

foreach ($spec in $chapterSpecs) {
  $idx++
  $folderPath = Join-Path $root $spec.folder
  if (-not (Test-Path $folderPath)) { continue }

  $files = Get-ChildItem -File $folderPath | Sort-Object Name
  $visuals = @()
  $audioSrc = $spec.defaultSong
  $audioLabel = if ($spec.defaultSong) { 'Kannaana Kanne (Background Song)' } else { '' }

  $vNum = 0
  foreach ($f in $files) {
    $ext = $f.Extension.ToLowerInvariant()
    if ($ext -in '.mp3', '.wav', '.m4a', '.ogg', '.adding') {
      $outExt = if ($ext -eq '.adding') { '.wav' } else { $ext }
      $destName = "ch$idx-audio$outExt"
      Copy-Item $f.FullName (Join-Path $mediaDir $destName) -Force
      $audioSrc = "assets/media/$destName"
      $audioLabel = if ($f.BaseName -match 'kannaana-kanne') {
        'Kannaana Kanne (Background Song)'
      } else {
        "$($f.BaseName) (Background Track)"
      }
    } elseif ($ext -in '.mp4', '.webm', '.mov') {
      $vNum++
      $destName = "ch$idx-vis$vNum.mp4"
      Copy-Item $f.FullName (Join-Path $mediaDir $destName) -Force
      $vis = @{
        type = 'video'
        src = "assets/media/$destName"
      }
      if ($spec.ownAudioVideo -and $vNum -eq 1) {
        $vis.hasOwnAudio = $true
      }
      $visuals += $vis
    } elseif ($ext -in '.jpg', '.jpeg', '.png', '.webp') {
      $vNum++
      $destName = "ch$idx-vis$vNum$ext"
      Copy-Item $f.FullName (Join-Path $mediaDir $destName) -Force
      $vis = @{
        type = 'image'
        src = "assets/media/$destName"
        alt = "$($spec.title) photo $vNum"
        caption = if ($idx -eq 3 -and $vNum -eq 1) {
          '“உன் விழி பார்த்த நொடி முதல், என் இதயத்தின் துடிப்பு உன் பேரை மட்டுமே சொல்கிறது...”'
        } else {
          $spec.desc
        }
      }
      $visuals += $vis
    }
  }

  # Keep previous Chapter 3 portrait photo if still staged in assets/media
  if ($idx -eq 3 -and (Test-Path (Join-Path $mediaDir 'chapter-3-photo.jpg'))) {
    $visuals += @{
      type = 'image'
      src = 'assets/media/chapter-3-photo.jpg'
      width = 1086
      height = 1448
      alt = 'Portrait in traditional white shirt and veshti dedicated to Kaviya'
      caption = '“கண்ணான கண்ணே... நீ என் உலகத்தின் அழகு!”'
    }
  }

  $chapters += @{
    kicker = $spec.kicker
    title = $spec.title
    desc = $spec.desc
    audioSrc = $audioSrc
    audioLabel = $audioLabel
    visuals = $visuals
  }
}

$manifest = @{ chapters = $chapters } | ConvertTo-Json -Depth 6
[System.IO.File]::WriteAllText((Join-Path $root 'album-manifest.json'), $manifest, [System.Text.UTF8Encoding]::new($false))
Write-Output "Synced $($chapters.Count) chapters to album-manifest.json"
