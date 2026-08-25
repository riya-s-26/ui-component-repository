<?php

header('Content-Type: application/json; charset=utf-8');

include 'db.php';

if (!$conn || $conn->connect_error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Database connection failed']);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$name = isset($data['name']) ? trim($data['name']) : '';
$category = isset($data['category']) ? trim($data['category']) : '';
$link = isset($data['link']) ? trim($data['link']) : '';
$image = isset($data['image']) ? $data['image'] : '';

if (empty($name) || empty($category) || empty($link)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit;
}

$sql = "INSERT INTO components (name, category, link, image) VALUES (?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

if (!$stmt) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $conn->error]);
    exit;
}

$stmt->bind_param("ssss", $name, $category, $link, $image);

if ($stmt->execute()) {
    echo json_encode([
        'success' => true, 
        'message' => 'Component added successfully with screenshot!'
    ]);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $stmt->error]);
}

$stmt->close();
$conn->close();

?>