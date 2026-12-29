import {
    ListTodo,
    Clock,
    LoaderCircle,
    CircleCheck
} from "lucide-react";

import { Link } from "react-router-dom";
import { useTaskStore } from "../store/taskStore";
import StatCard from "../components/StatCard";

function Dashboard() {

    const tasks = useTaskStore((state) => state.tasks);
    const loading = useTaskStore((state) => state.loading);
    const error = useTaskStore((state) => state.error);
    const initialized = useTaskStore((state) => state.initialized);
    const loadTasks = useTaskStore((state) => state.loadTasks);

    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "Pending"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    ).length;

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    const completionPercentage = totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    return (
        <section className="container py-5">

            <h1>Dashboard</h1>

            <p className="mb-4">
                Welcome to TaskFlow. Here is your task overview.
            </p>

            {(loading || (!initialized && !error)) && (
                <p role="status">Loading dashboard...</p>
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

            {initialized && !loading && !error && (
                <>

                    <div className="row g-3 mb-4">

                        <div className="col-12 col-sm-6 col-lg-3">
                            <StatCard
                                title="Total Tasks"
                                value={totalTasks}
                                icon={ListTodo}
                                color="text-primary"
                            />
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <StatCard
                                title="Pending"
                                value={pendingTasks}
                                icon={Clock}
                                color="text-warning"
                            />
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <StatCard
                                title="In Progress"
                                value={inProgressTasks}
                                icon={LoaderCircle}
                                color="text-info"
                            />
                        </div>

                        <div className="col-12 col-sm-6 col-lg-3">
                            <StatCard
                                title="Completed"
                                value={completedTasks}
                                icon={CircleCheck}
                                color="text-success"
                            />
                        </div>

                    </div>

                    <div className="card shadow-sm progress-card">

                        <div className="card-body">

                            <h2>Task Completion Progress</h2>

                            <p>
                                {completedTasks} of {totalTasks} tasks completed
                            </p>

                            <progress
                                className="task-progress"
                                value={completionPercentage}
                                max={100}
                                aria-label="Task completion progress"
                            />

                            <p className="mt-2 fw-bold">
                                {completionPercentage}% Completed
                            </p>

                        </div>

                    </div>

                    <div className="mt-4">

                        <Link
                            to="/tasks"
                            className="btn btn-primary"
                        >
                            View All Tasks
                        </Link>

                    </div>

                </>
            )}

        </section>
    );
}

export default Dashboard;