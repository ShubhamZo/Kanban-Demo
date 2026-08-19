import type { ReactNode } from "react";

type buttonVarient = "text" | "contained" | "outlined" | "delete";

type buttonPropType = {
    variant: buttonVarient;
    text: string;
    imgSrc?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    // children: ReactNode;
}

export const Button = ({variant, type, text, imgSrc, onClick} : buttonPropType) => {
    return (
        <button type={type} className={`button-${variant}`} onClick={onClick} >
            <img src={imgSrc} />{text}
        </button>

    )
}