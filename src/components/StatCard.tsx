import type { LucideIcon } from "lucide-react";

interface StatCardProps{

    title: string;
    value: number;
    icon: LucideIcon;
    color: string;
}

function StatCard({title, value, icon: Icon, color}: StatCardProps){

    return(

        <div className="card stat-card shadow-sm h-100">

            <div className="card-body">

                <div className="d-flex justify-content-between align-items-center">

                    <div>

                        <p className="mb-2">{title}</p>
                        <h2 className="mb-0 fw-bold">{value}</h2>
                    </div>

                    <Icon size={36} className={color}/>

                </div>
            </div>
        </div>
    );
}

export default StatCard;