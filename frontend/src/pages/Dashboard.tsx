import { useEffect, useState } from "react"
import { Button } from "../componenets/Button"
import { PlusIcon } from "../icons/PlusIcon"
import { ShareIcon } from "../icons/ShareIcon"
import { Sidebar } from "../componenets/Sidebar"
import { Card } from "../componenets/Card"
import { Input } from "../componenets/Input"
import { AddContentModal } from "../componenets/AddContentModal"
import axios from "axios"

export interface IContentItem {
  _id: string;
  title: string;
  type: "notes" | "tweet" | "article" | "video";
  link?: string;
  tags: string[];
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export const Contents: IContentItem[] = [
  {
    _id: "675c3f9af1c9a2b456789001",
    title: "React 19 New Features Breakdown",
    type: "article",
    link: "https://blog.example.com/react-19-features",
    tags: ["react", "javascript", "frontend"],
    userId: "675c3f9af1c9a2b456700001",
    createdAt: "2025-01-10T10:30:00.000Z",
    updatedAt: "2025-01-10T10:30:00.000Z",
  },

  {
    _id: "675c3f9af1c9a2b456789002",
    title: "AI Agents Will Change Everything",
    type: "video",
    link: "https://youtube.com/watch?v=xyz123",
    tags: ["ai", "ml", "agents"],
    userId: "675c3f9af1c9a2b456700001",
    createdAt: "2025-01-11T08:15:00.000Z",
    updatedAt: "2025-01-11T08:15:00.000Z",
  },

  {
    _id: "675c3f9af1c9a2b456789003",
    title: "Why Developers Should Write More",
    type: "notes",
    link: "https://medium.com/generative-ai/stanford-just-killed-prompt-engineering-with-8-words-and-i-cant-believe-it-worked-8349d6524d2b",
    tags: ["writing", "productivity"],
    userId: "675c3f9af1c9a2b456700001",
    createdAt: "2025-01-11T14:20:00.000Z",
    updatedAt: "2025-01-11T14:20:00.000Z",
  },

  {
    _id: "675c3f9af1c9a2b456789004",
    title: "Event Loop Explained in 3 Minutes",
    type: "tweet",
    link: "https://twitter.com/dev123/status/987654321",
    tags: ["javascript", "async"],
    userId: "675c3f9af1c9a2b456700001",
    createdAt: "2025-01-12T09:45:00.000Z",
    updatedAt: "2025-01-12T09:45:00.000Z",
  },

  {
    _id: "675c3f9af1c9a2b456789005",
    title: "DSA Cheatsheet PDF",
    type: "notes",
    link: "https://drive.google.com/dsa-cheatsheet",
    tags: ["dsa", "coding"],
    userId: "675c3f9af1c9a2b456700001",
    createdAt: "2025-01-12T12:00:00.000Z",
    updatedAt: "2025-01-12T12:00:00.000Z",
  },

  {
    _id: "675c3f9af1c9a2b456789006",
    title: "Notes on Node.js Streams",
    type: "article",
    link: "",
    tags: ["nodejs", "backend"],
    userId: "675c3f9af1c9a2b456700001",
    createdAt: "2025-01-13T07:30:00.000Z",
    updatedAt: "2025-01-13T07:30:00.000Z",
  },
];


export const Dashboard = ()=>{
  const[modalOpen, setModalOpen] = useState(false)
  const[contents, setContents] = useState<IContentItem[]>([])
  const[loading, setLoading] = useState(false)

  // ------------------------------
  // 🔹 Fetch content from backend
  // ------------------------------
  const getContent = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:5000/api/v1/content");

      const items: IContentItem[] = response.data.data;
      setContents(items);
    } catch (error) {
      console.error("Error fetching content:", error);
    } finally {
      setLoading(false);
    }
  };

  // ------------------------------
  // 🔹 Add content to backend + UI
  // ------------------------------
  const onSubmitHandler = async(contentData:{
    title: string;
    type: "notes" | "tweet" | "article" | "video";
    link: string;
    tags: string[];
  }) =>{
    try {
      const response = await axios.post("http://localhost:5000/api/v1/content", contentData)
      const savedContent = response?.data?.data
      // Update the UI
      setContents((prev) => [...prev, savedContent]);
      setModalOpen(false);
    } catch (error) {
      console.error("Error saving content:", error);
    }
  }

  // ------------------------------
  // 🔹 Load data on first render
  // ------------------------------
  useEffect(() => {
    getContent();
  }, []);

  return(
      <div className="flex bg-blue-50">
          <div>
              <Sidebar/>
          </div>
          {/* main content */}
          <div className="w-full p-7">
              {/* Header */}
              <div className="flex justify-between">
                  {/* Heading */}
                  <div className="text-2xl font-bold">Main Content</div>
                  <div className="flex gap-x-2">
                      <Button variant='secondary' text='Share Brain' startIcon={<ShareIcon/>} 
                      onClick={() => setModalOpen(true)} ></Button>
                      <Button variant='primary' text='Add Content' startIcon={<PlusIcon/>} 
                      onClick={() => setModalOpen(true)}></Button>
                  </div>
              </div>
              
              {loading ? (
                <div className="mt-10 text-gray-600">Loading contents...</div>
              ) : (
              <div className=" flex flex-wrap gap-6 mt-10">
                  {Contents?.map((content) => (
                      <div>
                          <Card title={content.title} type={content?.type} link={content?.link} tags={content?.tags} createdAt={"12/10/2025"}></Card>
                      </div>
                  ))}
              </div>
              )}

              {/* modal */}
              {modalOpen && (
                <AddContentModal onClose={() => setModalOpen(false)} onSubmit={onSubmitHandler}></AddContentModal>
              )}
          </div>
      </div>
  )
}