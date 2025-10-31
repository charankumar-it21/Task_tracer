"use client";

import TaskForm from "../../components/TaskForm";
import { createTask } from "../../lib/api";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AddPage() {
  const router = useRouter();

  const handleAddTask = async (data) => {
    try {
      const res = await createTask(data);
      console.log("Task added:", res.data);

      toast.success("✅ Task added successfully!", {
        position: "top-center",
        autoClose: 2000,
      });

      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (err) {
      console.error("Add task error:", err);

      toast.error("❌ Failed to add task", {
        position: "top-center",
        autoClose: 3000,
      });
    }
  };

  return (
    <div className="content">
      <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "16px" }}>
        Add New Task
      </h2>

      <TaskForm onSubmit={handleAddTask} />
      <ToastContainer />
    </div>
  );
}
