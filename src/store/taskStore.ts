import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Task, TaskInput } from "../types/Task";
import { getTasks } from "../services/taskService";

interface TaskState {

    tasks: Task[];
    loading: boolean;
    error: string;
    initialized: boolean;

    loadTasks: () => Promise<void>;
    addTask: (task: TaskInput) => void;
    updateTask: (id: Task["id"], task: TaskInput) => void;
    deleteTask: (id: Task["id"]) => void;
    updateStatus: (id: Task["id"], status: Task["status"]) => void;
}

export const useTaskStore = create<TaskState>()(

    persist(

        (set, get) => ({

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
            },

            addTask: (task) => {

                const newTask: Task = {
                    ...task,
                    id: Date.now()
                };

                set((state) => ({
                    tasks: [...state.tasks, newTask]
                }));
            },

            updateTask: (id, updatedTask) => {

                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? { ...task, ...updatedTask }
                            : task
                    )
                }));
            },

            deleteTask: (id) => {

                set((state) => ({
                    tasks: state.tasks.filter(
                        (task) => task.id !== id
                    )
                }));
            },

            updateStatus: (id, status) => {

                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? { ...task, status }
                            : task
                    )
                }));
            }

        }),

        {
            name: "taskflow-storage",

            partialize: (state) => ({
                tasks: state.tasks,
                initialized: state.initialized
            })
        }
    )
);