export type TaskStatus = "To-Do" | "In-Progress" | "Completed";

export type TaskPriority = 'high' | 'medium' | 'low';

export type JobType = {
    jobId: number;
    status: TaskStatus;
    jobTitle: string;
    jobDescription: string;
    priority: TaskPriority;
    lastModified: string;
};