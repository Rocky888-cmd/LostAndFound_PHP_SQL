<?php
require "../db.php";

$stmt = $pdo->query("SELECT * FROM items ORDER BY time DESC");
$items = $stmt->fetchAll();

echo json_encode($items);
