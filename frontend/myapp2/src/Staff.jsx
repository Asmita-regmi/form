import React, { useContext } from 'react'
import Person from './person'
import { Mycontext } from './Mycontext'
import { ThemeContext } from './App'
const Staff = () => {
  let msg = useContext(Mycontext)
  let theme = useContext(ThemeContext)
  return (
    <div className={theme}>
    {msg}
    <Person name="Ram"
    address="kathmandu"
    phone="9876543210"/>
    <Person name="Shyam"
    address="kathmandu"
    phone="9876543298"/>
    <Person name="Rama"
    address="kathmandu"
    phone="9876543287"/>
    
    </div>
  )
}

export default Staff