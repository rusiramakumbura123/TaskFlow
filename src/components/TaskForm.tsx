import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import type { TaskInput } from "../types/Task";

interface TaskFormProps {

    initialValues?: TaskInput;
    onSubmit: (task: TaskInput) => void;
    buttonText: string;
}

function TaskForm({initialValues, onSubmit, buttonText}: TaskFormProps) {

    const [form, setForm] = useState<TaskInput>(
        initialValues ?? {
            title: "",
            description: "",
            category: "Personal",
            priority: "Medium",
            status: "Pending",
            dueDate: ""
        }
    );

    const [errors, setErrors] = useState< Partial<Record<keyof TaskInput, string>>>({});

    function handleChange<K extends keyof TaskInput>( field: K, value: TaskInput[K]) {

        setForm((previous) => ({
            ...previous,
            [field]: value
        }));

        setErrors((previous) => ({
            ...previous,
            [field]: undefined
        }));
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault();

        const newErrors: Partial<Record<keyof TaskInput, string>> = {};

        if (form.title.trim().length < 3) {

            newErrors.title = "Title must contain at least 3 characters.";
        }

        if (form.description.trim().length < 5) {

            newErrors.description = "Description must contain at least 5 characters.";
        }

        if (!form.dueDate) {

            newErrors.dueDate = "Please select a due date.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {

            return;
        }

        onSubmit({...form, title: form.title.trim(), description: form.description.trim()});
    }

    return (

        <form onSubmit={handleSubmit} noValidate>

            <div className="mb-3">

                <label htmlFor="title" className="form-label">
                    Task Title *
                </label>

                <input
                    id="title"
                    type="text"
                    className={`form-control ${errors.title ? "is-invalid" : ""}`}
                    value={form.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    placeholder="Enter task title"
                    maxLength={100}
                    required
                    aria-invalid={!!errors.title}
                    aria-describedby={errors.title ? "title-error" : undefined}
                />

                {errors.title && (

                    <div id="title-error" className="invalid-feedback" role="alert">
                        {errors.title}
                    </div>
                )}

            </div>

            <div className="mb-3">

                <label htmlFor="description" className="form-label">
                    Description *
                </label>

                <textarea
                    id="description"
                    className={`form-control ${errors.description ? "is-invalid" : ""}`}
                    value={form.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    rows={4}
                    maxLength={500}
                    required
                    aria-invalid={!!errors.description}
                    aria-describedby={errors.description ? "description-error" : undefined}
                />

                {errors.description && (

                    <div id="description-error" className="invalid-feedback" role="alert">
                        {errors.description}
                    </div>
                )}

            </div>

            <div className="row">

                <div className="col-md-6 mb-3">

                    <label htmlFor="category" className="form-label">
                        Category
                    </label>

                    <select
                        id="category"
                        className="form-select"
                        value={form.category}
                        onChange={(e) => handleChange("category", e.target.value as TaskInput["category"])}
                    >

                        <option value="Personal">Personal</option>
                        <option value="University">University</option>
                        <option value="Work">Work</option>
                        <option value="Other">Other</option>
                    </select>

                </div>

                <div className="col-md-6 mb-3">

                    <label htmlFor="priority" className="form-label">
                        Priority
                    </label>

                    <select
                        id="priority"
                        className="form-select"
                        value={form.priority}
                        onChange={(e) => handleChange("priority", e.target.value as TaskInput["priority"])}
                    >

                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>

                </div>

                <div className="col-md-6 mb-3">

                    <label htmlFor="status" className="form-label">
                        Status
                    </label>

                    <select
                        id="status"
                        className="form-select"
                        value={form.status}
                        onChange={(e) => handleChange("status", e.target.value as TaskInput["status"])}
                    >

                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>

                </div>

                <div className="col-md-6 mb-3">

                    <label htmlFor="dueDate" className="form-label">
                        Due Date *
                    </label>

                    <input
                        id="dueDate"
                        type="date"
                        className={`form-control ${errors.dueDate ? "is-invalid" : ""}`}
                        value={form.dueDate}
                        onChange={(e) => handleChange("dueDate", e.target.value)}
                        required
                        aria-invalid={!!errors.dueDate}
                        aria-describedby={errors.dueDate ? "date-error" : undefined}
                    />

                    {errors.dueDate && (
                        
                        <div id="date-error" className="invalid-feedback" role="alert">
                            {errors.dueDate}
                        </div>
                    )}

                </div>

            </div>

            <div className="d-flex gap-2">

                <button type="submit" className="btn btn-primary">
                    {buttonText}
                </button>

                <Link to="/tasks" className="btn btn-secondary">
                    Cancel
                </Link>

            </div>

        </form>
    );
}

export default TaskForm;