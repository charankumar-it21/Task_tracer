import axios from "axios";

const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost/task_tracker/backend";

const client = axios.create({
  baseURL: BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 7000,
});


export const getTasks = () => client.get("/tasks.php");


export const getTask = (id) => client.get(`/tasks.php?id=${id}`);


export const createTask = (data) => client.post("/tasks.php", data);


export const updateTask = (id, data) => client.post(`/tasks.php?id=${id}`, data);



export const deleteTask = (id) => client.delete(`/tasks.php?id=${id}`);
