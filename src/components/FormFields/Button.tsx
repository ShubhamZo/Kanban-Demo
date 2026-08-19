import type { ReactNode } from "react";

type buttonVarient = "text" | "contained" | "outlined" | "delete";

type buttonPropType = {
    variant: buttonVarient;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    children: ReactNode;
}

export const Button = ({variant, type, children, onClick} : buttonPropType) => {
    return (
        <>
        <button type={type} className={`button-${variant}`} onClick={onClick}>
            {children}
        </button>
        </>
    )
}