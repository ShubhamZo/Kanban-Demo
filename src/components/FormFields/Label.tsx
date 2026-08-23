type LabelPropsType = {
    htmlFor: string
    labelText: string;
}

export const Label = ({ htmlFor, labelText} : LabelPropsType) => {
    return (
        <>
        <label htmlFor={htmlFor}>{labelText}</label>
        </>
    )
} 