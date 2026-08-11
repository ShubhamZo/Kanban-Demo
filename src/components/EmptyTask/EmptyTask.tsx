import './EmptyTask.css'
import iconCircleTick from '../../assets/iconCircleTick.svg'

export const EmptyTask = () => {
    return (
        <div className="emptyTaskContainer">
            <span>
                <img src={iconCircleTick} alt='ok' />
            </span>
            <p>No task here yet! </p>
        </div>
    )
}