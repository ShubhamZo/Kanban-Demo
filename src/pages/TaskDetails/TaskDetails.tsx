import './TaskDetails.css'
import iconBack from '../../assets/iconBack.svg'
import iconDelete from '../../assets/iconDelete.svg'
import iconUpdated from '../../assets/IconUpdated.svg'
import iconUpdatedTimer from '../../assets/IconUpdatedTimer.svg'

import { Link, useNavigate, useParams } from 'react-router-dom'
import { useContext, useState } from 'react'

import { TaskContext } from '../../Context/TaskContext'
import { StatusSelect } from '../../components/FormFields/StatusSelect'
import { PrioritySelector } from '../../components/FormFields/PrioritySelector'
import { Label } from '../../components/FormFields/Label'
import { calculateTimeDifference } from '../../utility/timeUtile'
import { EmptyTask } from '../../components/EmptyTask/EmptyTask'
import { createPortal } from 'react-dom'
import { ConfirmModal } from '../../components/ConfirmModal/ConfirmModal'

import type { JobType, TaskStatus } from '../../types/types'
import type { TaskPriority } from '../../types/types'

export const TaskDetails = () => {

    const navigate = useNavigate();
    const context = useContext(TaskContext)
    if (!context) {
        throw new Error("Error from TaskDetails component");
    }

    const { tasks, dispatch } = context;
    const { jobId } = useParams();

    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const statusOptions = [
        { key: "To-Do", value: "To Do" },
        { key: "In-Progress", value: "In Progress" },
        { key: "Completed", value: "Completed" }
    ];

    const filteredTask = tasks.find((task) => task.jobId == Number(jobId))

    const [status, setStatus] = useState<TaskStatus>(filteredTask?.status ?? "To-Do");
    const [priority, setPriority] = useState<TaskPriority>(filteredTask?.priority ?? "medium");
    //console.log(`jobID: ${filteredTask?.jobId} Priority: ${filteredTask?.priority}`);

    if (!filteredTask) {
        return (
            <div className='emptyTask'>
                <div>
                    <EmptyTask />
                    <div className="topBarHeader">
                        <Link to="/" ><img src={iconBack} />Back to Board</Link>
                    </div>
                </div>

            </div>

        )
    }

    const handleShowDeleteModal = () => {
        setShowDeleteModal(true);
    }

    const handleDeleteTask = () => {
        dispatch({
            type: "REMOVE_TASK",
            payload: filteredTask.jobId
        })
        navigate("/");
    }

    const handleUpdateTask = () => {
        console.log(`Status: ${status} - Priority: ${priority}`);

        const updatedJob: JobType = {
            ...filteredTask, 
            status: status,
            priority: priority
        }

        console.log("Update Job:", updatedJob);

        dispatch({
            type: "UPDATE_TASK",
            payload: updatedJob
        });
        navigate("/")
    }

    const confimModalwarningMessage = `This action cannot be undone. Are you sure you want to delete "${filteredTask.jobTitle}" ?`
    return (
        <>
            {
                showDeleteModal && createPortal((
                    <ConfirmModal
                        title="Delete Task?"
                        message={confimModalwarningMessage}
                        onClose={() => setShowDeleteModal(false)}
                        handleDeleteTask={handleDeleteTask}
                    />
                ), document.getElementById("modal-root")!
                )
            }
            <div className="headerTaskDetails">
                <div className="topBarHeader">
                    <Link to="/" ><img src={iconBack} />Back to Board</Link>
                </div>
                <button className="actionButton" onClick={handleUpdateTask}>Save Changes</button>
            </div>
            <div className='mainContentContainer'>
                <div className='container'>
                    <div className='primaryContainer'>
                        <div className='titleEdit'>
                            <p>{filteredTask.jobTitle}</p>
                        </div>
                        <div className='descriptionEdit'>
                            <Label htmlFor='description'>DESCRIPTION</Label>
                            <p>
                                {filteredTask.jobDescription}
                            </p>
                        </div>
                    </div>
                    <div className='sideBarcontainer'>
                        <div className='statusPriority'>
                            <div>
                                <Label htmlFor='status'>STATUS</Label>
                                <StatusSelect
                                    name="status"
                                    value={status}
                                    options={statusOptions}
                                    onChange={(e) => setStatus(e.target.value as TaskStatus)}
                                />
                            </div>
                            <div>
                                <Label htmlFor='priority'>PRIORITY</Label>
                                <PrioritySelector 
                                    value={priority} 
                                    onChange={setPriority} />
                            </div>
                        </div>
                        <div className='updatedDetails'>
                            <label htmlFor='details'>DETAILS</label>
                            <div>
                                <p><img src={iconUpdatedTimer} />{" "}Created</p>
                                <p>{" "}{filteredTask.lastModified}</p>
                            </div>

                            <div>
                                <p><img src={iconUpdated} />Updated At</p>
                                {calculateTimeDifference(filteredTask.lastModified)}
                            </div>

                        </div>
                        <button className='actionDelete' onClick={handleShowDeleteModal}><img src={iconDelete} />{" "}Delete Task</button>
                    </div>
                </div>
            </div>
        </>
    )
}