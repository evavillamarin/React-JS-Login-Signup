import React, { useState } from 'react'
import './LoginSignup.css'

import user_solid from '../Assets/user_solid.svg'
import envelope_solid from '../Assets/envelope_solid.svg'
import lock_solid from '../Assets/lock_solid.svg'



const LoginSignup = ()  => {

    const [action, setAction] = useState ("Sign Up");

  return (
    <div className='container'>
        <div className="header">
            <h1>{action}</h1>
            <div className="underline"></div>
        </div>
        <div className="inputs">
            {action==="Login"?<div></div>:<div className="input">
                <img src={user_solid}/>
                <input type="text" placeholder='Name'/>
            </div>} 
            <div className="input">
                <img src={envelope_solid}/>
                <input type="email" placeholder='Email'/>
            </div>
            <div className="input">
                <img src={lock_solid}/>
                <input type="password" placeholder='Password'/>
            </div>
        </div>
        {action==="Sign Up"?<div></div>:<div className="forgot-password">Forgot Password? <span>Click Here</span></div>}
        <div className="submit-container">
            <div className={action==="Login"?"submit gray":"submit"} onClick={()=>{setAction("Sign Up")}}>Sign Up</div>
            <div className={action==="Sign Up"?"submit gray":"submit"} onClick={()=>{setAction("Login")}}>Log In</div>
        </div>
        <p>Developed by <span className="footer">EMDev</span></p>
    </div>

  )
}

export default LoginSignup
