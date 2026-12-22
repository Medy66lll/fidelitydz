param(
  [Parameter(Mandatory=$true)]
  [string]$VoiceoverPath,
  [string]$VideoPath = "public\videos\fidelitydz-explainer.mp4"
)

if (-not (Test-Path $VoiceoverPath)) {
  Write-Error "Fichier audio introuvable : $VoiceoverPath"
  exit 1
}
if (-not (Test-Path $VideoPath)) {
  Write-Error "Fichier vidéo introuvable : $VideoPath"
  exit 1
}

$tmpOut = "$VideoPath.muxed.mp4"
ffmpeg -y -loglevel error -i $VideoPath -i $VoiceoverPath -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 128k -af "loudnorm=I=-16:TP=-1.5:LRA=11" -shortest -movflags +faststart $tmpOut
if ($LASTEXITCODE -eq 0) {
  Move-Item -Force $tmpOut $VideoPath
  Write-Output "OK : Voice-over ElevenLabs intégré dans $VideoPath (-16 LUFS, faststart)."
} else {
  Write-Error "Erreur ffmpeg lors du mixage."
  exit 1
}
