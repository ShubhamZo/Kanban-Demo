import iconWarning from '../../assets/iconWarning.svg'
import iconDeleteWhite from '../../assets/iconDeleteWhite.svg'
import './ConfirmModal.css'

type confirModalPropType = {
    title: string;
    message: string;
    onClose: () => void;
    handleDeleteTask: () => void;
}



export const ConfirmModal = ({ title, message, onClose, handleDeleteTask }: confirModalPropType) => {

    return (
        <>
            <div className='modalOverlay'>
                <div className="modalContainer">
                    <div className="modalHeader">
                        <div>
                            <img src={iconWarning} />
                        </div>
                        <div className='headerTitleMessage'>
                            <h3>{title}</h3>
                            <p>{message}</p>
                        </div>
                    </div>
                    <div className="modalfooter">
                        <div className='deleteButton'>
                            <img src={iconDeleteWhite} /><button onClick={handleDeleteTask}>Delete</button>
                        </div>
                        <div className="cancelButton">
                            <button onClick={onClose}>Cancel</button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}