import type { JobType } from "../types/types";

export type TaskActionPropType = | {
    type: "ADD_TASK";
    payload: JobType;
}
|{
    type: "REMOVE_TASK";
    payload: number;
}
|{
    type: "UPDATE_TASK";
    payload: JobType
};

export const taskReducer = (state: JobType[], action: TaskActionPropType): JobType[] => {
    switch(action.type) {
        case "ADD_TASK" : {
            return [...state, action.payload];
        }

        case "REMOVE_TASK" : {
            const filteredTaskList = state.filter(
                (task) => task.jobId !== action.payload
            )
            console.log(filteredTaskList)
         return filteredTaskList;
        }

        case "UPDATE_TASK" : {
            const updatedJobList = state.map((task) => (
                task.jobId === action.payload.jobId ? action.payload : task
            ));

            return updatedJobList;
        }

        default: return state;
    }
}