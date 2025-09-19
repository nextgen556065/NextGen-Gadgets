import React, {useEffect} from 'react'
export default function Toast({message, onClose}){
  useEffect(()=>{
    const t = setTimeout(()=>{ onClose() }, 2000)
    return ()=>clearTimeout(t)
  },[])
  if(!message) return null
  return (
    <div className="toast">{message}</div>
  )
}
