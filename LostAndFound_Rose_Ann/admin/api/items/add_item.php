<?php
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "lost_and_found");

if ($conn->connect_error) {
    echo json_encode(["success" => false, "error" => "DB connection failed"]);
    exit;
}

$status      = $_POST["status"] ?? "";
$type        = $_POST["type"] ?? "";
$title       = $_POST["title"] ?? "";
$category    = $_POST["category"] ?? "";
$description = $_POST["description"] ?? "";
$location    = $_POST["location"] ?? "";
$email       = $_POST["email"] ?? "";
$phone       = $_POST["phone"] ?? "";
$time        = time() * 1000; // JS-style timestamp

// ===== IMAGE UPLOAD =====
$imagePath = null;

if (!empty($_FILES["image"]["name"])) {
    $uploadDir = "../../images/uploads/";
    if (!is_dir($uploadDir)) mkdir($uploadDir, 0777, true);

    $fileName = uniqid() . "_" . basename($_FILES["image"]["name"]);
    $target = $uploadDir . $fileName;

    if (move_uploaded_file($_FILES["image"]["tmp_name"], $target)) {
        $imagePath = "images/uploads/" . $fileName;
    }
}

// ===== SQL INSERT =====
$stmt = $conn->prepare("
    INSERT INTO items 
    (status, time, image, title, location, description, caregories, email, phone)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
");

$stmt->bind_param(
    "sisssssss",
    $type,
    $time,
    $imagePath,
    $title,
    $location,
    $description,
    $category,
    $email,
    $phone
);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => $stmt->error]);
}
