# 📄 PDF Generation Implementation Guide

## ✅ Implementation Complete

Your contact form now generates PDFs using PHP FPDF when submitted!

---

## 📁 Files Created/Modified

### New Files:
1. ✅ `php/generate_contact_pdf.php` - PHP endpoint for PDF generation
2. ✅ `php/.htaccess` - Apache configuration
3. ✅ `php/pdfs/.htaccess` - PDF directory access rules
4. ✅ `php/pdfs/.gitkeep` - Git tracking for pdfs directory
5. ✅ `php/README.md` - PHP setup instructions
6. ✅ `php/INSTALL_FPDF.md` - FPDF installation guide

### Modified Files:
1. ✅ `client/src/services/api.js` - Added PHP API methods
2. ✅ `client/src/pages/Contact.jsx` - Updated to use PDF generation

---

## 🚀 Quick Setup

### Step 1: Install FPDF

**Option A: Composer (Recommended)**
```bash
cd php
composer require setasign/fpdf
```

**Option B: Manual**
1. Download FPDF: https://github.com/Setasign/FPDF
2. Extract `fpdf.php` to `php/fpdf/fpdf.php`

### Step 2: Set Permissions
```bash
chmod 755 php/pdfs
```

### Step 3: Configure PHP Endpoint URL

Update `client/src/services/api.js` or set environment variable:
```env
VITE_PHP_API_URL=http://localhost/php/generate_contact_pdf.php
```

### Step 4: Test

1. Start your web server (Apache/Nginx with PHP)
2. Open contact form: `http://localhost:3000/contact`
3. Fill and submit the form
4. ✅ PDF should be generated in `php/pdfs/` directory

---

## 📋 How It Works

### Flow:
1. **User submits form** → React Contact component
2. **Form validation** → Client-side validation
3. **POST request** → Sent to PHP endpoint
4. **PHP processes** → Validates input, generates PDF
5. **PDF saved** → Stored in `php/pdfs/` directory
6. **Response** → JSON with success message and download URL
7. **UI updates** → Success message shown to user

### PDF Content:
- **Title:** "New Contact Message"
- **Name:** User's name
- **Email:** User's email
- **Message:** User's message (with word wrap)
- **Date/Time:** Submission timestamp

### PDF Filename Format:
```
contact_YYYYMMDD_HHMMSS.pdf
Example: contact_20260118_143025.pdf
```

---

## 🔧 Configuration

### PHP Endpoint URL

**Development:**
```javascript
// In client/src/services/api.js
const PHP_API_URL = 'http://localhost/php/generate_contact_pdf.php';
```

**Production:**
```env
# .env file
VITE_PHP_API_URL=https://yourdomain.com/php/generate_contact_pdf.php
```

### CORS Configuration

The PHP endpoint includes CORS headers:
```php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
```

For production, restrict origin:
```php
header('Access-Control-Allow-Origin: https://yourdomain.com');
```

---

## 📊 API Response Examples

### Success Response:
```json
{
  "success": true,
  "message": "PDF generated successfully!",
  "pdf": {
    "filename": "contact_20260118_143025.pdf",
    "filepath": "/path/to/php/pdfs/contact_20260118_143025.pdf",
    "downloadUrl": "http://localhost/php/pdfs/contact_20260118_143025.pdf",
    "size": 12345
  },
  "data": {
    "name": "Gourav Rajak",
    "email": "gouravrajak585@gmail.com",
    "submittedAt": "2026-01-18 14:30:25"
  }
}
```

### Error Response:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Name is required", "Email is required"]
}
```

---

## 🧪 Testing

### Test 1: Direct PHP Endpoint

```bash
curl -X POST http://localhost/php/generate_contact_pdf.php \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Gourav Rajak",
    "email": "gouravrajak585@gmail.com",
    "message": "This is a test message."
  }'
```

**Expected:** JSON response with PDF details

### Test 2: From React Form

1. Open: `http://localhost:3000/contact`
2. Fill form:
   - Name: "Test User"
   - Email: "test@example.com"
   - Message: "Test message"
3. Click "Send Message"
4. ✅ Should see success message
5. ✅ PDF file created in `php/pdfs/` directory

### Test 3: Download PDF

1. After successful submission
2. Click "Download PDF →" link (if shown)
3. ✅ PDF should download

---

## 🔒 Security Features

✅ **Input Validation:**
- Required fields checked
- Email format validated
- XSS protection with `htmlspecialchars`

✅ **File Security:**
- PDFs stored in separate directory
- Unique filenames prevent overwrites
- Directory permissions set correctly

✅ **Error Handling:**
- Try-catch blocks
- Proper HTTP status codes
- Detailed error messages

---

## 📝 Code Structure

### PHP Endpoint (`generate_contact_pdf.php`)

```php
1. Headers & CORS setup
2. Request validation (POST only)
3. JSON input parsing
4. Input validation
5. FPDF initialization
6. PDF generation
7. File saving
8. JSON response
```

### React Integration (`Contact.jsx`)

```javascript
1. Form validation
2. API call to PHP endpoint
3. Success/error handling
4. UI feedback
5. Optional PDF download link
```

---

## 🐛 Troubleshooting

### Issue: "Class 'FPDF' not found"
**Solution:**
- Check FPDF is installed correctly
- Verify path in `require_once()`
- See `php/INSTALL_FPDF.md`

### Issue: "Permission denied"
**Solution:**
```bash
chmod 755 php/pdfs
chown www-data:www-data php/pdfs  # For Apache
```

### Issue: "CORS error"
**Solution:**
- Check `.htaccess` file exists
- Verify CORS headers in PHP file
- Check browser console for details

### Issue: "PDF not generating"
**Solution:**
- Check PHP error logs
- Verify FPDF library is loaded
- Test PHP endpoint directly with cURL

### Issue: "404 Not Found"
**Solution:**
- Verify PHP endpoint URL is correct
- Check web server configuration
- Ensure `.htaccess` is working

---

## 📦 Dependencies

### PHP:
- PHP 7.4+
- FPDF library
- JSON extension (usually enabled by default)

### React:
- Axios (already installed)
- No additional dependencies needed

---

## 🎯 Next Steps (Optional)

### Option 1: Save to MongoDB AND Generate PDF
Update `Contact.jsx` to use `submitContactWithPDF()`:
```javascript
const response = await contactAPI.submitContactWithPDF(formData);
```

### Option 2: Email PDF
Add email functionality to send PDF as attachment

### Option 3: PDF Styling
Customize PDF layout, colors, fonts in `generate_contact_pdf.php`

---

## ✅ Verification Checklist

- [ ] FPDF library installed
- [ ] `php/pdfs/` directory exists and is writable
- [ ] PHP endpoint accessible
- [ ] Contact form submits successfully
- [ ] PDF generates correctly
- [ ] PDF file appears in `php/pdfs/` directory
- [ ] Success message shows in UI
- [ ] Download link works (if shown)

---

## 📚 Resources

- FPDF Documentation: http://www.fpdf.org/
- PHP Manual: https://www.php.net/manual/
- React Axios: https://axios-http.com/

---

**🎉 Your PDF generation system is ready!**

Test it by submitting the contact form and checking the `php/pdfs/` directory.
