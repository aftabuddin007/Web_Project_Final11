<?php
// Simple Buy Now Order Handler - 5 Columns Only
// ==============================================

require_once '../config/database.php';

// Set content type to JSON
header('Content-Type: application/json');

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

try {
    // Get POST data
    $input = json_decode(file_get_contents('php://input'), true);
    
    // If no JSON input, try regular POST
    if (!$input) {
        $input = $_POST;
    }
    
    // Validate required fields
    if (empty($input['customerInfo'])) {
        echo json_encode(['success' => false, 'message' => 'Missing customer information']);
        exit;
    }
    
    $customerInfo = $input['customerInfo'];
    $paymentMethod = isset($input['paymentMethod']) ? $input['paymentMethod'] : 'cod';
    
    // Map payment method to proper names
    $paymentMap = [
        'card' => 'Credit/Debit Card',
        'bkash' => 'Bkash', 
        'cod' => 'Cash on Delivery'
    ];
    
    $paymentOption = isset($paymentMap[$paymentMethod]) ? $paymentMap[$paymentMethod] : 'Cash on Delivery';
    
    // Validate customer info - now including address field
    if (empty($customerInfo['fullName']) || empty($customerInfo['email']) || 
        empty($customerInfo['phone']) || empty($customerInfo['address'])) {
        echo json_encode(['success' => false, 'message' => 'Missing required customer information']);
        exit;
    }
    
    // Get database connection
    $pdo = getDBConnection();
    if (!$pdo) {
        echo json_encode(['success' => false, 'message' => 'Database connection failed']);
        exit;
    }
    
    // Insert buy now order with address field (6 columns)
    $stmt = $pdo->prepare("
        INSERT INTO buy_now_orders (
            full_name, email_address, phone_number, delivery_address, payment_option
        ) VALUES (?, ?, ?, ?, ?)
    ");
    
    $result = $stmt->execute([
        $customerInfo['fullName'],
        $customerInfo['email'],
        $customerInfo['phone'],
        $customerInfo['address'],
        $paymentOption
    ]);
    
    if ($result) {
        $orderId = $pdo->lastInsertId();
        
        echo json_encode([
            'success' => true,
            'message' => 'Order information saved successfully!',
            'order' => [
                'id' => $orderId,
                'customerName' => $customerInfo['fullName'],
                'email' => $customerInfo['email'],
                'phone' => $customerInfo['phone'],
                'address' => $customerInfo['address'],
                'payment' => $paymentOption
            ]
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to save order information']);
    }
    
} catch (Exception $e) {
    error_log("Buy Now error: " . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
}
?>
