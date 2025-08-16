import "./post.css"
import {MoreVert} from "@mui/icons-material"
import {users} from "../../../dummy.js"
import { useState } from "react"

export default function Post({post}) {
   const [like,setLike]=useState(post.like)
   const [isliked,setisLiked]=useState(false)
   const likehandler=()=>{
    setLike(isliked?like-1:like+1)
    setisLiked(!isliked)
   }
   const pf="/avengers/";

  return (
    <div className="post">
        <div className="postwrapper">
            <div className="posttop">
                <div className="posttopleft">
                    <img className="postprofileimg" src={users.filter(u=>u.id===post.userId)[0].profilePicture} alt="" />
                    <span className="postusername">{users.filter(u=>u.id===post.userId)[0].username}</span>
                    <span className="postdate">{post.date}</span> 
                </div>
                <div className="posttopright">
                    <MoreVert />
                </div>
            </div>
            <div className="postcenter">
                <span className="posttext">{post?.desc}</span>
                <img className="postimg" src={pf+post.photo} alt="" />
            </div>
            <div className="postbottom">
                <div className="postbottomleft">
                    <img className="likeicon" src="./like share/download (1).png" onClick={likehandler} alt="" />
                    <img className="likeicon" src="./like share/download.png"onClick={likehandler} alt="" />
                    <span className="postlikecounter">{like} peoples liked it</span>
                </div>
                <div className="postbottomright">
                    <span className="postcommenttext">{post.comment} comments</span>
                </div>
            </div>
        </div>
    </div>
  )
}
