<?php
require "../db.php";

$data = json_decode(file_get_contents("php://input"), true);

$sql = "UPDATE claims SET status = ? WHERE claim_id = ?";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    $data["status"], // approved / rejected
    $data["claim_id"]
]);

echo json_encode(["success" => true]);
