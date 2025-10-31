"use client";

export default function TaskRow({ task, onEdit, onDelete, onToggle }) {
  const createdAt =
    task.createdAt ||
    (task.createdAt
      ? new Date(
          typeof task.createdAt === "object" && task.createdAt.$date
            ? task.createdAt.$date
            : task.createdAt
        ).toLocaleString()
      : "-");

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4 font-semibold text-gray-900">{task.title}</td>

      <td className="px-6 py-4 text-gray-600">{task.description || "-"}</td>

      <td className="px-6 py-4">
        <span
          className={`px-3 py-1.5 rounded-full text-xs font-medium ${
            task.completed
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {task.completed ? "Completed" : "Pending"}
        </span>
      </td>

      <td className="px-6 py-4 text-gray-500 text-sm">{createdAt}</td>

      <td className="px-6 py-4 text-right">
        <div className="flex justify-end gap-2">
          <button
            onClick={onEdit}
            className="px-3 py-1.5 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            Edit
          </button>
          <button
            onClick={() => confirm("Delete this task?") && onDelete()}
            className="px-3 py-1.5 rounded-md border border-red-300 text-red-600 hover:bg-red-50 transition"
          >
            Delete
          </button>
          <button
            onClick={onToggle}
            className={`px-3 py-1.5 rounded-md text-white transition ${
              task.completed
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {task.completed ? "Mark Pending" : "Complete"}
          </button>
        </div>
      </td>
    </tr>
  );
}
