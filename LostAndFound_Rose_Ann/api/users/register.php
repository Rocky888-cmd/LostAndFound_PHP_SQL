<?php
require "../db.php";

$data = json_decode(file_get_contents("php://input"), true);

$fullName = trim($data["full_name"]);
$email    = trim($data["email"]);
$phone    = trim($data["phone"]);
$password = $data["password"];

/* VALIDATION */
if (!$fullName || !$email || !$password) {
  echo json_encode(["status" => "error", "message" => "Missing fields"]);
  exit;
}

/* CHECK IF EMAIL EXISTS */
$check = $conn->prepare("SELECT id FROM users WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
$check->store_result();

if ($check->num_rows > 0) {
  echo json_encode(["status" => "error", "message" => "Email already registered"]);
  exit;
}

/* HASH PASSWORD */
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

/* INSERT USER */
$stmt = $conn->prepare(
  "INSERT INTO users (full_name, email, phone, password)
   VALUES (?, ?, ?, ?)"
);
$stmt->bind_param("ssss", $fullName, $email, $phone, $hashedPassword);

if ($stmt->execute()) {
  echo json_encode(["status" => "success"]);
} else {
  echo json_encode(["status" => "error", "message" => "Registration failed"]);
}
