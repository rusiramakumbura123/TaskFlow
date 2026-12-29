import {Link} from "react-router-dom";
import {ClipboardList} from "lucide-react";

function Home(){

    return(

        <section className="container py-5 text-center">

            <ClipboardList size={70} className="text-primary mb-3"/>

            <h1>TaskFlow</h1>

            <h2>Personal Task Manager</h2>

            <p>Organise your tasks and track your progress.</p>

            <Link to="/dashboard" className="btn btn-primary">

                 Get Started
                 
            </Link>

        </section>
    );
}

export default Home;