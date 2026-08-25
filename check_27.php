<?php

$conn = new mysqli('localhost', 'root', '', 'ui_repository');
$res = $conn->query("SELECT id, name, category, link FROM components WHERE id >= 26 ORDER BY id ASC");
while ($row = $res->fetch_assoc()) {
    echo "ID: " . $row['id'] . " | Name: " . $row['name'] . " | Link: " . $row['link'] . "\n";
}

?>
