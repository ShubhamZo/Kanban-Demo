import './TaskDetails.css'
import iconBack from '../../assets/iconBack.svg'
import iconDelete from '../../assets/iconDelete.svg'
import iconUpdated from '../../assets/IconUpdated.svg'
import iconUpdatedTimer from '../../assets/IconUpdatedTimer.svg'

import { Link, useNavigate, useParams } from 'react-router-dom'
import { useRef, useState, useEffect } from 'react'

import { StatusSelect } from '../../components/FormFields/StatusSelect'
import { PrioritySelector } from '../../components/FormFields/PrioritySelector'
import { Button } from '../../components/FormFields/Button'
import { TextInput } from '../../components/FormFields/TextInput'
import { TextArea } from '../../components/FormFields/TextArea'
import { Label } from '../../components/FormFields/Label'
import { EmptyTask } from '../../components/EmptyTask/EmptyTask'
import { ConfirmModal } from '../../components/ConfirmModal/ConfirmModal'

import { calculateTimeDifference } from '../../utility/timeUtile'
import { createPortal } from 'react-dom'
import type { JobType, TaskStatus, TaskPriority } from '../../types/types'
import { deleteTask, getTasksbyID, updateTask } from '../../utility/Api/apiService'


export const TaskDetails = () => {

    const navigate = useNavigate();
    // const context = useContext(TaskContext)
    // if (!context) {
    //     throw new Error("Error from TaskDetails component");
    // }

    // const { dispatch } = context;
    const { jobId } = useParams();

    const textInputRef = useRef<HTMLInputElement>(null);

    const statusOptions = [
        { key: "todo", value: "To Do" },
        { key: "in_progress", value: "In Progress" },
        { key: "completed", value: "Completed" }
    ];

    const [task, setTask] = useState<JobType | null>(null);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState<TaskStatus>("todo");
    const [priority, setPriority] = useState<TaskPriority>("medium");
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [isEditable, setIsEditable] = useState(false);
    const [apiError, setApiError] = useState("");
    const [apiCall, setApiCall] = useState(false);

    const fetchTaskById = async () => {
        try {
            const filteredTask = await getTasksbyID(Number(jobId));
            setTask(filteredTask);
            //console.log("GetByID Task:", filteredTask);
        }
        catch (error) {
            setApiError("Error Fetching Data with ID, please try again!");
            setTimeout(() => {
                setApiError('');
                setApiCall(false);
            }, 2000);
        }
    }

    const deleteTaskById = async () => {
        try {
            setApiError('');
            setApiCall(true);
            await deleteTask(Number(jobId))
            navigate("/")
        }
        catch (error) {
            setApiError("Error Deleting Task, Please try again later");
            setTimeout(() => {
                setApiError('')
                setApiCall(false);
            }, 2000);
        }
    }

    useEffect(() => {
        fetchTaskById()
    }, [jobId]);


    useEffect(() => {
        if (isEditable)
            textInputRef.current?.focus();
    }, [isEditable])

    useEffect(() => {
        if (task) {
            setTitle(task.title);
            setDescription(task.description);
            setStatus(task.status);
            setPriority(task.priority);
        }
    }, [task])

    if (!task) {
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

    const handleUpdateTask = async () => {
        try {
            setApiError('');
            setApiCall(true)
            const taskDetails = {
                title,
                description,
                status,
                priority,
                updatedAt: new Date().toString()
            }
            await updateTask(taskDetails, task.id);
            setIsEditable(false);
            navigate("/")

            // dispatch({
            //     type: "UPDATE_TASK",
            //     payload: updatedJob
            // });

        }
        catch (error) {
            setApiError("Error Updating Task, Please try again later");
            setTimeout(() => {
                setApiError('')
                setApiCall(false);
            }, 2000);
        }
    }
        const handleCancelEdit = () => {
            setIsEditable(false);
            setTitle(task.title);
            setDescription(task.description);
            setPriority(task.priority);
            setStatus(task.status);
        }

        const confimModalwarningMessage = `This action cannot be undone. Are you sure you want to delete "${task.title}" ?`
        return (
            <>
                {
                    showDeleteModal && createPortal((
                        <ConfirmModal
                            title="Delete Task?"
                            message={confimModalwarningMessage}
                            onClose={() => setShowDeleteModal(false)}
                            handleDeleteTask={deleteTaskById}
                            apiCall={apiCall}
                        />
                    ), document.getElementById("modal-root")!
                    )
                }
                <div className="taskDetailsMainPage">
                    <div className="headerTaskDetails">
                        <div className="topBarHeader">
                            <div className="linkText">
                                <div>
                                    <img src={iconBack} />
                                </div>
                                <div>
                                    <Link className="backLink" to="/" >Back to Board</Link>
                                </div>
                            </div>

                        </div>
                        <div className="editButton">
                            {
                                !isEditable &&
                                <Button variant='contained' onClick={() => setIsEditable(true)} text="Edit" />
                            }

                            {
                                isEditable && (
                                    <div>
                                        <Button variant='contained' onClick={handleUpdateTask} text={apiCall ? "Saving.." : "Save"} disabled={apiCall} />
                                        <Button variant='text' onClick={handleCancelEdit} text="Cancel" />
                                    </div>
                                )
                            }
                        </div>
                    </div>
                    {
                        apiError && <p className="errorMessage">{apiError}</p>
                    }
                    <div className='mainContentContainer'>
                        <div className='container'>
                            <div className='primaryContainer'>
                                <div className='titleEdit'>
                                    <TextInput
                                        ref={textInputRef}
                                        id={task.id.toString()}
                                        name={task.id.toString()}
                                        type="text"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        disabled={!isEditable}
                                    />
                                </div>
                                <div className='descriptionEdit'>
                                    <TextArea
                                        label="DESCRIPTION"
                                        id={task.id.toString()}
                                        name={task.id.toString()}
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        disabled={!isEditable}
                                    />
                                </div>
                            </div>
                            <div className='sideBarcontainer'>
                                <div className='statusPriority'>
                                    <div className="statusDivContainer">
                                        <Label htmlFor='status' labelText='STATUS' />
                                        <StatusSelect
                                            name="status"
                                            value={status}
                                            options={statusOptions}
                                            onChange={(e) => setStatus(e.target.value as TaskStatus)}
                                            disabled={!isEditable}
                                        />
                                    </div>
                                    <div className="priorityDivContainer">
                                        <Label htmlFor='priority' labelText="PRIORITY" />
                                        <PrioritySelector
                                            value={priority}
                                            onChange={setPriority}
                                            disabled={!isEditable}
                                        />
                                    </div>
                                </div>
                                <div className='updatedDetails'>
                                    <Label htmlFor='details' labelText='DETAILS' />
                                    <div className="timeUpdateDetails">
                                        <div className="timeUpdateContainer">
                                            <div>
                                                <p>
                                                    <img src={iconUpdatedTimer} />
                                                </p>
                                            </div>
                                            <div>
                                                {" "}Created
                                                <p>{" "}{task.createdAt}</p>
                                            </div>
                                        </div>
                                        <div className="timeUpdateContainer">
                                            <div>
                                                <p>
                                                    <img src={iconUpdated} />
                                                </p>
                                            </div>
                                            <div>
                                                {" "}Updated At
                                                <p>{calculateTimeDifference(task.updatedAt)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                {/* <button className='actionDelete' onClick={handleShowDeleteModal}></button> */}
                                <Button variant='outlined' onClick={handleShowDeleteModal} imgSrc={iconDelete} text="Delete Task" />
                            </div>
                        </div>
                    </div>
                </div>
            </>
        )
    }
