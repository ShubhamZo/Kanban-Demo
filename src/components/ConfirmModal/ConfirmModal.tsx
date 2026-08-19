import iconWarning from '../../assets/iconWarning.svg'
import iconDeleteWhite from '../../assets/iconDeleteWhite.svg'
import './ConfirmModal.css'
import { Button } from '../FormFields/Button';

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
                    <div className="modalConfirmHeader">
                        <div>
                            <img src={iconWarning} />
                        </div>
                        <div className='headerTitleMessage'>
                            <h3>{title}</h3>
                            <p>{message}</p>
                        </div>
                    </div>
                    <div className="modalfooter">
                        {/* <div className='deleteButton'> */}
                        <div>
                            {/* <button onClick={handleDeleteTask}>Delete</button> */}
                            <Button variant='delete' onClick={handleDeleteTask}><img src={iconDeleteWhite} />Delete</Button>
                        </div>
                        <div>
                            <Button variant='text' onClick={onClose}>Cancle</Button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}