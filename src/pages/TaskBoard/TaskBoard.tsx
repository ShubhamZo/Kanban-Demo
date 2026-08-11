import { useState } from 'react'
import { TaskCard } from '../../components/TaskCard/TaskCard'
import { Modal } from '../../components/Modal/Modal'
import { AddTaskForm } from '../../components/Forms/AddTaskForm'
import './TaskBoard.css'
import type { JobType } from '../../types/types'

export const TaskBoard = () => {

    const [showAddTaskModal, setShowAddTaskModal] = useState(false);

    const handleAddTask = () => {
        setShowAddTaskModal(true)
    }

    const jobList: JobType[] = [
        {
            jobId: 1,
            status: "To-Do",
            jobTitle: "Task from JOb card 1",
            jobDescription: "Complete the initial setup",
            priority: "high",
            lastModified: "2026-08-11T01:00:00"
        },
        {
            jobId: 2,
            status: "To-Do",
            jobTitle: "Task from JOb card 2",
            jobDescription: "Look Into the folder structure",
            priority: "medium",
            lastModified: "2026-08-10T20:00:00"
        },
        {
            jobId: 3,
            status: "To-Do",
            jobTitle: "Task from JOb card 3",
            jobDescription: "Read React and TypeScript",
            priority: "low",
            lastModified: "2026-08-10T22:00:00"
        },
        {
            jobId: 4,
            status: "In-Progress",
            jobTitle: "Task from JOb card 4",
            jobDescription: "Start Creating components",
            priority: "medium",
            lastModified: "2026-08-11T02:00:00"
        },
        {
            jobId: 5,
            status: "In-Progress",
            jobTitle: "Task from JOb card 5",
            jobDescription: "Style each components",
            priority: "low",
            lastModified: "2026-08-11T02:40:00"
        }
    ];

    const jobToDo = jobList.filter((todo) => (todo.status === "To-Do"))
    const jobInProgress = jobList.filter((inprogress) => (inprogress.status === 'In-Progress'))
    const jobCompleted = jobList.filter((completed) => (completed.status === 'Completed'))

    const toDoCount = jobToDo.length;
    const inprogressCount = jobInProgress.length;
    const completedCount = jobCompleted.length;

    // console.log("To-Do:", jobToDo); 
    // console.log(`ToDo Count: ${toDoCount}`);
    // console.log(`In-Progress: ${jobInProgress} Count: ${inprogressCount}` )
    // console.log(`Completed: ${jobCompleted} Count: ${completedCount}` )

    return (
        <>
            {
                showAddTaskModal && (
                    <Modal title="Add Task" onClose={() => setShowAddTaskModal(false)}>
                        <AddTaskForm />
                    </Modal>
                )
            }
            <div className="headerTaskBoard">
                <h2 className="headerTitle">Task Board</h2>
                <button className="headerButton" onClick={handleAddTask}>+ Add Task</button>
            </div>
            <div className='taskBoardContainer'>
                <div className='taskContainer'>
                    <TaskCard jobList={jobToDo} title="To-Do" count={toDoCount} />
                </div>
                <div className='taskContainer'>
                    <TaskCard jobList={jobInProgress} title="In-Progress" count={inprogressCount} />
                </div>
                <div className='taskContainer'>
                    <TaskCard jobList={jobCompleted} title="Completed" count={completedCount} />
                </div>
            </div>
        </>
    )
}