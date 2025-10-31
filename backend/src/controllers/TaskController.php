<?php
require_once __DIR__ . '/../config/Database.php';
require_once __DIR__ . '/../models/Task.php';

use MongoDB\BSON\ObjectId;
use MongoDB\BSON\UTCDateTime;

class TaskController {

    private $collection;

    public function __construct() {
        $db = new Database();
        $this->collection = $db->getCollection('tasks');
    }

    
    public function getTasks() {
        $tasks = $this->collection->find()->toArray();
        http_response_code(200);
        echo json_encode($tasks);
    }


    public function getTask($id) {
        try {
            $task = $this->collection->findOne(['_id' => new ObjectId($id)]);
            if ($task) {
                http_response_code(200);
                echo json_encode($task);
            } else {
                http_response_code(404);
                echo json_encode(["error" => "Task not found"]);
            }
        } catch (Exception $e) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid ID format"]);
        }
    }

   
    public function addTask($data) {
        if (empty($data['title'])) {
            http_response_code(400);
            echo json_encode(["error" => "Title is required"]);
            return;
        }

        $task = new Task($data);

        $this->collection->insertOne([
            'title' => $task->title,
            'description' => $task->description ?? '',
            'completed' => false,
            'createdAt' => new UTCDateTime()
        ]);

        http_response_code(201);
        echo json_encode(["message" => "Task added successfully"]);
    }

  
    public function updateTask($id, $data) {
        try {
            $updateFields = [];

            if (isset($data['title'])) $updateFields['title'] = $data['title'];
            if (isset($data['description'])) $updateFields['description'] = $data['description'];
            if (isset($data['completed'])) $updateFields['completed'] = (bool)$data['completed'];

            if (empty($updateFields)) {
                http_response_code(400);
                echo json_encode(["error" => "No fields to update"]);
                return;
            }

            $result = $this->collection->updateOne(
                ['_id' => new ObjectId($id)],
                ['$set' => $updateFields]
            );

            if ($result->getModifiedCount() > 0) {
                http_response_code(200);
                echo json_encode(["message" => "Task updated successfully"]);
            } else {
                http_response_code(404);
                echo json_encode(["error" => "Task not found or no changes made"]);
            }

        } catch (Exception $e) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid ID format"]);
        }
    }

   
    public function deleteTask($id) {
        try {
            $result = $this->collection->deleteOne(['_id' => new ObjectId($id)]);
            if ($result->getDeletedCount() > 0) {
                http_response_code(200);
                echo json_encode(["message" => "Task deleted successfully"]);
            } else {
                http_response_code(404);
                echo json_encode(["error" => "Task not found"]);
            }
        } catch (Exception $e) {
            http_response_code(400);
            echo json_encode(["error" => "Invalid ID format"]);
        }
    }
}
