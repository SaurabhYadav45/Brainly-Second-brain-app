import React from "react"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>{
    className?: string
}

export const Input = ({className, ...props}:InputProps)=>{
    return(
        <input
            {...props}
            className={`
                w-full 
                border border-gray-300 
                rounded-lg 
                px-3 py-2 
                text-gray-700 
                focus:outline-none 
                focus:ring-1 
                focus:ring-purple-300 
                focus:border-purple-300 
                transition 
                ${className}
            `}
        />
    )
}