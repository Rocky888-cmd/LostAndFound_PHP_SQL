<?php
require "../db.php";

$data = json_decode(file_get_contents("php://input"), true);

$sql = "INSERT INTO claims 
(item_id, user_id, status, claim_time)
VALUES (?, ?, 'pending', ?)";

$stmt = $pdo->prepare($sql);
$stmt->execute([
    $data["item_id"],
    $data["user_id"],
    time() * 1000
]);

echo json_encode(["success" => true]);
