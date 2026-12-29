import { create } from "zustand";
import type { Task } from "../types/Task";
import { getTasks } from "../services/taskService";

interface TaskState {
    tasks: Task[];
    loading: boolean;
    error: string;
    initialized: boolean;
    loadTasks: () => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({

    tasks: [],
    loading: false,
    error: "",
    initialized: false,

    loadTasks: async () => {

        if (get().initialized || get().loading) {
            return;
        }

        set({ loading: true, error: "" });

        try {
            const data = await getTasks();

            set({
                tasks: data,
                initialized: true
            });

        } catch {
            set({
                error: "Unable to load tasks. Please try again."
            });

        } finally {
            set({ loading: false });
        }
    }
}));