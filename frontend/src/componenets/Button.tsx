import React, { type ReactElement } from "react";

interface ButtonProps{
    variant: "primary" | "secondary";
    text:string;
    startIcon?: ReactElement;
    onClick?: () => void;
    loading?:boolean;
}

const variantClass = {
    "primary":"bg-purple-600 text-white",
    "secondary":"bg-purple-200 text-purple-600"
}

const defaultStyles = "px-4 py-2 rounded-md font-medium flex items-center gap-x-2 cursor-pointer"

export const Button = ({variant, text, startIcon, onClick, loading}: ButtonProps) =>{
    return(
        <button onClick={onClick} className={`  ${variantClass[variant]} ${defaultStyles} ${loading?"opacity-45":""}`}>
            {startIcon}
            {text}
        </button>
    )
}