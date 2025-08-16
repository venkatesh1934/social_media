import "./register.css"

export default function Register() {
  return (
    <div className="login">
        <div className="loginwrapper">
            <div className="loginleft">
                <h3 className="loginlogo">Connect People</h3>
                <span className="logindesc">Connect with friend and world around you</span>

            </div>
            <div className="loginright">
                <div className="loginbox">
                    <input placeholder="Username" className="logininput" />
                    <input placeholder="Email" className="logininput" />
                    <input placeholder="Password" className="logininput" />
                    <input placeholder="Password again" className="logininput" />
                    <button  className="loginbutton">Sign Up</button>
                  
                    <button className="loginregisterbutton">Log into Account</button>
                </div>
            </div>
        </div>

    </div>
  )
}
