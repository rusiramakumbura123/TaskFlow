import {useParams,useNavigate,Link} from "react-router-dom";

import TaskForm from "../components/TaskForm";
import { useTaskStore } from "../store/taskStore";
import type { TaskInput } from "../types/Task";

function EditTask() {

    const { id } = useParams();

    const navigate = useNavigate();

    const tasks = useTaskStore((state) => state.tasks);
    const initialized = useTaskStore((state) => state.initialized);
    const error = useTaskStore((state) => state.error);
    const loadTasks = useTaskStore((state) => state.loadTasks);
    const updateTask = useTaskStore((state) => state.updateTask);

    const task = tasks.find((task) => String(task.id) === id);

    if (error) {

        return (

            <section className="container py-5">

                <div className="alert alert-danger" role="alert">
                    <p>{error}</p>

                    <button className="btn btn-outline-danger" onClick={() => loadTasks()}>
                        Try Again
                    </button>
                </div>

            </section>
        );
    }

    if (!initialized) {

        return (

            <section className="container py-5">
                <p role="status">Loading task...</p>
            </section>
        );
    }

    if (!task) {

        return (

            <section className="container py-5">

                <h1>Task Not Found</h1>

                <p>The requested task does not exist.</p>

                <Link to="/tasks" className="btn btn-primary">
                    Back to Tasks
                </Link>

            </section>
        );
    }

    function handleEditTask(updatedTask: TaskInput) {

        if (task) {

            updateTask(task.id, updatedTask);
            navigate("/tasks");
        }
    }

    return (

        <section className="container py-5">

            <h1 className="mb-4">Edit Task</h1>

            <div className="card shadow-sm">

                <div className="card-body p-4">

                    <TaskForm key={task.id} initialValues={task} onSubmit={handleEditTask} buttonText="Save Changes"/>

                </div>

            </div>

        </section>
    );
}

export default EditTask;