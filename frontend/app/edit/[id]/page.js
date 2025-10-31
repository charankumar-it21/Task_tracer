"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getTask, updateTask } from "../../../lib/api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EditTaskPage() {
  const { id } = useParams();
  const router = useRouter();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

 
  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await getTask(id);
        setTask(res.data);
      } catch (err) {
        console.error("Error fetching task:", err);
        toast.error("❌ Failed to load task", {
          position: "top-center",
          autoClose: 3000,
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTask();
  }, [id]);


  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateTask(id, task);
      toast.success("✅ Task updated successfully!", {
        position: "top-center",
        autoClose: 2000,
      });

      
      setTimeout(() => router.push("/"), 2000);
    } catch (err) {
      console.error("Error updating:", err);
      toast.error("❌ Failed to update task", {
        position: "top-center",
        autoClose: 3000,
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!task) return <p>Task not found.</p>;

  return (
    <div className="card" style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
      <h2>Edit Task</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            value={task.title || ""}
            onChange={(e) => setTask({ ...task, title: e.target.value })}
            required
          />
        </div>

        <div style={{ marginTop: 10 }}>
          <label>Description:</label>
          <textarea
            value={task.description || ""}
            onChange={(e) => setTask({ ...task, description: e.target.value })}
            required
          />
        </div>

        <div style={{ marginTop: 10 }}>
          <label>
            <input
              type="checkbox"
              checked={task.completed || false}
              onChange={(e) => setTask({ ...task, completed: e.target.checked })}
            />
            Completed
          </label>
        </div>

        <button type="submit" disabled={saving} style={{ marginTop: 15 }}>
          {saving ? "Saving..." : "Update Task"}
        </button>
      </form>

    
      <ToastContainer position="top-center" />
    </div>
  );
}
