import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useTaskStore } from "../store/taskStore";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout() {

    const loadTasks = useTaskStore((state) => state.loadTasks);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    return (
        <div className="d-flex flex-column min-vh-100">

            <Navbar />

            <main className="flex-grow-1">
                <Outlet />
            </main>

            <Footer />

        </div>
    );
}

export default Layout;