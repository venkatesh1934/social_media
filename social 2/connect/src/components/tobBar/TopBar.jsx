import "./topBar.css"
import {Search,Person,Chat,Notifications} from "@mui/icons-material"

export default function TopBar() {
  return (
    <div className="topbarContainer">
      <div className="topbarLeft">
        <span className="logo">Connect People</span>
      </div>
      <div className="topbarCenter">
      <div className="searchbar">
      <Search className="searchItem"/>
      <input placeholder="Search for posts" className="searchInput"/>

      </div>
      </div>
      <div className="topbarRight">
              <span className="topbarLink">HomePage</span>
      <span className="topbarLink">TimeLine</span>
      <div className="topbarIcons">
      <div className="topbarIconItem">
        <Person />
        
        <span className="topbarIconBadge">1</span>
     
        </div>
        <div className="topbarIconItem">

        <Chat />
        <span className="topbarIconBadge">2</span>
        </div>
      <div className="topbarIconItem">
        <Notifications />
        <span className="topbarIconBadge">1</span>
        </div>
        </div>
        <img src="./public/assets/assets/download (2).jpg" alt="" className="topbarImage" />
      
      </div>

    </div>
  )
}
