import React, { useContext } from 'react'
import { StudentContext } from '../Context/StudentContext'

const SearchStu = () => {
   let {search,setSearch}= useContext(StudentContext)
  return (
    <div>
      <input type="text" placeholder='Search Students' value={search} onChange={(e)=>setSearch(e.target.value)}/>
    </div>
  )
}

export default SearchStu
