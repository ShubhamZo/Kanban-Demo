//export type TaskStatus = "To-Do" | "In-Progress" | "Completed";
export type TaskStatus = "todo" | "in_progress" | "completed";
export type TaskPriority = 'high' | 'medium' | 'low';

export type JobType = {
    id: number;
    title: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    createdAt: string;
    updatedAt: string;
};

