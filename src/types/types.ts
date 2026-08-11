export type JobType = {
    jobId: number;
    status: 'To-Do' | 'In-Progress' | 'Completed';
    jobTitle: string;
    jobDescription: string;
    priority: 'high' | 'medium' | 'low';
    lastModified: string;
};