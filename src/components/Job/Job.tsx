import './Job.css'

type JobPropsType = {
    jobList : {
        jobId: number;
        jobTitle: string;
        jobDescription: string;
        priority: 'high' | 'medium' | 'low';
    }
};

export const Job = (props : JobPropsType) => {
    return (
        <div className="jobContainer">
            
            <h3 className="header jobTitle">{props.jobList.jobTitle}</h3>
            <p className="jobDescription">{props.jobList.jobDescription}</p>
        </div>
    )
}