type buttonVarient = "text" | "contained" | "outlined" | "delete";

type buttonPropType = {
    variant: buttonVarient;
    text: string;
    imgSrc?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
}

export const Button = ({variant, type, text, imgSrc, disabled, onClick} : buttonPropType) => {
    return (
        <button type={type} className={`button-${variant}`} disabled={disabled} onClick={onClick} >
            <img src={imgSrc} />{text}
        </button>

    )
}