<?php
require "../db.php";
session_start();

$data = json_decode(file_get_contents("php://input"), true);

$email    = trim($data["email"]);
$password = $data["password"];

/* FIND USER */
$stmt = $conn->prepare(
  "SELECT id, full_name, password FROM users WHERE email = ?"
);
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
  echo json_encode(["status" => "error", "message" => "Invalid credentials"]);
  exit;
}

$user = $result->fetch_assoc();

/* VERIFY PASSWORD */
if (!password_verify($password, $user["password"])) {
  echo json_encode(["status" => "error", "message" => "Invalid credentials"]);
  exit;
}

/* SESSION */
$_SESSION["user_id"]   = $user["id"];
$_SESSION["user_name"] = $user["full_name"];

echo json_encode([
  "status" => "success",
  "user" => [
    "id" => $user["id"],
    "name" => $user["full_name"]
  ]
]);
