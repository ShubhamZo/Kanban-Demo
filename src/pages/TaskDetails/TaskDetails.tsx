import './TaskDetails.css'
import iconBack from '../../assets/iconBack.svg'
import iconDelete from '../../assets/iconDelete.svg'
import iconUpdated from '../../assets/IconUpdated.svg'
import iconUpdatedTimer from '../../assets/IconUpdatedTimer.svg'

import { Link, useNavigate, useParams } from 'react-router-dom'
import { useContext, useRef, useState, useEffect } from 'react'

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
import { TextInput } from '../../components/FormFields/TextInput'
import { TextArea } from '../../components/FormFields/TextArea'
import { deleteTask, getTasksbyID, updateTask } from '../../utility/Api/apiService'
import { Button } from '../../components/FormFields/Button'

export const TaskDetails = () => {

    const navigate = useNavigate();
    const context = useContext(TaskContext)
    if (!context) {
        throw new Error("Error from TaskDetails component");
    }

    const { dispatch } = context;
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
    const [error, setError] = useState("");

    const fetchTaskById = async () => {
        try {
            const filteredTask = await getTasksbyID(Number(jobId));
            setTask(filteredTask);
            //console.log("GetByID Task:", filteredTask);
        }
        catch (error) {
            setError("Error Fetching Data with ID, please try again!");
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

    const handleDeleteTask = async () => {
        try {
            await deleteTask(task.id)

            dispatch({
                type: "REMOVE_TASK",
                payload: task.id
            })

            navigate("/");
        }
        catch (error) {
            setError("Couldnot delete the Task, Please try again!");
            setTimeout(() => {
                setError("");
                
            }, 2000);
        }
    }
    const handleUpdateTask = async () => {

        try {
            const taskDetails = {
                title,
                description,
                status,
                priority
            }

            const updatedJob = await updateTask(taskDetails, task.id)

            dispatch({
                type: "UPDATE_TASK",
                payload: updatedJob
            });

            setIsEditable(false);
            navigate("/")
        }
        catch (error) {
            setError("Error Updating Task. Something went wrong");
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
                        handleDeleteTask={handleDeleteTask}
                    />
                ), document.getElementById("modal-root")!
                )
            }
            <div className="headerTaskDetails">
                <div className="topBarHeader">
                    <Link to="/" ><img src={iconBack} />Back to Board</Link>
                </div>
                <div className="editButton">
                    {
                        !isEditable &&
                        <Button variant='contained' onClick={() => setIsEditable(true)}>Edit</Button>
                    }

                    {
                        isEditable && (
                            <div>
                                <Button variant='contained' onClick={handleUpdateTask}>Save</Button>
                                <Button variant='text' onClick={handleCancelEdit}>Cancel</Button>
                            </div>
                        )
                    }
                </div>
            </div>
            {
                error && <p className="errorMessage">{error}</p>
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
                            <div>
                                <Label htmlFor='status'>STATUS</Label>
                                <StatusSelect
                                    name="status"
                                    value={status}
                                    options={statusOptions}
                                    onChange={(e) => setStatus(e.target.value as TaskStatus)}
                                    disabled={!isEditable}
                                />
                            </div>
                            <div>
                                <Label htmlFor='priority'>PRIORITY</Label>
                                <PrioritySelector
                                    value={priority}
                                    onChange={setPriority}
                                    disabled={!isEditable}
                                />
                            </div>
                        </div>
                        <div className='updatedDetails'>
                            <label htmlFor='details'>DETAILS</label>
                            <div>
                                <p><img src={iconUpdatedTimer} />{" "}Created</p>
                                <p>{" "}{task.createdAt}</p>
                            </div>

                            <div>
                                <p><img src={iconUpdated} />Updated At</p>
                                {calculateTimeDifference(task.updatedAt)}
                            </div>

                        </div>
                        {/* <button className='actionDelete' onClick={handleShowDeleteModal}></button> */}
                        <Button variant='outlined' onClick={handleShowDeleteModal}><img src={iconDelete} />Delete Task</Button>
                    </div>
                </div>
            </div>
        </>
    )
}
