import './Column.css'
import { Job } from "../Job/Job"
import { Badge } from "../Badge/Badge"
import { Time } from "../Time/Time"
import type { JobType } from '../../types/types'
import { EmptyTask } from '../EmptyTask/EmptyTask'
import { TaskCard } from '../TaskCard/TaskCard'

type ColumnPorpsType = {
    jobList: JobType[];
    count: number;
    title: string;
}

export const Column = ({ jobList, count, title }: ColumnPorpsType) => {

    return (
        <>
            <div className='columnHeader'>
                <div className='header columnHeading'>{title} {" "}<span>{count}</span></div>
            </div>
            {
                count !== 0 ? (
                    jobList.map((job) => {
                        return (
                            <TaskCard key={job.jobId} job={job}
                            />
                        );
                    })
                ) : (
                    <EmptyTask />
                )
            }

        </>
    )
}