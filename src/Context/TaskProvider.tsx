import { useEffect, useReducer, type ReactNode } from "react";
import { TaskContext } from "./TaskContext";
import { taskReducer } from "../utility/taskReducer";
import { getTasks } from "../utility/Api/apiService";
import { jobList } from "../data/Task";

type TaskProviderProps = {
    children: ReactNode;
};

export const TaskProvider = ({ children }: TaskProviderProps) => {

    const [tasks, dispatch] = useReducer(taskReducer, []);

    const fetchTasks = async () => {
        const getAllTasks = await getTasks();
        
        dispatch({
            type: "SET_TASK",
            payload: getAllTasks
        })
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <TaskContext.Provider value={{ tasks, dispatch }}>
            {children}
        </TaskContext.Provider>
    );

}