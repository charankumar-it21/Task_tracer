<?php
require_once __DIR__ . '/../../vendor/autoload.php';

class Database {
    private $client;
    private $db;

    public function __construct() {
        $uri = "mongodb+srv://gofood:Charan%40123@cluster0.zsqopfv.mongodb.net/task_tracker?retryWrites=true&w=majority&appName=Cluster0";
        $this->client = new MongoDB\Client($uri);
        $this->db = $this->client->selectDatabase('task_tracker');
    }

    public function getCollection($name) {
        return $this->db->selectCollection($name);
    }
}
