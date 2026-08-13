import { useState, useReducer, type ReactNode } from "react";
import { jobList } from "../data/Task";
import type { JobType } from "../types/types";
import { TaskContext } from "./TaskContext";
import { taskReducer } from "../utility/taskReducer";

type TaskProviderProps = {
    children: ReactNode;
};

export const TaskProvider = ({ children }: TaskProviderProps) => {

    //const [tasks, setTasks] = useState<JobType[]>(jobList);
    const [tasks, dispatch] = useReducer(taskReducer, jobList);

    // const dispatch = (task: JobType) => {
    //     setTasks((prev) => [...prev, task]);
    // };

    return (
        <TaskContext.Provider value={{ tasks, dispatch }}>
            {children}
        </TaskContext.Provider>
    );

}