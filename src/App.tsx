import { useEffect, useState } from "react";
import type { Task } from "./types/Task";
import { getTasks } from "./services/taskService";
import "./App.css";

function App() {

    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function loadTasks() {
            try {
                const data = await getTasks();
                setTasks(data);
            } catch {
                setError("Unable to load tasks. Please try again.");
            } finally {
                setLoading(false);
            }
        }

        loadTasks();

    }, []);

    return (
        <main className="container py-5">

            <div className="text-center mb-5">
                <h1>TaskFlow</h1>
                <h2>Personal Task Manager</h2>
                <p>Organise your tasks and track your progress.</p>
            </div>

            <h2>My Tasks</h2>

            {loading && (
                <p role="status">Loading tasks...</p>
            )}

            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            {!loading && !error && tasks.length === 0 && (
                <p>No tasks found.</p>
            )}

            {!loading && !error && (
                <div className="row g-3">

                    {tasks.map((task) => (
                        <div
                            className="col-12 col-md-6 col-lg-4"
                            key={task.id}
                        >
                            <div className="card h-100 shadow-sm">
                                <div className="card-body">

                                    <h3 className="h5">
                                        {task.title}
                                    </h3>

                                    <p>{task.description}</p>

                                    <p>Category: {task.category}</p>

                                    <p>Priority: {task.priority}</p>

                                    <p>Status: {task.status}</p>

                                    <p>Due Date: {task.dueDate}</p>

                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            )}

        </main>
    );
}

export default App;