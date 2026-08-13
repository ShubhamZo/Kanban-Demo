import iconClose from '../../assets/iconClose.svg'
import './Modal.css'

type modalPropsType = {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
};

export const Modal = ({ title, onClose, children }: modalPropsType) => {
    return (
        <div className='modalOverlay'>
            <div className="modalContainer">
                <div className="modalHeader">
                    <h3>{title}</h3>
                    <button onClick={onClose}>
                        <img src={iconClose} />
                    </button>
                </div>
                <div className="modalContent">
                    {children}
                </div>
            </div>
        </div>
    )
}