import "./profile.css"
import TopBar from "../../components/tobBar/TopBar"
import Sidebar from "../../components/sidebar/Sidebar"
import Feed from "../../components/feed/Feed"
import Rightbar from "../../components/rightbar/Rightbar"

export default function Profile() {
  return (
    <>
    <TopBar />
    <div className="profile">
    <Sidebar />
    <div className="profileright">
    <div className="profilerighttop">
      <div className="profilecover">
        <img src="./cover image/download (1).jpg" alt="" className="profilecoverimg"/>
        <img src="./avengers/download (4).jpg" alt="" className="profileuserimg"/>
        </div>
        <div className="profileinfo">
          <h4 className="profileinfoname">Thor</h4>
          <span className="profileinfodesc">God of Thunder</span>
        </div>
    </div>

    <div className="profilerightbottom">
    <Feed />
    <Rightbar profile/>
    </div>
    </div>
    </div>


  </>
  )
}
