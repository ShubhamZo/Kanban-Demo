import './Priority.css'

type PriorityPropsType = {
    priority: 'high' | 'medium' | 'low'
}
export const Priority = (props: PriorityPropsType) => {

    let priority;
    if (props.priority === 'high')
        priority = "High"
    else if (props.priority === 'medium')
        priority = "Medium"
    else if (props.priority === 'low')
        priority = "Low"
    return (
        <div className="priorityContainer">
            <span className={`priority priority${priority}`}>{priority}</span>
        </div>
    )
}