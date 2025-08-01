import React, { useContext, useEffect, useState } from 'react'
import './Login.css'
import { assets } from '../../assets/frontend_assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from "axios"


const Login = ({setShowLogin}) => {

    const {url,setToken}=useContext(StoreContext)

    const[currentState,setCurrentState]=useState("Login")
    const [data,setData]=useState({
        name:"",
        email:"",
        password:""
    })


    const onChangeHandler=(event)=>{
        const name=event.target.name;
        const value =event.target.value;

        setData(data=>({...data,[name]:value}))
    }

    const onLogin=async (event)=>{
        event.preventDefault();
        let newUrl =url;
        if(currentState==="Login")
        {
            newUrl+="/api/user/login"
        }
        else{
            newUrl+="/api/user/register"
        }

        const response= await axios.post(newUrl,data);

        if(response.data.success)
        {
            setToken(response.data.token);
            localStorage.setItem("token",response.data.token);
            setShowLogin(false)
            window.location.reload();
        }
        else
        {
            alert(response.data.message)
        }
    }

    useEffect(()=>{
        console.log(data);
    },[data])



  return (
    <div className='login-page'>
        <form onSubmit={onLogin} className="login-container">
            <div className="login-title">
                <h2>{currentState}</h2>
                <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt=''/>
            </div>
            <div className="login-inputs">
                {currentState==="Login"?<></>:<input name='name' onChange={onChangeHandler} value={data.name} type='text' placeholder='Your Name' required/>}
                <input name='email' onChange={onChangeHandler} value={data.email} type='email' placeholder='Your Email' required />
                <input name='password' onChange={onChangeHandler} value={data.password} type='password' placeholder='Password' required />
            </div>
            <button type='submit'>{currentState==="Sign Up"?"Create Account":"Login"}</button>
            {currentState==="Sign Up" && (
                <div className="login-popup-condition">
                    <input type='checkbox' required />
                    <p>I agree to the Terms and Conditions of use of Privacy Policy</p>
                </div>
            )}
            {
                currentState==="Login"
            ?<p>Create Account <span onClick={()=>setCurrentState("Sign Up")} className='span-1'><u>Click Here</u></span></p>
            :<p>Already have an Account? <span onClick={()=>setCurrentState("Login")} className='span-2'><u>Login</u></span></p>
            }
        </form>
    </div>
  )
}

export default Login