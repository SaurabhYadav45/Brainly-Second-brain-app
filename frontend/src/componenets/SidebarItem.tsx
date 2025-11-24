import type { ReactElement } from "react"

interface SidebarItemProps{
    icon : ReactElement;
    text:string;
}

export const SidebarItem = ({icon, text}: SidebarItemProps) =>{
    return(
        <div className="flex gap-x-3 text-gray-700 font-medium items-center cursor-pointer hover:bg-gray-300 p-2 rounded-md">
            {/* Icon */}
            <div>{icon}</div>
            {/* text */}
            <div>{text}</div>
        </div>
    )
}