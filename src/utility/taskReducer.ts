import type { JobType } from "../types/types";

export type TaskActionPropType = | {
    type: "ADD_TASK";
    payload: JobType;
};

export const taskReducer = (state: JobType[], action: TaskActionPropType): JobType[] => {
    switch(action.type) {
        case "ADD_TASK" : return [...state, action.payload];
        default: return state;
    }
}