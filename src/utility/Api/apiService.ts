import axios from "axios";
import type { JobType, TaskStatus , TaskPriority} from "../../types/types";

type dataPropTypes = {
    success: boolean;
    message: string;
    data: {
        tasks: JobType[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPage: number;
        }
    }
}

type TaskByIdPropType = {
    success: boolean;
    message: string;
    data: JobType;
}

type CreateTaskPropType = {
    title: string;
    description: string;
    priority: TaskPriority
    status: TaskStatus
}

type CreateTaskResponse = {
    success: boolean;
    message: string;
    data: JobType;
}

const URL = "http://localhost:3000/api/tasks";

export const getTasks = async (): Promise<JobType[]> => {

    const response = await axios.get<dataPropTypes>(URL);

    return response.data.data.tasks;
}

export const getTasksbyID = async (id: number): Promise<JobType> => {

    const response = await axios.get<TaskByIdPropType>(`${URL}/${id}`);

    return response.data.data;
}

export const createTask = async (task: CreateTaskPropType): Promise<JobType> => {

    const response = await axios.post<CreateTaskResponse>('URL', task);

    return response.data.data;
}

export const updateTask = async (task: CreateTaskPropType, id: number): Promise<JobType> => {

    const response = await axios.put<CreateTaskResponse>(`${URL}/${id}`, task);

    return response.data.data;
}

export const deleteTask = async (id: number) : Promise<void> => {

    await axios.delete(`${URL}/${id}/1`);
}