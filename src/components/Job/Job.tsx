import type { TaskPriority } from '../../types/types';
import './Job.css'

type JobPropsType = {
    jobList : {
        id: number;
        title: string;
        description: string;
        priority: TaskPriority
    }
};

export const Job = (props : JobPropsType) => {
    return (
        <div className="jobContainer">
            
            <h3 className="jobTitle">{props.jobList.title}</h3>
            <p className="jobDescription">{props.jobList.description}</p>
        </div>
    )
}