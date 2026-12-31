import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { useTaskStore } from "../store/taskStore";
import TaskCard from "../components/TaskCard";

function Tasks() {

    const tasks = useTaskStore((state) => state.tasks);
    const loading = useTaskStore((state) => state.loading);
    const error = useTaskStore((state) => state.error);
    const initialized = useTaskStore((state) => state.initialized);
    const loadTasks = useTaskStore((state) => state.loadTasks);

    return (
        <section className="container py-5">

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                <h1 className="mb-0">My Tasks</h1>

                {initialized && !error && (
                    <Link to="/tasks/add" className="btn btn-primary">

                        <Plus size={20} className="me-1" />

                        Add Task

                    </Link>
                )}

            </div>

            {(loading || (!initialized && !error)) && (
                <p role="status">Loading tasks...</p>
            )}

            {error && (
                <div className="alert alert-danger" role="alert">
                    <p>{error}</p>

                    <button
                        className="btn btn-outline-danger"
                        onClick={() => loadTasks()}
                    >
                        Try Again
                    </button>
                </div>
            )}

            {initialized && !loading && !error && tasks.length === 0 && (
                <p>No tasks found.</p>
            )}

            {initialized && !loading && !error && (
                <div className="row g-3">

                    {tasks.map((task) => (
                        <div
                            className="col-12 col-md-6 col-lg-4"
                            key={task.id}
                        >
                            <TaskCard task={task} />
                        </div>
                    ))}

                </div>
            )}

        </section>
    );
}

export default Tasks;