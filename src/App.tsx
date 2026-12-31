import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Dashboard from "./pages/Dashboard";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {

    return (
        <Routes>

            <Route path="/" element={<Layout />}>

                <Route index element={<Home />} />

                <Route
                    path="dashboard"
                    element={<Dashboard />}
                />

                <Route
                    path="tasks"
                    element={<Tasks />}
                />

                <Route
                    path="tasks/add"
                    element={<AddTask />}
                />

                <Route
                    path="tasks/:id/edit"
                    element={<EditTask />}
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Route>

        </Routes>
    );
}

export default App;