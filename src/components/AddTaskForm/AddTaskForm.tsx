import { PrioritySelector, type Priority } from '../FormFields/PrioritySelector';
import { validateFormData, type FormErrors } from '../../utility/validateFormData';
import { Label } from '../FormFields/Label';
import { StatusSelect } from '../FormFields/StatusSelect';
import { TextArea } from '../FormFields/TextArea';
import { TextInput } from '../FormFields/TextInput';
import './AddTaskForm.css'
import { useContext, useState, type FormEvent } from 'react'
import { TaskContext } from '../../Context/TaskContext';
import type { JobType, TaskStatus } from '../../types/types';

type addTaskPropsType = {
    onClose: () => void
}

export const AddTaskForm = ({ onClose }: addTaskPropsType) => {

    const context = useContext(TaskContext);
    if (!context) throw new Error("error from addTaskForm");

    const { dispatch } = context;

    const [user, setUser] = useState("");
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState<TaskStatus | ''>('');
    const [priority, setPriority] = useState<Priority>('low');

    const [error, setErrors] = useState<FormErrors>({});

    const statusOptions = [
        { key: "", value: "Select Status" },
        { key: "To-Do", value: "To Do" },
        { key: "In-Progress", value: "In Progress" },
        { key: "Completed", value: "Completed" }
    ];

    const handleFormData = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        //console.log(`form Data: ${title} - ${description} - ${priority} - ${status}`);

        const errorMessage = validateFormData({ title, status });

        setErrors(errorMessage);

        if (Object.keys(errorMessage).length > 0) {
            return;
        }

        const newJob: JobType = {
            jobId: Date.now(),
            jobTitle: title,
            jobDescription: description,
            priority: priority,
            status: status as TaskStatus,
            lastModified: new Date().toISOString()
        }

        dispatch({
            type: "ADD_TASK",
            payload: newJob
        });

        resetFields();
        onClose();
    };

    const resetFields = () => {
        setTitle('');
        setDescription('');
        setPriority('low');
        setStatus('');
    }


    return (
        <>
            <div className="formContainer">
                <form onSubmit={handleFormData}>
                    <div className="formTitle">
                        <div className="formLabel">
                            <Label htmlFor='title'>Title <span>*</span></Label>
                            <p>{title.length}/200</p>
                        </div>
                        <div className="formInput">
                            <TextInput
                                type='text'
                                id='title'
                                name='title'
                                placeholder='e.g, Update landing page'
                                value={title}
                                onChange={(e) => {
                                    setTitle(e.target.value);
                                    setErrors((prev) => ({ ...prev, title: undefined }));
                                }}
                            />
                        </div>
                        {
                            error.title && (
                                <p className='errorMessage'>{error.title}</p>
                            )
                        }
                    </div>
                    <div className="formDescription">
                        <div className="formLabel">
                            <Label htmlFor='description'>Description</Label>
                        </div>
                        <div className="formInput">
                            <TextArea
                                id='description'
                                name='description'
                                placeholder='Add details, Links or acceptance criteria..'
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="formPriorityStatus">
                        <div className='formPrioritySelector'>
                            <div className="formLabel">
                                <Label htmlFor='priority'>Priority</Label>
                            </div>
                            <PrioritySelector
                                value={priority}
                                onChange={setPriority}
                            />
                        </div>

                        <div className='formStatusSelector'>
                            <div className="formLabel">
                                <Label htmlFor="status">Status</Label>
                            </div>
                            <div className='formInput'>
                                <StatusSelect
                                    name="status"
                                    value={status}
                                    onChange={(e) => {
                                        setStatus(e.target.value as TaskStatus | "");
                                        setErrors((prev) => (
                                            { ...prev, status: undefined }
                                        ));
                                    }}
                                    options={statusOptions}
                                />
                            </div>
                            {
                                error.status && (
                                    <p className='errorMessage'>{error.status}</p>
                                )
                            }
                        </div>
                    </div>
                    <div className="modalFooter">
                        <button className='actionButton' type='submit'>Create Task</button>
                        <button className='cancelButton' type='button' onClick={resetFields}>Cancel</button>
                    </div>
                </form>
            </div>
        </>
    )
}