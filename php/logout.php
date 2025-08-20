<?php
// User Logout Handler
// ===================

session_start();
require_once '../config/database.php';

header('Content-Type: application/json');

try {
    // Clear remember me token if exists
    if (isset($_COOKIE['remember_token']) && isset($_SESSION['user_id'])) {
        $pdo = getDBConnection();
        if ($pdo) {
            $stmt = $pdo->prepare("DELETE FROM user_tokens WHERE user_id = ?");
            $stmt->execute([$_SESSION['user_id']]);
        }
        
        // Clear the cookie
        setcookie('remember_token', '', time() - 3600, '/', '', true, true);
    }
    
    // Clear session
    session_destroy();
    
    echo json_encode(['success' => true, 'message' => 'Logged out successfully']);
    
} catch (Exception $e) {
    error_log("Logout error: " . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'An error occurred during logout']);
}
?>
