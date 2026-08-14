type inputPropsType = {
    id: string;
    name: string;
    type: string;
    placeholder?: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;

}

export const TextInput = ({ id, name, type, placeholder, value, onChange} : inputPropsType) => {
    return (
        <>
            <input
                type={type} 
                id={id}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
            /> 
        </>
    )
}