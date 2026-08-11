import './TaskCard.css'
import { Job } from "../Job/Job"
import { Priority } from "../Priority/Priority"
import { Time } from "../Time/Time"
import type { JobType } from '../../types/types'
import { EmptyTask } from '../EmptyTask/EmptyTask'

type TaskCard = {
    jobList: JobType[];
    count: number;
    title: string;
}

export const TaskCard = ({ jobList, count, title }: TaskCard) => {

    return (
        <>
            <div className='taskCardContainerHeader'>
                <div className='header'><h4>{title}</h4></div>
                <div><span>{count}</span></div>
            </div>
            {
                count !== 0 ? (
                    jobList.map((job) => {
                    return (
                        <div className="taskCardContainer" key={job.jobId}>
                            <div className='cardItems'>
                                <Priority priority={job.priority} />
                                <Job jobList={job} />
                                <Time lastModified={job.lastModified} />
                            </div>
                        </div>
                    )
                })) : (
                    <EmptyTask />
                )
            }

        </>
    )
}