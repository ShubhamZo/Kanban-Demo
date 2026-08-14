import '../AddTaskForm/AddTaskForm.css'

export type Priority = 'low' | 'medium' | 'high';

type priorityPropsType = {
    value: Priority;
    onChange: (priority: Priority) => void;
};

export const PrioritySelector = ({ value, onChange }: priorityPropsType) => {
    return (
        <>
            <div className="prioritySelector">
                <button
                    type="button"
                    className={`priorityButton low ${value === 'low' ? 'selected' : ''}`}
                    onClick={() => onChange('low')}
                >
                    Low
                </button>

                <button
                    type="button"
                    className={`priorityButton medium ${value === 'medium' ? 'selected' : ''}`}
                    onClick={() => onChange('medium')}
                >
                    Medium
                </button>

                <button
                    type="button"
                    className={`priorityButton high ${value === 'high' ? 'selected' : ''}`}
                    onClick={() => onChange('high')}
                >
                    High
                </button>
            </div>
        </>
    )
}