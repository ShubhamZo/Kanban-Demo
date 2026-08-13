import { createContext } from "react";
import type { JobType } from "../types/types";
import { jobList } from "../data/Task";
import { taskReducer, type TaskActionPropType } from "../utility/taskReducer";

type taskContextPropType ={
    tasks: JobType[];
    dispatch: React.Dispatch<TaskActionPropType>;
} 

export const TaskContext = createContext<taskContextPropType | undefined>(undefined);