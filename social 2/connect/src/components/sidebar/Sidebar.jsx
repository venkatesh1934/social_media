import Closefriend from "../friend/Closefriend"
import "./sidebar.css"
import {RssFeed,Chat,PlayCircleFilled
,Group,Bookmark
,Help,Work,Event,School} from "@mui/icons-material"
import {users} from "../../../dummy"


export default function Sidebar() {
  return (
    <div className="sidebar">
        <div className="sidebarwrapper">
          <ul className="sidebarlist">
            <li className="sidebarlistitem">
               <RssFeed className="sidebaricon" />
               <span className="sidebarlistitemtext">Feed</span>
            </li>
            <li className="sidebarlistitem">
               <Chat className="sidebaricon" />
               <span className="sidebarlistitemtext">Chats</span>
            </li>
            <li className="sidebarlistitem">
               < PlayCircleFilled className="sidebaricon" />
               <span className="sidebarlistitemtext">Videos</span>
            </li>
            <li className="sidebarlistitem">
               <Group className="sidebaricon" />
               <span className="sidebarlistitemtext">Groups</span>
            </li>
            <li className="sidebarlistitem">
               <Bookmark className="sidebaricon" />
               <span className="sidebarlistitemtext">Bookmarks</span>
            </li>
            <li className="sidebarlistitem">
               <Help className="sidebaricon" />
               <span className="sidebarlistitemtext">Questions</span>
            </li>
            <li className="sidebarlistitem">
               <Work className="sidebaricon" />
               <span className="sidebarlistitemtext">Jobs</span>
            </li>
            <li className="sidebarlistitem">
               <Event className="sidebaricon" />
               <span className="sidebarlistitemtext">Events</span>
            </li>
            <li className="sidebarlistitem">
               <School className="sidebaricon" />
               <span className="sidebarlistitemtext">Courses</span>
            </li>
          </ul>
          <button className="sidebarbutton">
            Show More
          </button>
       
        <hr className="sidebarhr"/>
        <ul className="sidebarfriendlist">
          {users.map((u)=>(
            <Closefriend key={u.id} user={u} />
          ))}
         
        </ul>
        </div>

    </div>
  )
}
