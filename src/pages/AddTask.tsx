import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { useTaskStore } from "../store/taskStore";
import type { TaskInput } from "../types/Task";

function AddTask() {

    const navigate = useNavigate();

    const addTask = useTaskStore((state) => state.addTask);
    const initialized = useTaskStore((state) => state.initialized);
    const error = useTaskStore((state) => state.error);
    const loadTasks = useTaskStore((state) => state.loadTasks);

    function handleAddTask(task: TaskInput) {

        addTask(task);

        navigate("/tasks");
    }

    return (

        <section className="container py-5">

            <h1 className="mb-4">Add New Task</h1>

            {!initialized && !error && (
                <p role="status">Loading tasks...</p>
            )}

            {error && (
                <div className="alert alert-danger" role="alert">
                    <p>{error}</p>

                    <button className="btn btn-outline-danger" onClick={() => loadTasks()}>
                        Try Again
                    </button>
                </div>
            )}

            {initialized && !error && (
                <div className="card shadow-sm">

                    <div className="card-body p-4">

                        <TaskForm onSubmit={handleAddTask} buttonText="Add Task"/>

                    </div>

                </div>
            )}

        </section>
    );
}

export default AddTask;