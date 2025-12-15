<?php
require "../db.php";

$data = json_decode(file_get_contents("php://input"), true);

$sql = "UPDATE items SET status = ? WHERE id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    $data["status"],
    $data["id"]
]);

echo json_encode(["success" => true]);
