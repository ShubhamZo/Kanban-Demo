type textAreaPropsType = {
    id: string;
    name: string;
    label?: string;
    placeholder?: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
    disabled?: boolean;
}

export const TextArea = ({ id, name, label, placeholder, value, onChange, disabled }: textAreaPropsType) => {
    return (
        <>
            {
                label && (
                    <label htmlFor={id}>
                        {label}
                    </label>
                )
            }
            <textarea
                id={id}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                disabled={disabled}
            />
        </>
    )
}