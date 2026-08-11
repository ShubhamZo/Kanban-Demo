import './Modal.css'

type ModalPropsType = {
    title: string;
    children: React.ReactNode;
    onClose: () => void;
}

export const Modal = ({ title, onClose, children }: ModalPropsType) => {

    const handleCreateTask = () => {
        alert("Task Created Successfully")
    }
    return (
        <div className='modalOverlay'>
            <div className="modalContainer">
                <div className="modalHeader">
                    <div className="header"><h3>{title}</h3></div>
                    <button onClick={onClose}>X</button>
                </div>
                <div className='modalContent'>
                    {children}
                </div>
                <div className='modalFooter'>
                    <button className='submitButton' onClick={handleCreateTask}>Create Task</button>
                    <button className='cancelButton' onClick={onClose}>Cancel</button>
                </div>
            </div>
        </div>
    )
}