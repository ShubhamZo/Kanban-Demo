import iconPlus from '../../assets/iconPlus.svg'
import './TopBar.css'

export const TopBar = () => {
    return (
        <div className="topBar">
            <h2 className="topBarHeader">Task Board</h2>
            <button className="actionButton"><img src={iconPlus} />Add Task</button>
        </div>
    )
}