type optionPropsType = {
    key: string;
    value: string;
}

type selectPropsType = {
    name: string;
    value: string;
    options: optionPropsType[];
    onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
    disabled?: boolean;
}

export const StatusSelect = ({ name, value, options, onChange, disabled }: selectPropsType) => {
    return (
        <>
            <select
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                disabled={disabled}
            >
                {
                    options.map((option) => (
                        <option key={option.key} value={option.key}>{option.value}</option>
                    ))
                }
            </select>
        </>
    )
}