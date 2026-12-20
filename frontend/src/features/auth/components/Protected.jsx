import {useAuth} from "./hooks/useAuth"
import {userNavigate} from "react-reactor"
import React from 'react'

const Protected = ({children})=>{

  const {loading,user} = useAuth()
  const navigate = useNavigate()

  if(loading){
    returb(<main>Loading...</main>)

  }

  if(!user){
    return <Navigate to ={'/login'}/>
  }

  return children
 
}

export default Protected