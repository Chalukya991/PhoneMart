import { useEffect, useState } from 'react'
import { Route, useNavigate } from 'react-router'
import UserData from '../../userData/userData'
function LoginPage (){
    
    let [credentials, setCredentials] = useState({
        "email":"",
        "password":""
    })

    const navigate = useNavigate()

    useEffect(()=>{
       if(localStorage.getItem("logged-user")){
            navigate("/product", {state:credentials.email })
       }
    }, [])

    function handleClick(){
        if(credentials.email === ''){
            alert("login requires email id")
            return
        }
        if(credentials.password ===""){
            alert("Login requires password")
        }

        let flag = false

        for (let user of UserData){
            if(user.email === credentials.email){
                if(user.password === credentials.password){
                    flag = true
                    break
                }
            }
        }
        if(flag){
            //storing data in localstorage so that future check of looged user then go directly to contact us
            localStorage.setItem("logged-user", credentials.email)
            navigate('/product',{state:credentials.email})
        }
        else{
            alert("Wrong credentials")
            return
        }

    }
    return(
        <div style={{display:"flex", flexDirection:"column", width:"100vw", height:"100vh", margin:"auto", justifyContent:"center", alignItems:"center", gap:"30px"}}>
            <h1>Login Page</h1>
            <div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", gap:"10px"}}>
                <input type="text" placeholder='Email' value={credentials.email} onChange={event => setCredentials({...credentials, "email": event.target.value})}/>
                <input  type="password" placeholder='Password' value={credentials.password} onChange={event => setCredentials({...credentials, "password": event.target.value})}/>
                <button style={{width:"100px"}} onClick={handleClick}>Login</button> 
            </div>
        </div>
    )
}

export default LoginPage