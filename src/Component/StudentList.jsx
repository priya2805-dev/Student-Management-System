import  { useContext } from 'react'
import { StudentContext } from '../Context/StudentContext'

const StudentList = () => {
  let {Student,search}=useContext(StudentContext)

   let filteredStudent= Student.filter((v)=>{
    return v.name.toLowerCase().startsWith(search.toLowerCase())

    })

  return (
    <div>
      {filteredStudent.map((v)=>{
        return <h1 key={v.id}>{v.name}</h1>
      })}
    </div>
  )
}

export default StudentList
