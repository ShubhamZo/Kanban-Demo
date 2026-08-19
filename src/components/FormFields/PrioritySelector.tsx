import '../AddTaskForm/AddTaskForm.css'

export type Priority = 'low' | 'medium' | 'high';

type priorityPropsType = {
    value: Priority;
    onChange: (priority: Priority) => void;
    disabled?: boolean;
};

export const PrioritySelector = ({ value, onChange, disabled }: priorityPropsType) => {
    return (
        <>
            <div className="prioritySelector">
                <button
                    type="button"
                    className={`priorityButton low ${value === 'low' ? 'selected' : ''}`}
                    onClick={() => onChange('low')}
                    disabled={disabled}
                >
                    Low
                </button>

                <button
                    type="button"
                    className={`priorityButton medium ${value === 'medium' ? 'selected' : ''}`}
                    onClick={() => onChange('medium')}
                    disabled={disabled}
                >
                    Medium
                </button>

                <button
                    type="button"
                    className={`priorityButton high ${value === 'high' ? 'selected' : ''}`}
                    onClick={() => onChange('high')}
                    disabled={disabled}
                >
                    High
                </button>
            </div>
        </>
    )
}