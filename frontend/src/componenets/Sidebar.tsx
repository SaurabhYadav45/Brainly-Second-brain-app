import { SidebarItem } from "./SidebarItem"
// icons
import { BrainIcon } from "../icons/Brainicon"
import { TweetIcon } from "../icons/TweetIcon"
import { YoutubeIcon } from "../icons/YoutubeIcon"
import { DocumentIcon } from "../icons/DocumentIcon"
import { LinkIcon } from "../icons/LinkIcon"
import { TagIcon } from "../icons/TagIcon"
import { DashboardIcon } from "../icons/DashboardIcon"

const SidebarData = [
    {
        id:0,
        icon:<DashboardIcon/>,
        text:"Dashboard"
    },
    {
        id:1,
        icon:<TweetIcon/>,
        text:"Tweets"
    },
    {
        id:2,
        icon:<YoutubeIcon/>,
        text:"Videos"
    },
    {
        id:3,
        icon:<DocumentIcon/>,
        text:"Articles"
    },
    {
        id:3,
        icon:<DocumentIcon/>,
        text:"Notes"
    },
    {
        id:4,
        icon:<LinkIcon/>,
        text:"Links"
    },
    {
        id:5,
        icon:<TagIcon/>,
        text:"Tags"
    },
]


export const Sidebar = ()=>{
    return(
        <div className="h-screen bg-white w-72 border-r-2 border-gray-200 pl-2 ml-0 mt-0">
            <div className="flex gap-x-2 items-center pt-3">
                {<BrainIcon/>}
                <h1 className="text-2xl font-bold text-gray-600">Brainly</h1>
            </div>
            <div className="flex flex-col gap-y-4 pt-6 pl-4">
                {SidebarData?.map((data) =>(
                    <SidebarItem icon={data.icon} text={data.text}/>
                ))}
            </div>
        </div>
    )
}