"use client";
import TaskRow from "./TaskRow";

export default function TaskTable({ tasks = [], onEdit, onDelete, onToggle }) {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden mt-8 border border-gray-200">
      <table className="min-w-full text-sm text-gray-800 border-collapse">
        <thead className="bg-gray-50 text-gray-700 uppercase text-xs font-semibold tracking-wider border-b">
          <tr>
            <th className="px-6 py-3 text-left w-1/5">Name</th>
            <th className="px-6 py-3 text-left w-2/5">Description</th>
            <th className="px-6 py-3 text-left w-1/6">Status</th>
            <th className="px-6 py-3 text-left w-1/6">Created At</th>
            <th className="px-6 py-3 text-right w-1/6">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {tasks.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                className="text-center py-8 text-gray-500 italic"
              >
                No tasks found
              </td>
            </tr>
          ) : (
            tasks.map((t, index) => {
              const taskId = t._id?.$oid || t._id || t.id || index;
              const createdAt = t.createdAt
                ? new Date(t.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })
                : "—";

              return (
                <TaskRow
                  key={taskId}
                  task={{ ...t, createdAt }}
                  onEdit={() => onEdit(taskId)}
                  onDelete={() => onDelete(taskId)}
                  onToggle={() => onToggle(t)}
                />
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
