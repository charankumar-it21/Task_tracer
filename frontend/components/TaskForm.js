// components/TaskForm.js
"use client";
import { useState, useEffect } from "react";

export default function TaskForm({ initial = null, onSubmit, onCancel, submitLabel = "Save" }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [status, setStatus] = useState(initial?.status || "pending");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTitle(initial?.title || "");
    setDescription(initial?.description || "");
    setStatus(initial?.status || "pending");
  }, [initial]);

  const handle = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title required");
    setLoading(true);
    await onSubmit({ title: title.trim(), description: description.trim(), status });
    setLoading(false);
  };

  return (
    <form onSubmit={handle} className="card">
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <input className="input" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="input" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="input">
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? "Saving..." : submitLabel}</button>
          {onCancel && <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>}
        </div>
      </div>
    </form>
  );
}
