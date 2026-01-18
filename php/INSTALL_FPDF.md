# How to Install FPDF Library

## Method 1: Using Composer (Recommended)

```bash
# Navigate to php directory
cd php

# Install FPDF via Composer
composer require setasign/fpdf

# This will create vendor/ directory with FPDF
```

Then update `generate_contact_pdf.php`:
```php
require_once('vendor/autoload.php');
use setasign\Fpdi\Fpdf\Fpdf;
```

## Method 2: Manual Installation

### Step 1: Download FPDF

Download from one of these sources:
- Official: https://github.com/Setasign/FPDF/releases
- Direct: https://github.com/Setasign/FPDF/archive/refs/heads/main.zip

### Step 2: Extract and Place Files

1. Extract the downloaded ZIP file
2. Copy `fpdf.php` file to `php/fpdf/` directory
3. Your structure should be:
   ```
   php/
   ├── fpdf/
   │   └── fpdf.php
   ├── generate_contact_pdf.php
   └── pdfs/
   ```

### Step 3: Verify Installation

Create a test file `php/test_fpdf.php`:
```php
<?php
require_once('fpdf/fpdf.php');

$pdf = new FPDF();
$pdf->AddPage();
$pdf->SetFont('Arial','B',16);
$pdf->Cell(40,10,'Hello World!');
$pdf->Output();
?>
```

Run: `php test_fpdf.php`

If it generates a PDF, installation is successful!

## Method 3: Using Git Submodule

```bash
cd php
git submodule add https://github.com/Setasign/FPDF.git fpdf
```

## Troubleshooting

### Error: "Class 'FPDF' not found"
- Check that `fpdf.php` is in the correct location
- Verify the path in `require_once()` matches your file structure

### Error: "Permission denied"
- Make sure `pdfs/` directory has write permissions:
  ```bash
  chmod 755 php/pdfs
  ```

### Error: "Call to undefined function"
- Ensure PHP version is 7.4 or higher
- Check that all required PHP extensions are enabled
