<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE, PATCH, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

require_once __DIR__ . '/../controllers/TaskController.php';

$controller = new TaskController();
$method = $_SERVER['REQUEST_METHOD'];


if ($method === "GET") {
    $controller->getTasks();
}


if ($method === "POST") {
    $data = json_decode(file_get_contents("php://input"), true);
    $controller->addTask($data);
}


if ($method === "DELETE") {
    if (!isset($_GET['id'])) {
        echo json_encode(["error" => "ID missing"]);
        exit;
    }
    $controller->deleteTask($_GET['id']);
}


if ($method === "PATCH" || $method === "PUT") {
    if (!isset($_GET['id'])) {
        echo json_encode(["error" => "ID missing"]);
        exit;
    }
    $data = json_decode(file_get_contents("php://input"), true);
    $controller->updateTask($_GET['id'], $data);
}
