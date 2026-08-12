import type { JobType } from "../types/types";

export const jobList: JobType[] = [
        {
            jobId: 1,
            status: "To-Do",
            jobTitle: "Task from JOb card 1",
            jobDescription: "Complete the initial setup",
            priority: "high",
            lastModified: "2026-08-11T01:00:00"
        },
        {
            jobId: 2,
            status: "To-Do",
            jobTitle: "Task from JOb card 2",
            jobDescription: "Look Into the folder structure",
            priority: "medium",
            lastModified: "2026-08-10T20:00:00"
        },
        {
            jobId: 3,
            status: "To-Do",
            jobTitle: "Task from JOb card 3",
            jobDescription: "Read React and TypeScript",
            priority: "low",
            lastModified: "2026-08-10T22:00:00"
        },
        {
            jobId: 4,
            status: "In-Progress",
            jobTitle: "Task from JOb card 4",
            jobDescription: "Start Creating components",
            priority: "medium",
            lastModified: "2026-08-11T02:00:00"
        },
        {
            jobId: 5,
            status: "In-Progress",
            jobTitle: "Task from JOb card 5",
            jobDescription: "Style each components",
            priority: "low",
            lastModified: "2026-08-11T02:40:00"
        }
    ];


