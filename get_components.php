<?php
header('Content-Type: application/json; charset=utf-8');

include 'db.php';

if (!$conn || $conn->connect_error) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed']);
    exit;
}

$result = $conn->query("SELECT id, name, category, link, image FROM components ORDER BY id ASC");

$components = array();

if ($result) {
    while($row = $result->fetch_assoc()) {
        $components[] = $row;
    }
}

echo json_encode($components);
$conn->close();
?>