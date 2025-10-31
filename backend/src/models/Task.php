<?php

class Task {
    public $title;
    public $description;
    public $completed;
    public $createdAt;

    public function __construct($data) {
        $this->title = $data['title'] ?? null;
        $this->description = $data['description'] ?? '';
        $this->completed = $data['completed'] ?? false;
        $this->createdAt = $data['createdAt'] ?? new MongoDB\BSON\UTCDateTime();
    }
}
