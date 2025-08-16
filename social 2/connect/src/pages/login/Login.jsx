import "./login.css"

export default function Login() {
  return (
    <div className="login">
        <div className="loginwrapper">
            <div className="loginleft">
                <h3 className="loginlogo">Connect People</h3>
                <span className="logindesc">Connect with friend and world around you</span>

            </div>
            <div className="loginright">
                <div className="loginbox">
                    <input placeholder="Email" className="logininput" />
                    <input placeholder="Password" className="logininput" />
                    <button  className="loginbutton">Log In</button>
                    <span className="loginforget">Forget Password?</span>
                    <button className="loginregisterbutton">Create new account</button>
                </div>
            </div>
        </div>

    </div>
  )
}
