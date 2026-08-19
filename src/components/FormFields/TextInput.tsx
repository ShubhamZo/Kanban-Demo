import { forwardRef } from "react"

type inputPropsType = {
    id: string;
    name: string;
    type: string;
    placeholder?: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    disabled?: boolean;
}

export const TextInput = forwardRef<HTMLInputElement, inputPropsType>(({ id, name, type, placeholder, value, onChange, disabled }, ref) => {
    return (
        <>
            <input
                ref={ref}
                type={type}
                id={id}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                disabled={disabled}
            />
        </>
    );

}
);
