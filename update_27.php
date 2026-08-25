<?php

$conn = new mysqli('localhost', 'root', '', 'ui_repository');
$conn->query("UPDATE components SET name = 'Sharp Stingray Button' WHERE id = 27");
echo "Updated ID 27 name to Sharp Stingray Button!\n";

?>
