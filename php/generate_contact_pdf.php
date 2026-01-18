<?php
/**
 * Contact Form PDF Generator
 * Generates PDF using FPDF when contact form is submitted
 */

// Set headers for JSON response
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed. Use POST.'
    ]);
    exit();
}

// Include FPDF library
// Try multiple possible locations
$fpdfLoaded = false;

// Try Composer installation
if (file_exists(__DIR__ . '/vendor/autoload.php')) {
    require_once(__DIR__ . '/vendor/autoload.php');
    $fpdfLoaded = true;
}

// Try manual installation in fpdf directory
if (!$fpdfLoaded && file_exists(__DIR__ . '/fpdf/fpdf.php')) {
    require_once(__DIR__ . '/fpdf/fpdf.php');
    $fpdfLoaded = true;
}

// Try root directory
if (!$fpdfLoaded && file_exists(__DIR__ . '/fpdf.php')) {
    require_once(__DIR__ . '/fpdf.php');
    $fpdfLoaded = true;
}

if (!$fpdfLoaded) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'FPDF library not found. Please install FPDF. See php/INSTALL_FPDF.md for instructions.'
    ]);
    exit();
}

// Function to sanitize input
function sanitizeInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
    return $data;
}

// Read JSON input
$json = file_get_contents('php://input');
$data = json_decode($json, true);

// Validate input
$errors = [];

if (empty($data['name'])) {
    $errors[] = 'Name is required';
}

if (empty($data['email'])) {
    $errors[] = 'Email is required';
} elseif (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email format';
}

if (empty($data['message'])) {
    $errors[] = 'Message is required';
}

// If validation fails, return error
if (!empty($errors)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Validation failed',
        'errors' => $errors
    ]);
    exit();
}

// Sanitize inputs
$name = sanitizeInput($data['name']);
$email = sanitizeInput($data['email']);
$message = sanitizeInput($data['message']);

// Get current date and time
$dateTime = date('Y-m-d H:i:s');
$dateTimeFormatted = date('F j, Y \a\t g:i A');

// Create PDF directory if it doesn't exist
$pdfDir = __DIR__ . '/pdfs';
if (!file_exists($pdfDir)) {
    mkdir($pdfDir, 0755, true);
}

// Generate unique filename
$timestamp = date('Ymd_His');
$filename = "contact_{$timestamp}.pdf";
$filepath = $pdfDir . '/' . $filename;

try {
    // Create PDF instance
    $pdf = new FPDF();
    $pdf->AddPage();
    
    // Set font
    $pdf->SetFont('Arial', 'B', 16);
    
    // Title
    $pdf->SetFillColor(59, 130, 246); // Blue color
    $pdf->SetTextColor(255, 255, 255);
    $pdf->Cell(0, 15, 'New Contact Message', 0, 1, 'C', true);
    $pdf->Ln(10);
    
    // Reset text color
    $pdf->SetTextColor(0, 0, 0);
    $pdf->SetFont('Arial', '', 12);
    
    // Name
    $pdf->SetFont('Arial', 'B', 12);
    $pdf->Cell(40, 10, 'Name:', 0, 0);
    $pdf->SetFont('Arial', '', 12);
    $pdf->Cell(0, 10, $name, 0, 1);
    $pdf->Ln(5);
    
    // Email
    $pdf->SetFont('Arial', 'B', 12);
    $pdf->Cell(40, 10, 'Email:', 0, 0);
    $pdf->SetFont('Arial', '', 12);
    $pdf->Cell(0, 10, $email, 0, 1);
    $pdf->Ln(5);
    
    // Message Label
    $pdf->SetFont('Arial', 'B', 12);
    $pdf->Cell(40, 10, 'Message:', 0, 1);
    $pdf->SetFont('Arial', '', 11);
    
    // Message content (with word wrap)
    $pdf->SetLeftMargin(20);
    $pdf->MultiCell(0, 7, $message, 0, 'L');
    $pdf->SetLeftMargin(10);
    $pdf->Ln(10);
    
    // Separator line
    $pdf->SetDrawColor(200, 200, 200);
    $pdf->Line(10, $pdf->GetY(), 200, $pdf->GetY());
    $pdf->Ln(5);
    
    // Date and Time
    $pdf->SetFont('Arial', 'I', 10);
    $pdf->SetTextColor(100, 100, 100);
    $pdf->Cell(0, 8, "Submitted At: {$dateTimeFormatted}", 0, 1, 'R');
    
    // Save PDF to file
    $pdf->Output('F', $filepath);
    
    // Generate download URL
    $baseUrl = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https' : 'http') 
               . '://' . $_SERVER['HTTP_HOST'];
    $downloadUrl = $baseUrl . '/php/pdfs/' . $filename;
    
    // Return success response
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'PDF generated successfully!',
        'pdf' => [
            'filename' => $filename,
            'filepath' => $filepath,
            'downloadUrl' => $downloadUrl,
            'size' => filesize($filepath)
        ],
        'data' => [
            'name' => $name,
            'email' => $email,
            'submittedAt' => $dateTime
        ]
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error generating PDF: ' . $e->getMessage()
    ]);
}
?>
