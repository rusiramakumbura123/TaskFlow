import { useEffect, useState } from "react";
import type { Task } from "../types/Task";
import { getTasks } from "../services/taskService";
import TaskCard from "../components/TaskCard";

function Tasks() {

    const[tasks, setTasks] = useState<Task[]>([]);
    const[loading, setLoading] = useState(true);
    const[error, setError] = useState("");

    useEffect(() => {

        async function loadTasks(){

            try{

                const data = await getTasks();
                setTasks(data);

            }catch{

                setError("Unable to load tasks.Please try again.");

            }finally{

                setLoading(false);

            }
        }

        loadTasks();

    }, []);

    return(

        <section className="container py-5">

            <h1 className="mb-4">My Task</h1>

            {loading &&(<p role="status">Loading tasks...</p>)}

            {error &&(<div className="alert alert-danger"role="alert">{error}</div>)}

            {!loading && !error && tasks.length === 0 &&(<p>No tasks found</p>)}

            {!loading && !error &&(

                <div className="row g-3">

                    {tasks.map((task) => (

                        <div className="col-12 col-md-6 col-lg-4" key={task.id}>

                            <TaskCard task={task}/>

                        </div>

                    ))}

                </div>)}
                
        </section>
    );
}

export default Tasks;