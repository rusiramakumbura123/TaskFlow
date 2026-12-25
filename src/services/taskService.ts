import type {Task} from "../types/Task";

const API_URL = `${import.meta.env.BASE_URL}data/tasks.json`;

export async function getTasks(): Promise<Task[]> {

    const response = await fetch(API_URL);

    if(!response.ok){

        throw new Error("Failed to load tasks.");
    }

    const tasks: Task[] = await response.json();

    return tasks;
}