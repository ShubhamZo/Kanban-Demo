import iconPlus from '../../assets/iconPlus.svg'
import { AddTaskForm } from '../AddTaskForm/AddTaskForm'
import { Button } from '../FormFields/Button'
import { Modal } from '../Modal/Modal'
import './TopBar.css'
import { useState } from 'react'
import { createPortal } from 'react-dom'

export const TopBar = () => {

    const [showModal, setShowModal] = useState(false)

    const handleAddTask = () => {
        setShowModal(true)
    }
    return (
        <>
            {
                showModal && createPortal(
                    (<Modal title='Add Task' onClose={() => setShowModal(false)}>
                        <AddTaskForm onClose={() => setShowModal(false)}/>
                    </Modal>), document.getElementById("modal-root")!
                )
            }
            <div className="topBar">
                <h2 className="topBarHeader header">Task Board</h2>
                {/* <button className="actionButton" onClick={handleAddTask}><img src={iconPlus} />Add Task</button> */}

                <Button variant='contained' onClick={handleAddTask}>
                    <img src={iconPlus} />Add Task
                </Button>
            </div>
        </>
    )
}