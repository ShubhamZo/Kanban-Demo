import './Column.css'
import type { JobType } from '../../types/types'
import { EmptyTask } from '../EmptyTask/EmptyTask'
import { TaskCard } from '../TaskCard/TaskCard'
import { useContext } from 'react'
import { TaskContext } from '../../Context/TaskContext'

type ColumnPorpsType = {
    // jobList: JobType[];
    // count: number;
    title: string;
}

export const Column = ({ title }: ColumnPorpsType) => {

    const context = useContext(TaskContext);

    if (!context)
        throw new Error("Check column component");

    const { tasks } = context;
    const columnTasks = tasks.filter((task) => task.status === title);
    const count = columnTasks.length
    return (
        <>
            <div className='columnHeader'>
                <div className='header columnHeading'>{title} {" "}<span>{count}</span></div>
            </div>
            {
                count !== 0 ? (
                    columnTasks.map((job) => {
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