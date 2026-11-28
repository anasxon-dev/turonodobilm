# Telegram bot -> sayt yangiliklari: bir martalik sozlash skripti.
# Ishga tushirish (loyiha papkasida, PowerShell'da):
#   powershell -ExecutionPolicy Bypass -File scripts\telegram-setup.ps1
#
# Skript tokenni yashirin so'raydi, hech qayerga yozmaydi va oxirida xotiradan o'chiradi.

$ErrorActionPreference = 'Stop'
$site = 'https://turon-odobilm.netlify.app'
$channels = @(
  @{ Id = '-1005652093779'; Name = 'turon site (sinov kanali)' },
  @{ Id = '-1004453707262'; Name = 'TURON ODOB-ILM MAKTABLARI (rasmiy kanal)' }
)

function Write-Step($text) { Write-Host ""; Write-Host "== $text" -ForegroundColor Yellow }

Write-Step "1/5  Bot tokeni"
Write-Host "BotFather'dagi bot tokenini joylang (ekranda ko'rinmaydi):"
$secure = Read-Host -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
$token = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr)
[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr)
$api = "https://api.telegram.org/bot$token"

try {
  $me = (Invoke-RestMethod "$api/getMe").result
} catch {
  Write-Host "Token noto'g'ri yoki internet yo'q. Qaytadan urinib ko'ring." -ForegroundColor Red
  exit 1
}
Write-Host ("Bot topildi: @" + $me.username) -ForegroundColor Green

Write-Step "2/5  Bot kanalda adminmi?"
$okChannels = 0
foreach ($c in $channels) {
  try {
    $m = (Invoke-RestMethod "$api/getChatMember?chat_id=$($c.Id)&user_id=$($me.id)").result
    if ($m.status -eq 'administrator') {
      Write-Host ("  OK   " + $c.Name) -ForegroundColor Green
      $okChannels++
    } else {
      Write-Host ("  --   " + $c.Name + ": bot admin emas (" + $m.status + ")") -ForegroundColor DarkYellow
    }
  } catch {
    Write-Host ("  --   " + $c.Name + ": bot kanalga qo'shilmagan") -ForegroundColor DarkYellow
  }
}
if ($okChannels -eq 0) {
  Write-Host "Bot hech bir kanalda admin emas. Kanal -> Administrators -> Add admin -> @$($me.username), keyin skriptni qayta ishga tushiring." -ForegroundColor Red
  exit 1
}

Write-Step "3/5  Maxfiy so'z (webhook secret)"
$bytes = New-Object byte[] 36
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
# Telegram allows only A-Z a-z 0-9 _ - in secret_token.
$secret = ([Convert]::ToBase64String($bytes) -replace '\+', '-' -replace '/', '_' -replace '=', '')
Set-Clipboard -Value $secret
Write-Host "Maxfiy so'z yaratildi va CLIPBOARD'ga nusxalandi."
Write-Host ""
Write-Host "Endi Netlify -> Project configuration -> Environment variables'ga 2 ta o'zgaruvchi qo'shing:" -ForegroundColor Cyan
Write-Host "  TELEGRAM_WEBHOOK_SECRET  = (hozir clipboard'da)        Secret: HA, faqat Production"
Write-Host "  TELEGRAM_BOT_TOKEN       = (BotFather'dagi token)        Secret: HA, faqat Production"
Write-Host "So'ng: Deploys -> Trigger deploy -> Deploy project, va deploy tugashini kuting."
Read-Host "Tayyor bo'lgach Enter bosing"

Write-Step "4/5  Webhook'ni ulash"
$body = @{
  url             = "$site/api/telegram/webhook"
  secret_token    = $secret
  allowed_updates = @('channel_post', 'edited_channel_post')
} | ConvertTo-Json
$set = Invoke-RestMethod -Method Post -Uri "$api/setWebhook" -ContentType 'application/json' -Body $body
if ($set.ok) { Write-Host "Webhook ulandi." -ForegroundColor Green } else { Write-Host $set.description -ForegroundColor Red; exit 1 }

Write-Step "5/5  Tekshiruv"
Start-Sleep -Seconds 2
$info = (Invoke-RestMethod "$api/getWebhookInfo").result
Write-Host ("URL:           " + $info.url)
Write-Host ("Kutayotganlar: " + $info.pending_update_count)
if ($info.last_error_message) {
  Write-Host ("Oxirgi xato:   " + $info.last_error_message) -ForegroundColor Red
  Write-Host "Agar '401' bo'lsa: Netlify'dagi TELEGRAM_WEBHOOK_SECRET skript bergan so'z bilan bir xil emas yoki deploy qilinmagan."
} else {
  Write-Host "Xato yo'q." -ForegroundColor Green
}
Write-Host ""
Write-Host "Sinov: kanalga 'Sinov #sayt' deb yozing va 10-20 soniyadan keyin $site/yangiliklar ni oching." -ForegroundColor Cyan

# Tozalash
$token = $null; $secret = $null; $api = $null
Set-Clipboard -Value ' '
