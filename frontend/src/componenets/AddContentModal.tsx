import { useState } from "react"
import { Input } from "./Input"
import { XIcon } from "../icons/XIcon"

interface AddContentModalProps{
    onClose: () => void;
    onSubmit: (data:any) => void;
}

export const AddContentModal = ({onClose, onSubmit}: AddContentModalProps)=>{
    const[title, setTitle] = useState("")
    const[type, setType] = useState("")
    const[link, setLink] = useState("")
    const[tags, setTags] = useState("")

    // Handle submit
    const handleSubmit = () => {
        onSubmit({
            title,
            type,
            link,
            tags: tags.split(',').map((tag) => tag.trim()),
        });
        onClose()
    }
    
    return(
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex justify-center items-center">
            {/* Modal Box*/}
            <div className="bg-white w-72 rounded-2xl p-6  shadow-2xl animate-fade-in">
                {/* Header*/}
                <div className="flex justify-between items-center mb-4 ">
                    <h1 className="text-xl font-bold">Add Content</h1>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 cursor-pointer">
                        <XIcon/>
                    </button>
                </div>
                {/* Title Input */}
                <div className="mb-4">
                    <label className="text-sm font-medium">Title</label>
                    <Input
                        placeholder="Enter the Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.title)}
                    />
                </div>

                {/* Content Type */}
                <div className="flex flex-col gap-y-2 mb-4">
                    {/* Labels */}
                    <label className="text-sm font-medium">Content Type</label>
                    <select 
                        value={type} 
                        onChange={(e) => setType(e.target.value)} 
                        className="text-sm p-2 border border-gray-300 rounded-md outline-none hover:ring-1 hover:border-purple-300 hover:ring-purple-300"
                    >
                        <option value="">Select type</option>
                        <option value="tweet">Tweet</option>
                        <option value="video">Video</option>
                        <option value="article">Article/Blog</option>
                        <option value="notes">Notes</option>
                    </select>
                </div>

                {/* Link Input */}
                <div className="mb-4">
                    <label className="text-sm font-medium">Link</label>
                    <Input 
                        placeholder="Paste the link.."
                        value={link}
                        onChange={(e) => setLink(e.target.value)}
                    />
                </div>

                {/* Tags Input */}
                <div className="mb-6">
                    <label className="text-sm font-medium">Tags (comma separated)</label>
                    <Input 
                        placeholder="Enter the tags"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                    />
                </div>

                {/* Submit button */}
                <div className="flex justify-center">
                    <button onClick={handleSubmit}  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-all">
                        Add Content
                    </button>
                </div>
            </div>
        </div>
    )
}