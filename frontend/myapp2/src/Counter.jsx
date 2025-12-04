import React, { useEffect, useState } from 'react'

const Counter = () => {
 let[count,setCount]=useState(0)
 /*useState-
 let/const[ variable, function]=useState(initial data)

 variable- name of the state variable
 function-function to update value of the varibale
 initial data- starting value of variable
 0-9,
 "",or '' ->string
 []->array
 {}->oject
 true -> boolean


useEffect-to show some side effects
useEffect(function,[Dependenvy])
function-> side effects to show
dependency-> list of state variables, that will trigger the function

 */
useEffect(() => {
    alert("count has been changed")
},[count]
)
 function increase_count(){
    setCount(++count)
    console.log(count)
 }
 
 return(
    <div style={{
display:'flex',
height:"80vg",
justifyContent:'center',
alignItems:'center',
fontSize:'32px'





    }}>
Counter : {count}
<button onClick={increase_count}>increase</button>
  </div>
 )
}

export default Counter