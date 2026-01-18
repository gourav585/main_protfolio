# PowerShell script to download FPDF library
# Run this script to automatically download FPDF

Write-Host "Downloading FPDF library..." -ForegroundColor Yellow

# Create directory if it doesn't exist
if (-not (Test-Path "fpdf")) {
    New-Item -ItemType Directory -Path "fpdf" | Out-Null
}

# Try downloading from raw GitHub content
$url = "https://raw.githubusercontent.com/Setasign/FPDF/main/fpdf/fpdf.php"
$output = "fpdf\fpdf.php"

try {
    Invoke-WebRequest -Uri $url -OutFile $output -ErrorAction Stop
    $fileSize = (Get-Item $output).Length
    if ($fileSize -gt 50000) {
        Write-Host "✅ FPDF downloaded successfully!" -ForegroundColor Green
        Write-Host "File size: $fileSize bytes" -ForegroundColor Green
        Write-Host "Location: $output" -ForegroundColor Green
    } else {
        Write-Host "⚠️ Downloaded file seems too small. Please verify." -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ Automatic download failed." -ForegroundColor Red
    Write-Host "Please download manually from:" -ForegroundColor Yellow
    Write-Host "1. https://github.com/Setasign/FPDF/releases" -ForegroundColor Cyan
    Write-Host "2. http://www.fpdf.org/en/download.php" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Extract and place fpdf.php in: php/fpdf/fpdf.php" -ForegroundColor Yellow
}
