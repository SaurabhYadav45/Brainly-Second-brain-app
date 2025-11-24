import { TweetIcon } from "../icons/TweetIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { DocumentIcon } from "../icons/DocumentIcon";
import { LinkIcon } from "../icons/LinkIcon";
import { EditIcon } from "../icons/EditIcon";
import { DeleteIcon } from "../icons/DeleteIcon";

interface CardProps{
    title:string;
    type: "notes" | "tweet" | "article" | "video"
    link?:string;
    tags?:string[];
    createdAt?:string
}

const iconVariant = {
    "tweet":<TweetIcon/>,
    "video":<YoutubeIcon/>,
    "link":<LinkIcon/>,
    "article":<DocumentIcon/>,
    "notes":<DocumentIcon/>,
}

export const Card = ({title, type, link, tags, createdAt}:CardProps)=>{
    return(
        <div className="bg-white p-6 flex flex-col border w-[260px] h-full border-gray-300 rounded-2xl flex-">
            <div className="flex justify-between">
                {/* icon and type */}
                <div className="flex gap-x-2 items-center">
                    <div>{iconVariant[type]}</div>
                    <p>{type}</p>
                </div>
                
                {/* share and delete */}
                <div className="flex gap-x-2 items-center">
                    <p className="cursor-pointer ">{<EditIcon/>}</p>
                    <p className="cursor-pointer ">{<DeleteIcon/>}</p>
                </div>
            </div>
            {/* title */}
            <p className="max-w-60 my-4 font-semibold">{title}</p>
            {/* Link */}
            <div className=" max-w-60 truncate mt-1 mb-3">
                <a className="text-blue-800 " href={link} target="_blank" rel="">
                {link}
                </a>
            </div>
            {/* tags */}
            <div className="flex gap-2 flex-wrap ">
                {tags?.map((tag)=>(
                    <p className="bg-purple-100 text-purple-600 text-xs px-2 rounded-md">{`#${tag}`}</p>
                ))}
            </div>
            {/* date */}
            <p className="text-sm text-gray-500 mt-4">Added on {createdAt}</p>
        </div>
    )
}