"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getTasks, updateTask, deleteTask } from "../lib/api";
import StatsCards from "../components/StatsCards";
import TaskTable from "../components/TaskTable";

export default function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();

  
  const filter = searchParams.get("filter") || "all";
  const query = (searchParams.get("q") || "").toLowerCase();

 
  const load = async () => {
    setLoading(true);
    try {
      const res = await getTasks();
      setTasks(res.data || res.data?.data || []);
    } catch (err) {
      console.error("Load tasks error:", err);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

 
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      await load();
    } catch (err) {
      console.error(err);
    }
  };

 
  const handleToggle = async (task) => {
    try {
      const id = task._id?.$oid || task._id;
      await updateTask(id, { completed: !task.completed });
      await load();
    } catch (err) {
      console.error("Toggle error:", err.response?.data || err);
    }
  };


  const handleEdit = (id) => {
    router.push(`/edit/${id}`);
  };

  
  const filtered = useMemo(() => {
    let result = tasks;

    
    if (filter === "pending") result = result.filter((t) => !t.completed);
    if (filter === "completed") result = result.filter((t) => t.completed);

  
    if (query) {
      result = result.filter((t) =>
        t.title?.toLowerCase().includes(query) ||
        t.description?.toLowerCase().includes(query)
      );
    }

    return result;
  }, [tasks, filter, query]);

  
  const counts = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
  };

  return (
    <div className="space-y-6">
     
      <StatsCards counts={counts} />

     
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          All Tasks
        </h2>

        <button
          onClick={() => router.push("/add")}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + Add Task
        </button>
      </div>

      
      <div className="flex gap-3">
        <button
          className={`px-4 py-2 rounded-lg border ${
            filter === "all" ? "bg-gray-300 dark:bg-gray-700" : ""
          }`}
          onClick={() => router.push("/?filter=all")}
        >
          All
        </button>
        <button
          className={`px-4 py-2 rounded-lg border ${
            filter === "pending" ? "bg-gray-300 dark:bg-gray-700" : ""
          }`}
          onClick={() => router.push("/?filter=pending")}
        >
          Pending
        </button>
        <button
          className={`px-4 py-2 rounded-lg border ${
            filter === "completed" ? "bg-gray-300 dark:bg-gray-700" : ""
          }`}
          onClick={() => router.push("/?filter=completed")}
        >
          Completed
        </button>
      </div>

      
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
        {loading ? (
          <p className="text-center text-gray-500 dark:text-gray-400">
            Loading tasks...
          </p>
        ) : (
          <TaskTable
            tasks={filtered}
            onDelete={handleDelete}
            onToggle={handleToggle}
            onEdit={handleEdit}
          />
        )}
      </div>
    </div>
  );
}
