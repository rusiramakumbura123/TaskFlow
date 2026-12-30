export type Priority = "Low" | "Medium" | "High";

export type Status = "Pending" | "In Progress" | "Completed";

export type Category = "University" | "Personal" | "Work";

export interface Task{

    id: number;
    title: string;
    description: string;
    category: Category;
    priority: Priority;
    status: Status;
    dueDate: string;
}

export type TaskInput = Omit<Task, "id">;