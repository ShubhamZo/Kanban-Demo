export type TaskStatus = "To-Do" | "In-Progress" | "Completed";

export type JobType = {
    jobId: number;
    status: TaskStatus;
    jobTitle: string;
    jobDescription: string;
    priority: 'high' | 'medium' | 'low';
    lastModified: string;
};