<?php
require "../db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    exit;
}

/* GET DATA */
$status      = $_POST["status"] ?? "";
$title       = $_POST["title"] ?? "";
$category    = $_POST["category"] ?? "";
$description = $_POST["description"] ?? "";
$location    = $_POST["location"] ?? "";
$email       = $_POST["email"] ?? "";
$phone       = $_POST["phone"] ?? "";

/* IMAGE UPLOAD */
$imagePath = null;

if (isset($_FILES["image"]) && $_FILES["image"]["error"] === 0) {
    $uploadDir = "../../images/items/";
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }

    $ext = pathinfo($_FILES["image"]["name"], PATHINFO_EXTENSION);
    $filename = uniqid("item_") . "." . $ext;
    $target = $uploadDir . $filename;

    if (move_uploaded_file($_FILES["image"]["tmp_name"], $target)) {
        $imagePath = "images/items/" . $filename;
    }
}

/* INSERT QUERY */
$sql = "INSERT INTO items 
(status, title, caregories, description, location, image, email, phone)
VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param(
    "ssssssss",
    $status,
    $title,
    $category,
    $description,
    $location,
    $imagePath,
    $email,
    $phone
);

if ($stmt->execute()) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode([
        "success" => false,
        "error" => $stmt->error
    ]);
}

$stmt->close();
$conn->close();
