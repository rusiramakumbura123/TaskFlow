import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import type { Task } from "../types/Task";
import { useTaskStore } from "../store/taskStore";

interface TaskCardProps {
    task: Task;
}

function TaskCard({ task }: TaskCardProps) {

    const deleteTask = useTaskStore((state) => state.deleteTask);

    const updateStatus = useTaskStore(
        (state) => state.updateStatus
    );

    function handleDelete() {

        const confirmed = window.confirm(
            `Are you sure you want to delete "${task.title}"?`
        );

        if (confirmed) {
            deleteTask(task.id);
        }
    }

    return (
        <div className="card h-100 shadow-sm task-card">

            <div className="card-body d-flex flex-column">

                <h3 className="h5">{task.title}</h3>

                <p>{task.description}</p>

                <p>Category: {task.category}</p>

                <p>
                    Priority:{" "}
                    <span className={
                        task.priority === "High"
                            ? "badge bg-danger"
                            : task.priority === "Medium"
                            ? "badge bg-warning text-dark"
                            : "badge bg-success"
                    }>
                        {task.priority}
                    </span>
                </p>

                <p>Due Date: {task.dueDate}</p>

                <div className="mb-3">

                    <label
                        htmlFor={`status-${task.id}`}
                        className="form-label"
                    >
                        Status
                    </label>

                    <select
                        id={`status-${task.id}`}
                        className="form-select"
                        value={task.status}
                        onChange={(e) =>
                            updateStatus(
                                task.id,
                                e.target.value as Task["status"]
                            )
                        }
                    >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>

                </div>

                <div className="d-flex gap-2 mt-auto">

                    <Link
                        to={`/tasks/${task.id}/edit`}
                        className="btn btn-outline-primary btn-sm"
                        aria-label={`Edit ${task.title}`}
                    >
                        <Pencil size={16} className="me-1" />
                        Edit
                    </Link>

                    <button
                        type="button"
                        className="btn btn-outline-danger btn-sm"
                        onClick={handleDelete}
                        aria-label={`Delete ${task.title}`}
                    >
                        <Trash2 size={16} className="me-1" />
                        Delete
                    </button>

                </div>

            </div>

        </div>
    );
}

export default TaskCard;