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
import { createTask } from '../../utility/Api/apiService';
import { Button } from '../FormFields/Button';

type addTaskPropsType = {
    onClose: () => void
}

export const AddTaskForm = ({ onClose }: addTaskPropsType) => {

    const context = useContext(TaskContext);
    if (!context) throw new Error("error from addTaskForm");

    const { dispatch } = context;

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState<TaskStatus | ''>('');
    const [priority, setPriority] = useState<Priority>('low');

    const [error, setErrors] = useState<FormErrors>({});

    const statusOptions = [
        { key: "todo", value: "To-Do" },
        { key: "in_progress", value: "In-Progress" },
        { key: "completed", value: "Completed" }
    ];

    const handleFormData = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const errorMessage = validateFormData({ title, status });

        setErrors(errorMessage);

        if (Object.keys(errorMessage).length > 0) {
            return;
        }

        try {
            const newJob = {
                title: title,
                description: description,
                priority: priority,
                status: status as TaskStatus
            }

            const createdTask = await createTask(newJob);

            dispatch({
                type: "ADD_TASK",
                payload: createdTask
            });

            resetFields();
            onClose();
        }
        catch (error) {
            console.log(error)
        }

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
                        <Button variant='contained' type='submit'>Create Task</Button>
                        <Button variant='text' type='button' onClick={resetFields}>Cancel</Button>
                    </div>
                </form>
            </div>
        </>
    )
}