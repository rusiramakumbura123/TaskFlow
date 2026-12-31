import { NavLink } from "react-router-dom";
import { ListTodo } from "lucide-react";

function Navbar() {
    return (
        <nav className="navbar navbar-dark bg-dark">

            <div className="container d-flex flex-wrap gap-3">

                <NavLink className="navbar-brand" to="/">
                    <ListTodo size={26} className="me-2" />
                    TaskFlow
                </NavLink>

                <div className="navbar-nav flex-row flex-wrap gap-3">

                    <NavLink className="nav-link" to="/" end>
                        Home
                    </NavLink>

                    <NavLink
                        className="nav-link"
                        to="/dashboard"
                    >
                        Dashboard
                    </NavLink>

                    <NavLink className="nav-link" to="/tasks" end>
                        My Tasks
                    </NavLink>

                    <NavLink className="nav-link" to="/tasks/add">
                        Add Task
                    </NavLink>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;