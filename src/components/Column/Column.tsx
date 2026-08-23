import './Column.css'
import type { JobType } from '../../types/types'
import { EmptyTask } from '../EmptyTask/EmptyTask'
import { TaskCard } from '../TaskCard/TaskCard'
import { useContext, useEffect, useState } from 'react'
import { TaskContext } from '../../Context/TaskContext'
import { getTasks } from '../../utility/Api/apiService'
import iconThreeDot from '../../assets/IconThreeDot.svg'

type ColumnPorpsType = {
    // jobList: JobType[];
    // count: number;
    title: string;
}

export const Column = ({ title }: ColumnPorpsType) => {

    // const context = useContext(TaskContext);

    // if (!context)
    //     throw new Error("Check column component");

    // const { tasks } = context;
    // console.log("TASK LIST:", tasks)

    const [tasks, setTasks] = useState<JobType[]>([]);
    const [columnTitle, setColumnTitle] = useState('');
    const fetchAllTasks = async () => {
        try {
            const allTasks = await getTasks();
            setTasks(allTasks);
        }
        catch (error) {
            console.log("Error:", error);
        }
    }

    useEffect(() => {
        if (title === "todo")
            setColumnTitle("TO DO")

        if (title === "in_progress")
            setColumnTitle("IN PROGRESS")

        if (title === "completed")
            setColumnTitle("COMPLETED")

        fetchAllTasks();
    }, [tasks])



    const columnTasks = tasks.filter((task) => task.status === title);
    //console.log("JOB TASKS:", columnTasks);
    const count = columnTasks.length
    return (
        <>
            <div className='columnHeader'>
                <div className='header columnHeading'>
                    {columnTitle}
                    <span className="columnCount">{count}</span>
                </div>
                <div><img src={iconThreeDot} /></div>
            </div>
            <div className="cardContainer">
                {
                    count !== 0 ? (
                        columnTasks.map((job) => {
                            return (
                                <TaskCard key={job.id} job={job}
                                />
                            );
                        })
                    ) : (
                        <EmptyTask />
                    )
                }
            </div>
        </>
    )
}