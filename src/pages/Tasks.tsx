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

            <h1 className="mb-4">My Tasks</h1>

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