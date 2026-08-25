<?php

$conn = new mysqli('localhost', 'root', '', 'ui_repository');
if ($conn->connect_error) {
    die("Connection error: " . $conn->connect_error);
}

// Check if image column exists
$res = $conn->query("SHOW COLUMNS FROM components LIKE 'image'");
if ($res->num_rows == 0) {
    $conn->query("ALTER TABLE components ADD COLUMN image VARCHAR(500) AFTER link");
    echo "Added 'image' column to components table in MySQL!\n";
} else {
    echo "'image' column already exists in components table.\n";
}

// Update existing 28 components with clean image links / preview urls where needed
$conn->close();

?>
