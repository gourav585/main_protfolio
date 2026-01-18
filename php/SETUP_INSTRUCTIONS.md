# 🚀 FPDF Installation - Step by Step

## ✅ What's Already Done

✅ PHP endpoint created: `generate_contact_pdf.php`  
✅ Directory structure created: `php/fpdf/` and `php/pdfs/`  
✅ React code updated to use PDF generation  
✅ Configuration files created  

## 📥 Step 1: Download FPDF

### Option A: Direct Download (Easiest)

1. **Visit:** http://www.fpdf.org/en/download.php
2. **Click:** "Download FPDF" button
3. **Extract** the ZIP file
4. **Find** `fpdf.php` in the extracted folder
5. **Copy** `fpdf.php` to `php/fpdf/fpdf.php`

### Option B: GitHub Download

1. **Visit:** https://github.com/Setasign/FPDF/releases
2. **Download** the latest release ZIP
3. **Extract** and find `fpdf.php` in `fpdf/` folder
4. **Copy** to `php/fpdf/fpdf.php`

### Option C: Using PowerShell (Windows)

```powershell
cd php\fpdf
Invoke-WebRequest -Uri "http://www.fpdf.org/en/download/fpdf17.zip" -OutFile "fpdf.zip"
Expand-Archive -Path "fpdf.zip" -DestinationPath "." -Force
# Then move fpdf.php from extracted folder
```

### Option D: Manual Copy

1. Download from: http://www.fpdf.org/
2. Extract ZIP file
3. Navigate to extracted folder
4. Find `fpdf.php`
5. Copy to: `C:\Users\ASUS\OneDrive\Desktop\mainportfolio\php\fpdf\fpdf.php`

## ✅ Step 2: Verify Installation

Check that file exists:
```powershell
Test-Path "php\fpdf\fpdf.php"
```

Should return: `True`

Check file size (should be > 50KB):
```powershell
(Get-Item "php\fpdf\fpdf.php").Length
```

Should show: ~180000 bytes (or similar)

## 🔧 Step 3: Set Permissions (if needed)

If using Linux/Mac:
```bash
chmod 755 php/pdfs
```

Windows: Usually not needed, but ensure `pdfs` folder exists and is writable.

## 🧪 Step 4: Test Installation

### Test PHP Endpoint:

```bash
curl -X POST http://localhost/php/generate_contact_pdf.php \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","message":"Test message"}'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "PDF generated successfully!",
  "pdf": {
    "filename": "contact_20260118_143025.pdf",
    "downloadUrl": "http://localhost/php/pdfs/contact_20260118_143025.pdf"
  }
}
```

### Test from React Form:

1. Start React: `cd client && npm run dev`
2. Open: `http://localhost:3000/contact`
3. Fill form and submit
4. Check `php/pdfs/` directory for generated PDF

## ❌ Troubleshooting

### "FPDF library not found"
- ✅ Verify `php/fpdf/fpdf.php` exists
- ✅ Check file size is > 50KB
- ✅ Verify path in `generate_contact_pdf.php`

### "Permission denied"
```bash
# Windows PowerShell (as Admin):
icacls "php\pdfs" /grant Users:F

# Linux/Mac:
chmod 755 php/pdfs
```

### "404 Not Found"
- ✅ Check PHP endpoint URL in `client/src/services/api.js`
- ✅ Ensure web server is running
- ✅ Verify `.htaccess` file exists

---

## 📋 Quick Checklist

- [ ] Downloaded FPDF from http://www.fpdf.org/
- [ ] Placed `fpdf.php` in `php/fpdf/fpdf.php`
- [ ] Verified file exists and size > 50KB
- [ ] Set permissions on `php/pdfs/` directory
- [ ] Tested PHP endpoint with curl
- [ ] Tested from React form
- [ ] PDF appears in `php/pdfs/` directory

---

**Once FPDF is installed, everything else is ready to work!** 🎉
