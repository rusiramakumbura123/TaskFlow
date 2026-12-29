import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Tasks from "./pages/Tasks";
import Dashboard from "./pages/Dashboard";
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

                <Route path="tasks" element={<Tasks />} />

                <Route path="*" element={<NotFound />} />

            </Route>

        </Routes>
    );
}

export default App;