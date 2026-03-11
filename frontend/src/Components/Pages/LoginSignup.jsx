import React, { useState } from 'react'
import './css/LoginSignup.css'

const LoginSignup = () => {

  const[state,setState] = useState("Login")
  const[formData,setFormData] = useState({
    username:"",
    password:"",
    email:"",
  })

  const ChangeHandler =(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})
  }

  const login = async()=>{
    console.log("Login Function Executred",formData)
    console.log("Sign Up Function Executred",formData)
  let responsData
  await fetch('http://localhost:4000/login',{
    method:'POST',
    headers:{
      Accept:'application/form-data',
      'Content-Type':'application/json',
    },
    body: JSON.stringify(formData),
  }).then((response)=>response.json()).then((data)=>responsData=data)

  if(responsData.success){
    localStorage.setItem('auth-token',responsData.token)
    window.location.replace('/')
  }
  else{
    alert(responsData.errors)
  }

  }
const signup = async()=>{
  console.log("Sign Up Function Executred",formData)
  let responsData
  await fetch('http://localhost:4000/signup',{
    method:'POST',
    headers:{
      Accept:'application/form-data',
      'Content-Type':'application/json',
    },
    body: JSON.stringify(formData),
  }).then((response)=>response.json()).then((data)=>responsData=data)

  if(responsData.success){
    localStorage.setItem('auth-token',responsData.token)
    window.location.replace('/')
  }
  else{
    alert(responsData.errors)
  }
    
  }
  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">
          {state==="Sign Up"?<input type="text" placeholder='Your Name' name="username" value={formData.username} onChange={ChangeHandler} id="" />:<></>}
          <input  type="Email" placeholder='Email Address' name="email" value={formData.email} onChange={ChangeHandler} id="" />
          <input type="Password" placeholder='Password' name="password" value={formData.password} onChange={ChangeHandler} id="" />
        </div>
        <button onClick={()=>{state==="Login"?login():signup()}}>Continue</button>{state==="Sign Up"?
        <p className="loginsignup-login">
          Already have An Account?<span onClick={()=>{setState("Login")}} >Login here</span>
        </p>:<p className="loginsignup-login">
          Craete An Account?<span onClick={()=>{setState("Sign Up")}}>Click Here</span>
        </p>}
       
        <div className="loginsignup-agree">
          <input type="checkbox" name="" id="" />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup
