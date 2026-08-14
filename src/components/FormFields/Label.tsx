type LabelPropsType = {
    htmlFor: string
    children: React.ReactNode;
}

export const Label = ({ htmlFor, children} : LabelPropsType) => {
    return (
        <>
        <label htmlFor={htmlFor}>{children}</label>
        </>
    )
} 