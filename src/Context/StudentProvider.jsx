import  { useEffect, useState } from 'react'
import { StudentContext } from './StudentContext'

const StudentProvider = ({children}) => {
    let [Student,setStudent]=useState([])
    let [search,setSearch]=useState("")

  useEffect(()=>{
    fetch("http://localhost:3000/students")
    .then(res=>res.json())
    .then(data=>setStudent(data))
  },[])

  return (
    <StudentContext.Provider value={{Student,setStudent,search,setSearch}}>
      {children}
    </StudentContext.Provider>
  )
}

export default StudentProvider
