# PHP PDF Generation Setup

## 📋 Requirements

- PHP 7.4 or higher
- Web server (Apache/Nginx) with PHP support
- FPDF library

## 🚀 Installation Steps

### Step 1: Install FPDF Library

**Option A: Using Composer (Recommended)**
```bash
cd php
composer require setasign/fpdf
```

**Option B: Manual Installation**
1. Download FPDF from: https://github.com/Setasign/FPDF
2. Extract the files
3. Place the `fpdf.php` file in `php/fpdf/` directory
4. The structure should be: `php/fpdf/fpdf.php`

### Step 2: Set Permissions

```bash
# Make pdfs directory writable
chmod 755 php/pdfs
```

### Step 3: Configure Web Server

**For Apache:**
- Ensure `mod_rewrite` and `mod_headers` are enabled
- The `.htaccess` file is already included

**For Nginx:**
Add this to your Nginx config:
```nginx
location /php {
    try_files $uri $uri/ /php/generate_contact_pdf.php;
}
```

### Step 4: Test PHP Endpoint

Test the endpoint directly:
```bash
curl -X POST http://localhost/php/generate_contact_pdf.php \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","message":"Test message"}'
```

## 📁 Directory Structure

```
php/
├── fpdf/
│   └── fpdf.php          # FPDF library
├── pdfs/                 # Generated PDFs stored here
│   ├── .htaccess
│   └── .gitkeep
├── generate_contact_pdf.php  # Main API endpoint
├── .htaccess            # Apache configuration
└── README.md            # This file
```

## 🔧 Configuration

### Update PHP Endpoint URL

In `client/src/services/api.js`, update the PHP endpoint URL:
```javascript
const PHP_API_URL = 'http://localhost/php/generate_contact_pdf.php';
```

Or set it in environment variable:
```env
VITE_PHP_API_URL=http://localhost/php/generate_contact_pdf.php
```

## 📝 API Usage

### Request Format

**Endpoint:** `POST /php/generate_contact_pdf.php`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Gourav Rajak",
  "email": "gouravrajak585@gmail.com",
  "message": "Your message here"
}
```

### Response Format

**Success (200):**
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

**Error (400/500):**
```json
{
  "success": false,
  "message": "Error message here",
  "errors": ["Error details"]
}
```

## 🧪 Testing

### Test with cURL

```bash
curl -X POST http://localhost/php/generate_contact_pdf.php \
  -H "Content-Type: application/json" \
  -H "Access-Control-Allow-Origin: *" \
  -d '{
    "name": "Gourav Rajak",
    "email": "gouravrajak585@gmail.com",
    "message": "This is a test message to verify PDF generation works correctly."
  }'
```

### Test with Postman

1. Method: POST
2. URL: `http://localhost/php/generate_contact_pdf.php`
3. Headers: `Content-Type: application/json`
4. Body (raw JSON):
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "message": "Test message"
}
```

## 🔒 Security Notes

- Input validation is implemented
- XSS protection with `htmlspecialchars`
- File permissions set to 755 for pdfs directory
- CORS headers configured for cross-origin requests

## 📊 PDF Output

The generated PDF includes:
- Title: "New Contact Message"
- Name field
- Email field
- Message (with word wrap)
- Submission date and time

PDF is saved in `php/pdfs/` directory with format:
`contact_YYYYMMDD_HHMMSS.pdf`
