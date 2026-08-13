type textAreaPropsType = {
    id: string;
    name: string;
    placeholder?: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export const TextArea = ({ id, name, placeholder, value, onChange} : textAreaPropsType) => {
    return (
        <>
        <textarea 
            id={id}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
        />
        </>
    )
}