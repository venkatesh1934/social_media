import "./rightbar.css"
import { users } from "../../../dummy"
import Online from "../online/online"

export default function Rightbar({profile}) {
  const HomeRightbar=() =>{
    return(
      <>
      <div className="birthdaycontainer">
          <img src="./like share/5784099.png" alt="" className="birthdayimage" />
          <span className="birthdaytext"><b>Iron man</b>  and <b>2 other friends </b> have birthday today</span>
        </div>
        <img className="rightbarad" src="./like share/images.jpg" alt="" />
        <h4 className="rightbartitle">Online Friends</h4>
        <ul className="rightbarfriendlist">
          {users.map((u)=>(
            <Online key={u.id} user={u} />
          ))}
          
          
        </ul>
      </>
    )
  }
  const ProfileRightbar=()=>{
    return(
      <>
       <h4 className="rightbartitle">User Information</h4>
       <div className="rightbarinfo">
         <div className="rightbarinfoitem">
          <span className="rightbarinfokey">City:</span>
          <span className="rightbarinfovalue">New York</span>

        </div>
         <div className="rightbarinfoitem">
          <span className="rightbarinfokey">From:</span>
          <span className="rightbarinfovalue">Alaska</span>
          
         </div>
         <div className="rightbarinfoitem">
          <span className="rightbarinfokey">Relationship:</span>
          <span className="rightbarinfovalue">Single</span>
          
         </div>
         <h4 className="rightbartitle">User Friends</h4>
         <div className="rightbarfollowings">
          <div className="rightbarfollowing">
            <img src="./avengers/download (1).jpg" alt="" className="rightbarfollowingimg" />
            <span className="rightbarfollowingname">Spider Man</span>
          </div>
          <div className="rightbarfollowing">
            <img src="./avengers/download (2).jpg" alt="" className="rightbarfollowingimg" />
            <span className="rightbarfollowingname">Hulk</span>
          </div>
          <div className="rightbarfollowing">
            <img src="./avengers/download (3).jpg" alt="" className="rightbarfollowingimg" />
            <span className="rightbarfollowingname">Wanda</span>
          </div>
          
         </div>
        </div>   
      </>
    )
  }

  return (
    <div className="rightbar">
      <div className="rightbarwrapper">
        {profile ?<ProfileRightbar />:<HomeRightbar />} 
      </div>
    </div>
  )
}
