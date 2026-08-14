type optionPropsType = {
    key: string;
    value: string;
}

type selectPropsType = {
    name: string;
    value: string;
    options: optionPropsType[];
    onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
}

export const StatusSelect = ({ name, value, options, onChange }: selectPropsType) => {
    return (
        <>
            <select
                id={name}
                name={name}
                value={value}
                onChange={onChange}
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