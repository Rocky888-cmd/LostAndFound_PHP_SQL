<?php
require "../db.php";

$stmt = $pdo->query("
    SELECT c.*, u.full_name, u.profile_url
    FROM claims c
    JOIN users u ON c.user_id = u.id
    ORDER BY c.claim_time DESC
");

echo json_encode($stmt->fetchAll());
