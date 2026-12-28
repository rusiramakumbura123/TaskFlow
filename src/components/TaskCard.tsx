import type { Task } from "../types/Task";

interface TaskCardProps {

    task: Task;

}

function TaskCard({ task }: TaskCardProps) {

    return (

        <div className="card h-100 shadow-sm task-card">

            <div className="card-body">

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

                <p>

                    Status:{" "}
                    <span className={
                        task.status === "Completed"
                            ? "badge bg-success"
                            : task.status === "In Progress"
                            ? "badge bg-primary"
                            : "badge bg-secondary"
                    }>
                        {task.status}
                    </span>
                    
                </p>

                <p>Due Date: {task.dueDate}</p>

            </div>
        </div>
    );
}

export default TaskCard;