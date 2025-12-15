<?php
require "../db.php";

$userId = $_GET["id"] ?? null;

if (!$userId) {
    http_response_code(400);
    echo json_encode(["error" => "User ID required"]);
    exit;
}

$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
$stmt->execute([$userId]);

echo json_encode($stmt->fetch());
